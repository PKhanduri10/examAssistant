export interface LLMMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface ILLMProvider {
  generateResponse(
    messages: LLMMessage[]
  ): Promise<string>;
}