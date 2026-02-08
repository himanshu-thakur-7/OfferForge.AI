import OpenAI from "openai";
import Anthropic from "@anthropic-ai/sdk";
import { GoogleGenerativeAI } from "@google/generative-ai";

export interface LLMRequestConfig {
  provider: string;
  apiKey: string;
}

/**
 * Resolve which LLM config to use.
 * Priority: explicit user config > server-side OPENAI_API_KEY (for premium users)
 */
function resolveConfig(userConfig?: LLMRequestConfig | null): {
  provider: string;
  apiKey: string;
} {
  // If user supplies their own key, use it
  if (userConfig && userConfig.apiKey?.trim()) {
    return { provider: userConfig.provider, apiKey: userConfig.apiKey };
  }

  // Fall back to server-side OpenAI key (for premium users)
  const serverKey = process.env.OPENAI_API_KEY;
  if (serverKey) {
    return { provider: "openai", apiKey: serverKey };
  }

  throw new Error(
    "No LLM API key available. Please provide your own API key in Settings, or upgrade to Premium to use our hosted AI."
  );
}

// ── OpenAI / XAI (OpenAI-compatible) ────────────────────────────────────

async function generateWithOpenAI(
  prompt: string,
  systemPrompt: string,
  apiKey: string,
  baseURL?: string
): Promise<string> {
  const client = new OpenAI({
    apiKey,
    ...(baseURL ? { baseURL } : {}),
  });

  const model = baseURL
    ? "grok-3-mini" // XAI default model
    : process.env.OPENAI_MODEL || "gpt-4o-mini";

  const response = await client.chat.completions.create({
    model,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: prompt },
    ],
    temperature: 0.7,
    max_tokens: 4000,
  });

  return response.choices[0]?.message?.content || "No response generated.";
}

// ── Google Gemini ────────────────────────────────────────────────────────

async function generateWithGoogle(
  prompt: string,
  systemPrompt: string,
  apiKey: string
): Promise<string> {
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
    systemInstruction: systemPrompt,
  });

  const result = await model.generateContent(prompt);
  return result.response.text() || "No response generated.";
}

// ── Anthropic Claude ─────────────────────────────────────────────────────

async function generateWithAnthropic(
  prompt: string,
  systemPrompt: string,
  apiKey: string
): Promise<string> {
  const client = new Anthropic({ apiKey });

  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 4000,
    system: systemPrompt,
    messages: [{ role: "user", content: prompt }],
  });

  const textBlock = response.content.find((c) => c.type === "text");
  return textBlock && textBlock.type === "text"
    ? textBlock.text
    : "No response generated.";
}

// ── Main export ──────────────────────────────────────────────────────────

export async function generateText(
  prompt: string,
  systemPrompt?: string,
  userConfig?: LLMRequestConfig | null
): Promise<string> {
  const config = resolveConfig(userConfig);
  const sys =
    systemPrompt ||
    "You are an expert career coach and resume writer.";

  try {
    switch (config.provider) {
      case "google":
        return await generateWithGoogle(prompt, sys, config.apiKey);
      case "anthropic":
        return await generateWithAnthropic(prompt, sys, config.apiKey);
      case "xai":
        return await generateWithOpenAI(
          prompt,
          sys,
          config.apiKey,
          "https://api.x.ai/v1"
        );
      case "openai":
      default:
        return await generateWithOpenAI(prompt, sys, config.apiKey);
    }
  } catch (error: unknown) {
    const err = error as Error;
    console.error(`LLM Error (${config.provider}):`, err.message);
    throw new Error(`Failed to generate text (${config.provider}): ${err.message}`);
  }
}

// Estimate token count (rough approximation)
export function estimateTokens(text: string): number {
  return Math.ceil(text.split(/\s+/).length * 1.3);
}
