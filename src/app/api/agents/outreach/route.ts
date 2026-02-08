import { NextRequest, NextResponse } from "next/server";
import { generateText, estimateTokens, LLMRequestConfig } from "@/lib/llm";
import { buildOutreachPrompt, OutreachTone } from "@/agents/outreach/prompt";

export async function POST(req: NextRequest) {
  try {
    const { targetCompanies, resumeHighlights, roleType, tone, profileContext, llmConfig } = await req.json();

    if (!targetCompanies) {
      return NextResponse.json(
        { error: "Target companies are required." },
        { status: 400 }
      );
    }

    const prompt = buildOutreachPrompt(
      targetCompanies,
      resumeHighlights || "Experienced professional seeking new opportunities",
      roleType || "Software Engineering",
      (tone as OutreachTone) || "friendly",
      profileContext
    );

    const result = await generateText(
      prompt,
      "You are an expert networking strategist who crafts compelling outreach messages that get responses. Focus on personalization, value proposition, and clear calls to action.",
      llmConfig as LLMRequestConfig | null
    );

    const tokensUsed = estimateTokens(prompt) + estimateTokens(result);

    return NextResponse.json({
      content: result,
      tokensUsed,
      agentName: "Cold Outreach",
      timestamp: new Date().toISOString(),
    });
  } catch (error: unknown) {
    const err = error as Error;
    console.error("Outreach API Error:", err.message);
    return NextResponse.json(
      { error: err.message || "Failed to generate outreach templates." },
      { status: 500 }
    );
  }
}
