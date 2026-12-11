import type { AgentRegistry } from "../agent.registry.js";

import type {
  AgentTask,
  AgentResponse,
  AgentContext
} from "../../types/agent.types.js";

import type {
  OrchestrationPlan
} from "./orchestratorPlan.types.js";

export class OrchestratorExecutor {

  constructor(
    private readonly registry: AgentRegistry
  ) {}

  async executePlan(
    plan: OrchestrationPlan,
    originalTask: AgentTask,
    context: AgentContext
  ): Promise<AgentResponse[]> {

    const results: AgentResponse[] = [];
    const completedSteps = new Set<string>();

    for (const step of plan.steps) {

      // 1. Check whether all dependencies are completed
      const dependenciesCompleted =
        step.dependsOn.every(id => completedSteps.has(id));

      if (!dependenciesCompleted) {
        throw new Error(
          `Dependencies not completed for ${step.stepId}`
        );
      }

      // 2. Find the agent responsible for this step
      const agent = this.registry.getAgent(step.agentType);

      // 3. Prepare the delegated task
      const delegatedTask: AgentTask = {
        taskId: `${originalTask.taskId}-${step.stepId}`,
        agentType: step.agentType,
        instruction: step.instruction,

        // Pass original input directly to the agent
        input: originalTask.input
      };

      // 4. Prepare context with previous agent results
      const agentContext: AgentContext = {
        ...context,
        previousResults: [
          ...context.previousResults,
          ...results
        ]
      };

      // 5. Execute the agent
      const response = await agent.execute(
        delegatedTask,
        agentContext
      );

      // 6. Stop execution if an agent fails
      if (response.status !== "success") {
        throw new Error(
          `Agent execution failed: ${step.agentType}. ${
            response.error ?? "Unknown error"
          }`
        );
      }

      // 7. Save result and mark step as completed
      results.push(response);
      completedSteps.add(step.stepId);
    }

    return results;
  }
}