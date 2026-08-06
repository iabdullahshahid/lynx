import { SITE } from "@/lib/constants";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {year} {SITE.name}. Built for developers who want clarity.
        </p>
        <a
          href={`mailto:${SITE.email}`}
          className="font-medium text-slate-600 transition-colors hover:text-brand dark:text-slate-300"
        >
          {SITE.email}
        </a>
      </div>
    </footer>
  );
}
