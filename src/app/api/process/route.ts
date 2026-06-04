import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

function extractJson(text: string): unknown {
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) throw new Error('JSON을 찾을 수 없어요');
  return JSON.parse(match[0]);
}

export async function POST(request: Request) {
  try {
    const { image, subject, count } = await request.json();

    if (!image || !subject || !count) {
      return NextResponse.json({ error: '필요한 정보가 누락되었습니다.' }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: 'OPENAI_API_KEY가 설정되지 않았습니다. .env.local 파일을 확인해주세요.' }, { status: 500 });
    }

    // Step 1: 이미지 분석
    const analysisRes = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: `당신은 대한민국 중학교 ${subject} 교육 전문가입니다. 반드시 순수 JSON만 응답하세요. 다른 텍스트, 마크다운 코드블록 없이 JSON 객체만 반환하세요.`,
        },
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: `이 ${subject} 문제 이미지를 분석해주세요. 순수 JSON으로만 응답하세요:
{"topic":"주제","unit":"단원명","concepts":["개념1","개념2","개념3"],"problemType":"문제유형","difficulty":"상/중/하","description":"문제내용요약","keyContent":"핵심내용"}`,
            },
            {
              type: 'image_url',
              image_url: { url: image, detail: 'high' },
            },
          ],
        },
      ],
      max_tokens: 800,
    });

    let analysis;
    try {
      analysis = extractJson(analysisRes.choices[0].message.content ?? '{}');
    } catch {
      analysis = {
        topic: '분석된 주제',
        unit: '해당 단원',
        concepts: ['핵심 개념'],
        problemType: '객관식',
        difficulty: '중',
        description: '문제를 분석했습니다.',
        keyContent: '핵심 내용',
      };
    }

    // Step 2: 문제 생성
    const a = analysis as Record<string, unknown>;
    const genRes = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: `당신은 대한민국 중학교 ${subject} 교육 전문가입니다. 반드시 순수 JSON만 응답하세요.`,
        },
        {
          role: 'user',
          content: `분석 내용:
주제: ${a.topic}
단원: ${a.unit}
핵심 개념: ${Array.isArray(a.concepts) ? (a.concepts as string[]).join(', ') : a.concepts}
핵심 내용: ${a.keyContent}

중학교 ${subject} 교육과정에 맞게 다음을 생성해주세요. 순수 JSON으로만 응답하세요:
{
  "conceptSummary": "단원 핵심 개념 요약 (개행 포함 상세하게)",
  "problems": [
    {"question":"문제내용","options":["① 보기1","② 보기2","③ 보기3","④ 보기4","⑤ 보기5"],"answer":1,"explanation":"해설"}
  ],
  "fillInBlanks": [
    {"sentence":"___은 ...이다.","answer":"정답","hint":"힌트"}
  ]
}
- problems는 정확히 ${count}개 (answer는 1~5 숫자)
- fillInBlanks는 정확히 10개
- 모든 내용은 중학교 수준으로 작성`,
        },
      ],
      max_tokens: 4000,
    });

    let generated;
    try {
      generated = extractJson(genRes.choices[0].message.content ?? '{}') as {
        conceptSummary: string;
        problems: unknown[];
        fillInBlanks: unknown[];
      };
    } catch {
      return NextResponse.json({ error: '문제 생성 중 오류가 발생했습니다. 다시 시도해주세요.' }, { status: 500 });
    }

    return NextResponse.json({
      analysis,
      conceptSummary: generated.conceptSummary,
      problems: generated.problems,
      fillInBlanks: generated.fillInBlanks,
    });
  } catch (err) {
    console.error('API Error:', err);
    const message = err instanceof Error ? err.message : '서버 오류';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
