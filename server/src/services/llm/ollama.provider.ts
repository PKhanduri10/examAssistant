import type {
  ILLMProvider,
  LLMMessage
} from "./llmProvider.interface.js";

export class OllamaProvider implements ILLMProvider {

  private readonly baseUrl = "http://localhost:11434";

  private readonly model = "qwen2.5-coder:7b";

  async generateResponse(
    messages: LLMMessage[]
  ): Promise<string> {

    const response = await fetch(
      `${this.baseUrl}/api/chat`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: this.model,
          messages,
          stream: false
        })
      }
    );

    if (!response.ok) {
      throw new Error(
        `Ollama request failed: ${response.status}`
      );
    }

    const data = await response.json();

    return data.message.content;
  }
}