import { GenerateAiResponse } from "@/src/modules/ai/application/use-cases/GenerateAiResponse";
import { MockAiProvider } from "@/src/modules/ai/infrastructure/providers/MockAiProvider";
import { NextResponse } from "next/server";


export async function POST(req: Request) {
  const { prompt } = await req.json();

  const useCase = new GenerateAiResponse(
    new MockAiProvider()
  );

  const result = await useCase.execute(prompt);

  return NextResponse.json(result);
}