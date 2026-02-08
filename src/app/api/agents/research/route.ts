import { NextRequest, NextResponse } from "next/server";
import { generateText, estimateTokens, LLMRequestConfig } from "@/lib/llm";
import { buildJobSearchPrompt, buildTailorForJobPrompt } from "@/agents/research/prompt";

export async function POST(req: NextRequest) {
  try {
    const { action, resume, profileContext, targetCompanies, yearsOfExperience, jobPosting, llmConfig } =
      await req.json();

    if (action === "search") {
      if (!resume) {
        return NextResponse.json(
          { error: "Resume is required for job research." },
          { status: 400 }
        );
      }

      const prompt = buildJobSearchPrompt(
        resume,
        profileContext || "",
        targetCompanies || "",
        yearsOfExperience || "3"
      );

      const result = await generateText(
        prompt,
        "You are a career research agent that finds and matches job opportunities to candidate profiles. Generate realistic, specific job postings. Return ONLY valid JSON job blocks.",
        llmConfig as LLMRequestConfig | null
      );

      // Parse job postings from the response
      const jobBlocks: Array<{
        title: string;
        company: string;
        location: string;
        matchScore: number;
        description: string;
        url: string;
        whyMatch?: string;
      }> = [];

      const jsonRegex = /```(?:job|json)?\s*\n?([\s\S]*?)```/g;
      let match;
      while ((match = jsonRegex.exec(result)) !== null) {
        try {
          const parsed = JSON.parse(match[1].trim());
          jobBlocks.push(parsed);
        } catch {
          // Skip malformed blocks
        }
      }

      // Fallback: try to find JSON objects directly
      if (jobBlocks.length === 0) {
        const objRegex = /\{[^{}]*"title"[^{}]*"company"[^{}]*\}/g;
        let objMatch;
        while ((objMatch = objRegex.exec(result)) !== null) {
          try {
            const parsed = JSON.parse(objMatch[0]);
            if (parsed.title && parsed.company) {
              jobBlocks.push(parsed);
            }
          } catch {
            // Skip
          }
        }
      }

      const tokensUsed = estimateTokens(prompt) + estimateTokens(result);

      return NextResponse.json({
        jobs: jobBlocks.map((job, i) => ({
          id: `job-${Date.now()}-${i}`,
          title: job.title || "Untitled Position",
          company: job.company || "Unknown Company",
          location: job.location || "Remote",
          description: job.description || "",
          url: job.url || "#",
          matchScore: Math.min(99, Math.max(40, job.matchScore || 75)),
          whyMatch: job.whyMatch || "",
          status: "found" as const,
        })),
        rawContent: result,
        tokensUsed,
        timestamp: new Date().toISOString(),
      });
    }

    if (action === "tailor") {
      if (!resume || !jobPosting) {
        return NextResponse.json(
          { error: "Resume and job posting are required for tailoring." },
          { status: 400 }
        );
      }

      const prompt = buildTailorForJobPrompt(
        resume,
        profileContext || "",
        jobPosting
      );

      const result = await generateText(
        prompt,
        "You are an expert resume writer and cold outreach specialist. Create highly targeted, personalized content.",
        llmConfig as LLMRequestConfig | null
      );

      const tokensUsed = estimateTokens(prompt) + estimateTokens(result);

      return NextResponse.json({
        content: result,
        tokensUsed,
        timestamp: new Date().toISOString(),
      });
    }

    return NextResponse.json(
      { error: 'Invalid action. Use "search" or "tailor".' },
      { status: 400 }
    );
  } catch (error: unknown) {
    const err = error as Error;
    console.error("Research API Error:", err.message);
    return NextResponse.json(
      { error: err.message || "Failed to run research agent." },
      { status: 500 }
    );
  }
}
