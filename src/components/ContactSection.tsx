"use client";

import { useState } from "react";
import { ArrowUpRight, BookOpen, Check, Copy, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import SectionFrame from "./SectionFrame";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; fallback to mailto
    }
  }

  return (
    <SectionFrame
      id="contact"
      title="Contact"
      subtitle="Open to conversations with recruiters, engineering managers, founders, and fellow builders."
    >
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
        <p className="max-w-2xl text-base leading-relaxed text-[var(--text-ink-3)]">
          If you&apos;re hiring for Full Stack, Backend, Software, or Applied AI
          Engineering roles across any domain or want to discuss building
          scalable products, AI systems, and data platforms internationally —
          I&apos;d love to connect.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={`mailto:${PROFILE.links.email}`}
            className="group flex items-center justify-between rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--bg-elevated)]"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                <Mail className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Email</span>
              </div>
              <p className="mt-1.5 truncate text-sm font-medium text-[var(--text-ink)]">
                {PROFILE.links.email}
              </p>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--text-ink)]" />
          </a>

          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--bg-elevated)]"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                <LinkedInIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>LinkedIn</span>
              </div>
              <p className="mt-1.5 truncate text-sm font-medium text-[var(--text-ink)]">
                /in/harish2101
              </p>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--text-ink)]" />
          </a>

          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--bg-elevated)]"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                <GitHubIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>GitHub</span>
              </div>
              <p className="mt-1.5 truncate text-sm font-medium text-[var(--text-ink)]">
                @HarishSivakumar
              </p>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--text-ink)]" />
          </a>
          <a
            href={PROFILE.links.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--bg-elevated)]"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                <BookOpen className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Medium</span>
              </div>
              <p className="mt-1.5 truncate text-sm font-medium text-[var(--text-ink)]">
                @harish210105
              </p>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--text-ink)]" />
          </a>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
          <span className="font-mono text-xs text-[var(--text-muted)]">
            Prefer copying my email directly?
          </span>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-xs text-[var(--text-ink-3)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text-ink)]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                <span>Copied to clipboard</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                <span>Copy Email Address</span>
              </>
            )}
          </button>
        </div>
      </div>
    </SectionFrame>
  );
}
