"use client";

import { useCallback, useState } from "react";
import { toast } from "sonner";
import { HERO } from "@/lib/constants";
import type { CodeExplanation } from "@/lib/explain-schema";
import { FeatureBadge } from "@/components/ui/FeatureBadge";
import { PageLoader } from "@/components/ui/PageLoader";
import { CodePasteBox } from "@/components/home/CodePasteBox";
import { ExplanationModal } from "@/components/home/ExplanationModal";

type ExplainApiResponse = {
  explanation?: CodeExplanation;
  error?: string;
  message?: string;
};

export function HeroSection() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [explanation, setExplanation] = useState<CodeExplanation | null>(null);
  const [analyzedCode, setAnalyzedCode] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setCode("");
  }, []);

  async function handleExplain() {
    if (!code.trim()) {
      toast.error("Paste some code first", {
        description: "Add a snippet in the box, then hit Explain.",
      });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });

      const data = (await response.json()) as ExplainApiResponse;

      if (!response.ok) {
        if (data.error === "MISSING_API_KEY") {
          toast.error("Gemini API key missing", {
            description:
              "Add GEMINI_API_KEY to .env.local, then restart npm run dev.",
            duration: 7000,
          });
          return;
        }

        toast.error("Couldn’t explain this code", {
          description: data.message || "Please try again in a moment.",
        });
        return;
      }

      if (!data.explanation) {
        toast.error("Empty response", {
          description: "Gemini didn’t return an explanation. Try again.",
        });
        return;
      }

      setExplanation(data.explanation);
      setAnalyzedCode(code);
      setModalOpen(true);
    } catch {
      toast.error("Network error", {
        description: "Check your connection and try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <PageLoader visible={loading} />

      <ExplanationModal
        explanation={explanation}
        code={analyzedCode}
        open={modalOpen}
        onClose={closeModal}
      />

      <section
        id="try"
        className="mx-auto flex w-full max-w-3xl scroll-mt-24 flex-col items-center px-4 pb-16 pt-6 text-center sm:px-6 sm:pt-8"
      >
        <FeatureBadge>{HERO.badge}</FeatureBadge>

        <h1 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight text-ink dark:text-white sm:text-5xl">
          {HERO.heading}
        </h1>

        <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-500 dark:text-slate-400 sm:text-lg">
          {HERO.subheading}
        </p>

        <div className="mt-8 w-full text-left">
          <CodePasteBox
            value={code}
            onChange={setCode}
            onSubmit={handleExplain}
            disabled={loading}
          />
        </div>

        <div className="mt-5 flex w-full flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <p className="text-xs text-slate-400 dark:text-slate-500">
            Press{" "}
            <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] dark:border-slate-700 dark:bg-slate-800">
              ⌘
            </kbd>{" "}
            +{" "}
            <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] dark:border-slate-700 dark:bg-slate-800">
              Enter
            </kbd>{" "}
            to explain
          </p>

          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            {explanation && !modalOpen ? (
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex h-11 w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-ink transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800 sm:w-auto"
              >
                View last result
              </button>
            ) : null}

            <button
              type="button"
              disabled={loading || !code.trim()}
              onClick={handleExplain}
              className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-brand px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
            >
              {loading ? "Analyzing…" : "Explain code"}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
