
import SectionHeader from "./SectionHeader";

interface SpecRow {
  key: string;
  value: string;
}

const SPEC_ROWS: SpecRow[] = [
  {
    key: "Languages",
    value: "Java, Python, TypeScript, JavaScript, C#, C++, SQL",
  },
  {
    key: "Backend",
    value:
      "Spring Boot 4, .NET, FastAPI, Node.js, REST APIs, JWT authentication",
  },
  {
    key: "Frontend",
    value: "React, Next.js, React Native, Tailwind CSS",
  },
  {
    key: "AI & Protocols",
    value:
      "Model Context Protocol (MCP) servers with FastMCP, JSON-RPC, offline LLM tool-calling",
  },
  {
    key: "Databases",
    value:
      "PostgreSQL (relational modeling, Firebase-to-PostgreSQL migrations), SQLite (embedded & FTS5)",
  },
  {
    key: "Infrastructure",
    value:
      "Self-hosted headless Ubuntu server, Docker & Docker Compose, Cloudflare Tunnel, static IP, SSH tunneling, firewall management",
  },
  {
    key: "DevOps & Tooling",
    value:
      "GitHub Actions CI/CD, Git (branching, rebasing), cron-scheduled Python workflows, Playwright, Postman & Insomnia",
  },
];

export default function Stack() {

  return (
    <section id="stack" className="scroll-mt-24 pb-24 sm:pb-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeader
          index="02"
          title="Stack"
          meta="07 Domains"
        />

        <dl className="border-t border-[var(--rule)]">
          {SPEC_ROWS.map((row) => (
            <div
              key={row.key}
              className="grid grid-cols-1 gap-y-1.5 border-b border-[var(--rule)] py-4 md:grid-cols-12 md:gap-x-6 md:items-baseline"
            >
              <dt className="font-mono text-xs uppercase tracking-[0.06em] text-[var(--ink-3)] md:col-span-3">
                {row.key}
              </dt>
              <dd className="text-[16px] leading-[1.6] text-[var(--ink)] md:col-span-9">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
