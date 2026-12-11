import { processQuestionPaper } from "./services/pdfProcessor/pdfProcessor.service.js";

import {
  questionExtractorService
} from "./services/questionExtractor/questionExtractor.service.js";

async function test() {

  const filePath =
    "knowledge/questionPapers/Mathematics/30_2_1_Mathematics Std._cl.10.pdf";

  // Step 1: Process PDF
  const result = await processQuestionPaper(filePath);

  // Step 2: Extract questions
  const questions =
    questionExtractorService.extractQuestions(
      result.fullEnglishText
    );

  // Step 3: Display results
  console.log("\nQUESTION EXTRACTION SUMMARY");
  console.log("Total extracted questions:", questions.length);

  for (const question of questions) {
    console.log("\n-------------------------");
    console.log("Question:", question.questionNumber);
    console.log("Text:", question.questionText);
  }
}

test().catch(console.error);