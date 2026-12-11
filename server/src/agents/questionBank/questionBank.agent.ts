import type { IAgent } from "../agent.interface.js";

import type {
  AgentTask,
  AgentResponse,
  AgentContext
} from "../../types/agent.types.js";

import type {
  QuestionRecord
} from "./questionBank.types.js";

import { QuestionBankService } from "./questionBank.service.js";

export class QuestionBankAgent implements IAgent {
  readonly agentType = "questionBank" as const;

  constructor(
    private readonly questionBankService: QuestionBankService
  ) {}

  async execute(
    task: AgentTask,
    context: AgentContext
  ): Promise<AgentResponse> {
    try {
      console.log("Question Bank Agent started");

      const input = task.input as {
        action?: string;
        chapter?: string;
        subject?: string;
        questions?: QuestionRecord[];
      };

      let result: unknown;

      switch (input.action) {
        case "add_questions": {
          await this.questionBankService.addQuestions(
            input.questions ?? []
          );

          result = {
            message: "Questions added successfully",
            totalQuestions:
              this.questionBankService.getAllQuestions().length
          };

          break;
        }

        case "get_by_chapter": {
          result = this.questionBankService.getQuestionsByChapter(
            input.chapter ?? "",
            input.subject
          );

          break;
        }

        case "get_by_subject": {
          result = this.questionBankService.getQuestionBank(
            input.subject ?? context.subject
          );

          break;
        }

        default:
          throw new Error("Unsupported Question Bank action");
      }

      return {
        taskId: task.taskId,
        agentType: this.agentType,
        status: "success",
        result
      };
    } catch (error) {
      return {
        taskId: task.taskId,
        agentType: this.agentType,
        status: "failed",
        result: null,
        error: error instanceof Error
          ? error.message
          : "Question Bank operation failed"
      };
    }
  }
}