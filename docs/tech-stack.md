# 기술 스택 명세서

## 사용 기술 스택

### Core Framework
- **Next.js 15** (App Router)
  - Server Components 기본 사용
  - Server Actions를 통한 데이터 변경
  - Route Groups를 활용한 페이지 구조화

### Backend & Database
- **Supabase**
  - Auth: Google OAuth 소셜 로그인
  - Postgres: PostgreSQL 데이터베이스
  - RLS (Row Level Security): 사용자별 데이터 격리

### Styling & UI
- **Tailwind CSS**: 유틸리티 기반 CSS 프레임워크
- **shadcn/ui**: 재사용 가능한 UI 컴포넌트 라이브러리
- **Lucide React**: 아이콘 라이브러리

### Validation & Type Safety
- **Zod**: 런타임 스키마 검증
- **TypeScript**: 정적 타입 검사

### AI Integration
- LLM Provider (예: OpenAI)를 통한 AI 생성 기능
- Edge Function 또는 Server Action으로 구현

---

## 컴포넌트 설계 원칙

### Server vs Client 컴포넌트 분리 기준

#### Server Component (기본)
- 데이터 페칭이 필요한 컴포넌트
- 정적 콘텐츠 렌더링
- 인증 상태 확인이 필요한 레이아웃
- 예: `app/dashboard/page.tsx`, `app/posts/[id]/page.tsx`

#### Client Component (`'use client'`)
- 사용자 인터랙션이 필요한 컴포넌트 (onClick, onChange 등)
- 브라우저 API 사용 (localStorage, window 등)
- 상태 관리가 필요한 컴포넌트 (useState, useEffect 등)
- 예: `components/domain/post/post-form.tsx`, `components/ui/button.tsx`

### Domain Component의 책임 범위

#### Domain Components (`components/domain/`)
- 비즈니스 로직을 포함하는 컴포넌트
- 특정 도메인(Post, Auth)에 특화된 UI
- Server Actions를 호출하는 책임
- 예: `PostCard`, `PostForm`, `PostDetail`

#### UI Components (`components/ui/`)
- 순수 UI 컴포넌트 (비즈니스 로직 없음)
- 재사용 가능한 범용 컴포넌트
- shadcn/ui 기반
- 예: `Button`, `Card`, `Dialog`, `Toast`

#### Layout Components (`components/layout/`)
- 전역 레이아웃 요소
- 여러 페이지에서 공유되는 컴포넌트
- 예: `Navbar`, `DisclaimerBanner`

---

## 설계 기준: "빠른 MVP + 확장 가능성"

### Phase 1 (MVP) 최적화
1. **Server Actions 우선**: API Routes 대신 Server Actions 사용으로 보일러플레이트 최소화
2. **도메인별 폴더 구조**: Post 관련 로직을 `server/posts/`, `components/domain/post/`로 집중
3. **타입 안정성**: Zod + TypeScript로 런타임/컴파일 타임 검증
4. **하드 컨스트레인트 준수**: `lib/constants.ts`에 고정 문구 중앙 관리

### Phase 2 확장 고려사항
1. **모듈화된 구조**: AI 로직을 `server/ai/`로 분리하여 coaching, guardrails 추가 용이
2. **타입 확장성**: `types/post.ts`에 Phase 2 필드 추가 가능
3. **컴포넌트 확장**: `components/domain/post/`에 Phase 2 컴포넌트 추가
4. **DB 스키마 확장**: `docs/db-schema.md`에 확장 포인트 명시

---

## 파일 구조 원칙

### 명확한 책임 분리
- 각 파일은 단일 책임 원칙 준수
- "이 파일의 책임이 명확한가?" 자가 검증

### 유지보수성
- 6주 뒤 다른 개발자가 봐도 이해 가능한 구조
- 명확한 네이밍 컨벤션
- 타입 정의를 통한 자가 문서화

### 제약 준수
- Phase 1 하드 컨스트레인트: Send/Schedule/Email Connect 관련 코드/타입/UI/DB 구조 절대 배제
- 구조적으로 불가능하게 설계 (해당 기능을 위한 폴더/파일 자체가 존재하지 않음)
