"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PROFILE } from "@/data/portfolio";

type SpecTab = "overview" | "systems";

export default function HeroSpecPanel() {
  const [tab, setTab] = useState<SpecTab>("overview");

  return (
    <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-sm">
      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-surface-alt)] px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)]">
          <span className="h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          <span>engineer.profile</span>
        </div>
        <div className="flex items-center gap-1 rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setTab("overview")}
            className={`rounded px-2 py-0.5 transition-colors ${tab === "overview"
                ? "bg-[var(--bg-card-hover)] text-[var(--text-ink)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
              }`}
          >
            Overview
          </button>
          <button
            type="button"
            onClick={() => setTab("systems")}
            className={`rounded px-2 py-0.5 transition-colors ${tab === "systems"
                ? "bg-[var(--bg-card-hover)] text-[var(--text-ink)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
              }`}
          >
            Systems
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {tab === "overview" ? (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="divide-y divide-[var(--border-hairline)] text-sm"
          >
            <div className="grid grid-cols-3 gap-3 px-4 py-3">
              <span className="font-mono text-xs text-[var(--text-muted)]">role</span>
              <span className="col-span-2 text-[var(--text-ink)]">
                Full Stack Engineer, AI &amp; Analytics
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 px-4 py-3">
              <span className="font-mono text-xs text-[var(--text-muted)]">company</span>
              <span className="col-span-2 text-[var(--text-secondary)]">
                ZipTier · AI SaaS Startup
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 px-4 py-3">
              <span className="font-mono text-xs text-[var(--text-muted)]">education</span>
              <span className="col-span-2 text-[var(--text-secondary)]">
                B.Tech CSE, Bennett University (8.99 CGPA)
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 px-4 py-3">
              <span className="font-mono text-xs text-[var(--text-muted)]">focus</span>
              <span className="col-span-2 text-[var(--text-secondary)]">
                Serverless AWS, Hybrid RAG, Data Pipelines
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 px-4 py-3">
              <span className="font-mono text-xs text-[var(--text-muted)]">status</span>
              <span className="col-span-2 flex items-center gap-2 text-[var(--text-ink)]">
                <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                <span>{PROFILE.availability}</span>
              </span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="systems"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="bg-engineering-grid p-4 font-mono text-xs leading-relaxed"
          >
            <div className="space-y-3">
              <div>
                <p className="text-[var(--text-muted)]"># Compute &amp; API Surface</p>
                <p className="mt-1 text-[var(--text-ink)]">
                  API Gateway (REST / GraphQL) → AWS Lambda (60+) → Step Functions
                </p>
              </div>
              <div className="border-t border-[var(--border-hairline)] pt-3">
                <p className="text-[var(--text-muted)]"># Retrieval &amp; Extraction</p>
                <p className="mt-1 text-[var(--text-ink)]">
                  LlamaParse / Firecrawl → Bedrock Embeddings → Pinecone (Dense + Sparse)
                </p>
              </div>
              <div className="border-t border-[var(--border-hairline)] pt-3">
                <p className="text-[var(--text-muted)]"># Persistence &amp; Warehouse</p>
                <p className="mt-1 text-[var(--text-ink)]">
                  DynamoDB (30+ tables) · Redshift (30+ tables, MVs, CTEs)
                </p>
              </div>
              <div className="border-t border-[var(--border-hairline)] pt-3">
                <p className="text-[var(--text-muted)]"># Observability &amp; Alerts</p>
                <p className="mt-1 text-[var(--text-ink)]">
                  CloudWatch (20+ widgets) · SES Anomaly Reporting
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
