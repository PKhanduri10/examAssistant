import { OllamaProvider } from "./ollama.provider.js";

const ollama = new OllamaProvider();

const response = await ollama.generateResponse([
  {
    role: "user",
    content: "Explain what an AI agent is in two sentences."
  }
]);

console.log("OLLAMA RESPONSE:");
console.log(response);