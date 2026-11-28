"use client";

import { useCallback, useRef, useState } from "react";
import SectionHeader from "./SectionHeader";
import ProjectDrawer from "./ProjectDrawer";

export interface Project {
  index: string;
  title: string;
  description: string;
  flagship?: boolean;
  facts?: string[];
  stack: string[];
  repoUrl?: string; // omitted for private projects
  privateNote?: string;
  liveUrl?: string;
}

const PROJECTS: Project[] = [
  {
    index: "01",
    title: "CarLogix",
    flagship: true,
    description:
      "Relational vehicle-management platform migrated from a Firebase NoSQL prototype onto Spring Boot 4 and PostgreSQL for strict data integrity.",
    facts: [
      "Redesigned the data model from NoSQL (Firebase) to PostgreSQL with referential integrity.",
      "Spring Boot 4 REST API secured with JWT authentication and role-based access control.",
      "React dashboard and React Native mobile scanner deployed via Docker Compose behind a Cloudflare Tunnel.",
    ],
    stack: [
      "Java",
      "Spring Boot 4",
      "PostgreSQL",
      "React",
      "React Native",
      "Docker",
    ],
    repoUrl: "https://github.com/RaresEduard-Tudor/CarLogix",
    liveUrl: "https://carlogix.rarestudor.com",
  },
  {
    index: "02",
    title: "Threat-IntelD",
    description:
      "FastAPI orchestration engine replacing fragmented manual URL checks with 8 concurrent security lookups (WHOIS, SSL, VirusTotal, Google Safe Browsing) and a React dashboard scoring threats 0–100.",
    stack: ["Python", "FastAPI", "React", "TypeScript", "Docker"],
    repoUrl: "https://github.com/RaresEduard-Tudor/Threat-IntelD",
    liveUrl: "https://threat.rarestudor.com",
  },
  {
    index: "03",
    title: "OBD2-MCP-Server",
    description:
      "Open-source MCP server giving LLMs offline access to 460 automotive OBD2 diagnostic codes through 9 FastMCP tools backed by SQLite FTS5 search.",
    stack: ["Python", "FastMCP", "SQLite", "JSON-RPC"],
    repoUrl: "https://github.com/RaresEduard-Tudor/obd2-mcp-server",
  },
  {
    index: "04",
    title: "Market-Scraper",
    description:
      "Playwright scraper tracking European vehicle prices across 11 markets with configurable filters, SQLite persistence, CSV exports, and cron-scheduled nightly runs on Ubuntu.",
    stack: ["Python", "Playwright", "SQLite", "Linux Cron"],
    repoUrl: "https://github.com/RaresEduard-Tudor/Market-Scraper",
  },
  {
    index: "05",
    title: "F1-Telemetry",
    description:
      "FastF1 CLI tool for comparing Formula 1 fastest laps, inspecting season stats, and generating speed-trace visualizations with local caching for instant replays.",
    stack: ["Python", "FastF1", "Matplotlib", "CLI"],
    repoUrl: "https://github.com/RaresEduard-Tudor/F1-Telemetry",
  },
  {
    index: "06",
    title: "SourceFit",
    description:
      "Self-hosted, offline-first workout and daily-goal tracker PWA for Android: IndexedDB on the client syncing to a Hono + SQLite API, shipped as a single hardened Docker container reachable only over Tailscale.",
    stack: ["TypeScript", "React", "Hono", "SQLite", "PWA", "Docker"],
    privateNote: "private repo",
  },
  {
    index: "07",
    title: "RISE",
    description:
      "Team project for a public-sector client with business analysts and DevOps, where each developer leads one sprint. I was the first project lead, setting up Jira, Confluence and the first sprint. Project details are under NDA.",
    stack: [".NET", "PostgreSQL", "Jira", "Confluence"],
    privateNote: "under NDA",
  },
];

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const handleOpen = useCallback(
    (project: Project, triggerEl: HTMLButtonElement) => {
      triggerRef.current = triggerEl;
      setSelected(project);
    },
    []
  );

  const handleClose = useCallback(() => {
    setSelected(null);
  }, []);

  return (
    <section id="work" className="scroll-mt-24 pb-24 sm:pb-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeader
          index="01"
          title="Work"
          meta="07 Projects · Click title for README"
        />

        <ol className="border-t border-[var(--rule)]">
          {PROJECTS.map((project) => (
            <li
              key={project.title}
              className={`group grid grid-cols-1 gap-y-3 border-b border-[var(--rule)] transition-colors hover:bg-[var(--bg-raised)] md:grid-cols-12 md:gap-x-6 md:items-baseline ${
                project.flagship ? "py-8 sm:py-10" : "py-6"
              }`}
            >
              {/* Index */}
              <div className="flex items-center justify-between md:col-span-1 md:block">
                <span className="font-mono text-xs font-medium tracking-[0.06em] text-[var(--ink-3)] transition-colors group-hover:text-[var(--signal)]">
                  {project.index}
                </span>
                {project.flagship && (
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--signal)] md:hidden">
                    Flagship
                  </span>
                )}
              </div>

              {/* Title + description (+ flagship facts) */}
              <div className="md:col-span-6">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  {project.repoUrl ? (
                    <button
                      type="button"
                      onClick={(e) => handleOpen(project, e.currentTarget)}
                      className={`cursor-pointer text-left font-sans font-bold tracking-[-0.025em] text-[var(--ink)] transition-colors hover:text-[var(--signal)] motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:translate-x-1 ${
                        project.flagship
                          ? "text-[26px] leading-tight sm:text-[28px]"
                          : "text-[22px] leading-tight sm:text-[24px]"
                      }`}
                    >
                      {project.title}
                    </button>
                  ) : (
                    <h3 className="font-sans text-[22px] font-bold leading-tight tracking-[-0.025em] text-[var(--ink)] sm:text-[24px]">
                      {project.title}
                    </h3>
                  )}
                  {project.flagship && (
                    <span className="hidden font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--signal)] md:inline">
                      Flagship
                    </span>
                  )}
                </div>

                <p className="mt-2 max-w-[58ch] text-[15px] leading-[1.6] text-[var(--ink-2)] sm:text-[16px]">
                  {project.description}
                </p>

                {project.flagship && project.facts && (
                  <ul className="mt-4 space-y-1.5 border-l border-[var(--rule)] pl-4 text-[14px] leading-[1.55] text-[var(--ink-2)] sm:text-[15px]">
                    {project.facts.map((fact) => (
                      <li key={fact}>{fact}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Stack */}
              <div className="md:col-span-3">
                <p className="font-mono text-xs leading-[1.6] text-[var(--ink-3)]">
                  {project.stack.join(" · ")}
                </p>
              </div>

              {/* Separate links */}
              <div className="flex items-center gap-4 pt-1 font-mono text-xs tracking-[0.02em] md:col-span-2 md:justify-end md:pt-0">
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--ink-2)] underline-offset-4 transition-colors hover:text-[var(--signal)] hover:underline"
                  >
                    repo &#8599;
                  </a>
                ) : (
                  <span className="uppercase tracking-[0.06em] text-[var(--ink-3)]">
                    {project.privateNote}
                  </span>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--ink)] underline-offset-4 transition-colors hover:text-[var(--signal)] hover:underline"
                  >
                    live &#8599;
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <ProjectDrawer
        project={selected}
        onClose={handleClose}
        triggerRef={triggerRef}
      />
    </section>
  );
}
