export interface OrchestratorInput {
  userRequest: string;
  subject: string;
  sessionId: string;
}

export interface OrchestratorResult {
  status: "completed" | "failed";
  message: string;
  agentResults: unknown[];
}
