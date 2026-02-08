"use client";

import { useContextStore, AgentType } from "@/store/contextStore";
import ResumeTailorAgent from "@/agents/resume-tailor/ResumeTailorAgent";
import OutreachAgent from "@/agents/outreach/OutreachAgent";
import InterviewPrepAgent from "@/agents/interview-prep/InterviewPrepAgent";
import ResearchAgent from "@/agents/research/ResearchAgent";

const agents: { id: AgentType; label: string; icon: string; color: string; premium?: boolean }[] = [
  { id: "resume-tailor", label: "Resume Tailor", icon: "📄", color: "blue" },
  { id: "outreach", label: "Outreach", icon: "📧", color: "purple" },
  { id: "interview-prep", label: "Interview Prep", icon: "🎯", color: "emerald" },
  { id: "research", label: "Research", icon: "🔍", color: "amber", premium: true },
];

const colorMap: Record<string, string> = {
  blue: "border-blue-500 text-blue-400 bg-blue-950/30",
  purple: "border-purple-500 text-purple-400 bg-purple-950/30",
  emerald: "border-emerald-500 text-emerald-400 bg-emerald-950/30",
  amber: "border-amber-500 text-amber-400 bg-amber-950/30",
};

export default function AgentTabs() {
  const { activeAgent, setActiveAgent } = useContextStore();

  return (
    <div className="h-full flex flex-col">
      {/* Tabs */}
      <div className="flex border-b border-gray-800 bg-gray-900/30">
        {agents.map((agent) => (
          <button
            key={agent.id}
            onClick={() => setActiveAgent(agent.id)}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-all relative ${
              activeAgent === agent.id
                ? `${colorMap[agent.color]} border-b-2`
                : "text-gray-500 hover:text-gray-300 hover:bg-gray-800/30 border-b-2 border-transparent"
            }`}
          >
            <span className="flex items-center justify-center gap-2">
              <span>{agent.icon}</span>
              <span className="hidden lg:inline">{agent.label}</span>
              {agent.premium && (
                <span className="hidden lg:inline px-1.5 py-0.5 text-[8px] font-bold rounded bg-amber-500/20 text-amber-400 uppercase">
                  Pro
                </span>
              )}
            </span>
          </button>
        ))}
      </div>

      {/* Active Agent Content */}
      <div className="flex-1 overflow-y-auto p-5">
        {activeAgent === "resume-tailor" && <ResumeTailorAgent />}
        {activeAgent === "outreach" && <OutreachAgent />}
        {activeAgent === "interview-prep" && <InterviewPrepAgent />}
        {activeAgent === "research" && <ResearchAgent />}
      </div>
    </div>
  );
}
