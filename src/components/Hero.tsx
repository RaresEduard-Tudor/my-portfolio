
import Link from "next/link";

const LIVE_SERVICES = [
  {
    host: "carlogix.rarestudor.com",
    href: "https://carlogix.rarestudor.com",
  },
  {
    host: "threat.rarestudor.com",
    href: "https://threat.rarestudor.com",
  },
] as const;

export default function Hero() {

  return (
    <section className="pt-14 pb-20 sm:pt-20 sm:pb-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div
          className="grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-6 md:items-end"
        >
          {/* Identity & intro */}
          <div className="md:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.06em] text-[var(--ink-3)]">
              East Flanders, Belgium · Open to internships &amp; junior roles (Europe / Remote)
            </p>

            <h1 className="mt-4 font-sans text-[clamp(4.5rem,8.5vw,7rem)] font-bold leading-[0.94] tracking-[-0.035em] text-[var(--ink)]">
              Rares Tudor
            </h1>

            <p className="mt-6 text-lg font-medium tracking-[-0.015em] text-[var(--ink)] sm:text-xl">
              Full-Stack Engineer · Applied Computer Science student at HOGENT
            </p>

            <p className="mt-4 max-w-[60ch] text-[16px] leading-[1.6] text-[var(--ink-2)] sm:text-[17px]">
              Enterprise Java backends, Python APIs, and open-source MCP tooling.
              I run a self-hosted Ubuntu server behind a Cloudflare Tunnel, ship
              Dockerized services, and build systems that run in production.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[13px] tracking-[0.02em]">
              <a
                href="#work"
                className="text-[var(--ink)] underline-offset-4 transition-colors hover:text-[var(--signal)] hover:underline"
              >
                Work &rarr;
              </a>
              <Link
                href="/cv"
                className="text-[var(--ink)] underline-offset-4 transition-colors hover:text-[var(--signal)] hover:underline"
              >
                CV &rarr;
              </Link>
              <a
                href="https://github.com/RaresEduard-Tudor"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink-2)] underline-offset-4 transition-colors hover:text-[var(--signal)] hover:underline"
              >
                GitHub &#8599;
              </a>
              <a
                href="https://www.linkedin.com/in/rares-eduard-tudor-6885952aa/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink-2)] underline-offset-4 transition-colors hover:text-[var(--signal)] hover:underline"
              >
                LinkedIn &#8599;
              </a>
            </div>
          </div>

          {/* Live deployments status readout */}
          <aside
            aria-label="Live deployments"
            className="border-t border-[var(--rule)] pt-5 md:col-span-4 md:border-t-0 md:border-l md:pt-0 md:pl-6"
          >
            <p className="font-mono text-xs uppercase tracking-[0.06em] text-[var(--ink-3)]">
              Live Deployments
            </p>

            <ul className="mt-3 divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
              {LIVE_SERVICES.map((service) => (
                <li key={service.host}>
                  <a
                    href={service.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 py-2.5 font-mono text-xs transition-colors hover:text-[var(--signal)]"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--signal)]"
                      />
                      <span className="truncate text-[var(--ink)] transition-colors group-hover:text-[var(--signal)]">
                        {service.host}
                      </span>
                    </span>
                    <span className="shrink-0 uppercase tracking-[0.06em] text-[var(--signal)]">
                      live
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-3 font-mono text-xs text-[var(--ink-3)]">
              Ubuntu · Docker Compose · Cloudflare Tunnel
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
