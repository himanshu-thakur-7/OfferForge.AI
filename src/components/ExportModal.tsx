"use client";

interface ExportModalProps {
  onClose: () => void;
}

export default function ExportModal({ onClose }: ExportModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative z-10 bg-gray-900 border border-gray-700 rounded-2xl p-8 max-w-sm mx-auto text-center shadow-2xl shadow-black/50 animate-[fadeSlideIn_0.3s_ease-out]">
        {/* Success Icon */}
        <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h3 className="text-lg font-bold text-white mb-2">Export Successful!</h3>
        <p className="text-sm text-gray-400 mb-6">
          Your PDF has been downloaded. Check your downloads folder.
        </p>

        <button
          onClick={onClose}
          className="w-full py-3 px-6 rounded-xl font-semibold text-sm bg-gray-800 hover:bg-gray-700 text-white transition-all"
        >
          Done
        </button>
      </div>
    </div>
  );
}
