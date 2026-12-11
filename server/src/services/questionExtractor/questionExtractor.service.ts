export interface ExtractedOption {
  optionLabel: "A" | "B" | "C" | "D";
  optionText: string;
}

export interface ExtractedQuestion {
  questionNumber: string;
  questionText: string;
  options: ExtractedOption[];
  needsReview: boolean;
}

export class QuestionExtractorService {
  private isNoiseLine(line: string): boolean {
    return (
      /\bPage\s+\d+\s+of\s+\d+\b/i.test(line) ||
      /\bP\.T\.O\./i.test(line) ||
      /^SECTION\s+[A-E]\b/i.test(line) ||
      /^This section has \d+/i.test(line) ||
      /^Questions number \d+/i.test(line)
    );
  }

  private extractOptions(text: string): {
  questionText: string;
  options: ExtractedOption[];
} {
  const optionPattern =
    /(?:^|\s)(\(?[A-D]\)?[).:]|Cc|©|MD\))/gim;

  const matches = [...text.matchAll(optionPattern)];

  if (matches.length === 0) {
    return {
      questionText: text.trim(),
      options: []
    };
  }

  const firstMatch = matches[0];
  const questionText = text
    .slice(0, firstMatch.index ?? 0)
    .trim();

  const options: ExtractedOption[] = [];

  for (let i = 0; i < matches.length; i++) {
    const match = matches[i];
    const marker = match[1].trim();

    let label: "A" | "B" | "C" | "D";

    if (/^Cc$/i.test(marker) || marker === "©") {
      label = "C";
    } else if (/^MD\)$/i.test(marker)) {
      label = "D";
    } else {
      label = marker
        .replace(/[().:]/g, "")
        .toUpperCase() as "A" | "B" | "C" | "D";
    }

    const start =
      (match.index ?? 0) + match[0].length;

    const end =
      i + 1 < matches.length
        ? matches[i + 1].index ?? text.length
        : text.length;

    const optionText = text.slice(start, end).trim();

    if (optionText) {
      options.push({
        optionLabel: label,
        optionText
      });
    }
  }

  return {
    questionText,
    options
  };
}

  extractQuestions(
    fullText: string,
    expectedQuestionCount = 38
  ): ExtractedQuestion[] {
    const lines = fullText.split(/\r?\n/);
    const questions: ExtractedQuestion[] = [];

    let currentQuestion: ExtractedQuestion | null = null;
    let expectedNumber = 1;

    for (const rawLine of lines) {
      const line = rawLine.trim();

      if (!line || this.isNoiseLine(line)) {
        continue;
      }

      const match = line.match(
        /^(\d{1,2})\s*[.,)]\s*(.*)$/
      );

      if (match) {
        const number = Number(match[1]);

        if (
          number === expectedNumber &&
          number <= expectedQuestionCount
        ) {
          currentQuestion = {
            questionNumber: String(number),
            questionText: match[2].trim(),
            options: [],
            needsReview: false
          };

          questions.push(currentQuestion);
          expectedNumber++;
          continue;
        }
      }

      if (currentQuestion) {
        currentQuestion.questionText +=
          (currentQuestion.questionText ? "\n" : "") +
          line;
      }
    }

    for (const question of questions) {
      const extracted = this.extractOptions(
        question.questionText
      );

      question.questionText = extracted.questionText;
      question.options = extracted.options;

      const labels = new Set(
        question.options.map((option) => option.optionLabel)
      );

      question.needsReview =
        labels.size !== 4 ||
        !["A", "B", "C", "D"].every(
          (label) => labels.has(label as "A" | "B" | "C" | "D")
        );
    }

    return questions;
  }
}

export const questionExtractorService =
  new QuestionExtractorService();