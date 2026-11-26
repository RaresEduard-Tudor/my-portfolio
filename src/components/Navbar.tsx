"use client";

import Link from "next/link";
import { useTheme } from "./ThemeProvider";

const navItems = [
  { label: "Work", href: "#work", isRoute: false },
  { label: "Stack", href: "#stack", isRoute: false },
  { label: "Contact", href: "#contact", isRoute: false },
  { label: "CV", href: "/cv", isRoute: true },
] as const;

export default function Navbar() {
  const { theme, mounted, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--rule)] bg-[var(--bg)]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-2.5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:py-4">
          <a
            href="#top"
            className="w-fit font-sans text-[15px] font-medium tracking-[-0.015em] text-[var(--ink)] transition-colors hover:text-[var(--signal)]"
          >
            Rares Tudor
          </a>

          <div className="flex items-center justify-between gap-4 border-t border-[var(--rule)] pt-2.5 sm:justify-end sm:gap-8 sm:border-t-0 sm:pt-0">
            <nav
              aria-label="Primary"
              className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.06em] text-[var(--ink-2)] sm:gap-2.5"
            >
              {navItems.map((item, idx) => (
                <span key={item.href} className="inline-flex items-center gap-1.5 sm:gap-2.5">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[var(--ink-3)]">
                      /
                    </span>
                  )}
                  {item.isRoute ? (
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-[var(--signal)]"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      className="transition-colors hover:text-[var(--signal)]"
                    >
                      {item.label}
                    </a>
                  )}
                </span>
              ))}
            </nav>

            <button
              type="button"
              onClick={toggle}
              aria-label={
                mounted
                  ? theme === "dark"
                    ? "Switch to light theme"
                    : "Switch to dark theme"
                  : "Toggle theme"
              }
              className="shrink-0 cursor-pointer font-mono text-xs tracking-[0.04em] text-[var(--ink-2)] transition-colors hover:text-[var(--signal)]"
            >
              {mounted
                ? theme === "dark"
                  ? "[ light ]"
                  : "[ dark ]"
                : "[ theme ]"}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
