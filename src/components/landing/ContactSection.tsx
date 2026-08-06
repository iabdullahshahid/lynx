import { SITE } from "@/lib/constants";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-slate-200 dark:border-slate-800"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-brand/10 via-transparent to-emerald-500/10 p-8 dark:border-slate-700 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            Contact
          </p>
          <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight text-ink dark:text-white sm:text-4xl">
            Let’s talk about Lynx or your next build
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Questions, feedback, or custom full-stack work — email is the
            fastest way to reach me. No forms, no wait.
          </p>

          <a
            href={`mailto:${SITE.email}`}
            className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-base font-semibold text-ink transition-colors hover:border-brand hover:text-brand dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:hover:border-brand"
          >
            <MailIcon />
            {SITE.email}
          </a>
        </div>
      </div>
    </section>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5 text-brand"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 7 9-7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
