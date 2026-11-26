import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CV, Rares-Eduard Tudor",
  description: "CV of Rares-Eduard Tudor, full-stack developer in Java, .NET, C#, Python and Blazor with a focus on AI.",
};

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function CVPage() {
  return (
    <div className="cv-page">
      {/* ── HEADER ─────────────────────────────────────────── */}
      <header className="cv-header">
        <div>
          <h1>Rares-Eduard Tudor</h1>
          <p className="cv-title">Full-Stack Developer · Java, .NET, Python · AI focus</p>
        </div>
        <ul className="cv-contact">
          <li><a href="mailto:rarestudor5@gmail.com">rarestudor5@gmail.com</a></li>
          <li><a href="https://rarestudor.com" {...ext}>rarestudor.com</a></li>
          <li><a href="https://github.com/RaresEduard-Tudor" {...ext}>github.com/RaresEduard-Tudor</a></li>
          <li>Eeklo, Belgium</li>
          <li><a href="/RaresEduard_Tudor_CV_NL.pdf" download>PDF (Dutch)</a></li>
        </ul>
      </header>

      <hr className="cv-divider" />

      {/* ── PROFILE ────────────────────────────────────────── */}
      <section className="cv-section">
        <h2 className="cv-section-title">Profile</h2>
        <p className="cv-body">
          Applied Computer Science student at HOGENT and full-stack developer in Java, .NET, C#, Python and Blazor,
          with a focus on AI. During my internship (from February 2027) I will build an MCP server that lets AI agents
          carry out tasks in an existing business system, and in my bachelor&rsquo;s thesis I will measure where that
          assistant is faster, more accurate or cheaper than manual work, and where it is not. I work AI-native, but
          critically.
        </p>
      </section>

      {/* ── SKILLS ─────────────────────────────────────────── */}
      <section className="cv-section">
        <h2 className="cv-section-title">Technical Skills</h2>
        <dl className="cv-skills">
          <div className="cv-skill-row">
            <dt>Languages</dt>
            <dd>Java · Python · TypeScript · JavaScript · C# · C++ · SQL</dd>
          </div>
          <div className="cv-skill-row">
            <dt>AI &amp; integration</dt>
            <dd>Model Context Protocol (MCP) · FastMCP · JSON-RPC · REST · LLM tooling</dd>
          </div>
          <div className="cv-skill-row">
            <dt>Backend</dt>
            <dd>Spring Boot 4 · .NET · FastAPI · Node.js · JWT</dd>
          </div>
          <div className="cv-skill-row">
            <dt>Frontend</dt>
            <dd>React · Next.js · Blazor · React Native · Tailwind CSS</dd>
          </div>
          <div className="cv-skill-row">
            <dt>Databases</dt>
            <dd>PostgreSQL · SQLite · Firebase</dd>
          </div>
          <div className="cv-skill-row">
            <dt>DevOps</dt>
            <dd>Docker · Linux (Ubuntu) · Nginx · Git · GitHub Actions (CI/CD)</dd>
          </div>
        </dl>
      </section>

      {/* ── SOFT SKILLS ────────────────────────────────────── */}
      <section className="cv-section">
        <h2 className="cv-section-title">Soft Skills</h2>
        <p className="cv-body">
          Communicative · Team player · Problem solver · Eager to learn · Critical thinker · Independent ·
          Resilient under pressure · Flexible · Organized
        </p>
      </section>

      {/* ── EDUCATION ──────────────────────────────────────── */}
      <section className="cv-section">
        <h2 className="cv-section-title">Education</h2>
        <div className="cv-entry">
          <div className="cv-entry-header">
            <span className="cv-entry-title">Bachelor, Applied Computer Science</span>
          </div>
          <p className="cv-entry-sub">HOGENT</p>
          <ul className="cv-bullets">
            <li>
              <strong>Bachelor&rsquo;s thesis (planned, AI):</strong> impact of an MCP-based AI assistant on the speed,
              accuracy and cost of Dataverse tasks compared with manual work. Co-supervisor: Flowkify.
            </li>
          </ul>
        </div>
      </section>

      {/* ── EXPERIENCE ─────────────────────────────────────── */}
      <section className="cv-section">
        <h2 className="cv-section-title">Experience</h2>
        <div className="cv-entry">
          <div className="cv-entry-header">
            <span className="cv-entry-title">Internship, AI/MCP development · Flowkify</span>
            <span className="cv-entry-date">from Feb 2027 (planned)</span>
          </div>
          <ul className="cv-bullets">
            <li>MCP server that lets AI agents carry out tasks in Microsoft Dataverse, an existing business system.</li>
          </ul>
        </div>
        <div className="cv-entry">
          <div className="cv-entry-header">
            <span className="cv-entry-title">RISE, team project for a federal government client · HOGENT</span>
            <span className="cv-entry-date">Sep – Dec 2026</span>
          </div>
          <p className="cv-entry-sub">.NET · PostgreSQL</p>
          <ul className="cv-bullets">
            <li>Developer in a realistic project team with business analysts and DevOps; each developer leads the project for one sprint.</li>
            <li>First project leader: set up Jira and Confluence and organized the first sprint. Content is under NDA.</li>
          </ul>
        </div>
        <div className="cv-entry">
          <div className="cv-entry-header">
            <span className="cv-entry-title">Crew member · McDonald&rsquo;s, Maldegem</span>
            <span className="cv-entry-date">Nov 2023 – present</span>
          </div>
          <ul className="cv-bullets">
            <li>Teamwork under time pressure, alongside full-time studies.</li>
          </ul>
        </div>
      </section>

      {/* ── PROJECTS ───────────────────────────────────────── */}
      <section className="cv-section">
        <h2 className="cv-section-title">Open Source &amp; Projects</h2>
        <p className="cv-body">Every project has a CI/CD pipeline (GitHub Actions); some run self-hosted on my own Ubuntu server.</p>

        <div className="cv-project">
          <div className="cv-project-header">
            <span className="cv-project-title">Odysseus, contribution</span>
            <span className="cv-project-links">
              <a href="https://github.com/arcahyadi/odysseus/commit/016157019c17ac3ab89b70d85205078706f2e5f7" {...ext}>Commit</a>
            </span>
          </div>
          <p className="cv-project-stack">Python · self-hosted AI workspace</p>
          <ul className="cv-bullets">
            <li>Merged bug fix: NameError when registering a model endpoint for a running serve session.</li>
          </ul>
        </div>

        <div className="cv-project">
          <div className="cv-project-header">
            <span className="cv-project-title">OBD2-MCP-Server</span>
            <span className="cv-project-links">
              <a href="https://github.com/RaresEduard-Tudor/obd2-mcp-server" {...ext}>GitHub</a>
            </span>
          </div>
          <p className="cv-project-stack">Python · FastMCP · SQLite · JSON-RPC</p>
          <ul className="cv-bullets">
            <li>Open-source MCP server that exposes 460 OBD2 diagnostic codes to LLMs through 9 structured tools.</li>
            <li>Chose SQLite FTS5: full-text search in under 1 ms, fully offline, with no external dependencies.</li>
          </ul>
        </div>

        <div className="cv-project">
          <div className="cv-project-header">
            <span className="cv-project-title">CarLogix</span>
            <span className="cv-project-links">
              <a href="https://github.com/RaresEduard-Tudor/CarLogix" {...ext}>GitHub</a>
              {" · "}
              <a href="https://carlogix.rarestudor.com" {...ext}>carlogix.rarestudor.com</a>
            </span>
          </div>
          <p className="cv-project-stack">Java · Spring Boot 4 · PostgreSQL · React Native · Docker</p>
          <ul className="cv-bullets">
            <li>Migrated a Firebase app to PostgreSQL for strict referential integrity; redesigned the data model from scratch.</li>
            <li>REST API secured with JWT and role-based access control; Dockerized and deployed through CI/CD.</li>
          </ul>
        </div>

        <div className="cv-project">
          <div className="cv-project-header">
            <span className="cv-project-title">Threat-IntelD</span>
            <span className="cv-project-links">
              <a href="https://github.com/RaresEduard-Tudor/Threat-IntelD" {...ext}>GitHub</a>
              {" · "}
              <a href="https://threat.rarestudor.com" {...ext}>threat.rarestudor.com</a>
            </span>
          </div>
          <p className="cv-project-stack">Python · FastAPI · React · TypeScript · Docker</p>
          <ul className="cv-bullets">
            <li>Integrated VirusTotal, WHOIS, SSL and Google Safe Browsing into an async FastAPI backend (8 parallel checks) with a React dashboard that gives URLs a threat score from 0 to 100.</li>
          </ul>
        </div>

        <div className="cv-project">
          <div className="cv-project-header">
            <span className="cv-project-title">Market-Scraper</span>
            <span className="cv-project-links">
              <a href="https://github.com/RaresEduard-Tudor/Market-Scraper" {...ext}>GitHub</a>
            </span>
          </div>
          <p className="cv-project-stack">Python · Playwright · SQLite · Linux · Cron</p>
          <ul className="cv-bullets">
            <li>Scraper for 11 European vehicle markets (SQLite, CSV export); runs nightly via cron on my own server.</li>
          </ul>
        </div>
      </section>

      {/* ── AWARDS ─────────────────────────────────────────── */}
      <section className="cv-section">
        <h2 className="cv-section-title">Awards</h2>
        <div className="cv-entry">
          <div className="cv-entry-header">
            <span className="cv-entry-title">1st place, RoboCup Junior Belgium · Technopolis</span>
            <span className="cv-entry-date">2023</span>
          </div>
          <p className="cv-entry-sub">Competition robot with a team of 3; C++ and Micro:bit.</p>
        </div>
      </section>

      {/* ── LANGUAGES & INTERESTS ──────────────────────────── */}
      <section className="cv-section">
        <h2 className="cv-section-title">Languages &amp; Interests</h2>
        <dl className="cv-skills">
          <div className="cv-skill-row">
            <dt>Languages</dt>
            <dd>Dutch (fluent) · English (professional) · Romanian (native)</dd>
          </div>
          <div className="cv-skill-row">
            <dt>Interests</dt>
            <dd>Cars and mechanics, computers, gaming, football</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
