/**
 * Post Detail Component
 * 
 * Post 상세 페이지 컴포넌트
 */

'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { generateAI } from '@/server/ai/actions'
import { PostDeleteDialog } from './post-delete-dialog'
import type { Post } from '@/types/post'

interface PostDetailProps {
  post: Post
}

export function PostDetail({ post }: PostDetailProps) {
  const [aiOutput, setAiOutput] = useState(post.ai_output)
  const [isGenerating, setIsGenerating] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)

  const handleGenerateAI = async () => {
    setIsGenerating(true)
    try {
      const result = await generateAI({
        postId: post.id,
        content: post.content,
        mode: 'summary', // Phase 1: summary만 구현
      })
      if (result.success && result.data) {
        setAiOutput(result.data.ai_output)
      }
    } catch (error) {
      console.error('AI generation error:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>{post.title || 'Untitled'}</CardTitle>
            <Button
              variant="destructive"
              onClick={() => setShowDeleteDialog(true)}
            >
              Delete
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="whitespace-pre-wrap">{post.content}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>AI Analysis</CardTitle>
            {!aiOutput && (
              <Button
                onClick={handleGenerateAI}
                disabled={isGenerating}
              >
                {isGenerating ? 'Generating...' : 'Generate AI Response'}
              </Button>
            )}
          </div>
        </CardHeader>
        {aiOutput && (
          <CardContent>
            <div className="whitespace-pre-wrap">{aiOutput}</div>
          </CardContent>
        )}
      </Card>

      <PostDeleteDialog
        postId={post.id}
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
      />
    </div>
  )
}
