type FreeTagProps = {
  className?: string;
};

export function FreeTag({ className = "" }: FreeTagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-emerald-500 px-2.5 py-0.5 text-xs font-semibold tracking-wide text-white ${className}`}
    >
      Free
    </span>
  );
}
