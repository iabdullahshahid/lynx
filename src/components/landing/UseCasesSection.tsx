import { USE_CASES } from "@/lib/constants";

export function UseCasesSection() {
  return (
    <section
      id="use-cases"
      className="scroll-mt-24 border-t border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/40"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            Use cases
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink dark:text-white sm:text-4xl">
            Built for real developer workflows
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Whether you are onboarding, reviewing, mentoring, or practicing —
            Lynx turns dense code into something you can act on.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {USE_CASES.map((item, index) => (
            <article
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900/70 sm:p-6"
            >
              <p className="font-mono text-xs text-slate-400">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-lg font-semibold text-ink dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
