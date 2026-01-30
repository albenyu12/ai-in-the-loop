/**
 * Auth Helper Functions
 * 
 * 인증 및 세션 관련 헬퍼 함수
 */

import { createClient } from './supabase/server'
import { redirect } from 'next/navigation'

/**
 * 현재 사용자 세션 가져오기
 */
export async function getSession() {
  const supabase = await createClient()
  const {
    data: { session },
  } = await supabase.auth.getSession()
  return session
}

/**
 * 현재 사용자 정보 가져오기
 */
export async function getUser() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  return user
}

/**
 * 인증이 필요한 페이지에서 사용
 * 인증되지 않은 경우 로그인 페이지로 리다이렉트
 */
export async function requireAuth() {
  const user = await getUser()
  if (!user) {
    redirect('/')
  }
  return user
}

