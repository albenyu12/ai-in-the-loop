/**
 * Utility Functions
 * 
 * 공통 유틸리티 함수 (cn 등)
 */

import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * className 병합 유틸리티
 * shadcn/ui 표준
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
