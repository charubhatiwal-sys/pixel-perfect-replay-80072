import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink, Plus, Trophy, X } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PageHeader } from "@/components/site/PageHeader";
import { DemoNotice, SampleBadge } from "@/components/site/SampleBadge";
import { StarRating } from "@/components/site/StarRating";
import { INSTITUTIONS, type Institution } from "@/data/institutions";
import { formatFees, getInstitution, hasPlacementData } from "@/lib/institutions";
import { useCompare } from "@/lib/compare";
import { MAX_COMPARE } from "@/lib/compare-logic";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/compare")({
  head: () => ({
    meta: [
      { title: "Compare Colleges Side by Side — CampusCompare AI" },
      { name: "description", content: "Select up to three Rajasthan colleges or universities and compare fees, placements, facilities and more." },
      { property: "og:title", content: "Compare Colleges Side by Side — CampusCompare AI" },
      { property: "og:description", content: "Compare up to three Rajasthan institutions in one clear table." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Compare,
});

type Row = { label: string; sample?: boolean; render: (i: Institution) => ReactNode; best?: (list: Institution[]) => string | undefined };

const bestBy = (fn: (i: Institution) => number, dir: "max" | "min" = "max") => (list: Institution[]) => {
  const valid = list.filter((i) => fn(i) > 0);
  if (valid.length < 2) return undefined;
  return valid.reduce((a, b) => (dir === "max" ? (fn(b) > fn(a) ? b : a) : fn(b) < fn(a) ? b : a)).slug;
};

const ROWS: Row[] = [
  { label: "Location", render: (i) => `${i.city}, ${i.district}` },
  { label: "Type", render: (i) => i.category },
  { label: "Ownership", render: (i) => i.ownership },
  { label: "Established", render: (i) => i.established },
  { label: "Course areas", render: (i) => i.courseTypes.join(", ") },
  { label: "Programs", render: (i) => i.programs.join(", ") },
  { label: "Annual fees", sample: true, render: (i) => formatFees(i), best: bestBy((i) => i.sample.feesLakhMax, "min") },
  { label: "Average package", sample: true, render: (i) => (hasPlacementData(i) ? `₹${i.sample.avgPackageLpa} LPA` : "N/A"), best: bestBy((i) => i.sample.avgPackageLpa) },
  { label: "Highest package", sample: true, render: (i) => (hasPlacementData(i) ? `₹${i.sample.highestPackageLpa} LPA` : "N/A"), best: bestBy((i) => i.sample.highestPackageLpa) },
  { label: "Placement rate", sample: true, render: (i) => (hasPlacementData(i) ? `${i.sample.placementRate}%` : "N/A"), best: bestBy((i) => i.sample.placementRate) },
  { label: "Student–faculty ratio", sample: true, render: (i) => `${i.sample.studentFacultyRatio} : 1`, best: bestBy((i) => i.sample.studentFacultyRatio, "min") },
  { label: "Library volumes", sample: true, render: (i) => `~${i.sample.libraryBooks.toLocaleString("en-IN")}`, best: bestBy((i) => i.sample.libraryBooks) },
  { label: "Hostel", render: (i) => (i.sample.hostel ? "Available" : "Not confirmed") },
  { label: "Student rating", sample: true, render: (i) => <span className="inline-flex items-center gap-2"><StarRating value={i.sample.rating} /> {i.sample.rating}</span>, best: bestBy((i) => i.sample.rating) },
  {
    label: "Accreditation",
    render: (i) => (
      <a href={i.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-violet hover:underline">
        Verify officially <ExternalLink className="size-3" aria-hidden />
      </a>
    ),
  },
];

function Compare() {
  const { slugs, set, remove } = useCompare();
  const selected = slugs.map(getInstitution).filter((i): i is Institution => !!i);

  const setSlot = (idx: number, slug: string) => {
    const next = [...slugs];
    next[idx] = slug;
    set(next.filter(Boolean));
  };

  return (
    <>
      <PageHeader
        eyebrow="Compare"
        title="Compare up to three institutions side by side"
        description="Pick institutions below or use “Add to compare” on any card. Highlighted cells show the stronger sample value."
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {Array.from({ length: MAX_COMPARE }).map((_, idx) => {
            const inst = selected[idx];
            const options = INSTITUTIONS.filter((i) => !slugs.includes(i.slug) || i.slug === inst?.slug);
            return (
              <div key={idx} className={cn("rounded-2xl border p-4 shadow-card", inst ? "bg-card" : "border-dashed bg-muted/40")}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Slot {idx + 1}</span>
                  {inst && (
                    <Button variant="ghost" size="icon-sm" onClick={() => remove(inst.slug)} aria-label={`Remove ${inst.shortName}`}>
                      <X />
                    </Button>
                  )}
                </div>
                {inst && <img src={inst.image} alt="" className="mb-3 aspect-[16/9] w-full rounded-xl object-cover" />}
                <Select
                  value={inst?.slug ?? ""}
                  onValueChange={(v) => setSlot(inst ? idx : selected.length, v)}
                  disabled={!inst && idx > selected.length}
                >
                  <SelectTrigger aria-label={`Choose institution for slot ${idx + 1}`}>
                    <SelectValue placeholder={<span className="inline-flex items-center gap-2"><Plus className="size-4" /> Choose an institution</span>} />
                  </SelectTrigger>
                  <SelectContent>
                    {options.map((o) => (
                      <SelectItem key={o.slug} value={o.slug}>
                        {o.shortName} — {o.city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            );
          })}
        </div>

        <DemoNotice className="mt-6" />

        {selected.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed bg-card p-12 text-center">
            <p className="font-display text-lg font-semibold">Nothing to compare yet</p>
            <p className="mt-1 text-sm text-muted-foreground">Choose institutions above, or browse and tap “Add to compare”.</p>
            <Button asChild variant="hero" className="mt-5">
              <Link to="/explore">Browse institutions</Link>
            </Button>
          </div>
        ) : (
          <div className="mt-8 overflow-x-auto rounded-2xl border bg-card shadow-card">
            <table className="w-full min-w-[720px] border-collapse text-sm">
              <thead>
                <tr className="bg-gradient-panel text-hero-foreground">
                  <th scope="col" className="w-48 p-4 text-left font-display font-semibold">Criteria</th>
                  {selected.map((i) => (
                    <th key={i.slug} scope="col" className="p-4 text-left align-top">
                      <Link to="/college/$slug" params={{ slug: i.slug }} className="font-display text-base font-semibold hover:underline">
                        {i.shortName}
                      </Link>
                      <div className="text-xs font-normal text-hero-foreground/70">{i.name}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => {
                  const best = r.best?.(selected);
                  return (
                    <tr key={r.label} className="border-t align-top">
                      <th scope="row" className="bg-muted/50 p-4 text-left font-medium">
                        <div className="flex flex-col items-start gap-1">
                          {r.label}
                          {r.sample && <SampleBadge />}
                        </div>
                      </th>
                      {selected.map((i) => (
                        <td key={i.slug} className={cn("p-4", best === i.slug && "bg-violet-soft/60 font-semibold")}>
                          <span className="inline-flex items-start gap-1.5">
                            {best === i.slug && <Trophy className="mt-0.5 size-3.5 shrink-0 text-violet" aria-label="Best in row" />}
                            {r.render(i)}
                          </span>
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
