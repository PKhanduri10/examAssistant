export type AgentType =
  | "orchestrator"
  | "paperAnalysis"
  | "questionBank"
  | "mockTest"
  | "evaluation";

export interface AgentTask {
  taskId: string;
  agentType: AgentType;
  instruction: string;
  input: unknown;
}
export interface AgentResponse {
  taskId: string;
  agentType: AgentType;
  status: "success" | "failed";
  result: unknown;
  error?: string;
}
export interface AgentContext {
  sessionId: string;
  subject: string;
  previousResults: AgentResponse[];
}