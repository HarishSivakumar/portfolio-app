import { PROFILE } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-hairline)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-center gap-2 font-mono">
          <span className="text-[var(--text-secondary)]">{PROFILE.name}</span>
          <span>·</span>
          <span>Full Stack Engineer | AI &amp; Analytics</span>
        </div>

        <div className="flex items-center gap-5 font-mono">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--text-ink)]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--text-ink)]"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.links.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--text-ink)]"
          >
            Medium
          </a>
          <a
            href={`mailto:${PROFILE.links.email}`}
            className="transition-colors hover:text-[var(--text-ink)]"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
