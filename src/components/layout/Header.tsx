import Image from "next/image";
import Link from "next/link";
import { ASSETS, SITE } from "@/lib/constants";
import { FreeTag } from "@/components/ui/FreeTag";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

const NAV = [
  { href: "#about", label: "About" },
  { href: "#use-cases", label: "Use cases" },
  { href: "#contact", label: "Contact" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-surface/85 backdrop-blur-md dark:border-slate-800 dark:bg-surface-dark/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2.5"
            aria-label={SITE.name}
          >
            <Image
              src={ASSETS.logo}
              alt=""
              width={48}
              height={48}
              className="size-10 object-contain sm:size-12"
              priority
            />
            <span className="text-xl font-bold tracking-tight text-brand-name sm:text-2xl">
              {SITE.name}
            </span>
          </Link>
          <FreeTag />
        </div>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-ink dark:text-slate-300 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#try"
            className="hidden rounded-xl bg-brand px-3.5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 sm:inline-flex"
          >
            Try Lynx
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
