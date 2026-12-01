import { ENGINEERING_HIGHLIGHTS } from "@/data/portfolio";
import { renderHighlightedMetrics } from "@/lib/formatMetrics";
import { StaggerContainer, StaggerItem } from "./MotionPrimitives";
import SectionFrame from "./SectionFrame";

export default function HighlightsSection() {
  return (
    <SectionFrame
      id="highlights"
      index="02"
      title="Engineering Scope"
      subtitle="Factual production footprint across serverless compute, latency optimization, incident reliability, data pipelines, hybrid RAG, and automation."
    >
      <StaggerContainer
        stagger={0.06}
        className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--border-hairline)] sm:grid-cols-2 lg:grid-cols-3"
      >
        {ENGINEERING_HIGHLIGHTS.map((item) => (
          <StaggerItem
            key={item.label}
            className="flex flex-col justify-between bg-[var(--bg-surface)] p-5 transition-colors hover:bg-[var(--bg-elevated)]"
          >
            <div>
              <p className="font-mono text-2xl font-semibold tracking-tight text-[var(--text-ink)]">
                {item.value}
              </p>
              <h3 className="mt-1.5 text-sm font-medium text-[var(--text-ink-2)]">
                {item.label}
              </h3>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
              {renderHighlightedMetrics(item.detail)}
            </p>
          </StaggerItem>
        ))}
      </StaggerContainer>
      <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
        Operational percentages are approximate internal figures. Their measurement windows and denominators are not published; table counts refer to 30+ tables in each system.
      </p>
    </SectionFrame>
  );
}
