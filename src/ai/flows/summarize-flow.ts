
'use server';
/**
 * @fileOverview 학생 관찰 기록을 요약하는 AI flow.
 *
 * - summarizeObservations - 관찰 기록을 받아 AI 요약을 반환하는 함수.
 * - SummarizeObservationsInput - summarizeObservations 함수의 입력 타입.
 * - SummarizeObservationsOutput - summarizeObservations 함수의 반환 타입.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const ObservationSchema = z.object({
  date: z.string().describe('관찰 날짜 (YYYY-MM-DD)'),
  notes: z.string().describe('관찰 내용'),
});

const SummarizeObservationsInputSchema = z.object({
  studentName: z.string().describe('학생 이름'),
  observations: z.array(ObservationSchema).describe('학생에 대한 관찰 기록 목록'),
});
export type SummarizeObservationsInput = z.infer<typeof SummarizeObservationsInputSchema>;

const SummarizeObservationsOutputSchema = z.object({
  summary: z.string().describe('관찰 기록에 대한 종합적인 요약 및 분석'),
});
export type SummarizeObservationsOutput = z.infer<typeof SummarizeObservationsOutputSchema>;

export async function summarizeObservations(
  input: SummarizeObservationsInput
): Promise<SummarizeObservationsOutput> {
  return summarizeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeObservationsPrompt',
  input: { schema: SummarizeObservationsInputSchema },
  output: { schema: SummarizeObservationsOutputSchema },
  prompt: `당신은 초등학교 학생들의 행동과 학습 태도를 분석하는 교육 전문가입니다.
학생 관찰 기록을 바탕으로 해당 학생에 대한 종합적인 요약을 작성해주세요.

학생 이름: {{{studentName}}}

다음은 날짜별 관찰 기록입니다:
{{#each observations}}
- {{this.date}}: {{this.notes}}
{{/each}}

요약에는 다음 내용을 포함해주세요:
1.  **전반적인 경향**: 학생의 행동, 학습 태도, 친구 관계 등에서 나타나는 일관된 패턴이나 경향성을 분석해주세요.
2.  **긍정적인 점**: 칭찬할 만한 구체적인 행동이나 태도를 언급해주세요.
3.  **개선 또는 지원이 필요한 점**: 추가적인 관심이나 지도가 필요해 보이는 부분을 구체적인 근거와 함께 제시해주세요.

결과는 다른 설명 없이 요약 내용만 간결하게 한두 문단으로 작성해주세요.
`,
});

const summarizeFlow = ai.defineFlow(
  {
    name: 'summarizeFlow',
    inputSchema: SummarizeObservationsInputSchema,
    outputSchema: SummarizeObservationsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
