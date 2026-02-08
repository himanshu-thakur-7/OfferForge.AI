"use client";

import { useContextStore, AgentType } from "@/store/contextStore";

const POLAR_EXPORT_PRODUCT_ID = process.env.NEXT_PUBLIC_POLAR_EXPORT_PRODUCT_ID || "";

const agentPricing: Record<AgentType, { name: string; price: string }> = {
  "resume-tailor": { name: "Resume Tailor Export", price: "$4.99" },
  outreach: { name: "Outreach Templates Export", price: "$3.99" },
  "interview-prep": { name: "Interview Prep Export", price: "$5.99" },
  research: { name: "Research Mode Export", price: "$9.99" },
};

interface PaywallOverlayProps {
  agentType: AgentType;
}

export default function PaywallOverlay({ agentType }: PaywallOverlayProps) {
  const { unlockAgent } = useContextStore();
  const pricing = agentPricing[agentType];

  const handleUnlock = () => {
    if (POLAR_EXPORT_PRODUCT_ID) {
      // Redirect to the checkout API route with the export product ID
      window.location.href = `/api/checkout?products=${POLAR_EXPORT_PRODUCT_ID}`;
    } else {
      // Dev mode: simulate unlock
      const confirmed = window.confirm(
        `⚡ Polar.sh export product not configured.\n\nProduct: ${pricing.name}\nPrice: ${pricing.price}\n\nClick OK to simulate successful payment (dev mode).`
      );
      if (confirmed) {
        unlockAgent(agentType);
      }
    }
  };

  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center">
      {/* Glassmorphism overlay */}
      <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm rounded-xl" />
      
      {/* Paywall Card */}
      <div className="relative z-20 bg-gray-900 border border-gray-700 rounded-2xl p-8 max-w-sm mx-auto text-center shadow-2xl shadow-black/50">
        {/* Lock Icon */}
        <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>

        <h3 className="text-lg font-bold text-white mb-2">Unlock Full Export</h3>
        <p className="text-sm text-gray-400 mb-1">{pricing.name}</p>
        
        {/* Price Badge */}
        <div className="inline-flex items-baseline gap-1 my-3">
          <span className="text-3xl font-bold text-white">{pricing.price}</span>
          <span className="text-sm text-gray-400">one-time</span>
        </div>

        {/* Features List */}
        <div className="space-y-2 my-5 text-left">
          {[
            "Full text export & editing",
            "PDF download with branding",
            "Copy to clipboard",
            "Unlimited regenerations",
          ].map((feature) => (
            <div key={feature} className="flex items-center gap-2 text-sm text-gray-300">
              <svg className="w-4 h-4 text-green-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {feature}
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <button
          onClick={handleUnlock}
          className="w-full py-3 px-6 rounded-xl font-semibold text-sm bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white shadow-lg shadow-amber-500/20 transition-all duration-200 hover:shadow-amber-400/30"
        >
          🔓 Unlock Export — {pricing.price}
        </button>

        <p className="text-xs text-gray-500 mt-3">
          Secure payment via Polar.sh • Instant access
        </p>
      </div>
    </div>
  );
}
