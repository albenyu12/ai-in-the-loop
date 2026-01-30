/**
 * Post Form Component
 * 
 * Post 생성/수정 폼 컴포넌트
 */

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { createPost } from '@/server/posts/actions'
import type { CreatePostInput } from '@/types/post'

export function PostForm() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const input: CreatePostInput = {
        title: title || undefined,
        content,
      }
      const result = await createPost(input)
      if (result.success && result.data) {
        router.push(`/posts/${result.data.post.id}`)
      }
    } catch (error) {
      console.error('Create post error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="title" className="block text-sm font-medium mb-2">
          Title (optional)
        </label>
        <Input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter title..."
        />
      </div>
      <div>
        <label htmlFor="content" className="block text-sm font-medium mb-2">
          Content *
        </label>
        <Textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Enter your content..."
          required
          rows={10}
        />
      </div>
      <Button type="submit" disabled={isSubmitting || !content.trim()}>
        {isSubmitting ? 'Saving...' : 'Save'}
      </Button>
    </form>
  )
}
