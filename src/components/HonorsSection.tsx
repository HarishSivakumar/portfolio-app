"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Award, BadgeCheck } from "lucide-react";
import {
  CERTIFICATIONS,
  HONORS_AND_AWARDS,
  type CertificationCategory,
} from "@/data/portfolio";
import SectionFrame from "./SectionFrame";

type CertFilter = "All" | CertificationCategory;

const CERT_FILTERS: CertFilter[] = ["All", "AI & ML", "Security", "Analytics & CS"];

export default function HonorsSection() {
  const [certFilter, setCertFilter] = useState<CertFilter>("All");
  const [showAllCerts, setShowAllCerts] = useState(false);

  const matchingCerts =
    certFilter === "All"
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.category === certFilter);
  const filteredCerts = showAllCerts ? matchingCerts : matchingCerts.slice(0, 4);

  return (
    <SectionFrame
      id="honors"
      title="Professional Recognition & Certifications"
      subtitle="Alumni roundtable recognition, engineering challenges, and technical credentials across AI, analytics, and security."
    >
      <div className="space-y-10">
        {/* Honors & Awards */}
        <div>
          <h3 className="font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">
            Professional Recognition &amp; Awards ({HONORS_AND_AWARDS.length})
          </h3>

          <div className="mt-3 divide-y divide-[var(--border-hairline)] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            {HONORS_AND_AWARDS.map((honor) => (
              <div
                key={honor.title}
                className="flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-[var(--bg-elevated)] sm:flex-row sm:items-start"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Award
                      className="h-4 w-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <h4 className="text-base font-medium text-[var(--text-ink)]">
                      {honor.title}
                    </h4>
                  </div>

                  <p className="text-sm text-[var(--text-ink-3)]">{honor.outcome}</p>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-muted)]">
                    <span>{honor.issuerOrContext}</span>
                    {honor.association && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{honor.association}</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 flex-row items-center gap-3 sm:flex-col sm:items-end sm:gap-2">
                  <span className="rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-xs text-[var(--text-ink-3)]">
                    {honor.date}
                  </span>

                  {honor.credentialUrl && (
                    <a
                      href={honor.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent)] hover:underline"
                    >
                      <span>Credential</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Licenses & Certifications */}
        <div id="certifications" className="scroll-mt-24">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">
              Licenses &amp; Certifications ({matchingCerts.length})
            </h3>

            <div
              role="group"
              aria-label="Filter certifications by topic"
              className="flex flex-wrap gap-1.5"
            >
              {CERT_FILTERS.map((filter) => {
                const active = certFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setCertFilter(filter)}
                    className={`rounded border px-2.5 py-1 font-mono text-xs transition-colors ${
                      active
                        ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--text-ink)]"
                        : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-ink)]"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-3 divide-y divide-[var(--border-hairline)] overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            <AnimatePresence initial={false} mode="popLayout">
              {filteredCerts.map((cert) => (
                <motion.div
                  layout="position"
                  key={`${cert.title}-${cert.issued}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col justify-between gap-3 p-4 transition-colors hover:bg-[var(--bg-elevated)] sm:flex-row sm:items-center sm:px-5"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-start gap-2.5">
                      <BadgeCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <h4 className="text-sm font-medium leading-snug text-[var(--text-ink)]">
                        {cert.title}
                      </h4>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 pl-6 text-xs text-[var(--text-secondary)]">
                      <span>{cert.issuer}</span>
                      <span className="text-[var(--text-muted)]" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-mono text-[var(--text-muted)]">
                        Issued {cert.issued}
                      </span>
                      {cert.expires && (
                        <>
                          <span className="text-[var(--text-muted)]" aria-hidden="true">
                            ·
                          </span>
                          <span className="font-mono text-[var(--text-muted)]">
                            {cert.expires}
                          </span>
                        </>
                      )}
                      {cert.credentialId && (
                        <>
                          <span className="text-[var(--text-muted)]" aria-hidden="true">
                            ·
                          </span>
                          <span className="font-mono text-[11px] text-[var(--text-muted)]">
                            ID {cert.credentialId}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 pl-6 sm:pl-0">
                    <span className="rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                      {cert.category}
                    </span>

                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent)] hover:underline"
                      >
                        <span>Verify</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          {matchingCerts.length > 4 && (
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={() => setShowAllCerts((showAll) => !showAll)}
                className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text-ink)]"
              >
                {showAllCerts ? "Show fewer" : `Show all ${matchingCerts.length} credentials`}
              </button>
            </div>
          )}
        </div>
      </div>
    </SectionFrame>
  );
}
