import { AgentContext, AgentResponse, AgentTask } from "../types/agent.types.js";

export interface IAgent {
  readonly agentType: AgentTask["agentType"];

  execute(
    task: AgentTask,
    context: AgentContext
  ): Promise<AgentResponse>;
}