import { NextRequest, NextResponse } from "next/server";
import { generateText, estimateTokens, LLMRequestConfig } from "@/lib/llm";
import { buildResumeTailorPrompt } from "@/agents/resume-tailor/prompt";

export async function POST(req: NextRequest) {
  try {
    const { resume, jobDescription, profileContext, llmConfig } = await req.json();

    if (!resume || !jobDescription) {
      return NextResponse.json(
        { error: "Resume and job description are required." },
        { status: 400 }
      );
    }

    const prompt = buildResumeTailorPrompt(resume, jobDescription, profileContext);
    const result = await generateText(
      prompt,
      "You are a world-class resume writer and career strategist. You optimize resumes for ATS systems and human recruiters. Be specific, actionable, and data-driven.",
      llmConfig as LLMRequestConfig | null
    );

    const tokensUsed = estimateTokens(prompt) + estimateTokens(result);

    return NextResponse.json({
      content: result,
      tokensUsed,
      agentName: "Resume Tailor",
      timestamp: new Date().toISOString(),
    });
  } catch (error: unknown) {
    const err = error as Error;
    console.error("Resume Tailor API Error:", err.message);
    return NextResponse.json(
      { error: err.message || "Failed to generate resume analysis." },
      { status: 500 }
    );
  }
}
