/**
 * Constants
 * 
 * 하드 컨스트레인트 문구 및 라벨 중앙 관리
 */

/**
 * 하드 컨스트레인트: 고정 문구
 * 
 * PRD Phase 1 요구사항:
 * - Landing 페이지에 "wewrite does not send emails on your behalf." 고정 문구 노출
 */
export const DISCLAIMER_TEXT = 'wewrite does not send emails on your behalf.'

/**
 * 서비스 이름
 */
export const SERVICE_NAME = 'wewrite'

/**
 * 서비스 설명
 */
export const SERVICE_DESCRIPTION = 'Not "write for you" but "write with you"'

/**
 * AI 모드 옵션
 */
export const AI_MODES = {
  SUMMARY: 'summary',
  RECOMMENDATION: 'recommendation',
} as const

/**
 * AI 모드 라벨
 */
export const AI_MODE_LABELS: Record<string, string> = {
  summary: 'Summary',
  recommendation: 'Recommendation',
}

/**
 * 페이지 제목
 */
export const PAGE_TITLES = {
  LANDING: 'wewrite - Write with you',
  DASHBOARD: 'Dashboard - wewrite',
  CREATE: 'Create Post - wewrite',
  DETAIL: 'Post Detail - wewrite',
} as const
