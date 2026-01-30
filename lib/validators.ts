/**
 * Zod Validators
 * 
 * 런타임 스키마 검증을 위한 Zod 스키마 정의
 */

import { z } from 'zod'

/**
 * Post 생성 스키마
 */
export const createPostSchema = z.object({
  title: z.string().max(200).optional(),
  content: z.string().min(1, 'Content is required').max(10000),
})

/**
 * Post 업데이트 스키마
 */
export const updatePostSchema = z.object({
  title: z.string().max(200).optional(),
  content: z.string().min(1).max(10000).optional(),
})

/**
 * AI 생성 모드 스키마
 */
export const aiModeSchema = z.enum(['summary', 'recommendation'])

/**
 * AI 생성 요청 스키마
 */
export const generateAISchema = z.object({
  postId: z.string().uuid(),
  content: z.string().min(1),
  mode: aiModeSchema,
})

export type CreatePostInput = z.infer<typeof createPostSchema>
export type UpdatePostInput = z.infer<typeof updatePostSchema>
export type AIMode = z.infer<typeof aiModeSchema>
export type GenerateAIInput = z.infer<typeof generateAISchema>
