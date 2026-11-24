import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  Cpu,
  GitCompareArrows,
  GraduationCap,
  Landmark,
  MapPinned,
  Scale,
  ShieldCheck,
  Stethoscope,
  Palette,
  Wheat,
  FlaskConical,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/site/SearchBar";
import { InstitutionCard } from "@/components/site/InstitutionCard";
import { DemoNotice } from "@/components/site/SampleBadge";
import { HERO_IMAGE, INSTITUTIONS, type CourseType } from "@/data/institutions";
import { countByDistrict } from "@/lib/institutions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CampusCompare AI — Explore & Compare Rajasthan Colleges" },
      {
        name: "description",
        content:
          "Search colleges and universities across Rajasthan, compare up to three side by side, and ask an AI assistant your admission questions.",
      },
      { property: "og:title", content: "CampusCompare AI — Explore & Compare Rajasthan Colleges" },
      { property: "og:description", content: "Explore Colleges. Compare Universities. Choose Your Future." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const FEATURED = ["iit-jodhpur", "mnit-jaipur", "bits-pilani", "jecrc-university", "banasthali-vidyapith", "iim-udaipur"];

const COURSES: { type: CourseType; icon: typeof Cpu; blurb: string }[] = [
  { type: "Engineering", icon: Cpu, blurb: "B.Tech, B.E., M.Tech" },
  { type: "Management", icon: Briefcase, blurb: "BBA, MBA, PGDM" },
  { type: "Medical", icon: Stethoscope, blurb: "MBBS, Nursing, MD" },
  { type: "Science", icon: FlaskConical, blurb: "B.Sc, M.Sc, Integrated" },
  { type: "Law", icon: Scale, blurb: "BA LLB, LLB, LLM" },
  { type: "Design", icon: Palette, blurb: "B.Des, B.Arch" },
  { type: "Arts", icon: BookOpen, blurb: "BA, MA, Humanities" },
  { type: "Agriculture", icon: Wheat, blurb: "Agri-engineering" },
];

const FEATURES = [
  { icon: MapPinned, title: "Rajasthan-wide search", body: "Filter by district, city, course, government or private, college or university." },
  { icon: GitCompareArrows, title: "Side-by-side compare", body: "Pick up to three institutions and see fees, placements and facilities in one table." },
  { icon: Bot, title: "AI admission assistant", body: "Ask questions in plain language and get guidance on choosing the right campus." },
  { icon: BarChart3, title: "Visual placement insights", body: "Charts that make packages and placement trends easy to read." },
  { icon: ShieldCheck, title: "Honest labelling", body: "Every sample figure is clearly marked, with links to official sources to verify." },
  { icon: GraduationCap, title: "Student reviews", body: "Read campus experiences by rating, program and institution." },
];

function Home() {
  const featured = FEATURED.map((s) => INSTITUTIONS.find((i) => i.slug === s)).filter((i) => i !== undefined);
  const districts = countByDistrict();
  const gov = INSTITUTIONS.filter((i) => i.ownership === "Government").length;
  const unis = INSTITUTIONS.filter((i) => i.kind === "University").length;

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-deep">
        <img src={HERO_IMAGE} alt="Sandstone university campus in Rajasthan at sunset" className="absolute inset-0 -z-10 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-hero" />
        <div className="mx-auto max-w-7xl px-4 pb-24 pt-20 sm:px-6 lg:px-8 lg:pb-32 lg:pt-28">
          <div className="max-w-3xl">
            <span className="animate-rise inline-flex items-center gap-2 rounded-full border border-hero-foreground/20 bg-hero-foreground/10 px-3 py-1 text-xs font-medium text-hero-foreground backdrop-blur">
              <Landmark className="size-3.5" aria-hidden /> {INSTITUTIONS.length} institutions · {districts.length} districts of Rajasthan
            </span>
            <h1 className="animate-rise mt-6 text-4xl font-extrabold leading-[1.05] text-hero-foreground sm:text-5xl lg:text-7xl">
              Explore Colleges.
              <br />
              Compare Universities.
              <br />
              <span className="text-gradient-brand">Choose Your Future.</span>
            </h1>
            <p className="animate-rise mt-6 max-w-xl text-base text-hero-foreground/80 sm:text-lg">
              CampusCompare AI helps students across Rajasthan discover institutions, compare them side by side and get instant
              answers from an AI assistant.
            </p>
          </div>
          <SearchBar className="animate-rise mt-10 max-w-3xl" />
          <div className="animate-rise mt-5 flex flex-wrap gap-2 text-xs">
            {["Engineering in Jaipur", "IIT Jodhpur", "Udaipur", "MBA", "Women's university"].map((t) => (
              <Link
                key={t}
                to="/explore"
                search={{ q: t === "Engineering in Jaipur" ? "Jaipur" : t === "Women's university" ? "Women" : t }}
                className="rounded-full border border-hero-foreground/20 bg-hero-foreground/5 px-3 py-1.5 text-hero-foreground/85 backdrop-blur transition hover:bg-hero-foreground/15"
              >
                {t}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="relative z-10 mx-auto -mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border shadow-lift md:grid-cols-4">
          {[
            { k: INSTITUTIONS.length, l: "Institutions listed" },
            { k: unis, l: "Universities" },
            { k: gov, l: "Government-run" },
            { k: districts.length, l: "Districts covered" },
          ].map((s) => (
            <div key={s.l} className="bg-card p-6 text-center">
              <div className="font-display text-3xl font-bold text-gradient-ink">{s.k}</div>
              <div className="mt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet">Featured institutions</p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Popular picks across Rajasthan</h2>
          </div>
          <Button asChild variant="outline">
            <Link to="/explore">
              View all institutions <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
        <DemoNotice className="mt-6" />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((i) => (
            <InstitutionCard key={i.slug} inst={i} />
          ))}
        </div>
      </section>

      {/* Districts */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-gradient-panel p-8 text-hero-foreground sm:p-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-soft">Explore by district</p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">From the Pink City to the Lake City</h2>
              <p className="mt-4 text-hero-foreground/75">
                Jump straight into institutions in your preferred district — closer to home, or a new city to grow in.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {districts.map((d) => (
                <Link
                  key={d.district}
                  to="/explore"
                  search={{ district: d.district }}
                  className="group rounded-2xl border border-hero-foreground/10 bg-hero-foreground/5 p-4 transition hover:-translate-y-1 hover:border-violet/60 hover:bg-hero-foreground/10"
                >
                  <MapPinned className="size-5 text-violet-soft" aria-hidden />
                  <div className="mt-3 font-display font-semibold">{d.district}</div>
                  <div className="text-xs text-hero-foreground/60">
                    {d.count} institution{d.count > 1 ? "s" : ""}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet">Popular courses</p>
        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">What do you want to study?</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {COURSES.map((c) => {
            const n = INSTITUTIONS.filter((i) => i.courseTypes.includes(c.type)).length;
            return (
              <Link
                key={c.type}
                to="/explore"
                search={{ course: c.type }}
                className="card-hover group rounded-2xl border bg-card p-5 shadow-card"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-secondary text-primary transition group-hover:bg-gradient-brand group-hover:text-primary-foreground">
                  <c.icon className="size-5" aria-hidden />
                </div>
                <div className="mt-4 font-display font-semibold">{c.type}</div>
                <div className="text-xs text-muted-foreground">{c.blurb}</div>
                <div className="mt-3 text-xs font-semibold text-violet">{n} institutions →</div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet">Platform features</p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Everything you need to decide with confidence</h2>
            <p className="mt-4 text-muted-foreground">
              Built as a dashboard for students and parents: search, compare, read and ask — in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="hero" size="lg">
                <Link to="/assistant">
                  <Bot aria-hidden /> Try the AI Assistant
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/compare">
                  <Building2 aria-hidden /> Start comparing
                </Link>
              </Button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-2xl border bg-card p-6 shadow-card">
                <f.icon className="size-6 text-violet" aria-hidden />
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
