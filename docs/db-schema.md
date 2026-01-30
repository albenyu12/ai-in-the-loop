# 데이터베이스 설계 가이드

## Phase 1: MVP 스키마

### `posts` 테이블

PostgreSQL 스키마 정의:

```sql
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT,
  content TEXT NOT NULL,
  ai_mode TEXT, -- 'summary' 또는 'recommendation'
  ai_output TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 인덱스
CREATE INDEX idx_posts_user_id ON posts(user_id);
CREATE INDEX idx_posts_created_at ON posts(created_at DESC);

-- updated_at 자동 업데이트 트리거
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_posts_updated_at
  BEFORE UPDATE ON posts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
```

### 컬럼 설명

| Column | Type | Description | Constraints |
| --- | --- | --- | --- |
| `id` | UUID | Primary Key | 자동 생성 |
| `user_id` | UUID | 작성자 (FK to auth.users) | NOT NULL, CASCADE DELETE |
| `title` | TEXT | 제목 (선택) | NULL 허용 |
| `content` | TEXT | 본문 (필수) | NOT NULL |
| `ai_mode` | TEXT | AI 생성 모드 | 'summary' 또는 'recommendation' |
| `ai_output` | TEXT | AI 생성 결과 | NULL 허용 (생성 전) |
| `created_at` | TIMESTAMPTZ | 생성일시 | NOT NULL, 자동 설정 |
| `updated_at` | TIMESTAMPTZ | 수정일시 | NOT NULL, 자동 업데이트 |

---

## 인덱스 및 기본 제약 조건

### 인덱스
1. **`idx_posts_user_id`**: 사용자별 조회 최적화
2. **`idx_posts_created_at`**: 최신순 정렬 최적화 (DESC)

### 제약 조건
- `user_id`는 `auth.users(id)` 참조 (CASCADE DELETE)
- `content`는 NOT NULL (필수 필드)
- `ai_output`는 NULL 허용 (AI 생성 전 상태)

---

## Supabase RLS 정책

### 기본 원칙
- **데이터 격리**: `auth.uid() = posts.user_id` 기준으로 사용자별 데이터 격리
- **읽기/쓰기/삭제**: 모두 본인 데이터만 접근 가능

### RLS 정책 정의

```sql
-- RLS 활성화
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- 정책 1: SELECT (본인 데이터만 조회)
CREATE POLICY "Users can view own posts"
  ON posts
  FOR SELECT
  USING (auth.uid() = user_id);

-- 정책 2: INSERT (본인만 생성)
CREATE POLICY "Users can create own posts"
  ON posts
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 정책 3: UPDATE (본인 데이터만 수정)
CREATE POLICY "Users can update own posts"
  ON posts
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 정책 4: DELETE (본인 데이터만 삭제)
CREATE POLICY "Users can delete own posts"
  ON posts
  FOR DELETE
  USING (auth.uid() = user_id);
```

### RLS 정책 요약

| Operation | Policy | Condition |
| --- | --- | --- |
| SELECT | `Users can view own posts` | `auth.uid() = user_id` |
| INSERT | `Users can create own posts` | `auth.uid() = user_id` |
| UPDATE | `Users can update own posts` | `auth.uid() = user_id` |
| DELETE | `Users can delete own posts` | `auth.uid() = user_id` |

---

## Phase 2 확장을 고려한 여지

### 별도 테이블 분리 포인트

Phase 2에서 다음 테이블들이 추가될 예정:

1. **`drafts` 테이블** (Phase 2)
   - `posts`를 확장하여 `recipient_type`, `purpose`, `subject`, `persisted` 필드 추가
   - 또는 별도 테이블로 분리하여 `posts`와 1:1 관계

2. **`input_blocks` 테이블** (Phase 2)
   - Bullet point 모드 입력을 위한 별도 테이블
   - `draft_id` FK로 연결

3. **`coaching_notes` 테이블** (Phase 2)
   - 최대 2개의 코칭 노트 저장
   - `draft_id` FK, `dismissed` boolean 필드

4. **`risk_flags` 테이블** (Phase 2)
   - Politeness/Risk 감지 결과 저장
   - `draft_id` FK, `category`, `original_text`, `suggestion` 필드

### Phase 1에서의 확장성 고려

- `posts` 테이블의 `ai_mode`는 Phase 2에서 확장 가능 (coaching, guardrails 등)
- `title` 필드는 Phase 2의 `subject`로 자연스럽게 확장 가능
- `content` 필드는 Phase 2의 `body`로 매핑 가능

### 마이그레이션 전략

Phase 1 → Phase 2 전환 시:
1. `posts` 테이블을 `drafts`로 리네임 또는 별도 테이블 생성
2. 기존 데이터 마이그레이션 스크립트 작성
3. RLS 정책도 새 테이블에 적용

---

## 하드 컨스트레인트 준수

### Phase 1에서 절대 포함하지 않을 것
- ❌ `sends` 테이블 (이메일 전송 기록)
- ❌ `schedules` 테이블 (예약 전송)
- ❌ `email_connections` 테이블 (이메일 계정 연결)
- ❌ Send/Schedule/Email Connect 관련 컬럼, 인덱스, RLS 정책

### 구조적 제약
- 해당 기능을 위한 테이블/컬럼 자체가 존재하지 않음
- DB 스키마에서 구조적으로 불가능하게 설계
