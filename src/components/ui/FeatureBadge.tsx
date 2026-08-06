type FeatureBadgeProps = {
  children: React.ReactNode;
  className?: string;
};

export function FeatureBadge({ children, className = "" }: FeatureBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300 ${className}`}
    >
      <SparkleIcon className="size-3.5 shrink-0" />
      {children}
    </span>
  );
}

function SparkleIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8 0l1.2 5.2L14.5 6.5 9.2 7.8 8 13l-1.2-5.2L1.5 6.5l5.3-1.3L8 0z" />
    </svg>
  );
}
