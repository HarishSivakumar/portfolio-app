"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Layers,
  ImageIcon,
} from "lucide-react";
import { FEATURED_PROJECTS, PROFILE, type ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "./BrandIcons";
import ProjectDiagram from "./ProjectDiagram";
import SectionFrame from "./SectionFrame";

function ProjectCard({ project }: { project: ProjectItem }) {
  const [expanded, setExpanded] = useState(false);
  const [visualMode, setVisualMode] = useState<"architecture" | "preview">(
    "architecture"
  );

  return (
    <article className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      <div className="p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <div className="flex items-center gap-2.5">
              <h3 className="text-xl font-semibold tracking-tight text-[var(--text-ink)]">
                {project.name}
              </h3>
            </div>
            <p className="mt-1 font-mono text-xs text-[var(--accent)]">
              {project.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-xs text-[var(--text-ink-3)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text-ink)]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
            </a>

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1.5 font-mono text-xs text-[var(--text-ink)] transition-colors hover:opacity-90"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[var(--text-ink-3)]">
          {project.description}
        </p>

        {/* Visual Switcher: Architecture Diagram vs Screenshot Slot */}
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
              System View
            </span>
            <div className="inline-flex rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-0.5 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setVisualMode("architecture")}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 transition-colors ${
                  visualMode === "architecture"
                    ? "bg-[var(--bg-card-hover)] text-[var(--text-ink)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                }`}
              >
                <Layers className="h-3 w-3" />
                <span>Architecture</span>
              </button>
              <button
                type="button"
                onClick={() => setVisualMode("preview")}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 transition-colors ${
                  visualMode === "preview"
                    ? "bg-[var(--bg-card-hover)] text-[var(--text-ink)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                }`}
              >
                <ImageIcon className="h-3 w-3" />
                <span>Preview</span>
              </button>
            </div>
          </div>

          {visualMode === "architecture" ? (
            <ProjectDiagram type={project.diagramType} />
          ) : project.screenshotPath ? (
            <div className="overflow-hidden rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
              <Image
                src={project.screenshotPath}
                alt={`${project.name} screenshot`}
                width={1200}
                height={675}
                className="h-auto w-full object-cover"
              />
            </div>
          ) : (
            <div className="bg-engineering-grid flex min-h-[164px] flex-col items-center justify-center rounded-md border border-dashed border-[var(--border-strong)] bg-[var(--bg-canvas)] px-6 py-8 text-center">
              <ImageIcon className="h-5 w-5 text-[var(--text-muted)]" />
              <p className="mt-2 font-mono text-xs text-[var(--text-secondary)]">
                Project screenshots &amp; demo link slot
              </p>
              <p className="mt-1 max-w-md text-xs text-[var(--text-muted)]">
                Explore the source repository and implementation details on{" "}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent)] underline-offset-4 hover:underline"
                >
                  {project.repoHint}
                </a>
                .
              </p>
            </div>
          )}
        </div>

        {/* Tech Stack */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Expandable Case Study Toggle */}
        <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text-ink)]"
          >
            {expanded ? (
              <ChevronUp className="h-3.5 w-3.5 text-[var(--accent)]" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5 text-[var(--accent)]" />
            )}
            <span>
              {expanded ? "Hide Engineering Case Study" : "Read Engineering Case Study"}
            </span>
          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-4 space-y-4 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 text-sm">
                  <div>
                    <h4 className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                      Problem Context
                    </h4>
                    <p className="mt-1.5 leading-relaxed text-[var(--text-ink-3)]">
                      {project.caseStudy.problem}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                      Architecture Breakdown
                    </h4>
                    <ul className="mt-1.5 space-y-1.5 text-[var(--text-secondary)]">
                      {project.caseStudy.architectureNotes.map((note) => (
                        <li key={note} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                          <span className="leading-relaxed">{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                      Technical Decisions &amp; Trade-offs
                    </h4>
                    <ul className="mt-1.5 space-y-1.5 text-[var(--text-secondary)]">
                      {project.caseStudy.tradeoffs.map((tradeoff) => (
                        <li key={tradeoff} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                          <span className="leading-relaxed">{tradeoff}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                      Engineering Focus
                    </h4>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {project.caseStudy.engineeringFocus.map((focus) => (
                        <span
                          key={focus}
                          className="rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-ink-3)]"
                        >
                          {focus}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                      Evaluation
                    </h4>
                    <p className="mt-1.5 leading-relaxed text-[var(--text-ink-3)]">
                      {project.caseStudy.evaluation}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  return (
    <SectionFrame
      id="projects"
      index="05"
      title="Featured Projects"
      subtitle="Selected AI and systems-oriented builds with architecture schematics, stack breakdowns, and source links."
    >
      <div className="space-y-6">
        {FEATURED_PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}

        <div className="flex flex-col items-start justify-between gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-sm text-[var(--text-secondary)]">
            More repositories, experiments, and code samples are hosted on GitHub.
          </p>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-[var(--accent)] hover:underline"
          >
            <span>Explore GitHub Profile</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </SectionFrame>
  );
}
