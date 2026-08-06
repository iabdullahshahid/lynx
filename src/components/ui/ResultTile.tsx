import { CopyButton } from "@/components/ui/CopyButton";

type TileAccent = "emerald" | "rose" | "sky" | "slate";

type ResultTileProps = {
  title: string;
  copyText: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  badge?: string | number;
  accent?: TileAccent;
  className?: string;
};

const accentStyles: Record<
  TileAccent,
  { border: string; icon: string; title: string; badge: string }
> = {
  emerald: {
    border: "border-emerald-500/30 dark:border-emerald-400/25",
    icon: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    title: "text-emerald-700 dark:text-emerald-300",
    badge: "bg-emerald-500 text-white",
  },
  rose: {
    border: "border-rose-500/30 dark:border-rose-400/25",
    icon: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
    title: "text-rose-700 dark:text-rose-300",
    badge: "bg-rose-500 text-white",
  },
  sky: {
    border: "border-sky-500/30 dark:border-sky-400/25",
    icon: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
    title: "text-sky-700 dark:text-sky-300",
    badge: "bg-sky-500 text-white",
  },
  slate: {
    border: "border-slate-200 dark:border-slate-700",
    icon: "bg-slate-500/10 text-slate-500 dark:text-slate-300",
    title: "text-slate-600 dark:text-slate-300",
    badge: "bg-slate-500 text-white",
  },
};

export function ResultTile({
  title,
  copyText,
  children,
  icon,
  badge,
  accent = "slate",
  className = "",
}: ResultTileProps) {
  const styles = accentStyles[accent];

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-2xl border bg-white/90 shadow-sm backdrop-blur dark:bg-slate-900/80 ${styles.border} ${className}`}
    >
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          {icon ? (
            <span
              className={`inline-flex size-7 shrink-0 items-center justify-center rounded-lg ${styles.icon}`}
            >
              {icon}
            </span>
          ) : null}
          <h3
            className={`truncate text-xs font-bold uppercase tracking-wider ${styles.title}`}
          >
            {title}
          </h3>
          {badge !== undefined ? (
            <span
              className={`inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-bold ${styles.badge}`}
            >
              {badge}
            </span>
          ) : null}
        </div>
        <CopyButton text={copyText} iconOnly />
      </div>
      <div className="px-4 pb-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        {children}
      </div>
    </article>
  );
}
