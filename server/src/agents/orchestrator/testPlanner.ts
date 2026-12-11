import { OllamaProvider } from "../../services/llm/ollama.provider.js";
import { OrchestratorPlanner } from "./orchestratorPlanner.service.js";

const provider = new OllamaProvider();

const planner = new OrchestratorPlanner(provider);

const requests = [
  "Create a mock test for Chapter 3.",
  "Find frequently repeated topics from Chapter 3 and create a mock test.",
  "Which questions appeared from Chapter 3 in previous years?"
];

for (const request of requests) {

  console.log("\nUSER REQUEST:", request);

  const plan = await planner.createPlan(request);

  console.log("GENERATED PLAN:");
  console.log(JSON.stringify(plan, null, 2));
}