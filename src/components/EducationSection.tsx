import { EDUCATION } from "@/data/portfolio";
import SectionFrame from "./SectionFrame";

export default function EducationSection() {
  return (
    <SectionFrame
      id="education"
      index="06"
      title="Education"
      subtitle="Undergraduate computer science foundation paired with early industry engineering experience."
    >
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
        <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-5 sm:flex-row sm:items-start">
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-[var(--text-ink)]">
              {EDUCATION.degree}
            </h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {EDUCATION.institution} · {EDUCATION.location}
            </p>
          </div>

          <div className="flex flex-col items-start gap-1 sm:items-end">
            <span className="rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-xs text-[var(--text-ink-3)]">
              {EDUCATION.period}
            </span>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              {EDUCATION.graduation}
            </span>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-ink-3)]">
            {EDUCATION.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="shrink-0 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3 sm:text-right">
            <p className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
              Academic Standing
            </p>
            <p className="mt-1 font-mono text-xl font-semibold text-[var(--text-ink)]">
              {EDUCATION.cgpa}
            </p>
            <p className="font-mono text-[11px] text-[var(--accent)]">CGPA</p>
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
