import { AiResponse } from "../entities/AiResponse";

export interface AiProvider {
  generate(prompt: string): Promise<AiResponse>;
}