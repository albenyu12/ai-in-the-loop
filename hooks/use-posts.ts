/**
 * usePosts Hook
 * 
 * Post 데이터 fetching 훅
 * 
 * Note: Server Actions 우선 사용 원칙에 따라,
 * 대부분의 경우 Server Component에서 직접 getPosts() 사용 권장
 * 클라이언트 컴포넌트에서만 필요시 사용
 */

'use client'

import { useEffect, useState } from 'react'
import { getPosts } from '@/server/posts/actions'
import type { Post } from '@/types/post'

export function usePosts() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchPosts() {
      try {
        const result = await getPosts()
        if (result.success && result.data) {
          setPosts(result.data.posts)
        } else {
          setError(result.error || 'Failed to fetch posts')
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  return { posts, loading, error }
}
