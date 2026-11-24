import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { InstitutionCard } from "@/components/site/InstitutionCard";
import { PageHeader } from "@/components/site/PageHeader";
import { DemoNotice } from "@/components/site/SampleBadge";
import { COURSE_TYPES, DISTRICTS, type CourseType, type InstitutionKind, type Ownership } from "@/data/institutions";
import { listInstitutions } from "@/lib/institutions";
import { cn } from "@/lib/utils";

interface ExploreSearch {
  q?: string;
  district?: string;
  ownership?: Ownership;
  kind?: InstitutionKind;
  course?: CourseType;
}

const OWNERSHIP: Ownership[] = ["Government", "Private"];
const KINDS: InstitutionKind[] = ["University", "College"];

export const Route = createFileRoute("/explore")({
  validateSearch: (s: Record<string, unknown>): ExploreSearch => {
    const out: ExploreSearch = {};
    if (typeof s["q"] === "string" && s["q"]) out.q = s["q"];
    if (typeof s["district"] === "string" && DISTRICTS.includes(s["district"])) out.district = s["district"];
    if (OWNERSHIP.includes(s["ownership"] as Ownership)) out.ownership = s["ownership"] as Ownership;
    if (KINDS.includes(s["kind"] as InstitutionKind)) out.kind = s["kind"] as InstitutionKind;
    if (COURSE_TYPES.includes(s["course"] as CourseType)) out.course = s["course"] as CourseType;
    return out;
  },
  head: () => ({
    meta: [
      { title: "Explore Institutions in Rajasthan — CampusCompare AI" },
      {
        name: "description",
        content: "Search Rajasthan colleges and universities by name, city, district and course, with government/private and course filters.",
      },
      { property: "og:title", content: "Explore Institutions in Rajasthan — CampusCompare AI" },
      { property: "og:description", content: "Filter colleges and universities across Rajasthan by district, course and type." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Explore,
});

const ALL = "__all";

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-sm font-medium transition",
        active ? "border-transparent bg-primary text-primary-foreground shadow-sm" : "bg-card text-muted-foreground hover:border-violet/50 hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

function Explore() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/explore" });
  const [q, setQ] = useState(search.q ?? "");

  useEffect(() => setQ(search.q ?? ""), [search.q]);

  const update = (patch: Partial<Record<keyof ExploreSearch, string | undefined>>) =>
    void navigate({
      search: (prev) => {
        const next: Record<string, string> = {};
        const merged = { ...prev, ...patch };
        for (const [k, v] of Object.entries(merged)) if (v) next[k] = v;
        return next as ExploreSearch;
      },
      replace: true,
    });

  // Debounced text search
  useEffect(() => {
    const t = setTimeout(() => {
      if ((search.q ?? "") !== q.trim()) update({ q: q.trim() || undefined });
    }, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const results = listInstitutions(search);
  const activeCount = [search.q, search.district, search.ownership, search.kind, search.course].filter(Boolean).length;

  return (
    <>
      <PageHeader
        eyebrow="Explore institutions"
        title="Find the right campus in Rajasthan"
        description="Search by name, city, district or course, then narrow down with filters."
      >
        <div className="flex max-w-3xl items-center gap-2 rounded-2xl bg-card p-2 shadow-lift">
          <Search className="ml-3 size-5 text-muted-foreground" aria-hidden />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Try “Jodhpur”, “MBA”, “LNMIIT” or “Law”"
            aria-label="Search institutions"
            className="h-11 min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground"
          />
          {q && (
            <Button variant="ghost" size="icon" onClick={() => setQ("")} aria-label="Clear search" className="text-muted-foreground">
              <X />
            </Button>
          )}
        </div>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl border bg-card p-5 shadow-card">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-display font-semibold">
              <SlidersHorizontal className="size-4 text-violet" aria-hidden /> Filters
              {activeCount > 0 && (
                <span className="rounded-full bg-violet px-2 py-0.5 text-[11px] font-bold text-violet-foreground">{activeCount}</span>
              )}
            </div>
            {activeCount > 0 && (
              <Button variant="ghost" size="sm" onClick={() => { setQ(""); void navigate({ search: {}, replace: true }); }}>
                Reset all
              </Button>
            )}
          </div>
          <div className="mt-4 grid gap-5 lg:grid-cols-[1fr_1fr_auto_auto]">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">District</label>
              <Select value={search.district ?? ALL} onValueChange={(v) => update({ district: v === ALL ? undefined : v })}>
                <SelectTrigger aria-label="District">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL}>All districts</SelectItem>
                  {DISTRICTS.map((d) => (
                    <SelectItem key={d} value={d}>
                      {d}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Course type</label>
              <Select value={search.course ?? ALL} onValueChange={(v) => update({ course: v === ALL ? undefined : v })}>
                <SelectTrigger aria-label="Course type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL}>All courses</SelectItem>
                  {COURSE_TYPES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <span className="mb-1.5 block text-xs font-medium text-muted-foreground">Ownership</span>
              <div className="flex gap-2">
                {OWNERSHIP.map((o) => (
                  <Chip key={o} active={search.ownership === o} onClick={() => update({ ownership: search.ownership === o ? undefined : o })}>
                    {o}
                  </Chip>
                ))}
              </div>
            </div>
            <div>
              <span className="mb-1.5 block text-xs font-medium text-muted-foreground">Type</span>
              <div className="flex gap-2">
                {KINDS.map((k) => (
                  <Chip key={k} active={search.kind === k} onClick={() => update({ kind: search.kind === k ? undefined : k })}>
                    {k}s
                  </Chip>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            Showing <strong className="text-foreground">{results.length}</strong> institution{results.length === 1 ? "" : "s"}
          </p>
        </div>
        <DemoNotice className="mt-4" />

        {results.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed bg-card p-12 text-center">
            <p className="font-display text-lg font-semibold">No institutions match these filters</p>
            <p className="mt-1 text-sm text-muted-foreground">Try removing a filter or searching a different city.</p>
            <Button className="mt-5" variant="outline" onClick={() => { setQ(""); void navigate({ search: {}, replace: true }); }}>
              Clear filters
            </Button>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((i) => (
              <InstitutionCard key={i.slug} inst={i} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
