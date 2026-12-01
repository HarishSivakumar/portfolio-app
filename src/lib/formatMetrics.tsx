import type { ReactNode } from "react";

const METRIC_PATTERN =
  /(Google Analytics 4|~?\d+(?:[–-]\d+)?(?:\+|%| (?:MB|seconds|hours|hrs\/wk))?)/g;

/**
 * Highlights quantitative metrics (counts, percentages, latencies, capacities)
 * in bold high-contrast ink while leaving product version numbers like "Google Analytics 4" unbolded.
 */
export function renderHighlightedMetrics(text: string): ReactNode[] {
  const parts = text.split(METRIC_PATTERN);

  return parts.map((part, index) => {
    if (!part || part === "Google Analytics 4") {
      return part;
    }

    if (/^~?\d/.test(part)) {
      return (
        <strong
          key={`${index}-${part}`}
          className="font-semibold text-[var(--text-ink)]"
        >
          {part}
        </strong>
      );
    }

    return part;
  });
}
