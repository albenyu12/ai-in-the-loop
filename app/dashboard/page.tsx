/**
 * Dashboard Page
 * 
 * Post 목록 페이지 (인증 필요)
 */

import { requireAuth } from '@/lib/auth'
import { getPosts } from '@/server/posts/actions'
import { PostCard } from '@/components/domain/post/post-card'
import { EmptyState } from '@/components/layout/empty-state'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { PAGE_TITLES } from '@/lib/constants'

export const metadata = {
  title: PAGE_TITLES.DASHBOARD,
}

export default async function DashboardPage() {
  await requireAuth()
  const result = await getPosts()

  if (!result.success || !result.data) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-red-500">Failed to load posts</p>
      </div>
    )
  }

  const posts = result.data.posts

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">My Posts</h1>
        <Link href="/create">
          <Button>Create New Post</Button>
        </Link>
      </div>

      {posts.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}
