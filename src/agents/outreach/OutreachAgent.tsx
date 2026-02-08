"use client";

import { useState } from "react";
import { useContextStore } from "@/store/contextStore";
import type { OutreachTone } from "./prompt";

export default function OutreachAgent() {
  const {
    resume,
    targetCompanies,
    setOutput,
    setIsGenerating,
    isGenerating,
    addTokens,
    getProfileContext,
    getLlmConfigForRequest,
    canUseAI,
  } = useContextStore();

  const [tone, setTone] = useState<OutreachTone>("friendly");
  const [roleType, setRoleType] = useState("");
  const [error, setError] = useState<string | null>(null);

  const hasInputs = targetCompanies.trim().length > 0;
  const aiReady = canUseAI();

  const handleGenerate = async () => {
    if (!hasInputs || !aiReady) return;

    setIsGenerating(true);
    setError(null);

    try {
      // Extract highlights from resume
      const resumeHighlights = resume
        ? resume.substring(0, 500)
        : "Experienced professional";

      const response = await fetch("/api/agents/outreach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetCompanies,
          resumeHighlights,
          roleType: roleType || "Software Engineering",
          tone,
          profileContext: getProfileContext(),
          llmConfig: getLlmConfigForRequest(),
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to generate");
      }

      const data = await response.json();

      setOutput("outreach", {
        agentType: "outreach",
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
        <div className="w-10 h-10 rounded-lg bg-purple-600/20 flex items-center justify-center">
          <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">Cold Outreach Agent</h2>
          <p className="text-sm text-gray-400">Craft personalized outreach messages</p>
        </div>
      </div>

      {/* Agent Description Card */}
      <div className="bg-purple-950/30 border border-purple-800/30 rounded-xl p-4">
        <h3 className="text-sm font-medium text-purple-300 mb-2">What this agent produces:</h3>
        <div className="grid grid-cols-2 gap-2">
          {[
            "5 Personalized Cold Emails",
            "Outreach Connection Message",
            "Recruiter Follow-up Email",
            "Referral Request Template",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-sm text-gray-300">
              <svg className="w-4 h-4 text-purple-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Tone Selector */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-gray-300">Message Tone</h3>
        <div className="flex gap-2">
          {(["formal", "friendly", "assertive"] as OutreachTone[]).map((t) => (
            <button
              key={t}
              onClick={() => setTone(t)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                tone === t
                  ? "bg-purple-600 text-white shadow-lg shadow-purple-600/20"
                  : "bg-gray-800 text-gray-400 hover:bg-gray-700"
              }`}
            >
              {t === "formal" && "🎩 "}
              {t === "friendly" && "😊 "}
              {t === "assertive" && "💪 "}
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Role Type Input */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-300">Role Type</label>
        <input
          type="text"
          value={roleType}
          onChange={(e) => setRoleType(e.target.value)}
          placeholder="e.g., Software Engineering, Product Management..."
          className="w-full bg-gray-800/50 border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all"
        />
      </div>

      {/* Input Status */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-gray-300">Required Inputs</h3>
        <div className="flex gap-3">
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
            targetCompanies ? "bg-green-900/30 text-green-400 border border-green-800/30" : "bg-gray-800 text-gray-500 border border-gray-700"
          }`}>
            <div className={`w-2 h-2 rounded-full ${targetCompanies ? "bg-green-400" : "bg-gray-600"}`} />
            Target Companies
          </div>
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
            resume ? "bg-green-900/30 text-green-400 border border-green-800/30" : "bg-yellow-900/30 text-yellow-400 border border-yellow-800/30"
          }`}>
            <div className={`w-2 h-2 rounded-full ${resume ? "bg-green-400" : "bg-yellow-400"}`} />
            Resume {!resume && "(optional)"}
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
            ? "bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-600/20 hover:shadow-purple-500/30"
            : "bg-gray-800 text-gray-500 cursor-not-allowed"
        }`}
      >
        {isGenerating ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Crafting Outreach...
          </span>
        ) : hasInputs ? (
          "📧 Generate Outreach Templates"
        ) : (
          "Add Target Companies in Context Panel"
        )}
      </button>

      {!hasInputs && (
        <p className="text-xs text-gray-500 text-center">
          ← Add target companies in the Context Panel
        </p>
      )}
    </div>
  );
}
