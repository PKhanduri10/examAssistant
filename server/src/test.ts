import { QuestionBankService } from "./agents/questionBank/questionBank.service.js";
import type { QuestionRecord } from "./agents/questionBank/questionBank.types.js";

async function testQuestionBankPersistence() {
  const service = new QuestionBankService();

  await service.initialize();

  const sampleQuestion: QuestionRecord = {
    questionId: "TEST-MATH-001",
    questionText: "What is the LCM of 12 and 18?",
    subject: "Mathematics",
    chapter: "Real Numbers",
    topic: "LCM",
    questionType: "mcq",
    marks: 1,
    year: 2025,
    source: {
      fileName: "test-paper.pdf",
      filePath: "knowledge/questionPapers/Mathematics/test-paper.pdf",
      pageNumber: null,
      questionNumber: "1"
    },
    options: ["36", "24", "18", "12"]
  };

  await service.addQuestions([sampleQuestion]);

  console.log("\nPERSISTENCE TEST");
  console.log(
    "Saved questions:",
    service.getAllQuestions().length
  );

  const reloadedService = new QuestionBankService();

  await reloadedService.initialize();

  console.log(
    "Reloaded questions:",
    reloadedService.getAllQuestions().length
  );

  console.log(
    "Test question found:",
    reloadedService.getAllQuestions().some(
      question => question.questionId === "TEST-MATH-001"
    )
  );
}

testQuestionBankPersistence().catch(console.error);