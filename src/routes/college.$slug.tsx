import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  BadgeCheck,
  BedDouble,
  BookOpen,
  Building2,
  CalendarDays,
  Check,
  ExternalLink,
  FlaskConical,
  GitCompareArrows,
  GraduationCap,
  IndianRupee,
  MapPin,
  MessageSquareText,
  TrendingUp,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DemoNotice, SampleBadge } from "@/components/site/SampleBadge";
import { StarRating } from "@/components/site/StarRating";
import { CAMPUS_IMAGES } from "@/data/institutions";
import { formatFees, getInstitution, hasPlacementData } from "@/lib/institutions";
import { useCompare } from "@/lib/compare";

export const Route = createFileRoute("/college/$slug")({
  loader: ({ params }) => {
    const inst = getInstitution(params.slug);
    if (!inst) throw notFound();
    return { inst };
  },
  head: ({ loaderData }) => {
    const inst = loaderData?.inst;
    const title = inst ? `${inst.name} — Courses, Fees & Facilities | CampusCompare AI` : "Institution unavailable | CampusCompare AI";
    const desc = inst ? `${inst.shortName}, ${inst.city}: ${inst.intro}` : "This institution could not be found.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(inst ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Institution not found</h1>
      <p className="mt-2 text-muted-foreground">It may have been removed from our demo list.</p>
      <Button asChild className="mt-6">
        <Link to="/explore">Back to Explore</Link>
      </Button>
    </div>
  ),
  component: CollegeDetails,
});

