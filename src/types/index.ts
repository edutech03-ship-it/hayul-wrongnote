export type Subject = '국어' | '영어' | '수학' | '과학' | '역사';

export interface Analysis {
  topic: string;
  unit: string;
  concepts: string[];
  problemType: string;
  difficulty: string;
  description: string;
  keyContent: string;
}

export interface Problem {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface FillInBlank {
  sentence: string;
  answer: string;
  hint?: string;
}

export interface ProcessResult {
  analysis: Analysis;
  conceptSummary: string;
  problems: Problem[];
  fillInBlanks: FillInBlank[];
}
