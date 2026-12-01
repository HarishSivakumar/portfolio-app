"use client";

import { ArrowRight, Download, Mail } from "lucide-react";
import { motion } from "motion/react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import HeroSpecPanel from "./HeroSpecPanel";
import { ParallaxFloat } from "./MotionPrimitives";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function HeroSection() {
  return (
    <section className="py-16 sm:py-22 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs tracking-wide text-[var(--accent)] sm:text-sm">
              {PROFILE.identity}
            </p>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[var(--text-ink)] sm:text-5xl">
              {PROFILE.name}
            </h1>

            <p className="mt-4 max-w-2xl text-xl leading-snug font-normal text-[var(--text-ink-2)] sm:text-2xl">
              {PROFILE.headline}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
              {PROFILE.heroSummary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-md bg-[var(--btn-primary-bg)] px-4 py-2.5 text-sm font-medium text-[var(--btn-primary-text)] transition-all hover:bg-[var(--btn-primary-hover)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <span>View My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href={PROFILE.resumePath}
                download
                className="inline-flex items-center gap-2 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2.5 text-sm font-medium text-[var(--text-ink)] transition-colors hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>

              <a
                href="#about"
                className="inline-flex items-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-ink)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-card-hover)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                About Me
              </a>

              <a
                href="#contact"
                className="inline-flex items-center rounded-md border border-transparent px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-ink)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                Contact
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[var(--border-hairline)] pt-6 text-sm text-[var(--text-secondary)]">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[var(--text-ink)]"
              >
                <GitHubIcon className="h-4 w-4 text-[var(--text-muted)]" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[var(--text-ink)]"
              >
                <LinkedInIcon className="h-4 w-4 text-[var(--text-muted)]" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${PROFILE.links.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-[var(--text-ink)]"
              >
                <Mail className="h-4 w-4 text-[var(--text-muted)]" />
                <span>Email</span>
              </a>
            </div>
          </motion.div>

          <ParallaxFloat className="lg:col-span-5 lg:pt-2">
            <HeroSpecPanel />
          </ParallaxFloat>
        </div>
      </div>
    </section>
  );
}
