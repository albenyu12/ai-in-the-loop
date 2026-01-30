/**
 * Supabase Database Types
 * 
 * 이 파일은 Supabase CLI로 자동 생성됩니다:
 * npx supabase gen types typescript --project-id <project-id> > types/database.ts
 * 
 * Phase 1 MVP 기준 수동 타입 정의 (자동 생성 전까지 사용)
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      posts: {
        Row: {
          id: string
          user_id: string
          title: string | null
          content: string
          ai_mode: string | null
          ai_output: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title?: string | null
          content: string
          ai_mode?: string | null
          ai_output?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string | null
          content?: string
          ai_mode?: string | null
          ai_output?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
