export type QuestionType =
  | "mcq"
  | "short_answer"
  | "long_answer"
  | "case_based"
  | "assertion_reason"
  | "numerical"
  | "unknown";

export interface QuestionSource {
  fileName: string;
  filePath: string;
  pageNumber: number | null;
  questionNumber: string | null;
}

export interface QuestionRecord {
  questionId: string;

  questionText: string;

  subject: string;
  chapter: string;
  topic: string | null;

  questionType: QuestionType;

  marks: number | null;
  year: number | null;

  options?: string[];

  source: QuestionSource;
}

export interface QuestionBank {
  subject: string;
  totalQuestions: number;
  questions: QuestionRecord[];
}