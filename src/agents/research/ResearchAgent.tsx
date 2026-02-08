"use client";

import { useState } from "react";
import { useContextStore, JobPosting } from "@/store/contextStore";

export default function ResearchAgent() {
  const {
    resume,
    targetCompanies,
    yearsOfExperience,
    jobPostings,
    isResearching,
    setJobPostings,
    updateJobPosting,
    setIsResearching,
    setOutput,
    addTokens,
    user,
    getProfileContext,
    getLlmConfigForRequest,
    canUseAI,
  } = useContextStore();

  const [error, setError] = useState<string | null>(null);
  const [expandedJob, setExpandedJob] = useState<string | null>(null);
  const [tailoringId, setTailoringId] = useState<string | null>(null);

  const hasInputs = resume.trim().length > 0;
  const isPremium = user.plan === "premium" || user.plan === "pro";
  const aiReady = canUseAI();

  const handleSearch = async () => {
    if (!hasInputs) return;

    setIsResearching(true);
    setError(null);

    try {
      const profileContext = getProfileContext();
      const response = await fetch("/api/agents/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "search",
          resume,
          profileContext,
          targetCompanies,
          yearsOfExperience: yearsOfExperience || "3",
          llmConfig: getLlmConfigForRequest(),
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to search");
      }

      const data = await response.json();
      setJobPostings(data.jobs);
      addTokens(data.tokensUsed);

      // Also set as agent output
      setOutput("research", {
        agentType: "research",
        agentName: "Job Research",
        content: data.rawContent,
        timestamp: data.timestamp,
        isUnlocked: false,
      });
    } catch (err: unknown) {
      const e = err as Error;
      setError(e.message);
    } finally {
      setIsResearching(false);
    }
  };

  const handleTailor = async (job: JobPosting) => {
    setTailoringId(job.id);
    updateJobPosting(job.id, { status: "tailoring" });

    try {
      const profileContext = getProfileContext();
      const response = await fetch("/api/agents/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "tailor",
          resume,
          profileContext,
          jobPosting: {
            title: job.title,
            company: job.company,
            description: job.description,
          },
          llmConfig: getLlmConfigForRequest(),
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to tailor");
      }

      const data = await response.json();
      updateJobPosting(job.id, {
        status: "ready",
        tailoredResume: data.content,
      });
      addTokens(data.tokensUsed);
    } catch {
      updateJobPosting(job.id, { status: "found" });
    } finally {
      setTailoringId(null);
    }
  };

  const scoreColor = (score: number) => {
    if (score >= 85) return "text-green-400 bg-green-500/10 border-green-500/20";
    if (score >= 70) return "text-blue-400 bg-blue-500/10 border-blue-500/20";
    if (score >= 55) return "text-amber-400 bg-amber-500/10 border-amber-500/20";
    return "text-red-400 bg-red-500/10 border-red-500/20";
  };

  return (
    <div className="tab-content-enter space-y-6">
      {/* Agent Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-600/20 flex items-center justify-center">
          <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold text-white">Research Mode</h2>
            <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-400 border border-amber-500/30 uppercase tracking-wider">
              Premium
            </span>
          </div>
          <p className="text-sm text-gray-400">AI finds jobs, tailors your resume, writes outreach for each</p>
        </div>
      </div>

      {/* Premium Gate */}
      {!isPremium && (
        <div className="bg-gradient-to-br from-amber-950/40 to-orange-950/40 border border-amber-800/30 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-amber-300">Premium Feature</h3>
              <p className="text-xs text-gray-400 mt-1">
                Research Mode uses AI to search for matching jobs, tailor your resume for each, and generate personalized outreach — all automatically. Upgrade to Pro or Premium to unlock.
              </p>
              <a
                href="/pricing"
                className="inline-flex items-center gap-1.5 mt-3 px-4 py-2 rounded-lg text-xs font-semibold bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:from-amber-400 hover:to-orange-400 transition-all shadow-lg shadow-amber-500/20"
              >
                ⚡ Upgrade Now
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Feature Description */}
      <div className="bg-amber-950/20 border border-amber-800/20 rounded-xl p-4">
        <h3 className="text-sm font-medium text-amber-300 mb-2">What Research Mode does:</h3>
        <div className="grid grid-cols-1 gap-2">
          {[
            "🔍 Finds matching job postings based on your profile",
            "📄 Tailors your resume for each specific role",
            "📧 Generates personalized outreach for each company",
            "📊 Scores job-to-candidate match percentage",
            "🚀 Uses your GitHub & portfolio data for better matching",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-sm text-gray-300">
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Input Status */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-gray-300">Data Sources</h3>
        <div className="flex flex-wrap gap-2">
          {[
            { label: "Resume", filled: !!resume },
            { label: "Target Companies", filled: !!targetCompanies },
            { label: "GitHub", filled: !!useContextStore.getState().githubData },
            { label: "Portfolio", filled: useContextStore.getState().portfolioLinks.length > 0 },
          ].map((src) => (
            <div
              key={src.label}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
                src.filled
                  ? "bg-green-900/30 text-green-400 border border-green-800/30"
                  : "bg-gray-800 text-gray-500 border border-gray-700"
              }`}
            >
              <div className={`w-2 h-2 rounded-full ${src.filled ? "bg-green-400" : "bg-gray-600"}`} />
              {src.label}
            </div>
          ))}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-950/30 border border-red-800/30 rounded-xl p-4">
          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}

      {/* AI Key Warning */}
      {isPremium && !aiReady && (
        <div className="bg-amber-950/30 border border-amber-800/30 rounded-xl p-4">
          <p className="text-sm text-amber-400">🔑 Add your LLM API key in Settings, or upgrade to Premium to use our hosted AI for Research Mode.</p>
        </div>
      )}

      {/* Search Button */}
      <button
        onClick={handleSearch}
        disabled={!hasInputs || isResearching || !isPremium || !aiReady}
        className={`w-full py-3 px-6 rounded-xl font-semibold text-sm transition-all duration-200 ${
          hasInputs && !isResearching && isPremium && aiReady
            ? "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white shadow-lg shadow-amber-500/20"
            : "bg-gray-800 text-gray-500 cursor-not-allowed"
        }`}
      >
        {isResearching ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Searching & Analyzing Jobs...
          </span>
        ) : !isPremium ? (
          "🔒 Upgrade to Premium to Use Research Mode"
        ) : hasInputs ? (
          "🔍 Find & Tailor Jobs For Me"
        ) : (
          "Add Resume in Context Panel to Start"
        )}
      </button>

      {/* Job Results */}
      {jobPostings.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">
              Found {jobPostings.length} Matching Jobs
            </h3>
            <span className="text-xs text-gray-500">Click to expand</span>
          </div>

          {jobPostings.map((job) => (
            <div
              key={job.id}
              className="bg-gray-800/50 border border-gray-700/50 rounded-xl overflow-hidden transition-all hover:border-gray-600/50"
            >
              {/* Job Header */}
              <button
                onClick={() =>
                  setExpandedJob(expandedJob === job.id ? null : job.id)
                }
                className="w-full p-4 text-left flex items-start gap-3"
              >
                {/* Match Score */}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border text-lg font-bold ${scoreColor(job.matchScore)}`}
                >
                  {job.matchScore}
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-white truncate">
                    {job.title}
                  </h4>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {job.company} · {job.location}
                  </p>
                </div>

                {/* Status Badge */}
                <div className="flex-shrink-0">
                  {job.status === "found" && (
                    <span className="px-2 py-1 text-[10px] font-medium rounded-full bg-gray-700 text-gray-300">
                      Found
                    </span>
                  )}
                  {job.status === "tailoring" && (
                    <span className="px-2 py-1 text-[10px] font-medium rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 animate-pulse">
                      Tailoring...
                    </span>
                  )}
                  {job.status === "ready" && (
                    <span className="px-2 py-1 text-[10px] font-medium rounded-full bg-green-500/20 text-green-400 border border-green-500/30">
                      ✓ Ready
                    </span>
                  )}
                  {job.status === "applied" && (
                    <span className="px-2 py-1 text-[10px] font-medium rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30">
                      Applied
                    </span>
                  )}
                </div>

                <svg
                  className={`w-4 h-4 text-gray-500 transition-transform ${expandedJob === job.id ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Expanded Content */}
              {expandedJob === job.id && (
                <div className="px-4 pb-4 space-y-3 border-t border-gray-700/50">
                  <p className="text-xs text-gray-400 mt-3 leading-relaxed line-clamp-4">
                    {job.description}
                  </p>

                  <div className="flex items-center gap-2">
                    {/* Tailor Button */}
                    {job.status === "found" && (
                      <button
                        onClick={() => handleTailor(job)}
                        disabled={tailoringId !== null}
                        className="flex-1 py-2 px-4 rounded-lg text-xs font-semibold bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 border border-amber-500/30 transition-all disabled:opacity-50"
                      >
                        {tailoringId === job.id
                          ? "⏳ Tailoring..."
                          : "✨ Tailor Resume & Outreach"}
                      </button>
                    )}

                    {/* View Tailored Content */}
                    {job.status === "ready" && job.tailoredResume && (
                      <button
                        onClick={() => {
                          setOutput("research", {
                            agentType: "research",
                            agentName: `Research: ${job.title} @ ${job.company}`,
                            content: job.tailoredResume!,
                            timestamp: new Date().toISOString(),
                            isUnlocked: false,
                          });
                        }}
                        className="flex-1 py-2 px-4 rounded-lg text-xs font-semibold bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/30 transition-all"
                      >
                        📄 View Tailored Content
                      </button>
                    )}

                    {/* Apply Link */}
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-4 rounded-lg text-xs font-semibold bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 border border-blue-500/30 transition-all"
                    >
                      🔗 Apply
                    </a>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
