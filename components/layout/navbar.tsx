/**
 * Navbar Component
 * 
 * 전역 네비게이션 바
 */

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { getUser } from '@/lib/auth'
import { LoginButton } from '@/components/domain/auth/login-button'

export async function Navbar() {
  const user = await getUser()

  return (
    <nav className="border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold">
          wewrite
        </Link>
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <Link href="/dashboard">
                <Button variant="ghost">Dashboard</Button>
              </Link>
              <Link href="/create">
                <Button>Create Post</Button>
              </Link>
            </>
          ) : (
            <LoginButton />
          )}
        </div>
      </div>
    </nav>
  )
}
