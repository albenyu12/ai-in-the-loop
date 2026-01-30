/**
 * Post Domain Types
 * 
 * Post 도메인 관련 타입 정의
 */

import type { Database } from './database'

type PostsTable = Database['public']['Tables']['posts']
export type Post = PostsTable['Row']
export type PostInsert = PostsTable['Insert']
export type PostUpdate = PostsTable['Update']

/**
 * AI 생성 모드
 */
export type AIMode = 'summary' | 'recommendation'

/**
 * Post 생성 입력 데이터
 */
export interface CreatePostInput {
  title?: string
  content: string
}

/**
 * Post 업데이트 입력 데이터
 */
export interface UpdatePostInput {
  title?: string
  content?: string
}

/**
 * AI 생성 요청 데이터
 */
export interface GenerateAIInput {
  postId: string
  content: string
  mode: AIMode
}

/**
 * AI 생성 응답 데이터
 */
export interface GenerateAIOutput {
  ai_output: string
  ai_mode: AIMode
}
