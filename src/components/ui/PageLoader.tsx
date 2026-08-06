"use client";

type PageLoaderProps = {
  visible: boolean;
  label?: string;
};

export function PageLoader({
  visible,
  label = "Analyzing your code…",
}: PageLoaderProps) {
  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 backdrop-blur-md dark:bg-slate-950/50"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="mx-4 flex w-full max-w-sm flex-col items-center gap-5 rounded-3xl border border-white/40 bg-white/70 px-8 py-10 shadow-2xl shadow-slate-900/10 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/70">
        <div className="relative size-14">
          <div className="absolute inset-0 rounded-full border-4 border-brand/20" />
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-brand" />
        </div>
        <div className="text-center">
          <p className="text-base font-semibold text-ink dark:text-white">
            {label}
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Gemini is reading your snippet
          </p>
        </div>
      </div>
    </div>
  );
}
