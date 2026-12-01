import Image from "next/image";
import { ABOUT_PARAGRAPHS, CAREER_INTERESTS, PROFILE } from "@/data/portfolio";
import SectionFrame from "./SectionFrame";

export default function AboutSection() {
  return (
    <SectionFrame
      id="about"
      index="01"
      title="About"
      subtitle="From university CS fundamentals to owning production AI, cloud, and analytics workflows in an early-stage SaaS startup."
    >
      <div className="space-y-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-12">
          <div className="space-y-4 sm:col-span-8">
            {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-[var(--text-ink-3)]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="sm:col-span-4">
            {PROFILE.hasPortrait ? (
              <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                <Image
                  src={PROFILE.portraitPath}
                  alt={`${PROFILE.name} portrait`}
                  width={360}
                  height={440}
                  className="h-auto w-full object-cover"
                />
              </div>
            ) : (
              <div className="flex flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] font-mono text-sm font-medium text-[var(--accent)]">
                    {PROFILE.initials}
                  </div>
                  <p className="mt-4 text-sm font-medium text-[var(--text-ink)]">
                    {PROFILE.name}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    Software engineer focused on practical systems, ownership, and real-world product delivery.
                  </p>
                </div>

                <dl className="mt-6 space-y-2.5 border-t border-[var(--border-hairline)] pt-4 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt className="font-mono text-[var(--text-muted)]">Base</dt>
                    <dd className="text-right text-[var(--text-ink-3)]">India (Global / Remote)</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="font-mono text-[var(--text-muted)]">Degree</dt>
                    <dd className="text-right text-[var(--text-ink-3)]">B.Tech CSE &apos;26</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="font-mono text-[var(--text-muted)]">CGPA</dt>
                    <dd className="text-right font-mono text-[var(--text-ink)]">8.99 / 10</dd>
                  </div>
                </dl>
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-[var(--border-hairline)] pt-6">
          <h3 className="font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">
            Target Roles &amp; Engineering Interests
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            Open to opportunities across any industry or domain from fintech, healthcare, and enterprise platforms to developer tools and AI-native products. Particularly interested in international roles, high-ownership teams, and engineering challenges solving meaningful real-world problems.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {CAREER_INTERESTS.map((interest) => (
              <span
                key={interest}
                className="rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-[var(--text-ink-3)]"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
