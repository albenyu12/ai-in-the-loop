/**
 * Post Detail Page
 * 
 * Post 상세 페이지 (인증 필요)
 */

import { requireAuth } from '@/lib/auth'
import { getPost } from '@/server/posts/actions'
import { PostDetail } from '@/components/domain/post/post-detail'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { PAGE_TITLES } from '@/lib/constants'
import { notFound } from 'next/navigation'

interface PostDetailPageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: PostDetailPageProps) {
  return {
    title: PAGE_TITLES.DETAIL,
  }
}

export default async function PostDetailPage({ params }: PostDetailPageProps) {
  await requireAuth()
  const { id } = await params
  const result = await getPost(id)

  if (!result.success || !result.data || !result.data.post) {
    notFound()
  }

  const post = result.data.post

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-6">
        <Link href="/dashboard">
          <Button variant="ghost">← Back to Dashboard</Button>
        </Link>
      </div>
      <PostDetail post={post} />
    </div>
  )
}
