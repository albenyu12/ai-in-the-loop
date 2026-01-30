/**
 * Landing Page
 * 
 * Public route: 인증 불필요
 */

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { LoginButton } from '@/components/domain/auth/login-button'
import { getUser } from '@/lib/auth'
import { DISCLAIMER_TEXT, SERVICE_NAME, SERVICE_DESCRIPTION } from '@/lib/constants'

export default async function LandingPage() {
  const user = await getUser()

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            {SERVICE_NAME}
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            {SERVICE_DESCRIPTION}
          </p>
          <p className="max-w-md text-sm leading-6 text-yellow-600 dark:text-yellow-400 font-medium">
            {DISCLAIMER_TEXT}
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          {user ? (
            <Link href="/dashboard">
              <Button>Go to Dashboard</Button>
            </Link>
          ) : (
            <LoginButton />
          )}
        </div>
      </main>
    </div>
  )
}
