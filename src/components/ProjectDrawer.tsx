"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import type { Project } from "./Projects";

interface ProjectDrawerProps {
  project: Project | null;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ProjectDrawer({
  project,
  onClose,
  triggerRef,
}: ProjectDrawerProps) {
  const [readme, setReadme] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const drawerRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  const fetchReadme = useCallback(
    async (repoUrl: string, signal: AbortSignal) => {
      setLoading(true);
      setError(false);
      setReadme(null);

      const repoPath = repoUrl.replace("https://github.com/", "");
      const branches = ["main", "master"];

      for (const branch of branches) {
        try {
          const res = await fetch(
            `https://raw.githubusercontent.com/${repoPath}/${branch}/README.md`,
            { signal }
          );
          if (signal.aborted) return;
          if (res.ok) {
            const text = await res.text();
            if (signal.aborted) return;
            setReadme(text);
            setLoading(false);
            return;
          }
        } catch {
          if (signal.aborted) return;
        }
      }

      if (!signal.aborted) {
        setError(true);
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    if (!project) {
      setReadme(null);
      setLoading(false);
      setError(false);
      return;
    }

    const controller = new AbortController();
    fetchReadme(project.repoUrl, controller.signal);

    return () => {
      controller.abort();
    };
  }, [project, fetchReadme]);

  useEffect(() => {
    if (project) {
      wasOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      const rafId = window.requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          e.preventDefault();
          onClose();
          return;
        }

        if (e.key === "Tab" && drawerRef.current) {
          const focusable = Array.from(
            drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
          );
          if (focusable.length === 0) return;

          const first = focusable[0];
          const last = focusable[focusable.length - 1];

          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener("keydown", handleKeyDown);

      return () => {
        window.cancelAnimationFrame(rafId);
        document.body.style.overflow = previousOverflow;
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [project, onClose, triggerRef]);

  const repoPath = project
    ? project.repoUrl.replace("https://github.com/", "")
    : "";

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.18 }}
          className="fixed inset-0 z-50 flex justify-end"
          style={{ backgroundColor: "var(--overlay)" }}
          onClick={onClose}
        >
          <motion.div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-drawer-title"
            tabIndex={-1}
            initial={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.22,
              ease: "easeOut",
            }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-2xl flex-col border-l border-[var(--rule)] bg-[var(--bg-raised)] text-[var(--ink)]"
          >
            {/* Mono repo header */}
            <div className="flex items-center justify-between gap-4 border-b border-[var(--rule)] px-5 py-3.5 sm:px-7">
              <p className="min-w-0 truncate font-mono text-xs tracking-[0.02em] text-[var(--ink-3)]">
                {repoPath}
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close README drawer"
                className="shrink-0 cursor-pointer font-mono text-xs tracking-[0.04em] text-[var(--ink-2)] transition-colors hover:text-[var(--signal)]"
              >
                [ close ]
              </button>
            </div>

            {/* Title, stack & links */}
            <div className="border-b border-[var(--rule)] px-5 py-5 sm:px-7">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                <h2
                  id="project-drawer-title"
                  className="font-sans text-2xl font-bold tracking-[-0.025em] text-[var(--ink)]"
                >
                  <span className="mr-2.5 font-mono text-xs font-medium text-[var(--signal)]">
                    {project.index}
                  </span>
                  {project.title}
                </h2>
                <div className="flex items-center gap-4 font-mono text-xs">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--ink-2)] underline-offset-4 transition-colors hover:text-[var(--signal)] hover:underline"
                  >
                    repo &#8599;
                  </a>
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
              </div>
              <p className="mt-2 font-mono text-xs text-[var(--ink-3)]">
                {project.stack.join(" · ")}
              </p>
            </div>

            {/* README body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
              {loading && (
                <p className="py-12 font-mono text-xs uppercase tracking-[0.06em] text-[var(--ink-3)]">
                  Loading README.md...
                </p>
              )}

              {error && (
                <div className="py-10 font-mono text-xs text-[var(--ink-2)]">
                  <p>Could not load README.md from GitHub.</p>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-[var(--signal)] underline-offset-4 hover:underline"
                  >
                    Open repository on GitHub &#8599;
                  </a>
                </div>
              )}

              {readme && (
                <div className="prose-custom">
                  <ReactMarkdown>{readme}</ReactMarkdown>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
