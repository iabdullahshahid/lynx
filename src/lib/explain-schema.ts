import { z } from "zod";

export const explanationSchema = z.object({
  language: z
    .string()
    .describe("Detected programming language, e.g. TypeScript, Python"),
  summary: z
    .string()
    .describe("Clear 2–4 sentence overview of what the code does"),
  lineByLine: z
    .array(
      z.object({
        lines: z
          .string()
          .describe('Line reference, e.g. "1-3", "5", or "12-18"'),
        explanation: z
          .string()
          .describe("Plain-language explanation of what those lines do"),
      }),
    )
    .describe("Ordered line-by-line walkthrough of the code"),
  complexity: z.object({
    time: z.string().describe('Time complexity, e.g. "O(n)"'),
    space: z.string().describe('Space complexity, e.g. "O(1)"'),
    notes: z
      .string()
      .describe("Brief note about complexity trade-offs or assumptions"),
  }),
  potentialBugs: z
    .array(z.string())
    .describe("Likely bugs, edge cases, or failure modes"),
  improvements: z
    .array(z.string())
    .describe("Concrete, actionable improvement suggestions"),
  suggestedFix: z
    .object({
      explanation: z
        .string()
        .describe(
          "Short note on what the suggested fix improves and why",
        ),
      code: z
        .string()
        .describe(
          "Improved/fixed version of the code as a complete runnable snippet",
        ),
    })
    .describe(
      "A concrete suggested fix with explanation and full improved code",
    ),
});

export type CodeExplanation = z.infer<typeof explanationSchema>;
