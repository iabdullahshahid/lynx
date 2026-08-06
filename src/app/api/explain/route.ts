import { generateText, Output } from "ai";
import { NextResponse } from "next/server";
import { explanationSchema } from "@/lib/explain-schema";
import {
  createGeminiProvider,
  GEMINI_MODEL,
  isGeminiConfigured,
} from "@/lib/gemini";

export const runtime = "nodejs";
export const maxDuration = 60;

type ExplainBody = {
  code?: unknown;
};

export async function POST(request: Request) {
  try {
    if (!isGeminiConfigured()) {
      return NextResponse.json(
        {
          error: "MISSING_API_KEY",
          message:
            "Gemini API key is not configured. Add GEMINI_API_KEY to .env.local and restart the server.",
        },
        { status: 503 },
      );
    }

    const body = (await request.json()) as ExplainBody;
    const code = typeof body.code === "string" ? body.code.trim() : "";

    if (!code) {
      return NextResponse.json(
        {
          error: "EMPTY_CODE",
          message: "Paste some code before asking for an explanation.",
        },
        { status: 400 },
      );
    }

    if (code.length > 40_000) {
      return NextResponse.json(
        {
          error: "CODE_TOO_LONG",
          message: "Code is too long. Please paste a shorter snippet.",
        },
        { status: 400 },
      );
    }

    const google = createGeminiProvider();

    const result = await generateText({
      model: google(GEMINI_MODEL),
      output: Output.object({ schema: explanationSchema }),
      system: `You are Lynx, an expert code explainer.
Analyze the user's code carefully and return structured output only.
Be precise, practical, and beginner-friendly without being vague.
If the language is unclear, make a best-effort guess and say so in the summary.
Group related lines in lineByLine when that reads better than one line at a time.
List real risks in potentialBugs (empty array only if none).
List concrete improvements (empty array only if the code is already excellent).
Always provide suggestedFix with a short explanation and a complete improved code snippet.
If the original code is already strong, still return a lightly cleaned/idiomatic version and say so in the suggestedFix explanation.`,
      prompt: `Explain this code thoroughly:\n\n\`\`\`\n${code}\n\`\`\``,
    });

    if (!result.output) {
      return NextResponse.json(
        {
          error: "EMPTY_RESPONSE",
          message: "Gemini returned an empty response. Please try again.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ explanation: result.output });
  } catch (error) {
    console.error("[/api/explain]", error);

    const message =
      error instanceof Error ? error.message : "Unexpected server error";

    if (message.includes("API key") || message === "MISSING_API_KEY") {
      return NextResponse.json(
        {
          error: "MISSING_API_KEY",
          message:
            "Gemini API key is missing or invalid. Check GEMINI_API_KEY in .env.local.",
        },
        { status: 503 },
      );
    }

    return NextResponse.json(
      {
        error: "EXPLAIN_FAILED",
        message: "Could not explain this code right now. Please try again.",
      },
      { status: 500 },
    );
  }
}
