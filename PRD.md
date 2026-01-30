# PRD_phase1, 2: wewrite (ENG)

## 0. Document Purpose

- **Phase 1 (MVP / 3 days)**: Complete the end-to-end "writing assistance experience" with minimal features (login → compose → AI response → save/view/delete)
- **Phase 2 (Enhancement)**: Implement the core values from the existing PRD (non-ghostwriting structure, privacy, coaching, guardrails, templates)

---

## 1. Service Definition (Common)

### 1.1 Service Name

- **wewrite**
- Meaning: Not "write for you" but "write with you"

### 1.2 Problem/Value Proposition

- A writing assistance tool that helps users **remain the author and sender** when composing academic and professional emails
- The output is not a "ready-to-send final version" but focuses on **editable drafts**

---

## 2. Success Criteria (Common)

- Within 3 minutes, users can:
    1. 1) Log in → 2) Enter text → 3) Generate AI response → 4) Save → 5) View list/details → 6) Delete
        
         — all performed **without friction**
        
- "Send / Schedule / Email Connect" features **do not exist anywhere in the product/DB/API** (fixed from Phase 1 onwards)

---

# Phase 1: MVP (3-Day Implementation Scope for Class)

## P1-1. Goals

- **Google Social Login-based authentication**
- **Text-based post CRUD**
- **Simple text input → AI response (1 of summary/recommendation) generation → save result**

## P1-2. Non-Goals (Explicitly Excluded)

- Sensitive information detection/masking
- Coaching notes (max 2) generation and dismiss
- Politeness/risk flag classification and alternative sentence suggestions
- Adaptive context templates (recipient/purpose/dynamic required fields)
- Opt-in storage (session-based stateless, etc.) refinement
- Export (file), version control, history comparison, multilingual

## P1-3. Core User Stories

1. Users log in with Google.
2. Users create a "post (draft input)" and save it.
3. Users click "Generate AI response" on a post and receive summary/recommendation results, which are saved.
4. Users view their posts in the post list.
5. Users view the original text and AI results together in post details.
6. Users delete posts.

## P1-4. User Flow

1. Landing
    - Fixed text: **"wewrite does not send emails on your behalf."**
2. Google Login
3. Dashboard (List)
    - My post list (newest first), "Create new post" button
4. Create
    - Text input (title optional, body required)
    - Save
5. Detail
    - Display original text
    - "Generate AI response" button
    - Display generation results (summary/recommendation) and save
6. Delete
    - Delete from detail or list view

## P1-5. Functional Specification

### 1) Auth

- **Google Social Login** (Supabase Auth)
- Login required pages: Dashboard/List, Create, Detail

### 2) CRUD (Basic Text Posts)

- Create: Text input (body required)
- Read: List, detail
- Delete: Can only delete own data
- Update is optional in P1 (can be excluded if time is short)
    - *Since the class goal guide doesn't include Update, it's acceptable to fix P1 as "Create/Read/Delete" only*

### 3) AI (Simple Text Input-Based)

- Input: Post body (text)
- Output: Implement only 1 of the following (recommended: summary)
    - Summary **or** recommendation
- Storage: Save AI result text to post record (or separate table)

### 4) UI

- Components: Navbar, Card list, Form, Button, Dialog (delete confirmation), Toast (save/generation success)

## P1-6. Data Model

> In Phase 1, implement as **simple posts** instead of "draft/email domain refinement," but naming should allow for future expansion
> 

### `posts`

| Column | Type | Description |
| --- | --- | --- |
| id | uuid | PK |
| user_id | uuid | Author (FK) |
| title | text | optional |
| content | text | Body (required) |
| ai_mode | text | e.g.,`summary` |
| ai_output | text | AI result (may be empty) |
| created_at | timestamp | Creation date |
| updated_at | timestamp | Modification date (optional) |

### RLS (Required)

- Allow select/insert/delete only when `posts.user_id == auth.uid()`

## P1-7. API/Server Operations

- `POST /posts` Create
- `GET /posts` List
- `GET /posts/:id` Detail
- `DELETE /posts/:id` Delete
- `POST /posts/:id/ai` Generate AI result and save to `ai_output`
    - Use Edge Function or server action

