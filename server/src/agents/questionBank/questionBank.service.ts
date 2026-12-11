import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import type {
  QuestionRecord,
  QuestionBank
} from "./questionBank.types.js";

export class QuestionBankService {
  private questions: QuestionRecord[] = [];

  private readonly filePath = path.resolve(
    process.cwd(),
    "data",
    "questionBank.json"
  );

  async initialize(): Promise<void> {
    const directory = path.dirname(this.filePath);

    await mkdir(directory, { recursive: true });

    try {
      const fileContent = await readFile(
        this.filePath,
        "utf-8"
      );

      const parsedData = JSON.parse(fileContent);

      if (!Array.isArray(parsedData.questions)) {
        throw new Error(
          "Invalid Question Bank JSON structure."
        );
      }

      this.questions = parsedData.questions;

      console.log(
        `Question Bank loaded: ${this.questions.length} questions`
      );
    } catch (error) {
      if (
        error instanceof Error &&
        "code" in error &&
        error.code === "ENOENT"
      ) {
        await this.saveToFile();

        console.log("New Question Bank JSON created.");
        return;
      }

      throw error;
    }
  }

  private async saveToFile(): Promise<void> {
    const directory = path.dirname(this.filePath);

    await mkdir(directory, { recursive: true });

    const data = {
      totalQuestions: this.questions.length,
      questions: this.questions
    };

    await writeFile(
      this.filePath,
      JSON.stringify(data, null, 2),
      "utf-8"
    );
  }

  async addQuestions(
    newQuestions: QuestionRecord[]
  ): Promise<void> {
    const updatedQuestions = [...this.questions];

    for (const question of newQuestions) {
      const alreadyExists = updatedQuestions.some(
        existing =>
          existing.questionId === question.questionId
      );

      if (!alreadyExists) {
        updatedQuestions.push(question);
      }
    }

    this.questions = updatedQuestions;

    await this.saveToFile();

    console.log(
      `Question Bank saved: ${this.questions.length} questions`
    );
  }

  getAllQuestions(): QuestionRecord[] {
    return [...this.questions];
  }

  getQuestionsByChapter(
    chapter: string,
    subject?: string
  ): QuestionRecord[] {
    return this.questions.filter(question => {
      const chapterMatches =
        question.chapter.toLowerCase() === chapter.toLowerCase();

      const subjectMatches =
        !subject ||
        question.subject.toLowerCase() === subject.toLowerCase();

      return chapterMatches && subjectMatches;
    });
  }

  getQuestionBank(subject: string): QuestionBank {
    const questions = this.questions.filter(
      question =>
        question.subject.toLowerCase() === subject.toLowerCase()
    );

    return {
      subject,
      totalQuestions: questions.length,
      questions
    };
  }
} 