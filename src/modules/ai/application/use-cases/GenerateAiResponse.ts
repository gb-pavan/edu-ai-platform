import { AiProvider } from "../../domain/repositories/AiProvider";
import { AiResponse } from "../../domain/entities/AiResponse";

export class GenerateAiResponse {
  constructor(private readonly provider: AiProvider) {}

  async execute(prompt: string): Promise<AiResponse> {
    if (!prompt) {
      throw new Error("Prompt is required");
    }

    return this.provider.generate(prompt);
  }
}