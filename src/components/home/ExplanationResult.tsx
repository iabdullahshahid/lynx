import type { CodeExplanation } from "@/lib/explain-schema";
import { ResultTile } from "@/components/ui/ResultTile";
import { CopyButton } from "@/components/ui/CopyButton";

type ExplanationResultProps = {
  explanation: CodeExplanation;
  lineCount: number;
};

export function ExplanationResult({
  explanation,
  lineCount,
}: ExplanationResultProps) {
  const {
    language,
    summary,
    complexity,
    potentialBugs,
    improvements,
    suggestedFix,
  } = explanation;

  const bugsText =
    potentialBugs.length > 0
      ? potentialBugs.map((item, index) => `${index + 1}. ${item}`).join("\n")
      : "No obvious bugs spotted.";

  const suggestedFixText = `${suggestedFix.explanation}\n\n${suggestedFix.code}`;

  return (
    <div
      className="flex flex-col gap-3 p-3 sm:p-4"
      aria-label="Code explanation tiles"
    >
      <ResultTile
        title="Explanation"
        copyText={summary}
        accent="emerald"
        icon={<CheckIcon />}
      >
        <p>{summary}</p>
      </ResultTile>

      <ResultTile
        title="Bugs found"
        copyText={bugsText}
        accent="rose"
        icon={<BugIcon />}
        badge={potentialBugs.length}
      >
        {potentialBugs.length === 0 ? (
          <p className="text-slate-500 dark:text-slate-400">
            No obvious bugs spotted — still verify edge cases.
          </p>
        ) : (
          <ul className="space-y-2.5">
            {potentialBugs.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-rose-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </ResultTile>

      <ResultTile
        title="Suggested fix"
        copyText={suggestedFixText}
        accent="sky"
        icon={<WrenchIcon />}
      >
        {suggestedFix.explanation ? (
          <p className="mb-3 text-slate-600 dark:text-slate-400">
            {suggestedFix.explanation}
          </p>
        ) : null}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950 dark:border-slate-700">
          <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
            <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Fixed snippet
            </span>
            <CopyButton text={suggestedFix.code} iconOnly />
          </div>
          <pre className="max-h-72 overflow-auto p-3 font-mono text-xs leading-relaxed text-emerald-300 sm:text-[13px]">
            <code>{suggestedFix.code}</code>
          </pre>
        </div>
      </ResultTile>

      {improvements.length > 0 ? (
        <ResultTile
          title="Improvements"
          copyText={improvements.map((item, i) => `${i + 1}. ${item}`).join("\n")}
          accent="slate"
          icon={<SparkIcon />}
        >
          <ul className="space-y-2.5">
            {improvements.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-slate-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </ResultTile>
      ) : null}

      <div className="grid grid-cols-3 gap-3">
        <MetaTile
          label="Complexity"
          value={complexity.time}
          copyText={`Time: ${complexity.time}\nSpace: ${complexity.space}${complexity.notes ? `\nNotes: ${complexity.notes}` : ""}`}
          icon={<ComplexityIcon />}
        />
        <MetaTile
          label="Lines"
          value={String(lineCount)}
          copyText={`${lineCount} lines`}
          icon={<LinesIcon />}
        />
        <MetaTile
          label="Language"
          value={language}
          copyText={language}
          icon={<CodeIcon />}
        />
      </div>
    </div>
  );
}

function MetaTile({
  label,
  value,
  copyText,
  icon,
}: {
  label: string;
  value: string;
  copyText: string;
  icon: React.ReactNode;
}) {
  return (
    <article className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white/90 p-3 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
      <div className="absolute right-1.5 top-1.5">
        <CopyButton text={copyText} iconOnly />
      </div>
      <div className="mb-2 inline-flex size-7 items-center justify-center rounded-lg bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300">
        {icon}
      </div>
      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </p>
      <p className="mt-1 truncate font-mono text-sm font-semibold text-ink dark:text-white">
        {value}
      </p>
    </article>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BugIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M8 9h8M8 15h8M12 4v3M7 7l-2-2M17 7l2-2M5 12H3M21 12h-2M7 17l-2 2M17 17l2 2" strokeLinecap="round" />
      <rect x="8" y="7" width="8" height="12" rx="4" />
    </svg>
  );
}

function WrenchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5 2.5-2.5z" strokeLinejoin="round" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden="true">
      <path d="M12 2l1.5 6.5L20 10l-6.5 1.5L12 18l-1.5-6.5L4 10l6.5-1.5L12 2z" />
    </svg>
  );
}

function ComplexityIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4 19h16M7 16V9M12 16V5M17 16v-4" strokeLinecap="round" />
    </svg>
  );
}

function LinesIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h10" strokeLinecap="round" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M8 8l-4 4 4 4M16 8l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
