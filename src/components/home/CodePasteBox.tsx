"use client";

import { useId } from "react";
import { HERO } from "@/lib/constants";
import { CopyButton } from "@/components/ui/CopyButton";

type CodePasteBoxProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
  disabled?: boolean;
  className?: string;
};

export function CodePasteBox({
  value,
  onChange,
  onSubmit,
  disabled = false,
  className = "",
}: CodePasteBoxProps) {
  const id = useId();

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow focus-within:border-brand focus-within:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:focus-within:border-brand ${className}`}
    >
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
        <label
          htmlFor={id}
          className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400"
        >
          Your code
        </label>
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
            {value.length > 0
              ? `${value.length.toLocaleString()} chars`
              : "Ready"}
          </span>
          {value.trim() ? (
            <CopyButton text={value} iconOnly label="Copy code" />
          ) : null}
        </div>
      </div>

      <textarea
        id={id}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
            event.preventDefault();
            onSubmit?.();
          }
        }}
        placeholder={HERO.placeholder}
        spellCheck={false}
        className="min-h-[280px] w-full resize-y bg-transparent px-4 py-4 font-mono text-sm leading-relaxed text-ink placeholder:text-slate-400 focus:outline-none disabled:opacity-60 dark:text-slate-100 dark:placeholder:text-slate-500 sm:min-h-[320px]"
      />
    </div>
  );
}
