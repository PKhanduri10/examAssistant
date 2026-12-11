import { QuestionBankService } from "./questionBank.service.js";
import { QuestionBankAgent } from "./questionBank.agent.js";

import type {
  AgentTask,
  AgentContext
} from "../../types/agent.types.js";

import type {
  QuestionRecord
} from "./questionBank.types.js";

const service = new QuestionBankService();

const agent = new QuestionBankAgent(service);

const sampleQuestions: QuestionRecord[] = [
  {
    questionId: "Q001",
    questionText: "Sample question about chemical reactions?",
    subject: "Science",
    chapter: "Chapter 1",
    topic: "Chemical Reactions",
    questionType: "short_answer",
    marks: 3,
    year: 2024,
    source: {
      fileName: "sample-paper.pdf",
      filePath: "knowledge/questionPapers/sample-paper.pdf",
      pageNumber: 2,
      questionNumber: "Q5"
    }
  },
  {
    questionId: "Q002",
    questionText: "Sample question about balancing equations?",
    subject: "Science",
    chapter: "Chapter 1",
    topic: "Balancing Equations",
    questionType: "numerical",
    marks: 2,
    year: 2025,
    source: {
      fileName: "sample-paper-2025.pdf",
      filePath: "knowledge/questionPapers/sample-paper-2025.pdf",
      pageNumber: 3,
      questionNumber: "Q8"
    }
  }
];

const context: AgentContext = {
  sessionId: "test-session",
  subject: "Science",
  previousResults: []
};

const addTask: AgentTask = {
  taskId: "QB-001",
  agentType: "questionBank",
  instruction: "Add sample questions",
  input: {
    action: "add_questions",
    questions: sampleQuestions
  }
};

const addResult = await agent.execute(addTask, context);

console.log("ADD RESULT:", addResult);

const searchTask: AgentTask = {
  taskId: "QB-002",
  agentType: "questionBank",
  instruction: "Find Chapter 1 questions",
  input: {
    action: "get_by_chapter",
    chapter: "Chapter 1",
    subject: "Science"
  }
};

const searchResult = await agent.execute(searchTask, context);

console.log("\nSEARCH RESULT:");
console.log(JSON.stringify(searchResult, null, 2));