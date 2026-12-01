"use client";

import { motion } from "motion/react";

interface ProjectDiagramProps {
  type: "escalate-ai" | "advanced-rag";
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ProjectDiagram({ type }: ProjectDiagramProps) {
  if (type === "escalate-ai") {
    return (
      <div className="bg-engineering-grid overflow-x-auto rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
        <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
          <span>SYSTEM ARCHITECTURE · WORKFLOW &amp; ESCALATION ENGINE</span>
          <span className="flex items-center gap-1.5 text-[var(--text-secondary)]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)]" />
            SCHEMA-VALIDATED
          </span>
        </div>
        <motion.svg
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE }}
          viewBox="0 0 680 164"
          className="h-auto min-w-[540px] w-full"
          role="img"
          aria-label="EscalateAI architecture diagram showing event trigger, context enrichment, LLM triage, deterministic policy routing, and audit logging"
        >
          <defs>
            <marker
              id="arrow-escalate"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
          </defs>

          {/* Base Connectors */}
          <line x1="128" y1="62" x2="162" y2="62" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#arrow-escalate)" />
          <line x1="286" y1="62" x2="320" y2="62" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#arrow-escalate)" />
          <line x1="454" y1="62" x2="488" y2="38" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#arrow-escalate)" />
          <line x1="454" y1="62" x2="488" y2="96" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#arrow-escalate)" />
          <line x1="387" y1="92" x2="387" y2="124" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Animated Signal Pulses */}
          <motion.circle
            r="2.5"
            fill="var(--accent)"
            initial={{ cx: 128, cy: 62, opacity: 0 }}
            animate={{ cx: [128, 160], cy: [62, 62], opacity: [0, 1, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "linear", repeatDelay: 1.2 }}
          />
          <motion.circle
            r="2.5"
            fill="var(--accent)"
            initial={{ cx: 286, cy: 62, opacity: 0 }}
            animate={{ cx: [286, 318], cy: [62, 62], opacity: [0, 1, 0] }}
            transition={{ duration: 1.6, delay: 0.6, repeat: Infinity, ease: "linear", repeatDelay: 1.2 }}
          />
          <motion.circle
            r="2.5"
            fill="var(--accent-end)"
            initial={{ cx: 454, cy: 62, opacity: 0 }}
            animate={{ cx: [454, 486], cy: [62, 38], opacity: [0, 1, 0] }}
            transition={{ duration: 1.6, delay: 1.2, repeat: Infinity, ease: "linear", repeatDelay: 1.2 }}
          />

          {/* Node 1 */}
          <motion.g
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.05, ease: EASE }}
          >
            <rect x="12" y="34" width="116" height="56" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" />
            <text x="70" y="57" textAnchor="middle" fill="var(--text-ink)" fontSize="11" fontFamily="var(--font-geist-mono)">
              Event Trigger
            </text>
            <text x="70" y="74" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-geist-sans)">
              Webhook / Queue
            </text>
          </motion.g>

          {/* Node 2 */}
          <motion.g
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.14, ease: EASE }}
          >
            <rect x="164" y="34" width="122" height="56" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" />
            <text x="225" y="57" textAnchor="middle" fill="var(--text-ink)" fontSize="11" fontFamily="var(--font-geist-mono)">
              LLM Triage
            </text>
            <text x="225" y="74" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-geist-sans)">
              Intent + Context
            </text>
          </motion.g>

          {/* Node 3 */}
          <motion.g
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.23, ease: EASE }}
          >
            <rect x="322" y="34" width="132" height="56" rx="6" fill="var(--bg-surface)" stroke="var(--accent)" strokeOpacity="0.65" />
            <text x="388" y="57" textAnchor="middle" fill="var(--accent)" fontSize="11" fontFamily="var(--font-geist-mono)">
              Policy Router
            </text>
            <text x="388" y="74" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5" fontFamily="var(--font-geist-sans)">
              Deterministic Rules
            </text>
          </motion.g>

          {/* Node 4A */}
          <motion.g
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.32, ease: EASE }}
          >
            <rect x="490" y="14" width="176" height="44" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" />
            <text x="578" y="34" textAnchor="middle" fill="var(--text-ink)" fontSize="10.5" fontFamily="var(--font-geist-mono)">
              Automated Workflow
            </text>
            <text x="578" y="48" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-geist-sans)">
              Tool Execution &amp; APIs
            </text>
          </motion.g>

          {/* Node 4B */}
          <motion.g
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.38, ease: EASE }}
          >
            <rect x="490" y="74" width="176" height="44" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" />
            <text x="578" y="94" textAnchor="middle" fill="var(--text-ink)" fontSize="10.5" fontFamily="var(--font-geist-mono)">
              Human Escalation
            </text>
            <text x="578" y="108" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-geist-sans)">
              Priority Handoff + Context
            </text>
          </motion.g>

          {/* Footer Bar */}
          <rect x="260" y="124" width="256" height="28" rx="4" fill="var(--bg-surface-alt)" stroke="var(--border-hairline)" />
          <text x="388" y="142" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-geist-mono)">
            State Persistence &amp; Audit Trail
          </text>
        </motion.svg>
      </div>
    );
  }

  return (
    <div className="bg-engineering-grid overflow-x-auto rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
      <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
        <span>SYSTEM ARCHITECTURE · HYBRID DENSE + SPARSE RAG</span>
        <span className="flex items-center gap-1.5 text-[var(--text-secondary)]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)]" />
          GROUNDED PIPELINE
        </span>
      </div>
      <motion.svg
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.45, ease: EASE }}
        viewBox="0 0 680 164"
        className="h-auto min-w-[540px] w-full"
        role="img"
        aria-label="Advanced RAG architecture diagram showing document ingestion, parsing and chunking, hybrid dense and sparse indexing, retrieval fusion, and grounded LLM synthesis"
      >
        <defs>
          <marker
            id="arrow-rag"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
          </marker>
        </defs>

        {/* Connectors */}
        <line x1="126" y1="62" x2="156" y2="62" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#arrow-rag)" />
        <line x1="274" y1="62" x2="306" y2="38" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#arrow-rag)" />
        <line x1="274" y1="62" x2="306" y2="92" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#arrow-rag)" />
        <line x1="432" y1="38" x2="466" y2="62" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#arrow-rag)" />
        <line x1="432" y1="92" x2="466" y2="62" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#arrow-rag)" />
        <line x1="566" y1="62" x2="588" y2="62" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#arrow-rag)" />

        {/* Animated Signal Pulses */}
        <motion.circle
          r="2.5"
          fill="var(--accent)"
          initial={{ cx: 126, cy: 62, opacity: 0 }}
          animate={{ cx: [126, 154], cy: [62, 62], opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear", repeatDelay: 1.4 }}
        />
        <motion.circle
          r="2.5"
          fill="var(--accent)"
          initial={{ cx: 274, cy: 62, opacity: 0 }}
          animate={{ cx: [274, 304], cy: [62, 38], opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, delay: 0.5, repeat: Infinity, ease: "linear", repeatDelay: 1.4 }}
        />
        <motion.circle
          r="2.5"
          fill="var(--accent-end)"
          initial={{ cx: 432, cy: 38, opacity: 0 }}
          animate={{ cx: [432, 464], cy: [38, 62], opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, delay: 1.0, repeat: Infinity, ease: "linear", repeatDelay: 1.4 }}
        />
        <motion.circle
          r="2.5"
          fill="var(--accent-end)"
          initial={{ cx: 566, cy: 62, opacity: 0 }}
          animate={{ cx: [566, 587], cy: [62, 62], opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, delay: 1.5, repeat: Infinity, ease: "linear", repeatDelay: 1.4 }}
        />

        {/* Node 1 */}
        <motion.g
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.35, delay: 0.05, ease: EASE }}
        >
          <rect x="12" y="34" width="114" height="56" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="69" y="57" textAnchor="middle" fill="var(--text-ink)" fontSize="11" fontFamily="var(--font-geist-mono)">
            Ingestion
          </text>
          <text x="69" y="74" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-geist-sans)">
            PDF / Docs / Web
          </text>
        </motion.g>

        {/* Node 2 */}
        <motion.g
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.35, delay: 0.13, ease: EASE }}
        >
          <rect x="158" y="34" width="116" height="56" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="216" y="57" textAnchor="middle" fill="var(--text-ink)" fontSize="11" fontFamily="var(--font-geist-mono)">
            Parse &amp; Chunk
          </text>
          <text x="216" y="74" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-geist-sans)">
            Layout + Metadata
          </text>
        </motion.g>

        {/* Node 3A */}
        <motion.g
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.35, delay: 0.21, ease: EASE }}
        >
          <rect x="308" y="14" width="124" height="44" rx="6" fill="var(--bg-surface)" stroke="var(--accent)" strokeOpacity="0.65" />
          <text x="370" y="34" textAnchor="middle" fill="var(--accent)" fontSize="10.5" fontFamily="var(--font-geist-mono)">
            Dense Vectors
          </text>
          <text x="370" y="48" textAnchor="middle" fill="var(--text-secondary)" fontSize="9" fontFamily="var(--font-geist-sans)">
            Semantic Embeddings
          </text>
        </motion.g>

        {/* Node 3B */}
        <motion.g
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.35, delay: 0.27, ease: EASE }}
        >
          <rect x="308" y="70" width="124" height="44" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="370" y="90" textAnchor="middle" fill="var(--text-ink)" fontSize="10.5" fontFamily="var(--font-geist-mono)">
            Sparse Vectors
          </text>
          <text x="370" y="104" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-geist-sans)">
            Lexical Exact Match
          </text>
        </motion.g>

        {/* Node 4 */}
        <motion.g
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.35, delay: 0.35, ease: EASE }}
        >
          <rect x="468" y="34" width="98" height="56" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="517" y="57" textAnchor="middle" fill="var(--text-ink)" fontSize="10.5" fontFamily="var(--font-geist-mono)">
            Hybrid Rank
          </text>
          <text x="517" y="74" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-geist-sans)">
            Fusion + Filter
          </text>
        </motion.g>

        {/* Node 5 */}
        <motion.g
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.35, delay: 0.43, ease: EASE }}
        >
          <rect x="590" y="34" width="80" height="56" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="630" y="57" textAnchor="middle" fill="var(--text-ink)" fontSize="10.5" fontFamily="var(--font-geist-mono)">
            LLM
          </text>
          <text x="630" y="74" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-geist-sans)">
            Citations
          </text>
        </motion.g>

        {/* Footer */}
        <rect x="158" y="126" width="408" height="26" rx="4" fill="var(--bg-surface-alt)" stroke="var(--border-hairline)" />
        <text x="362" y="143" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-geist-mono)">
          Context Assembly · Metadata Scoping · Grounded Response
        </text>
      </motion.svg>
    </div>
  );
}
