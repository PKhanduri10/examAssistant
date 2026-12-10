/**
responsibility:
1. Student ki request receive karna.
2. LLM ko request samjhana.
3. Required agents aur execution sequence identify karna.
4. Structured OrchestrationPlan return karna.
**/

import type { ILLMProvider } from "../../services/llm/llmProvider.interface.js";

import type {
  OrchestrationPlan,
  OrchestrationIntent
} from "./orchestratorPlan.types.js";

const validIntents: OrchestrationIntent[] = [
  "historical_question_search",
  "trend_analysis",
  "weightage_analysis",
  "mock_test_generation",
  "answer_evaluation"
];

const validAgents = [
  "paperAnalysis",
  "questionBank",
  "mockTest",
  "evaluation"
] as const;

export class OrchestratorPlanner {

  constructor(
    private readonly llmProvider: ILLMProvider
  ) {}

  async createPlan(
    userRequest: string
  ): Promise<OrchestrationPlan> {

    const messages = [
      {
        role: "system" as const,
        content: `
You are an AI Orchestrator for a CBSE Class 10 Exam Assistant.

Understand the student's request and create an execution plan.

Available agents:

1. paperAnalysis:
   Historical questions, repeated topics and weightage analysis.

2. questionBank:
   Retrieve and select questions from the prepared question bank.

3. mockTest:
   Generate mock tests.

4. evaluation:
   Evaluate student answers.

Rules:
- Use only the agents required for the request.
- A normal mock test does not require paperAnalysis.
- A trend-based mock test requires paperAnalysis,
  questionBank and mockTest.
- Historical question searches require paperAnalysis.
- Answer evaluation requires evaluation.
- Do not invent agents.
- Return ONLY valid JSON.

Required JSON structure:

{
  "intent": "mock_test_generation",
  "description": "Short explanation",
  "steps": [
    {
      "stepId": "step1",
      "agentType": "mockTest",
      "instruction": "Generate a chapter-wise mock test",
      "dependsOn": []
    }
  ]
}
        `
      },
      {
        role: "user" as const,
        content: userRequest
      }
    ];

    const response =
      await this.llmProvider.generateResponse(messages);

    const cleanedResponse = response
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    const plan = JSON.parse(cleanedResponse);

    this.validatePlan(plan);

    return plan as OrchestrationPlan;
  }

  private validatePlan(plan: any): void {

    if (!validIntents.includes(plan.intent)) {
      throw new Error("Invalid orchestration intent");
    }

    if (!Array.isArray(plan.steps) || plan.steps.length === 0) {
      throw new Error("Execution plan has no steps");
    }

    const stepIds = new Set<string>();

    for (const step of plan.steps) {

      if (!step.stepId || stepIds.has(step.stepId)) {
        throw new Error("Invalid or duplicate step ID");
      }

      stepIds.add(step.stepId);

      if (!validAgents.includes(step.agentType)) {
        throw new Error(
          `Invalid agent type: ${step.agentType}`
        );
      }

      if (
        typeof step.instruction !== "string" ||
        !Array.isArray(step.dependsOn)
      ) {
        throw new Error("Invalid execution step structure");
      }
    }

    for (const step of plan.steps) {
      for (const dependency of step.dependsOn) {
        if (!stepIds.has(dependency) || dependency === step.stepId) {
          throw new Error(
            `Invalid dependency: ${dependency}`
          );
        }
      }
    }
  }
}