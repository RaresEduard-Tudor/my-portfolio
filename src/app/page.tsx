import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Stack from "@/components/Stack";
import Contact from "@/components/Contact";

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Stack />
        <Contact />
      </main>

      <footer className="border-t border-[var(--rule)]">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-5 py-8 font-mono text-xs text-[var(--ink-3)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>Self-hosted on a home server behind a Cloudflare Tunnel</p>
          <p>&copy; {year} Rares Tudor</p>
        </div>
      </footer>
    </div>
  );
}
