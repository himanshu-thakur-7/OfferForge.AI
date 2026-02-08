"use client";

import { useState } from "react";
import { useContextStore, LLMProvider } from "@/store/contextStore";

const providers: { id: LLMProvider; name: string; icon: string; placeholder: string; color: string }[] = [
  { id: "openai", name: "OpenAI", icon: "🟢", placeholder: "sk-...", color: "emerald" },
  { id: "google", name: "Google Gemini", icon: "🔵", placeholder: "AIza...", color: "blue" },
  { id: "anthropic", name: "Anthropic", icon: "🟠", placeholder: "sk-ant-...", color: "orange" },
  { id: "xai", name: "xAI (Grok)", icon: "⚡", placeholder: "xai-...", color: "purple" },
];

export default function LLMSettings() {
  const { llmConfig, setLlmConfig, user } = useContextStore();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<LLMProvider>(
    llmConfig?.provider || "openai"
  );
  const [apiKey, setApiKey] = useState(llmConfig?.apiKey || "");
  const [showKey, setShowKey] = useState(false);

  const isPremium = user.plan === "premium";
  const hasOwnKey = !!(llmConfig && llmConfig.apiKey.trim());

  const handleSave = () => {
    if (apiKey.trim()) {
      setLlmConfig({ provider: selectedProvider, apiKey: apiKey.trim() });
    } else {
      setLlmConfig(null);
    }
  };

  const handleClear = () => {
    setApiKey("");
    setLlmConfig(null);
  };

  return (
    <div className="space-y-2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-xs font-medium text-gray-300 uppercase tracking-wider group"
      >
        <div className="flex items-center gap-2">
          <span>⚙️ AI Settings</span>
          {hasOwnKey && (
            <span className="px-1.5 py-0.5 rounded-full bg-green-500/10 text-green-400 text-[10px] border border-green-500/20">
              ✓ Key Set
            </span>
          )}
          {isPremium && !hasOwnKey && (
            <span className="px-1.5 py-0.5 rounded-full bg-purple-500/10 text-purple-400 text-[10px] border border-purple-500/20">
              Premium AI
            </span>
          )}
        </div>
        <svg
          className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="space-y-3 animate-[fadeSlideIn_0.2s_ease-out]">
          {/* Info Banner */}
          <div className="bg-blue-950/30 border border-blue-800/20 rounded-lg p-3">
            <p className="text-[11px] text-blue-300 leading-relaxed">
              {isPremium ? (
                <>
                  ✨ <strong>Premium:</strong> You can use our hosted AI for free, or bring your own API key for a{" "}
                  <span className="text-green-400 font-semibold">20% billing discount</span>.
                </>
              ) : (
                <>
                  🔑 Add your own LLM API key to use AI features. Supports OpenAI, Google Gemini, Anthropic Claude, and xAI Grok.
                  Or <a href="/pricing" className="text-blue-400 underline">upgrade to Premium</a> to use our hosted AI.
                </>
              )}
            </p>
          </div>

          {/* Provider Selector */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">
              LLM Provider
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {providers.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedProvider(p.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                    selectedProvider === p.id
                      ? "bg-blue-600/20 text-blue-300 border border-blue-500/30"
                      : "bg-gray-800/50 text-gray-400 border border-gray-700/50 hover:bg-gray-800"
                  }`}
                >
                  <span>{p.icon}</span>
                  <span>{p.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* API Key Input */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">
              API Key
            </label>
            <div className="relative">
              <input
                type={showKey ? "text" : "password"}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder={providers.find((p) => p.id === selectedProvider)?.placeholder}
                className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-2 pr-16 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all font-mono"
              />
              <button
                onClick={() => setShowKey(!showKey)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-gray-500 hover:text-gray-300 transition-colors"
              >
                {showKey ? "Hide" : "Show"}
              </button>
            </div>
            <p className="text-[10px] text-gray-600">
              Your key is sent directly to the provider — never stored on our servers.
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={!apiKey.trim()}
              className="flex-1 py-2 rounded-lg text-xs font-medium bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 border border-blue-600/30 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {hasOwnKey ? "Update Key" : "Save Key"}
            </button>
            {hasOwnKey && (
              <button
                onClick={handleClear}
                className="px-4 py-2 rounded-lg text-xs font-medium bg-red-600/10 text-red-400 hover:bg-red-600/20 border border-red-600/20 transition-all"
              >
                Remove
              </button>
            )}
          </div>

          {/* Status */}
          {hasOwnKey && (
            <div className="bg-green-950/30 border border-green-800/20 rounded-lg p-2.5 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-[11px] text-green-400">
                Using {providers.find((p) => p.id === llmConfig?.provider)?.name} — AI features active
              </span>
            </div>
          )}

          {isPremium && !hasOwnKey && (
            <div className="bg-purple-950/30 border border-purple-800/20 rounded-lg p-2.5 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
              <span className="text-[11px] text-purple-400">
                Using OfferForge.AI hosted OpenAI — AI features active
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