## P1-8. Acceptance Criteria

- After successful Google login, only own data is visible (no access to other users' data)
- Post creation → reflected in list → can enter detail view
- When AI generation button is clicked, results are displayed on screen and saved to DB
- After deletion, it disappears from list/detail
- No "send/schedule/email connect" actions exist anywhere in product/DB/API

## P1-9. 3-Day Implementation Proposal (Realistic Milestones)

- Day 1: Auth + RLS + posts CRUD (create/list/detail/delete) + v0 UI
- Day 2: AI Edge Function (1 type of summary) + Detail integration + save + exceptions (loading/error)
- Day 3: UX refinement (toast/empty state/delete dialog) + fixed text (no sending) + testing/bug fixes

---

# Phase 2: Enhancement (After Class, Based on Existing PRD)

## P2-1. Goals

Gradually add the core differentiators from the existing PRD ("non-ghostwriting + privacy + coaching + guardrails + adaptive templates") to complete **wewrite's identity**.

## P2-2. Feature Enhancement Specification (Migration by Existing PRD Items)

### 1) Explicit Non-Ghostwriting Structure (Enhanced)

- Enhanced fixed labels/watermarks throughout UI:
    - Force "Editable Draft" naming
    - "wewrite does not send emails on your behalf." always visible
- Continued system constraints:
    - ❌ Send / Schedule / Connect Email
    - ✅ Copy / Export / Edit

### 2) Privacy-Centered Input Design

- 2 input modes:
    1. **Bullet point mode (default)**: Purpose/facts/constraints
    2. Minimal text paste
- **Sensitive information detection and user choice handling**
    - Detection: Name/student ID/grades/identifying information
    - Handling: Remove / token substitution / proceed as-is
- Enhanced storage policy:
    - Default stateless orientation
    - Storage is opt-in (explicitly persisted)

### 3) Lightweight Coaching Layer

- **Maximum 2 coaching notes** per draft
- Toggle/hide (dismissed)
- Focus on "why it's appropriate" explanations (no lecturing)

### 4) Politeness & Risk Guardrails

- Detection types:
    - Blame/deflection/hostile expressions/excessive demands
- Handling:
    - Without judgment/lecturing
    - Neutral explanation + 1 alternative sentence suggestion

### 5) Adaptive Context Templates

- Selection:
    - Recipient type (professor/employer/administrative)
    - Purpose (question/meeting/deadline extension/follow-up)
- Dynamic required fields (generation impossible if missing):
    - Course name/section, date/deadline, explicit request, etc.

### 6) Data Model Extension (Restore/Refine Existing PRD Tables)

- `drafts` (recipient_type, purpose, subject, body, persisted)
- `input_blocks` (purpose/facts/constraints)
- `coaching_notes` (dismissed)
- `risk_flags` (category, original_text, suggestion)

### 7) UX/Feature Enhancement Options

- Copy / Export (text, PDF, etc.)
- Version control (draft history, diff)
- Template recommendations (situational presets)
- User settings (tone, length, politeness level)

## P2-3. Phase 2 Acceptance Criteria (Examples)

- In bullet-based input, generation is impossible if required fields are missing
- When sensitive information is detected, a confirmation modal appears before generation and users can choose handling
- Maximum 2 coaching notes per draft generated and dismissed state saved
- Risk flags identify specific sentences and provide alternative sentences
- Drafts with persisted=false are automatically discarded upon session end/according to policy (policy documented)

---

# Phase 1 ↔ Phase 2 Feature Separation Summary

## Phase 1 (3 days) ✅

- Google Social Login
- Posts (Create/List/Detail/Delete)
- Simple AI response (1 type of summary/recommendation) generation + save
- v0.dev standard UI components

## Phase 2 (Enhancement) ✅

- Enhanced non-ghostwriting structure (watermark/naming/constraint enhancement)
- Privacy input modes (bullet/minimal text) + sensitive information detection/substitution
- Coaching notes (max 2)
- Politeness/risk guardrails (flags + alternative sentences)
- Adaptive context templates (required field validation)
- Data model extension (drafts/input_blocks/coaching_notes/risk_flags)
- Additional features like export/versioning