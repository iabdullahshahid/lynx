import { createGoogleGenerativeAI } from "@ai-sdk/google";

export function getGeminiApiKey() {
  return process.env.GEMINI_API_KEY?.trim() || "";
}

export function isGeminiConfigured() {
  return getGeminiApiKey().length > 0;
}

export function createGeminiProvider() {
  const apiKey = getGeminiApiKey();

  if (!apiKey) {
    throw new Error("MISSING_API_KEY");
  }

  return createGoogleGenerativeAI({ apiKey });
}

/** Current Flash model available to new API keys */
export const GEMINI_MODEL =
  process.env.GEMINI_MODEL?.trim() || "gemini-3.6-flash";
