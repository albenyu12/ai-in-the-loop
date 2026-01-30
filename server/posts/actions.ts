/**
 * Post Server Actions
 * 
 * Post CRUD 작업을 위한 Server Actions
 */

'use server'

import { createClient } from '@/lib/supabase/server'
import { requireAuth } from '@/lib/auth'
import { createPostSchema, updatePostSchema } from '@/lib/validators'
import type { ActionResult, CreatePostResult, GetPostsResult, GetPostResult, DeletePostResult } from '@/types/api'
import type { CreatePostInput, UpdatePostInput } from '@/types/post'

/**
 * Post 목록 조회
 */
export async function getPosts(): Promise<ActionResult<GetPostsResult>> {
  try {
    await requireAuth()
    const supabase = await createClient()

    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      return { success: false, error: error.message }
    }

    return {
      success: true,
      data: { posts: data || [] },
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to fetch posts',
    }
  }
}

/**
 * Post 단일 조회
 */
export async function getPost(id: string): Promise<ActionResult<GetPostResult>> {
  try {
    await requireAuth()
    const supabase = await createClient()

    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      return { success: false, error: error.message }
    }

    return {
      success: true,
      data: { post: data },
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to fetch post',
    }
  }
}

/**
 * Post 생성
 */
export async function createPost(
  input: CreatePostInput
): Promise<ActionResult<CreatePostResult>> {
  try {
    const user = await requireAuth()
    const supabase = await createClient()

    // Validation
    const validated = createPostSchema.parse(input)

    const { data, error } = await supabase
      .from('posts')
      .insert({
        user_id: user.id,
        title: validated.title,
        content: validated.content,
      })
      .select()
      .single()

    if (error) {
      return { success: false, error: error.message }
    }

    return {
      success: true,
      data: { post: data },
    }
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      return {
        success: false,
        error: 'Invalid input data',
      }
    }
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to create post',
    }
  }
}

/**
 * Post 업데이트 (Phase 1에서는 선택사항)
 */
export async function updatePost(
  id: string,
  input: UpdatePostInput
): Promise<ActionResult<CreatePostResult>> {
  try {
    await requireAuth()
    const supabase = await createClient()

    // Validation
    const validated = updatePostSchema.parse(input)

    const { data, error } = await supabase
      .from('posts')
      .update(validated)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      return { success: false, error: error.message }
    }

    return {
      success: true,
      data: { post: data },
    }
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      return {
        success: false,
        error: 'Invalid input data',
      }
    }
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to update post',
    }
  }
}

/**
 * Post 삭제
 */
export async function deletePost(id: string): Promise<ActionResult<DeletePostResult>> {
  try {
    await requireAuth()
    const supabase = await createClient()

    const { error } = await supabase
      .from('posts')
      .delete()
      .eq('id', id)

    if (error) {
      return { success: false, error: error.message }
    }

    return {
      success: true,
      data: { success: true },
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to delete post',
    }
  }
}
