import { ArrowRight, BarChart3, Cloud, Download, Layers3, Workflow } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const FOCUS_AREAS = [
  {
    icon: Layers3,
    title: "Full stack products",
    description: "User-facing features, APIs, and the systems that connect them.",
  },
  {
    icon: Cloud,
    title: "Cloud & backend",
    description: "Reliable serverless services and data workflows on AWS.",
  },
  {
    icon: BarChart3,
    title: "AI & analytics",
    description: "Useful AI features and data insights for real decisions.",
  },
  {
    icon: Workflow,
    title: "Automation & internal tools",
    description: "Workflows that help teams move faster and follow up on time.",
  },
];

export default function HeroSection() {
  return (
    <section className="hero-shell relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:gap-20">
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
              <span className="live-dot" aria-hidden="true" /> Full Stack Engineer · AI & Analytics
            </p>
            <h1 className="mt-6 max-w-3xl text-[clamp(3.2rem,6.6vw,6rem)] leading-[1.02] font-semibold tracking-[-.065em] text-[var(--text-ink)]">
              Hi, I&apos;m <span className="text-[var(--accent)]">Harish.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-[var(--text-ink-2)] sm:text-2xl">
              I build software that makes complex work feel simple.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
              I build full stack products, cloud services, analytics, workflow automations, and internal tools that help teams get work done.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#projects" className="hero-primary group inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">
                View projects <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a href={PROFILE.resumePath} download className="hero-secondary inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">
                <Download size={16} /> Download résumé
              </a>
            </div>
            <p className="mt-7 text-sm text-[var(--text-muted)]">Based in India · Open to global opportunities</p>
          </div>

          <div className="hero-focus-panel rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8">
            <p className="text-sm font-semibold text-[var(--text-ink)]">What I work on</p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">Engineering across the product, from interface to infrastructure.</p>
            <div className="mt-7 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
              {FOCUS_AREAS.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex gap-4 py-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]"><Icon size={19} strokeWidth={1.8} /></div>
                  <div>
                    <h2 className="font-semibold text-[var(--text-ink)]">{title}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">{description}</p>
                  </div>
                </div>
              ))}
            </div>
            <a href="#experience" className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] hover:underline">See my experience <ArrowRight size={15} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
