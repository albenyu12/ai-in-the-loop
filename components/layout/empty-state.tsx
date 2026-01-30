/**
 * Empty State Component
 * 
 * 빈 상태 표시 컴포넌트 (예: 포스트가 없을 때)
 */

import Link from 'next/link'
import { Button } from '@/components/ui/button'

interface EmptyStateProps {
  title?: string
  description?: string
  actionLabel?: string
  actionHref?: string
}

export function EmptyState({
  title = 'No posts yet',
  description = 'Get started by creating your first post.',
  actionLabel = 'Create Post',
  actionHref = '/create',
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      {actionHref && (
        <Link href={actionHref} className="mt-4">
          <Button>{actionLabel}</Button>
        </Link>
      )}
    </div>
  )
}
