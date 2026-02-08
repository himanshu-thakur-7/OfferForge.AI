"use client";

import { useContextStore } from "@/store/contextStore";

export default function TokenIndicator() {
  const { tokensUsed } = useContextStore();

  // Mocked token limit
  const tokenLimit = 50000;
  const percentage = Math.min((tokensUsed / tokenLimit) * 100, 100);

  const getColor = () => {
    if (percentage > 80) return "text-red-400 bg-red-500";
    if (percentage > 50) return "text-amber-400 bg-amber-500";
    return "text-blue-400 bg-blue-500";
  };

  const colors = getColor();
  const [textColor, barColor] = colors.split(" ");

  return (
    <div className="flex items-center gap-3 px-4 py-2 bg-gray-800/50 rounded-lg">
      <svg className={`w-4 h-4 ${textColor}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between text-xs mb-1">
          <span className="text-gray-400">Tokens Used</span>
          <span className={textColor}>
            {tokensUsed.toLocaleString()} / {tokenLimit.toLocaleString()}
          </span>
        </div>
        <div className="w-full h-1.5 bg-gray-700 rounded-full overflow-hidden">
          <div
            className={`h-full ${barColor} rounded-full transition-all duration-500`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
}
