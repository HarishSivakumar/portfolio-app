"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import SectionFrame from "./SectionFrame";

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("backend");

  const visibleCategories =
    selectedCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <SectionFrame
      id="skills"
      index="04"
      title="Technical Skills"
      subtitle="Tools, languages, cloud primitives, and AI infrastructure used across production engineering work."
    >
      <div className="space-y-6">
        <div
          role="group"
          aria-label="Filter skills by category"
          className="flex flex-wrap gap-1.5"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`rounded border px-2.5 py-1 font-mono text-xs transition-colors ${
              selectedCategory === "all"
                ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--text-ink)]"
                : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-ink)]"
            }`}
          >
            All categories ({SKILL_CATEGORIES.length})
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={`rounded border px-2.5 py-1 font-mono text-xs transition-colors ${
                  active
                    ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--text-ink)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-ink)]"
                }`}
              >
                {category.name}
              </button>
            );
          })}
        </div>

        <div className="divide-y divide-[var(--border-hairline)] overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <AnimatePresence initial={false} mode="popLayout">
            {visibleCategories.map((category) => (
              <motion.div
                layout="position"
                key={category.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 gap-4 p-5 transition-colors hover:bg-[var(--bg-elevated)] sm:grid-cols-12 sm:gap-6"
              >
                <div className="sm:col-span-4">
                  <h3 className="text-sm font-medium text-[var(--text-ink)]">
                    {category.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {category.summary}
                  </p>
                </div>

                <div className="flex flex-wrap content-start gap-2 sm:col-span-8">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-xs text-[var(--text-ink-3)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-ink)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </SectionFrame>
  );
}
