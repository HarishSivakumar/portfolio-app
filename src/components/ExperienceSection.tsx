"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ZIPTIER_EXPERIENCE, type ExperienceDomain } from "@/data/portfolio";
import { renderHighlightedMetrics } from "@/lib/formatMetrics";
import SectionFrame from "./SectionFrame";

const DOMAINS: ExperienceDomain[] = [
  "All",
  "AI & RAG",
  "Cloud & Backend",
  "Data & Analytics",
  "Integrations & Product",
];

export default function ExperienceSection() {
  const [selectedDomain, setSelectedDomain] = useState<ExperienceDomain>("All");
  const [showAllInAllView, setShowAllInAllView] = useState(false);

  const filteredContributions =
    selectedDomain === "All"
      ? ZIPTIER_EXPERIENCE.contributions
      : ZIPTIER_EXPERIENCE.contributions.filter(
          (item) => item.domain === selectedDomain
        );

  const DEFAULT_ALL_LIMIT = 10;
  const shouldTruncate =
    selectedDomain === "All" &&
    !showAllInAllView &&
    filteredContributions.length > DEFAULT_ALL_LIMIT;

  const displayedContributions = shouldTruncate
    ? filteredContributions.slice(0, DEFAULT_ALL_LIMIT)
    : filteredContributions;

  return (
    <SectionFrame
      id="experience"
      index="03"
      title="Experience"
      subtitle="Production engineering inside a US-based AI marketing & sales SaaS startup, progressing from intern to full-time engineer."
    >
      <div className="space-y-8">
        {/* Company Header */}
        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
          <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-[var(--text-ink)]">
                {ZIPTIER_EXPERIENCE.company}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {ZIPTIER_EXPERIENCE.companyContext}
              </p>
            </div>
            <span className="inline-flex w-fit items-center rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1 font-mono text-xs text-[var(--text-ink-3)]">
              {ZIPTIER_EXPERIENCE.overallPeriod}
            </span>
          </div>

          {/* Role Progression Timeline */}
          <div className="mt-6 space-y-5 border-l border-[var(--border-strong)] pl-5">
            {ZIPTIER_EXPERIENCE.roles.map((role, index) => (
              <div key={role.title} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border ${
                    index === 0
                      ? "border-[var(--accent)] bg-[var(--accent)]"
                      : "border-[var(--border-strong)] bg-[var(--bg-canvas)]"
                  }`}
                />
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-base font-medium text-[var(--text-ink)]">
                      {role.title}
                    </h4>
                    <span className="rounded bg-[var(--bg-card-hover)] px-2 py-0.5 font-mono text-[11px] text-[var(--accent)]">
                      {role.type}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {role.period}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {role.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Domain Filter & Contributions */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h4 className="font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">
              Key Contributions ({filteredContributions.length})
            </h4>
            <div
              role="group"
              aria-label="Filter contributions by engineering domain"
              className="flex flex-wrap gap-1.5"
            >
              {DOMAINS.map((domain) => {
                const active = selectedDomain === domain;
                return (
                  <button
                    key={domain}
                    type="button"
                    onClick={() => setSelectedDomain(domain)}
                    className={`rounded border px-2.5 py-1 font-mono text-xs transition-colors ${
                      active
                        ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--text-ink)]"
                        : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-ink)]"
                    }`}
                  >
                    {domain}
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="mt-4 divide-y divide-[var(--border-hairline)] overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            <AnimatePresence initial={false} mode="popLayout">
              {displayedContributions.map((item) => (
                <motion.li
                  layout="position"
                  key={item.text}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col justify-between gap-2 px-5 py-3.5 transition-colors hover:bg-[var(--bg-elevated)] sm:flex-row sm:items-start sm:gap-4"
                >
                  <p className="text-sm leading-relaxed text-[var(--text-ink-3)]">
                    {renderHighlightedMetrics(item.text)}
                  </p>
                  <span className="w-fit shrink-0 rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                    {item.domain}
                  </span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          {selectedDomain === "All" &&
            filteredContributions.length > DEFAULT_ALL_LIMIT && (
              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowAllInAllView((prev) => !prev)}
                  className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text-ink)]"
                >
                  {showAllInAllView
                    ? `Show fewer (${DEFAULT_ALL_LIMIT})`
                    : `Show all ${filteredContributions.length} contributions`}
                </button>
              </div>
            )}
        </div>

        {/* Stack Used */}
        <div>
          <h4 className="font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">
            Production Stack at ZipTier
          </h4>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {ZIPTIER_EXPERIENCE.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-[var(--border-hairline)] bg-[var(--bg-surface-alt)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
