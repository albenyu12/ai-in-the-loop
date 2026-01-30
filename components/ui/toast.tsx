/**
 * Toast Component
 * 
 * Toast 알림 컴포넌트
 * TODO: shadcn/ui sonner 또는 react-hot-toast 연동
 */

'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

export interface ToastProps {
  message: string
  type?: 'success' | 'error' | 'info'
  duration?: number
}

// 간단한 Toast 구현 (개발용)
export function Toast({ message, type = 'info' }: ToastProps) {
  return (
    <div
      className={cn(
        'fixed bottom-4 right-4 z-50 rounded-md px-4 py-2 shadow-lg',
        {
          'bg-green-500 text-white': type === 'success',
          'bg-red-500 text-white': type === 'error',
          'bg-blue-500 text-white': type === 'info',
        }
      )}
    >
      {message}
    </div>
  )
}
