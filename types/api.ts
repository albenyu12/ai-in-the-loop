/**
 * API / Server Action 입출력 타입
 * 
 * Server Actions의 입력/출력 타입 정의
 */

import type { Post } from './post'

/**
 * Server Action 공통 응답 타입
 */
export interface ActionResult<T = unknown> {
  success: boolean
  data?: T
  error?: string
}

/**
 * Post 목록 조회 응답
 */
export interface GetPostsResult {
  posts: Post[]
}

/**
 * Post 단일 조회 응답
 */
export interface GetPostResult {
  post: Post | null
}

/**
 * Post 생성 응답
 */
export interface CreatePostResult {
  post: Post
}

/**
 * Post 삭제 응답
 */
export interface DeletePostResult {
  success: boolean
}

/**
 * AI 생성 응답
 */
export interface GenerateAIResult {
  ai_output: string
  ai_mode: string
}
