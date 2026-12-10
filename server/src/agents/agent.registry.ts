import type { AgentType } from "../types/agent.types.js";
import type { IAgent } from "./agent.interface.js";

export class AgentRegistry {
  private agents = new Map<AgentType, IAgent>();

  register(agent: IAgent): void {
    this.agents.set(agent.agentType, agent);
  }

  getAgent(agentType: AgentType): IAgent {
    const agent = this.agents.get(agentType);

    if (!agent) {
      throw new Error(`Agent not registered: ${agentType}`);
    }

    return agent;
  }

  getAvailableAgents(): AgentType[] {
    return Array.from(this.agents.keys());
  }
}