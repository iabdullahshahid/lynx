"use client";

import { useEffect, useId, useMemo, useRef } from "react";
import type { CodeExplanation } from "@/lib/explain-schema";
import { ExplanationResult } from "@/components/home/ExplanationResult";
import { CopyButton } from "@/components/ui/CopyButton";

type ExplanationModalProps = {
  explanation: CodeExplanation | null;
  code: string;
  open: boolean;
  onClose: () => void;
};

export function ExplanationModal({
  explanation,
  code,
  open,
  onClose,
}: ExplanationModalProps) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  const lines = useMemo(() => {
    if (!code) return [""];
    return code.replace(/\n$/, "").split("\n");
  }, [code]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open || !explanation) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4 lg:p-6">
      <button
        type="button"
        aria-label="Close explanation"
        className="absolute inset-0 bg-slate-950/50 backdrop-blur-md"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-t-3xl border border-slate-200 bg-[#f8fafc] shadow-2xl shadow-slate-950/25 animate-in dark:border-slate-700 dark:bg-[#0b1220] sm:max-h-[90vh] sm:rounded-3xl"
      >
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-slate-200/80 bg-white/80 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70 sm:px-5">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Analysis ready
            </p>
            <h2
              id={titleId}
              className="truncate text-lg font-bold text-ink dark:text-white"
            >
              {explanation.language} · {lines.length} lines
            </h2>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            aria-label="Close"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="grid min-h-0 flex-1 lg:grid-cols-[minmax(300px,0.95fr)_minmax(0,1.05fr)]">
          <aside className="flex min-h-0 flex-col border-b border-slate-200 dark:border-slate-800 lg:border-b-0 lg:border-r">
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white/70 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/50">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Your code
                </p>
                <p className="text-xs text-slate-400">
                  {code.length.toLocaleString()} chars
                </p>
              </div>
              <CopyButton text={code} iconOnly label="Copy code" />
            </div>

            <div className="min-h-[200px] flex-1 overflow-auto bg-white dark:bg-[#0d1526] lg:min-h-0">
              <div className="flex min-w-full font-mono text-xs leading-6 sm:text-[13px]">
                <div
                  aria-hidden="true"
                  className="sticky left-0 select-none border-r border-slate-200 bg-slate-50 px-3 py-4 text-right text-slate-400 dark:border-slate-800 dark:bg-slate-950/80 dark:text-slate-500"
                >
                  {lines.map((_, index) => (
                    <div key={`ln-${index + 1}`}>{index + 1}</div>
                  ))}
                </div>
                <pre className="flex-1 overflow-x-auto px-4 py-4 text-slate-800 dark:text-slate-100">
                  <code>
                    {lines.map((line, index) => (
                      <div key={`code-${index + 1}`} className="whitespace-pre">
                        {line.length > 0 ? line : " "}
                      </div>
                    ))}
                  </code>
                </pre>
              </div>
            </div>
          </aside>

          <div className="min-h-0 overflow-y-auto overscroll-contain bg-slate-50/80 dark:bg-[#0b1220]">
            <ExplanationResult
              explanation={explanation}
              lineCount={lines.length}
            />
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-end border-t border-slate-200 bg-white/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/70 sm:px-5">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-brand px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90 sm:w-auto"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
