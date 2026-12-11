import { AgentRegistry } from "../agent.registry.js";
import { PaperAnalysisAgent } from "../paperAnalysis/paperAnalysis.agent.js";

import { OllamaProvider } from "../../services/llm/ollama.provider.js";

import { OrchestratorPlanner } from "./orchestratorPlanner.service.js";
import { OrchestratorAgent } from "./orchestrator.agent.js";

import type {
  AgentTask,
  AgentContext
} from "../../types/agent.types.js";

// 1. Create Registry
const registry = new AgentRegistry();

// 2. Register available agent
registry.register(new PaperAnalysisAgent());

// 3. Create LLM Provider
const llmProvider = new OllamaProvider();

// 4. Create Planner
const planner = new OrchestratorPlanner(llmProvider);

// 5. Create Orchestrator
const orchestrator = new OrchestratorAgent(
  registry,
  planner
);

// 6. Prepare student request
const task: AgentTask = {
  taskId: "test-001",
  agentType: "orchestrator",
  instruction: "Which questions appeared from Chapter 3 in previous years?",
  input: {
    chapter: "Chapter 3"
  }
};

// 7. Prepare context
const context: AgentContext = {
  sessionId: "session-001",
  subject: "Science",
  previousResults: []
};

// 8. Execute Orchestrator
const result = await orchestrator.execute(task, context);

console.log("\nFINAL ORCHESTRATOR RESULT:");
console.log(JSON.stringify(result, null, 2));