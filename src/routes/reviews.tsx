import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { MessageSquarePlus, Quote } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader } from "@/components/site/PageHeader";
import { DemoNotice, SampleBadge } from "@/components/site/SampleBadge";
import { StarRating } from "@/components/site/StarRating";
import { INSTITUTIONS } from "@/data/institutions";
import { REVIEWS, type Review } from "@/data/reviews";
import { getInstitution } from "@/lib/institutions";
import { cn } from "@/lib/utils";

interface ReviewSearch {
  institution?: string;
}

export const Route = createFileRoute("/reviews")({
  validateSearch: (s: Record<string, unknown>): ReviewSearch =>
    typeof s["institution"] === "string" && getInstitution(s["institution"]) ? { institution: s["institution"] } : {},
  head: () => ({
    meta: [
      { title: "Student Reviews & Ratings (Demo) — CampusCompare AI" },
      { name: "description", content: "Browse demo student reviews and ratings for Rajasthan colleges and universities." },
      { property: "og:title", content: "Student Reviews & Ratings — CampusCompare AI" },
      { property: "og:description", content: "Demo campus reviews by academics, campus life, placements and hostel." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Reviews,
});

const ALL = "__all";

function Reviews() {
  const { institution } = Route.useSearch();
  const navigate = useNavigate({ from: "/reviews" });
  const [minRating, setMinRating] = useState(0);
  const [added, setAdded] = useState<Review[]>([]);
  const [draft, setDraft] = useState({ slug: institution ?? INSTITUTIONS[0]?.slug ?? "", rating: 4, body: "" });

  const all = [...added, ...REVIEWS];
  const list = all.filter((r) => (!institution || r.institutionSlug === institution) && r.rating >= minRating);
  const avg = list.length ? list.reduce((a, r) => a + r.rating, 0) / list.length : 0;
  const dist = [5, 4, 3, 2, 1].map((n) => ({ n, c: list.filter((r) => r.rating === n).length }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (draft.body.trim().length < 20) {
      toast.error("Please write at least 20 characters.");
      return;
    }
    setAdded((a) => [
      {
        id: `local-${Date.now()}`,
        institutionSlug: draft.slug,
        author: "You (preview)",
        program: "—",
        year: "—",
        rating: draft.rating,
        title: "Your review",
        body: draft.body.trim(),
        aspects: { academics: draft.rating, campus: draft.rating, placements: draft.rating, hostel: draft.rating },
      },
      ...a,
    ]);
    setDraft((d) => ({ ...d, body: "" }));
    toast.success("Review added to this preview", { description: "Reviews aren't saved yet — this is a demo." });
  };

  return (
    <>
      <PageHeader eyebrow="Reviews" title="Student reviews & ratings" description="Every review on this page is demonstration content written for this project." />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[320px_1fr] lg:px-8">
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border bg-card p-5 shadow-card">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">Overall</span>
              <SampleBadge label="Demo" />
            </div>
            <div className="mt-3 flex items-end gap-3">
              <span className="font-display text-5xl font-bold">{avg.toFixed(1)}</span>
              <div className="pb-1.5">
                <StarRating value={avg} />
                <div className="text-xs text-muted-foreground">{list.length} reviews</div>
              </div>
            </div>
            <div className="mt-4 space-y-1.5">
              {dist.map((d) => (
                <div key={d.n} className="flex items-center gap-2 text-xs">
                  <span className="w-3">{d.n}</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-gradient-brand" style={{ width: `${list.length ? (d.c / list.length) * 100 : 0}%` }} />
                  </div>
                  <span className="w-5 text-right text-muted-foreground">{d.c}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border bg-card p-5 shadow-card">
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Institution</label>
            <Select
              value={institution ?? ALL}
              onValueChange={(v) => void navigate({ search: v === ALL ? {} : { institution: v }, replace: true })}
            >
              <SelectTrigger aria-label="Filter by institution">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>All institutions</SelectItem>
                {INSTITUTIONS.map((i) => (
                  <SelectItem key={i.slug} value={i.slug}>
                    {i.shortName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <span className="mb-1.5 mt-4 block text-xs font-medium text-muted-foreground">Minimum rating</span>
            <div className="flex flex-wrap gap-1.5">
              {[0, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => setMinRating(n)}
                  aria-pressed={minRating === n}
                  className={cn("rounded-full border px-3 py-1 text-xs font-medium", minRating === n ? "border-transparent bg-primary text-primary-foreground" : "hover:border-violet/50")}
                >
                  {n === 0 ? "Any" : `${n}★+`}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="space-y-6">
          <DemoNotice>
            <strong>Demo reviews.</strong> These reviews were written as sample content for a student project and do not represent real
            students' opinions.
          </DemoNotice>

          <form onSubmit={submit} className="rounded-2xl border bg-card p-5 shadow-card">
            <div className="flex items-center gap-2 font-display font-semibold">
              <MessageSquarePlus className="size-4 text-violet" aria-hidden /> Write a review (preview)
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
              <Select value={draft.slug} onValueChange={(v) => setDraft((d) => ({ ...d, slug: v }))}>
                <SelectTrigger aria-label="Institution to review">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {INSTITUTIONS.map((i) => (
                    <SelectItem key={i.slug} value={i.slug}>
                      {i.shortName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="flex items-center gap-1" role="radiogroup" aria-label="Your rating">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    type="button"
                    key={n}
                    role="radio"
                    aria-checked={draft.rating === n}
                    onClick={() => setDraft((d) => ({ ...d, rating: n }))}
                    className={cn("size-9 rounded-lg text-lg transition", n <= draft.rating ? "text-star" : "text-border hover:text-star/60")}
                    aria-label={`${n} star${n > 1 ? "s" : ""}`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>
            <Textarea
              className="mt-3"
              rows={3}
              value={draft.body}
              onChange={(e) => setDraft((d) => ({ ...d, body: e.target.value }))}
              placeholder="Share what campus life, teaching or placements are like…"
              aria-label="Review text"
            />
            <div className="mt-3 flex justify-end">
              <Button type="submit" variant="hero">Post review</Button>
            </div>
          </form>

          {list.length === 0 && <p className="rounded-2xl border border-dashed p-10 text-center text-sm text-muted-foreground">No reviews match these filters yet.</p>}

          <div className="grid gap-4 md:grid-cols-2">
            {list.map((r) => {
              const inst = getInstitution(r.institutionSlug);
              return (
                <article key={r.id} className="flex flex-col rounded-2xl border bg-card p-5 shadow-card">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center rounded-full bg-gradient-brand font-display text-sm font-bold text-primary-foreground">
                        {r.author.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                      </div>
                      <div>
                        <div className="text-sm font-semibold">{r.author}</div>
                        <div className="text-xs text-muted-foreground">{r.program} · {r.year}</div>
                      </div>
                    </div>
                    <SampleBadge label="Demo" />
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <StarRating value={r.rating} />
                    <span className="text-sm font-semibold">{r.title}</span>
                  </div>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">
                    <Quote className="mr-1 inline size-3.5 -translate-y-0.5 text-violet" aria-hidden />
                    {r.body}
                  </p>
                  <div className="mt-4 grid grid-cols-4 gap-2 border-t pt-3 text-center text-[11px]">
                    {(Object.entries(r.aspects) as [string, number][]).map(([k, v]) => (
                      <div key={k}>
                        <div className="font-display text-sm font-bold">{v}/5</div>
                        <div className="capitalize text-muted-foreground">{k}</div>
                      </div>
                    ))}
                  </div>
                  {inst && (
                    <Link to="/college/$slug" params={{ slug: inst.slug }} className="mt-3 text-xs font-semibold text-violet hover:underline">
                      {inst.name} →
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
