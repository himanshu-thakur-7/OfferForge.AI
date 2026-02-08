export default function LoadingSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      {/* Header skeleton */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg skeleton-shimmer" />
        <div className="space-y-2 flex-1">
          <div className="h-4 w-48 rounded skeleton-shimmer" />
          <div className="h-3 w-32 rounded skeleton-shimmer" />
        </div>
      </div>

      {/* Content sections */}
      {[1, 2, 3, 4].map((section) => (
        <div key={section} className="space-y-3 pt-2">
          <div className="h-5 w-56 rounded skeleton-shimmer" />
          <div className="space-y-2">
            {Array.from({ length: 3 + Math.floor(Math.random() * 3) }).map((_, i) => (
              <div
                key={i}
                className="h-3 rounded skeleton-shimmer"
                style={{ width: `${65 + Math.floor(Math.random() * 35)}%` }}
              />
            ))}
          </div>
        </div>
      ))}

      {/* Status text */}
      <div className="flex items-center justify-center gap-2 pt-4">
        <svg className="animate-spin w-4 h-4 text-brand-400" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <span className="text-sm text-gray-400">AI is generating your output...</span>
      </div>
    </div>
  );
}
