"use client";

import { useState } from "react";
import { useContextStore } from "@/store/contextStore";

export default function InterviewPrepAgent() {
  const {
    jobDescription,
    yearsOfExperience,
    setOutput,
    setIsGenerating,
    isGenerating,
    addTokens,
    getLlmConfigForRequest,
    canUseAI,
  } = useContextStore();

  const [error, setError] = useState<string | null>(null);

  const hasInputs = jobDescription.trim().length > 0;
  const aiReady = canUseAI();

  const handleGenerate = async () => {
    if (!hasInputs || !aiReady) return;

    setIsGenerating(true);
    setError(null);

    try {
      const response = await fetch("/api/agents/interview-prep", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobDescription,
          yearsOfExperience: yearsOfExperience || "3",
          llmConfig: getLlmConfigForRequest(),
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to generate");
      }

      const data = await response.json();

      setOutput("interview-prep", {
        agentType: "interview-prep",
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
        <div className="w-10 h-10 rounded-lg bg-emerald-600/20 flex items-center justify-center">
          <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">Interview Prep Agent</h2>
          <p className="text-sm text-gray-400">Comprehensive interview preparation</p>
        </div>
      </div>

      {/* Agent Description Card */}
      <div className="bg-emerald-950/30 border border-emerald-800/30 rounded-xl p-4">
        <h3 className="text-sm font-medium text-emerald-300 mb-2">What this agent produces:</h3>
        <div className="grid grid-cols-2 gap-2">
          {[
            "Likely Interview Questions",
            "STAR-Format Answers",
            "Technical Topics to Revise",
            "30-Day Prep Plan",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-sm text-gray-300">
              <svg className="w-4 h-4 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
            jobDescription ? "bg-green-900/30 text-green-400 border border-green-800/30" : "bg-gray-800 text-gray-500 border border-gray-700"
          }`}>
            <div className={`w-2 h-2 rounded-full ${jobDescription ? "bg-green-400" : "bg-gray-600"}`} />
            Job Description
          </div>
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
            yearsOfExperience ? "bg-green-900/30 text-green-400 border border-green-800/30" : "bg-yellow-900/30 text-yellow-400 border border-yellow-800/30"
          }`}>
            <div className={`w-2 h-2 rounded-full ${yearsOfExperience ? "bg-green-400" : "bg-yellow-400"}`} />
            Experience {!yearsOfExperience && "(optional)"}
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
            ? "bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20 hover:shadow-emerald-500/30"
            : "bg-gray-800 text-gray-500 cursor-not-allowed"
        }`}
      >
        {isGenerating ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Preparing Interview Guide...
          </span>
        ) : hasInputs ? (
          "🎯 Generate Interview Prep"
        ) : (
          "Add Job Description in Context Panel"
        )}
      </button>

      {!hasInputs && (
        <p className="text-xs text-gray-500 text-center">
          ← Add a job description in the Context Panel
        </p>
      )}
    </div>
  );
}
