"use client";

import { useState } from "react";
import Link from "next/link";
import { useContextStore } from "@/store/contextStore";

const POLAR_PRO_PRODUCT_ID = process.env.NEXT_PUBLIC_POLAR_PRO_PRODUCT_ID || "";
const POLAR_PREMIUM_PRODUCT_ID = process.env.NEXT_PUBLIC_POLAR_PREMIUM_PRODUCT_ID || "";

const plans = [
  {
    id: "free" as const,
    name: "Free",
    price: "$0",
    period: "forever",
    description: "BYO-Key — bring your own LLM key",
    color: "gray",
    features: [
      "All 4 AI agents (BYO key required)",
      "OpenAI / Google / Anthropic / xAI support",
      "PDF/DOCX resume upload",
      "GitHub & Portfolio integration",
      "Blurred output preview",
      "Pay-per-export ($3.99–$5.99)",
    ],
    cta: "Current Plan",
    disabled: true,
    polarProductId: "",
  },
  {
    id: "pro" as const,
    name: "Pro",
    price: "$19",
    period: "/month",
    description: "Hosted AI + unlimited exports",
    color: "blue",
    popular: true,
    features: [
      "Everything in Free",
      "Hosted AI — no key needed",
      "Unlimited exports & PDF downloads",
      "Copy to clipboard",
      "Research Mode (AI job search)",
      "Priority generation speed",
    ],
    cta: "Upgrade to Pro",
    disabled: false,
    polarProductId: POLAR_PRO_PRODUCT_ID,
  },
  {
    id: "premium" as const,
    name: "Premium",
    price: "$49",
    period: "/month",
    description: "Full automation + BYO-key discount",
    color: "purple",
    features: [
      "Everything in Pro",
      "20% discount when using your own LLM key",
      "Browserbase auto-fill integration",
      "Bulk job application automation",
      "Application tracking dashboard",
      "Dedicated support",
    ],
    cta: "Upgrade to Premium",
    disabled: false,
    polarProductId: POLAR_PREMIUM_PRODUCT_ID,
  },
];

export default function PricingPage() {
  const { user } = useContextStore();
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");

  const handleUpgrade = (planId: "pro" | "premium") => {
    const plan = plans.find((p) => p.id === planId);
    if (plan?.polarProductId) {
      // Build the checkout URL with product ID and optional customer email
      const params = new URLSearchParams({ products: plan.polarProductId });
      if (user.email) params.set("customerEmail", user.email);
      window.location.href = `/api/checkout?${params.toString()}`;
    } else {
      window.alert(
        `⚡ Polar.sh product not configured yet.\n\nPlan: ${plan?.name}\nPrice: ${plan?.price}${plan?.period}\n\nAdd NEXT_PUBLIC_POLAR_PRO_PRODUCT_ID and NEXT_PUBLIC_POLAR_PREMIUM_PRODUCT_ID to your .env.local file.`
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-gray-800/50">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </div>
          <span className="text-lg font-bold text-white">OfferForge.AI</span>
        </Link>
        <div className="flex items-center gap-3">
          {user.isLoggedIn ? (
            <Link
              href="/workspace"
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-gray-800 hover:bg-gray-700 text-white transition-all"
            >
              ← Back to Workspace
            </Link>
          ) : (
            <Link
              href="/signup"
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-all"
            >
              Get Started Free →
            </Link>
          )}
        </div>
      </nav>

      <main className="flex-1 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-950/50 border border-blue-800/30 text-blue-300 text-sm mb-6">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Simple, transparent pricing
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              Choose your plan
            </h1>
            <p className="text-lg text-gray-400 max-w-xl mx-auto">
              Start free, upgrade when you need unlimited exports and premium
              AI features.
            </p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={() => setBilling("monthly")}
                className={`text-sm font-medium transition-colors ${
                  billing === "monthly" ? "text-white" : "text-gray-500"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() =>
                  setBilling(billing === "monthly" ? "annual" : "monthly")
                }
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  billing === "annual" ? "bg-blue-600" : "bg-gray-700"
                }`}
              >
                <div
                  className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${
                    billing === "annual" ? "translate-x-6" : "translate-x-0.5"
                  }`}
                />
              </button>
              <button
                onClick={() => setBilling("annual")}
                className={`text-sm font-medium transition-colors flex items-center gap-2 ${
                  billing === "annual" ? "text-white" : "text-gray-500"
                }`}
              >
                Annual
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-green-500/20 text-green-400 border border-green-500/30">
                  Save 20%
                </span>
              </button>
            </div>
          </div>

          {/* Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`relative rounded-2xl p-6 transition-all ${
                  plan.popular
                    ? "bg-gray-900 border-2 border-blue-500/50 shadow-xl shadow-blue-500/10 scale-105"
                    : "bg-gray-900/50 border border-gray-800 hover:border-gray-700"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold bg-blue-600 text-white shadow-lg shadow-blue-600/30">
                    Most Popular
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-1">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-gray-400">{plan.description}</p>
                </div>

                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold text-white">
                    {billing === "annual" && plan.price !== "$0"
                      ? `$${Math.round(parseInt(plan.price.replace("$", "")) * 0.8)}`
                      : plan.price}
                  </span>
                  <span className="text-sm text-gray-400">{plan.period}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-gray-300">
                      <svg className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                {plan.id === "free" ? (
                  <div className="w-full py-3 rounded-xl text-sm font-medium text-center bg-gray-800 text-gray-400">
                    {user.plan === "free" ? "Current Plan" : "Free Forever"}
                  </div>
                ) : (
                  <button
                    onClick={() => handleUpgrade(plan.id as "pro" | "premium")}
                    disabled={user.plan === plan.id}
                    className={`w-full py-3 rounded-xl text-sm font-semibold transition-all ${
                      user.plan === plan.id
                        ? "bg-gray-800 text-gray-500 cursor-default"
                        : plan.popular
                          ? "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20"
                          : "bg-gray-800 hover:bg-gray-700 text-white border border-gray-700"
                    }`}
                  >
                    {user.plan === plan.id ? "Current Plan" : plan.cta}
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* FAQ */}
          <div className="mt-20 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-white text-center mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "Can I try the agents for free?",
                  a: "Yes! All agents are free to use when you bring your own LLM key (OpenAI, Google, Anthropic, or xAI). You can generate unlimited outputs — you only pay to export/download them, or upgrade to Pro for hosted AI and unlimited exports.",
                },
                {
                  q: "What is Research Mode?",
                  a: "Research Mode is our premium AI feature that analyzes your GitHub, portfolio, and resume to find matching job postings, then automatically tailors your resume and writes personalized outreach for each opportunity.",
                },
                {
                  q: "What LLM providers are supported?",
                  a: "We support OpenAI (GPT-4o-mini), Google (Gemini 2.0 Flash), Anthropic (Claude Sonnet), and xAI (Grok 3 Mini). Premium users get hosted AI without needing their own key, plus a 20% discount when using their own.",
                },
                {
                  q: "Can I cancel anytime?",
                  a: "Absolutely. No contracts, no commitments. Cancel via Polar.sh and you'll keep access until the end of your billing period.",
                },
              ].map((faq) => (
                <div key={faq.q} className="bg-gray-900/50 border border-gray-800 rounded-xl p-5">
                  <h3 className="text-sm font-semibold text-white mb-2">{faq.q}</h3>
                  <p className="text-sm text-gray-400">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="py-6 border-t border-gray-800/50 text-center text-xs text-gray-600">
        OfferForge.AI © 2026 — Built with Next.js, Tailwind CSS, and Multi-Provider AI
      </footer>
    </div>
  );
}