function CollegeDetails() {
  const { inst } = Route.useLoaderData();
  const { has, toggle } = useCompare();
  const inCompare = has(inst.slug);
  const s = inst.sample;
  const placements = hasPlacementData(inst);

  const facilities = [
    {
      icon: BedDouble,
      title: "Hostel",
      body: s.hostel ? "On-campus hostel accommodation is available (sample description). Check room types and allotment rules officially." : "Hostel availability not confirmed.",
      image: CAMPUS_IMAGES.campusAerial,
    },
    {
      icon: FlaskConical,
      title: "Laboratories",
      body: `Department labs supporting ${inst.courseTypes.slice(0, 3).join(", ")} programs (sample description).`,
      image: CAMPUS_IMAGES.campusLab,
    },
    {
      icon: BookOpen,
      title: "Library",
      body: `Central library with an estimated ~${s.libraryBooks.toLocaleString("en-IN")} volumes (sample figure), plus digital resources.`,
      image: CAMPUS_IMAGES.campusLibrary,
    },
  ];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-deep">
        <img src={inst.image} alt={`${inst.name} (illustrative campus photo)`} className="absolute inset-0 -z-10 size-full object-cover opacity-60" />
        <div className="absolute inset-0 -z-10 bg-gradient-hero" />
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 lg:px-8">
          <Link to="/explore" className="inline-flex items-center gap-1.5 text-sm text-hero-foreground/75 hover:text-hero-foreground">
            <ArrowLeft className="size-4" aria-hidden /> Back to Explore
          </Link>
          <div className="mt-16 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-card/95 px-3 py-1 text-xs font-semibold text-primary">{inst.ownership}</span>
                <span className="rounded-full bg-violet px-3 py-1 text-xs font-semibold text-violet-foreground">{inst.kind}</span>
                <span className="rounded-full border border-hero-foreground/25 px-3 py-1 text-xs text-hero-foreground">{inst.category}</span>
              </div>
              <h1 className="mt-4 text-3xl font-bold text-hero-foreground sm:text-5xl">{inst.name}</h1>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-hero-foreground/80">
                <span className="inline-flex items-center gap-1.5"><MapPin className="size-4" aria-hidden /> {inst.city}, {inst.district} district, Rajasthan</span>
                <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-4" aria-hidden /> Established {inst.established}</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant={inCompare ? "violet" : "hero"} size="lg" onClick={() => toggle(inst.slug)} aria-pressed={inCompare}>
                {inCompare ? <Check aria-hidden /> : <GitCompareArrows aria-hidden />}
                {inCompare ? "Added to compare" : "Add to compare"}
              </Button>
              <Button variant="glass" size="lg" asChild>
                <a href={inst.website} target="_blank" rel="noreferrer">
                  Official website <ExternalLink aria-hidden />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_340px] lg:px-8">
        <div className="space-y-8">
          <DemoNotice />

          <section className="rounded-2xl border bg-card p-6 shadow-card">
            <h2 className="text-xl font-bold">Introduction</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{inst.intro}</p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-3">
              {inst.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 rounded-xl bg-secondary p-3 text-sm font-medium text-secondary-foreground">
                  <Check className="mt-0.5 size-4 shrink-0 text-violet" aria-hidden /> {h}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border bg-card p-6 shadow-card">
            <div className="flex items-center gap-2">
              <GraduationCap className="size-5 text-violet" aria-hidden />
              <h2 className="text-xl font-bold">Courses offered</h2>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {inst.courseTypes.map((c) => (
                <Link key={c} to="/explore" search={{ course: c }} className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90">
                  {c}
                </Link>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {inst.programs.map((p) => (
                <span key={p} className="rounded-lg border px-3 py-1.5 text-sm">
                  {p}
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Program list is indicative; check the official prospectus for current intake and eligibility.</p>
          </section>

          <section className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border bg-card p-6 shadow-card">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2"><IndianRupee className="size-5 text-violet" aria-hidden /><h2 className="text-lg font-bold">Fees</h2></div>
                <SampleBadge />
              </div>
              <p className="mt-4 font-display text-2xl font-bold">{formatFees(inst)}</p>
              <p className="mt-1 text-sm text-muted-foreground">Indicative tuition range for flagship programs. Not official.</p>
            </div>
            <div className="rounded-2xl border bg-card p-6 shadow-card">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2"><TrendingUp className="size-5 text-violet" aria-hidden /><h2 className="text-lg font-bold">Placements</h2></div>
                <SampleBadge />
              </div>
              {placements ? (
                <dl className="mt-4 grid grid-cols-3 gap-3">
                  <div><dt className="text-xs text-muted-foreground">Average</dt><dd className="font-display text-xl font-bold">₹{s.avgPackageLpa}L</dd></div>
                  <div><dt className="text-xs text-muted-foreground">Highest</dt><dd className="font-display text-xl font-bold">₹{s.highestPackageLpa}L</dd></div>
                  <div><dt className="text-xs text-muted-foreground">Placed</dt><dd className="font-display text-xl font-bold">{s.placementRate}%</dd></div>
                </dl>
              ) : (
                <p className="mt-4 text-sm text-muted-foreground">Campus placement figures don't apply in the usual way for this institution (e.g. medical programs lead to internships and residency).</p>
              )}
              <Link to="/placements" className="mt-3 inline-block text-sm font-semibold text-violet hover:underline">See placement charts →</Link>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold">Campus facilities</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {facilities.map((f) => (
                <div key={f.title} className="overflow-hidden rounded-2xl border bg-card shadow-card">
                  <img src={f.image} alt={`${f.title} (illustrative photo)`} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                  <div className="p-5">
                    <div className="flex items-center gap-2"><f.icon className="size-4 text-violet" aria-hidden /><h3 className="font-semibold">{f.title}</h3></div>
                    <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border bg-card p-6 shadow-card">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2"><Users className="size-5 text-violet" aria-hidden /><h2 className="text-lg font-bold">Faculty</h2></div>
                <SampleBadge />
              </div>
              <p className="mt-4 font-display text-2xl font-bold">{s.studentFacultyRatio} : 1</p>
              <p className="mt-1 text-sm text-muted-foreground">Sample student–faculty ratio across ~{s.students.toLocaleString("en-IN")} students.</p>
            </div>
            <div className="rounded-2xl border bg-card p-6 shadow-card">
              <div className="flex items-center gap-2"><BadgeCheck className="size-5 text-violet" aria-hidden /><h2 className="text-lg font-bold">Accreditation & rankings</h2></div>
              <p className="mt-4 text-sm text-muted-foreground">
                We don't display accreditation grades or rankings because we can't verify them here. Check the latest status on:
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button asChild size="sm" variant="outline"><a href="http://www.naac.gov.in" target="_blank" rel="noreferrer">NAAC <ExternalLink aria-hidden /></a></Button>
                <Button asChild size="sm" variant="outline"><a href="https://www.nirfindia.org" target="_blank" rel="noreferrer">NIRF <ExternalLink aria-hidden /></a></Button>
                <Button asChild size="sm" variant="outline"><a href={inst.website} target="_blank" rel="noreferrer">Official site <ExternalLink aria-hidden /></a></Button>
              </div>
            </div>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border bg-card p-6 shadow-card">
            <h2 className="font-display font-semibold">At a glance</h2>
            <dl className="mt-4 space-y-3 text-sm">
              {[
                ["Type", inst.category],
                ["Ownership", inst.ownership],
                ["Location", `${inst.city}, ${inst.district}`],
                ["Established", String(inst.established)],
                ["Programs", `${inst.programs.length}+ listed`],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b pb-3 last:border-0 last:pb-0">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex items-center justify-between rounded-xl bg-muted p-3">
              <div>
                <div className="text-xs text-muted-foreground">Student rating</div>
                <div className="mt-1 flex items-center gap-2"><StarRating value={s.rating} /><span className="text-sm font-semibold">{s.rating}</span></div>
              </div>
              <SampleBadge />
            </div>
            <Button asChild variant="outline" className="mt-3 w-full">
              <Link to="/reviews" search={{ institution: inst.slug }}>Read demo reviews</Link>
            </Button>
          </div>
          <div className="rounded-2xl bg-gradient-panel p-6 text-hero-foreground shadow-lift">
            <Building2 className="size-6 text-violet-soft" aria-hidden />
            <h2 className="mt-3 font-display text-lg font-semibold">Questions about {inst.shortName}?</h2>
            <p className="mt-1 text-sm text-hero-foreground/75">Ask our AI assistant about courses, admissions or how it compares.</p>
            <Button asChild variant="hero" className="mt-4 w-full">
              <Link to="/assistant" search={{ q: `Tell me about ${inst.name} and who it suits best.` }}>
                <MessageSquareText aria-hidden /> Ask AI
              </Link>
            </Button>
          </div>
        </aside>
      </div>
    </>
  );
}
