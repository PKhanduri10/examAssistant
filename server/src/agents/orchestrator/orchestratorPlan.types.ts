import type { AgentType } from "../../types/agent.types.js";

export type OrchestrationIntent =
  | "historical_question_search"
  | "trend_analysis"
  | "weightage_analysis"
  | "mock_test_generation"
  | "answer_evaluation";

export interface OrchestrationStep {
  stepId: string;
  agentType: Exclude<AgentType, "orchestrator">;
  instruction: string;
  dependsOn: string[];
}

export interface OrchestrationPlan {
  intent: OrchestrationIntent;
  description: string;
  steps: OrchestrationStep[];
}