import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass, Database, GraduationCap, Lightbulb, ShieldCheck, Sparkle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/site/PageHeader";
import { CAMPUS_IMAGES } from "@/data/institutions";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About CampusCompare AI — JECRC University Student Project" },
      {
        name: "description",
        content: "CampusCompare AI is a B.Tech 3rd semester Prompt Engineering group project at JECRC University by Charu, Manmohan Panchal and Sahil Sharma.",
      },
      { property: "og:title", content: "About CampusCompare AI" },
      { property: "og:description", content: "Why we built CampusCompare AI and the team behind it." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const TEAM = [
  { name: "Charu", role: "Team member" },
  { name: "Manmohan Panchal", role: "Team member" },
  { name: "Sahil Sharma", role: "Team member" },
];

const VALUES = [
  { icon: Compass, title: "Clarity for students", body: "Choosing a college is one of the biggest decisions a student makes. We bring options across Rajasthan into one clear view." },
  { icon: ShieldCheck, title: "Honesty first", body: "We never present sample numbers as official. Every illustrative figure is labelled, with links to verify on official sources." },
  { icon: Lightbulb, title: "Prompt engineering in practice", body: "Our AI assistant is guided by carefully designed prompts so it answers helpfully and admits what it doesn't know." },
  { icon: Database, title: "Built to grow", body: "The data layer is ready to move to a live database, so verified information can replace demo data over time." },
];

function About() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title={<>Helping Rajasthan's students <span className="text-gradient-brand">choose with confidence</span></>}
        description="CampusCompare AI is a B.Tech 3rd semester Prompt Engineering group project at JECRC University, Jaipur."
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet">Our purpose</p>
            <h2 className="mt-2 text-3xl font-bold">Why CampusCompare AI?</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Information about colleges is scattered across brochures, websites and word of mouth. Students in smaller towns often
              don't know which institutions exist in their own state, let alone how they compare.
            </p>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              CampusCompare AI brings institutions across Rajasthan's districts together: search and filter them, compare up to three
              side by side, read student perspectives and ask an AI assistant questions in plain language.
            </p>
            <div className="mt-6 flex gap-3">
              <Button asChild variant="hero"><Link to="/explore">Start exploring</Link></Button>
              <Button asChild variant="outline"><Link to="/assistant">Ask the AI</Link></Button>
            </div>
          </div>
          <div className="relative">
            <img src={CAMPUS_IMAGES.campusLibrary} alt="Students studying in a university library" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lift" />
            <div className="absolute -bottom-6 -left-4 rounded-2xl bg-card p-4 shadow-lift sm:-left-8">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground">
                  <GraduationCap className="size-5" aria-hidden />
                </div>
                <div>
                  <div className="font-display font-semibold">JECRC University</div>
                  <div className="text-xs text-muted-foreground">B.Tech · 3rd Semester · Prompt Engineering</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <div key={v.title} className="rounded-2xl border bg-card p-6 shadow-card">
              <v.icon className="size-6 text-violet" aria-hidden />
              <h3 className="mt-4 font-semibold">{v.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{v.body}</p>
            </div>
          ))}
        </div>

        <section className="mt-24">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-violet">The team</p>
          <h2 className="mt-2 text-center text-3xl font-bold">Built by students, for students</h2>
          <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-3">
            {TEAM.map((m) => (
              <div key={m.name} className="card-hover rounded-2xl border bg-card p-6 text-center shadow-card">
                <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-gradient-brand font-display text-2xl font-bold text-primary-foreground shadow-glow">
                  {m.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{m.name}</h3>
                <p className="text-sm text-muted-foreground">{m.role}</p>
                <p className="mt-1 text-xs text-muted-foreground">B.Tech, JECRC University</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24 rounded-3xl bg-gradient-panel p-8 text-hero-foreground sm:p-12">
          <div className="flex items-start gap-4">
            <Sparkle className="mt-1 size-6 shrink-0 text-violet-soft" aria-hidden />
            <div>
              <h2 className="text-2xl font-bold">A note on data</h2>
              <p className="mt-3 max-w-3xl text-hero-foreground/80">
                Institution names, locations, founding years and official websites refer to real Rajasthan institutions. Fees,
                placement figures, ratings and reviews are illustrative demo data created for this project. We don't show
                accreditation grades — please verify those and all other details on official institution websites, NAAC and NIRF.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
