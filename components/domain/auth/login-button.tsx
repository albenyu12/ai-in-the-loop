/**
 * Login Button Component
 * 
 * Google 로그인 버튼
 */

'use client'

import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'

export function LoginButton() {
  const handleLogin = async () => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      })
      if (error) {
        console.error('Login error:', error)
      }
      // OAuth URL로 리다이렉트는 자동으로 처리됨
    } catch (error) {
      console.error('Login error:', error)
    }
  }

  return (
    <Button onClick={handleLogin}>
      Continue with Google
    </Button>
  )
}
