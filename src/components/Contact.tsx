
import Link from "next/link";
import SectionHeader from "./SectionHeader";

const CONTACT_LINKS = [
  {
    label: "GitHub",
    value: "github.com/RaresEduard-Tudor",
    href: "https://github.com/RaresEduard-Tudor",
    external: true,
    isRoute: false,
  },
  {
    label: "LinkedIn",
    value: "in/rares-eduard-tudor",
    href: "https://www.linkedin.com/in/rares-eduard-tudor-6885952aa/",
    external: true,
    isRoute: false,
  },
  {
    label: "Curriculum Vitae",
    value: "/cv",
    href: "/cv",
    external: false,
    isRoute: true,
  },
] as const;

export default function Contact() {

  return (
    <section id="contact" className="scroll-mt-24 pb-24 sm:pb-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeader
          index="03"
          title="Contact"
          meta="East Flanders, Belgium"
        />

        <div
          className="grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-6"
        >
          <div className="md:col-span-7">
            <h3 className="font-sans text-[32px] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--ink)] sm:text-[40px]">
              Seeking a software engineering internship or junior role.
            </h3>
            <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.6] text-[var(--ink-2)]">
              Available for remote work or roles in Europe. Reach out on
              LinkedIn, or review the CV and source repositories.
            </p>
          </div>

          <ul className="border-t border-[var(--rule)] md:col-span-5">
            {CONTACT_LINKS.map((item) => {
              const rowClass =
                "group flex items-baseline justify-between gap-4 border-b border-[var(--rule)] py-3.5 transition-colors hover:bg-[var(--bg-raised)]";

              const content = (
                <>
                  <span className="font-mono text-xs uppercase tracking-[0.06em] text-[var(--ink-3)]">
                    {item.label}
                  </span>
                  <span className="min-w-0 truncate font-mono text-xs text-[var(--ink)] transition-colors group-hover:text-[var(--signal)]">
                    {item.value} {item.external ? "↗" : "→"}
                  </span>
                </>
              );

              return (
                <li key={item.label}>
                  {item.isRoute ? (
                    <Link href={item.href} className={rowClass}>
                      {content}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={rowClass}
                    >
                      {content}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
