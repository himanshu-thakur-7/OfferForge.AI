"use client";

import { useState } from "react";
import { useContextStore } from "@/store/contextStore";

export default function ResumeTailorAgent() {
  const {
    resume,
    jobDescription,
    setOutput,
    setIsGenerating,
    isGenerating,
    addTokens,
    getProfileContext,
    getLlmConfigForRequest,
    canUseAI,
  } = useContextStore();

  const [error, setError] = useState<string | null>(null);

  const hasInputs = resume.trim().length > 0 && jobDescription.trim().length > 0;
  const aiReady = canUseAI();

  const handleGenerate = async () => {
    if (!hasInputs || !aiReady) return;

    setIsGenerating(true);
    setError(null);

    try {
      const response = await fetch("/api/agents/resume-tailor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resume,
          jobDescription,
          profileContext: getProfileContext(),
          llmConfig: getLlmConfigForRequest(),
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to generate");
      }

      const data = await response.json();
      
      setOutput("resume-tailor", {
        agentType: "resume-tailor",
        agentName: data.agentName,
        content: data.content,
        timestamp: data.timestamp,
        isUnlocked: false,
      });

      addTokens(data.tokensUsed);
    } catch (err: unknown) {
      const error = err as Error;
      setError(error.message);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="tab-content-enter space-y-6">
      {/* Agent Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-blue-600/20 flex items-center justify-center">
          <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">Resume Tailor Agent</h2>
          <p className="text-sm text-gray-400">Optimize your resume for the target role</p>
        </div>
      </div>

      {/* Agent Description Card */}
      <div className="bg-blue-950/30 border border-blue-800/30 rounded-xl p-4">
        <h3 className="text-sm font-medium text-blue-300 mb-2">What this agent produces:</h3>
        <div className="grid grid-cols-2 gap-2">
          {[
            "Tailored Resume Rewrite",
            "ATS Keyword Optimization",
            "Skills Gap Analysis",
            "Bullet Improvement Suggestions",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-sm text-gray-300">
              <svg className="w-4 h-4 text-blue-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Input Status */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-gray-300">Required Inputs</h3>
        <div className="flex gap-3">
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
            resume ? "bg-green-900/30 text-green-400 border border-green-800/30" : "bg-gray-800 text-gray-500 border border-gray-700"
          }`}>
            <div className={`w-2 h-2 rounded-full ${resume ? "bg-green-400" : "bg-gray-600"}`} />
            Resume
          </div>
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
            jobDescription ? "bg-green-900/30 text-green-400 border border-green-800/30" : "bg-gray-800 text-gray-500 border border-gray-700"
          }`}>
            <div className={`w-2 h-2 rounded-full ${jobDescription ? "bg-green-400" : "bg-gray-600"}`} />
            Job Description
          </div>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-red-950/30 border border-red-800/30 rounded-xl p-4">
          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}

      {/* AI Key Warning */}
      {!aiReady && (
        <div className="bg-amber-950/30 border border-amber-800/30 rounded-xl p-4">
          <p className="text-sm text-amber-400">🔑 Add your LLM API key in the Settings panel, or upgrade to Premium to use our hosted AI.</p>
        </div>
      )}

      {/* Generate Button */}
      <button
        onClick={handleGenerate}
        disabled={!hasInputs || isGenerating || !aiReady}
        className={`w-full py-3 px-6 rounded-xl font-semibold text-sm transition-all duration-200 ${
          hasInputs && !isGenerating && aiReady
            ? "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20 hover:shadow-blue-500/30"
            : "bg-gray-800 text-gray-500 cursor-not-allowed"
        }`}
      >
        {isGenerating ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Analyzing Resume...
          </span>
        ) : hasInputs ? (
          "🚀 Generate Tailored Resume"
        ) : (
          "Fill in Resume & Job Description to Start"
        )}
      </button>

      {!hasInputs && (
        <p className="text-xs text-gray-500 text-center">
          ← Add your resume and job description in the Context Panel
        </p>
      )}
    </div>
  );
}
