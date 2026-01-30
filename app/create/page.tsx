/**
 * Create Post Page
 * 
 * Post 생성 페이지 (인증 필요)
 */

import { requireAuth } from '@/lib/auth'
import { PostForm } from '@/components/domain/post/post-form'
import { PAGE_TITLES } from '@/lib/constants'

export const metadata = {
  title: PAGE_TITLES.CREATE,
}

export default async function CreatePage() {
  await requireAuth()

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Create New Post</h1>
      <PostForm />
    </div>
  )
}
