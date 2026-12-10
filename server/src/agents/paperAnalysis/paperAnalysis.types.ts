export interface PaperAnalysisInput {
  filePaths: string[];
  subject: string;
}

export interface AnalysedQuestion {
  questionText: string;
  subject: string;
  chapter: string;
  topic: string;
  marks: number | null;
  year: number | null;
}

export interface PaperAnalysisResult {
  subject: string;
  totalQuestions: number;
  questions: AnalysedQuestion[];
}