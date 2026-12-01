import type { ReactNode } from "react";
import { HairlineReveal, Reveal } from "./MotionPrimitives";

interface SectionFrameProps {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export default function SectionFrame({
  id,
  index,
  title,
  subtitle,
  children,
}: SectionFrameProps) {
  return (
    <section id={id} className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <HairlineReveal />
      </div>

      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal y={14} className="lg:sticky lg:top-24">
              <div className="flex items-center gap-2.5 font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">
                <span className="text-[var(--accent)]">{index}</span>
                <span>/</span>
                <span>{title}</span>
              </div>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text-ink)] sm:text-3xl">
                {title}
              </h2>
              {subtitle && (
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
                  {subtitle}
                </p>
              )}
            </Reveal>
          </div>

          <Reveal delay={0.06} y={20} className="lg:col-span-8">
            {children}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
