"use client";

import Link from "next/link";
import ContextPanel from "./ContextPanel";
import AgentTabs from "./AgentTabs";
import OutputPanel from "./OutputPanel";
import TokenIndicator from "./TokenIndicator";
import { useContextStore } from "@/store/contextStore";

export default function WorkspaceLayout() {
  const { user, logout } = useContextStore();

  return (
    <div className="h-screen flex flex-col bg-[#0a0a0f]">
      {/* Top Navigation */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-gray-800 bg-gray-900/50">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </div>
            <div>
              <h1 className="text-sm font-bold text-white">OfferForge.AI</h1>
              <p className="text-xs text-gray-500">AI-powered career toolkit</p>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <TokenIndicator />
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-gray-400">AI Ready</span>
          </div>

          {/* User Menu */}
          {user.isLoggedIn ? (
            <div className="flex items-center gap-3 pl-3 border-l border-gray-800">
              <div className="text-right">
                <p className="text-xs font-medium text-white">{user.name}</p>
                <p className="text-[10px] text-gray-500">
                  {user.plan === "free" ? "Free" : user.plan === "pro" ? "Pro" : "Premium"} Plan
                </p>
              </div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <button
                onClick={logout}
                className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 pl-3 border-l border-gray-800">
              <Link
                href="/login"
                className="px-3 py-1.5 text-xs font-medium text-gray-300 hover:text-white transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-600 text-white hover:bg-blue-500 transition-all"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* 3-Panel Layout */}
      <div className="flex-1 flex overflow-hidden">
        <div className="w-80 flex-shrink-0 overflow-hidden">
          <ContextPanel />
        </div>
        <div className="flex-1 border-x border-gray-800 overflow-hidden">
          <AgentTabs />
        </div>
        <div className="w-[480px] flex-shrink-0 overflow-hidden">
          <OutputPanel />
        </div>
      </div>
    </div>
  );
}
