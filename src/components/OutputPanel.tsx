"use client";

import { useState } from "react";
import { useContextStore } from "@/store/contextStore";
import { exportToPDF, copyToClipboard } from "@/lib/pdf";
import LoadingSkeleton from "./LoadingSkeleton";
import PaywallOverlay from "./PaywallOverlay";
import ExportModal from "./ExportModal";

export default function OutputPanel() {
  const {
    activeAgent,
    outputs,
    isGenerating,
    unlockedAgents,
    resume,
    jobDescription,
  } = useContextStore();

  const [showExportModal, setShowExportModal] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [editedContent, setEditedContent] = useState<string | null>(null);

  const currentOutput = outputs[activeAgent];
  const isUnlocked = unlockedAgents.has(activeAgent);

  const displayContent = editedContent ?? currentOutput?.content ?? "";

  const handleCopy = async () => {
    if (!isUnlocked || !displayContent) return;
    await copyToClipboard(displayContent);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const handleExportPDF = async () => {
    if (!isUnlocked || !currentOutput) return;
    await exportToPDF({
      agentName: currentOutput.agentName,
      content: displayContent,
      resumeSummary: resume,
      jobDescription: jobDescription,
      timestamp: new Date(currentOutput.timestamp).toLocaleString(),
    });
    setShowExportModal(true);
  };

  const agentColors: Record<string, string> = {
    "resume-tailor": "blue",
    outreach: "purple",
    "interview-prep": "emerald",
    research: "amber",
  };

  const color = agentColors[activeAgent] || "blue";

  return (
    <div className="h-full flex flex-col bg-gray-900/30 border-l border-gray-800">
      {/* Panel Header */}
      <div className="p-4 border-b border-gray-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-lg bg-${color}-600/20 flex items-center justify-center`}>
              <svg className={`w-4 h-4 text-${color}-400`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h2 className="text-sm font-semibold text-white">Output</h2>
          </div>

          {currentOutput && isUnlocked && (
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-gray-800 text-gray-300 hover:bg-gray-700 transition-all flex items-center gap-1.5"
              >
                {copySuccess ? (
                  <>
                    <svg className="w-3.5 h-3.5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Copied!
                  </>
                ) : (
                  <>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Copy
                  </>
                )}
              </button>
              <button
                onClick={handleExportPDF}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium bg-${color}-600 text-white hover:bg-${color}-500 transition-all flex items-center gap-1.5 shadow-lg shadow-${color}-600/20`}
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Export PDF
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4">
        {isGenerating ? (
          <LoadingSkeleton />
        ) : currentOutput ? (
          <div className="relative">
            {/* Paywall Overlay */}
            {!isUnlocked && <PaywallOverlay agentType={activeAgent} />}

            {/* Output Content */}
            <div className={`${!isUnlocked ? "blur-paywall" : ""}`}>
              {isUnlocked ? (
                <textarea
                  value={displayContent}
                  onChange={(e) => setEditedContent(e.target.value)}
                  className="w-full min-h-[600px] bg-gray-800/30 border border-gray-700/50 rounded-xl p-4 text-sm text-gray-200 font-mono leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/30"
                />
              ) : (
                <div className="bg-gray-800/30 border border-gray-700/50 rounded-xl p-4">
                  <div className="prose prose-invert prose-sm max-w-none">
                    <pre className="whitespace-pre-wrap text-sm text-gray-300 font-mono leading-relaxed">
                      {currentOutput.content}
                    </pre>
                  </div>
                </div>
              )}
            </div>

            {/* Timestamp */}
            <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
              <span>Agent: {currentOutput.agentName}</span>
              <span>
                {new Date(currentOutput.timestamp).toLocaleString()}
              </span>
            </div>
          </div>
        ) : (
          /* Empty State */
          <div className="h-full flex items-center justify-center">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-gray-800/50 flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
              </div>
              <p className="text-sm text-gray-500">
                No output yet
              </p>
              <p className="text-xs text-gray-600">
                Run an agent to see results here
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Export Modal */}
      {showExportModal && (
        <ExportModal onClose={() => setShowExportModal(false)} />
      )}
    </div>
  );
}
