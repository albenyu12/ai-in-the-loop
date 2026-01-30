/**
 * AI Generation Server Actions
 * 
 * AI 응답 생성 로직 (summary/recommendation)
 */

'use server'

import { createClient } from '@/lib/supabase/server'
import { requireAuth } from '@/lib/auth'
import { generateAISchema } from '@/lib/validators'
import type { ActionResult, GenerateAIResult } from '@/types/api'
import type { GenerateAIInput } from '@/types/post'

/**
 * AI 응답 생성 및 저장
 * 
 * Phase 1: summary 또는 recommendation 중 1개만 구현
 * LLM Provider는 환경 변수로 설정 (예: OPENAI_API_KEY)
 */
export async function generateAI(
  input: GenerateAIInput
): Promise<ActionResult<GenerateAIResult>> {
  try {
    await requireAuth()
    const supabase = await createClient()

    // Validation
    const validated = generateAISchema.parse(input)

    // TODO: LLM Provider 연동
    // 예: OpenAI, Anthropic 등
    // 현재는 mock 응답 반환
    const aiOutput = await callLLM(validated.content, validated.mode)

    // DB에 저장
    const { data, error } = await supabase
      .from('posts')
      .update({
        ai_output: aiOutput,
        ai_mode: validated.mode,
      })
      .eq('id', validated.postId)
      .select()
      .single()

    if (error) {
      return { success: false, error: error.message }
    }

    return {
      success: true,
      data: {
        ai_output: data.ai_output!,
        ai_mode: data.ai_mode!,
      },
    }
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      return {
        success: false,
        error: 'Invalid input data',
      }
    }
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to generate AI response',
    }
  }
}

/**
 * LLM 호출 함수
 * 
 * Phase 1: Mock 구현
 * Phase 2: 실제 LLM Provider 연동
 */
async function callLLM(content: string, mode: 'summary' | 'recommendation'): Promise<string> {
  // TODO: 실제 LLM Provider 연동
  // 예: OpenAI API 호출
  // const response = await openai.chat.completions.create({...})
  
  // Mock 응답 (개발용)
  if (mode === 'summary') {
    return `Summary of your content: ${content.substring(0, 100)}...`
  } else {
    return `Recommendation based on your content: Consider revising the tone and structure.`
  }
}
