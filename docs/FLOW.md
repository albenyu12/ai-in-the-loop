## 서비스 아키텍처 및 페이지 구조 (Flowchart)

flowchart TB
  %% ========== Client / Frontend ==========
  subgraph C[Client]
    U[User Browser]
  end

  subgraph FE[Next.js App (App Router)]
    L[Landing (/)\n- Disclaimer Banner\n- Google Login CTA]
    D[Dashboard (/dashboard)\n- Post list (newest first)\n- Create button\n- Delete entrypoint]
    CR[Create (/create)\n- Title optional\n- Content required\n- Save -> Toast]
    DT[Detail (/posts/:id)\n- Original content\n- Generate AI response\n- Copy AI output\n- Delete]
    UI[Shared UI Components\nNavbar / Card / Dialog / Toast\nDisclaimerBanner / EmptyState / PostCard]
  end

  %% ========== Backend ==========
  subgraph B[Backend (Supabase + Server)]
    AUTH[Supabase Auth\nGoogle OAuth]
    API[Server Actions / API Routes\nPOST /posts\nGET /posts\nGET /posts/:id\nDELETE /posts/:id\nPOST /posts/:id/ai]
    RLS[RLS Policy\nposts.user_id == auth.uid()]
    DB[(Supabase Postgres\nposts table)]
    EDGE[Edge Function (AI)\nGenerate summary|recommendation]
    LLM[LLM Provider]
  end

  %% ========== Navigation ==========
  U --> L
  L -->|Login| AUTH
  AUTH -->|session| D

  D -->|Create new post| CR
  CR -->|Save| API
  API --> RLS --> DB
  API -->|post_id| DT

  D -->|Open post| DT
  DT -->|Fetch| API

  DT -->|Generate AI| EDGE
  EDGE --> LLM --> EDGE
  EDGE -->|Persist ai_output| API --> RLS --> DB
  API -->|Return ai_output| DT

  D -->|Delete| API
  DT -->|Delete| API

  %% ========== Shared UI wiring ==========
  L --- UI
  D --- UI
  CR --- UI
  DT --- UI

  %% ========== Guardrail ==========
  Note1["Hard Constraint:\nNo Send / Schedule / Email Connect\nin Product/DB/API"]:::note
  FE --- Note1
  B --- Note1

  classDef note fill:#f6f6f6,stroke:#999,color:#111;


## 사용자 여정 및 로직 흐름 (Sequence Diagram)

sequenceDiagram
  autonumber
  actor U as User
  participant FE as Web App (Next.js UI)
  participant AUTH as Supabase Auth (Google OAuth)
  participant DB as Supabase Postgres (RLS)
  participant AI as Edge Function / Server Action
  participant LLM as LLM Provider (e.g., OpenAI)

  Note over FE: Landing에 "wewrite does not send emails..." 고정 문구 노출 (PRD) 
  U->>FE: Open Landing (/)
  U->>FE: Click "Continue with Google"
  FE->>AUTH: Start Google OAuth
  AUTH-->>FE: Session/JWT (auth.uid)

  Note over FE: 로그인 필요 페이지: Dashboard/List, Create, Detail (PRD)
  FE->>DB: GET /posts (List, newest first)\nWHERE user_id = auth.uid() [RLS]
  DB-->>FE: posts[]
  FE-->>U: Render Dashboard (/dashboard)\n(PostCard list / EmptyState)

  U->>FE: Click "Create new post"
  FE-->>U: Render Create (/create)

  U->>FE: Input {title?, content*} + Save
  FE->>DB: POST /posts {title, content, user_id=auth.uid}
  DB-->>FE: 201 Created + post_id
  FE-->>U: Toast "Draft saved" + Navigate to Detail (/posts/:id)

  U->>FE: Open Detail (/posts/:id)
  FE->>DB: GET /posts/:id\nAND user_id=auth.uid() [RLS]
  DB-->>FE: post {content, ai_output, ...}
  FE-->>U: Show original text + AI output (if any)\n"Generate AI response" button

  U->>FE: Click "Generate AI response"
  FE->>AI: POST /posts/:id/ai\npayload: {content, ai_mode=summary|recommendation}
  AI->>LLM: Generate (summary OR recommendation)
  LLM-->>AI: ai_output text
  AI->>DB: UPDATE posts SET ai_output=?, ai_mode=?, updated_at=now()\nWHERE id=:id AND user_id=auth.uid() [RLS]
  DB-->>AI: OK
  AI-->>FE: {ai_output, ai_mode}
  FE-->>U: Render AI result + Toast "AI analysis complete"

  U->>FE: Delete from list or detail
  FE->>DB: DELETE /posts/:id\nWHERE user_id=auth.uid() [RLS]
  DB-->>FE: 204 No Content
  FE-->>U: Navigate Dashboard + removed from list

  Note over FE: "Send/Schedule/Email Connect" 기능은 제품/DB/API 어디에도 존재하면 안 됨 (PRD)
