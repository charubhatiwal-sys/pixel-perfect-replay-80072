import type { ReactNode } from "react";

export function PageHeader({ eyebrow, title, description, children }: { eyebrow: string; title: ReactNode; description?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-gradient-panel text-hero-foreground">
      <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-violet/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-1/4 size-80 rounded-full bg-violet/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 lg:px-8 lg:pb-16 lg:pt-16">
        <p className="animate-rise text-xs font-semibold uppercase tracking-[0.2em] text-violet-soft">{eyebrow}</p>
        <h1 className="animate-rise mt-3 max-w-3xl text-3xl font-bold sm:text-4xl lg:text-5xl">{title}</h1>
        {description && <p className="animate-rise mt-4 max-w-2xl text-base text-hero-foreground/75 sm:text-lg">{description}</p>}
        {children && <div className="animate-rise mt-8">{children}</div>}
      </div>
    </section>
  );
}
