import { NextRequest, NextResponse } from "next/server";
import { generateText, estimateTokens, LLMRequestConfig } from "@/lib/llm";
import { buildInterviewPrepPrompt } from "@/agents/interview-prep/prompt";

export async function POST(req: NextRequest) {
  try {
    const { jobDescription, yearsOfExperience, llmConfig } = await req.json();

    if (!jobDescription) {
      return NextResponse.json(
        { error: "Job description is required." },
        { status: 400 }
      );
    }

    const prompt = buildInterviewPrepPrompt(
      jobDescription,
      yearsOfExperience || "3"
    );

    const result = await generateText(
      prompt,
      "You are a senior interview coach with experience preparing candidates for FAANG, startups, and enterprise companies. Be thorough, structured, and practical.",
      llmConfig as LLMRequestConfig | null
    );

    const tokensUsed = estimateTokens(prompt) + estimateTokens(result);

    return NextResponse.json({
      content: result,
      tokensUsed,
      agentName: "Interview Prep",
      timestamp: new Date().toISOString(),
    });
  } catch (error: unknown) {
    const err = error as Error;
    console.error("Interview Prep API Error:", err.message);
    return NextResponse.json(
      { error: err.message || "Failed to generate interview prep." },
      { status: 500 }
    );
  }
}
