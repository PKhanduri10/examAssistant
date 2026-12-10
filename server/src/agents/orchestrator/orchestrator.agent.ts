import type { IAgent } from "../agent.interface.js";
import type { AgentRegistry } from "../agent.registry.js";

import type {
  AgentTask,
  AgentResponse,
  AgentContext
} from "../../types/agent.types.js";

export class OrchestratorAgent implements IAgent {
  readonly agentType = "orchestrator" as const;

  constructor(
    private readonly registry: AgentRegistry
  ) {}

  async execute(
    task: AgentTask,
    context: AgentContext
  ): Promise<AgentResponse> {

    console.log("Orchestrator Agent started");

    // Step 1: Find the required agent
    const paperAnalysisAgent =
      this.registry.getAgent("paperAnalysis");

    // Step 2: Prepare a task for that agent
    const delegatedTask: AgentTask = {
      taskId: `${task.taskId}-paper-analysis`,
      agentType: "paperAnalysis",
      instruction: task.instruction,
      input: task.input
    };

    // Step 3: Execute the specialised agent
    const paperAnalysisResponse =
      await paperAnalysisAgent.execute(
        delegatedTask,
        context
      );

    // Step 4: Return the agent's result
    return {
      taskId: task.taskId,
      agentType: this.agentType,
      status: paperAnalysisResponse.status,
      result: {
        message: "Paper analysis delegation completed",
        agentResults: [paperAnalysisResponse]
      }
    };
  }
}