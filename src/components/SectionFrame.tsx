import type { ReactNode } from "react";
import { HairlineReveal, Reveal } from "./MotionPrimitives";

interface SectionFrameProps {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export default function SectionFrame({ id, title, subtitle, children }: SectionFrameProps) {
  return (
    <section id={id} className="scroll-mt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8"><HairlineReveal /></div>
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <Reveal y={12}>
          <h2 className="section-heading text-3xl font-semibold text-[var(--text-ink)] sm:text-4xl">{title}</h2>
          {subtitle && <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">{subtitle}</p>}
        </Reveal>
        <Reveal delay={0.05} y={14} className="section-content mt-10">{children}</Reveal>
      </div>
    </section>
  );
}
