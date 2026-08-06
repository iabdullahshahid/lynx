import { DEVELOPER, SITE } from "@/lib/constants";

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-slate-200 dark:border-slate-800"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            About the product
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink dark:text-white sm:text-4xl">
            Clarity for every snippet you paste
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {SITE.name} is a free AI code explainer. Paste JavaScript, Python,
            TypeScript, or almost any snippet and get a structured breakdown:
            what it does, where it breaks, how complex it is, and a suggested
            fix you can copy.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            {[
              "Plain-language explanations in seconds",
              "Bug detection with actionable suggested fixes",
              "Complexity, language, and line insights",
              "Copy anything — code, tiles, or fixed snippets",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900/70 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            About the developer
          </p>
          <h3 className="mt-3 text-2xl font-bold text-ink dark:text-white">
            {DEVELOPER.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-brand">
            {DEVELOPER.experience} in full-stack development
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {DEVELOPER.summary}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {DEVELOPER.focus.map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
