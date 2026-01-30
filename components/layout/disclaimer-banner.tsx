/**
 * Disclaimer Banner Component
 * 
 * 하드 컨스트레인트: "wewrite does not send emails on your behalf." 고정 문구
 */

import { DISCLAIMER_TEXT } from '@/lib/constants'

export function DisclaimerBanner() {
  return (
    <div className="bg-yellow-50 border-b border-yellow-200 py-2 px-4">
      <p className="text-sm text-center text-yellow-800">
        {DISCLAIMER_TEXT}
      </p>
    </div>
  )
}
