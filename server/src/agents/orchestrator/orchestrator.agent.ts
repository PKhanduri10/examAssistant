import type { IAgent } from "../agent.interface.js";
import type { AgentRegistry } from "../agent.registry.js";

import type {
  AgentTask,
  AgentResponse,
  AgentContext
} from "../../types/agent.types.js";

import type {
  OrchestrationPlan
} from "./orchestratorPlan.types.js";

import { OrchestratorPlanner } from "./orchestratorPlanner.service.js";
import { OrchestratorExecutor } from "./orchestratorExecutor.service.js";

export class OrchestratorAgent implements IAgent {

  readonly agentType = "orchestrator" as const;

  constructor(
    private readonly registry: AgentRegistry,
    private readonly planner: OrchestratorPlanner
  ) {}

  async execute(
    task: AgentTask,
    context: AgentContext
  ): Promise<AgentResponse> {

    console.log("Orchestrator Agent started");

    try {

      // Step 1: Ask LLM to create an execution plan
      const plan: OrchestrationPlan =
        await this.planner.createPlan(task.instruction);

      console.log("Generated Plan:", plan);

      // Step 2: Create Executor
      const executor = new OrchestratorExecutor(
        this.registry
      );

      // Step 3: Execute the plan
      const results = await executor.executePlan(
        plan,
        task,
        context
      );

      // Step 4: Return final results
      return {
        taskId: task.taskId,
        agentType: this.agentType,
        status: "success",
        result: {
          intent: plan.intent,
          description: plan.description,
          agentResults: results
        }
      };

    } catch (error) {

      return {
        taskId: task.taskId,
        agentType: this.agentType,
        status: "failed",
        result: null,
        error: error instanceof Error
          ? error.message
          : "Orchestration failed"
      };
    }
  }
}