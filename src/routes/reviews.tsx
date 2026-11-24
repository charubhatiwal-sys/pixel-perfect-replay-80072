import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { BadgeCheck, Loader2, MessageSquarePlus, Quote } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader } from "@/components/site/PageHeader";
import { DemoNotice, SampleBadge } from "@/components/site/SampleBadge";
import { StarRating } from "@/components/site/StarRating";
import { INSTITUTIONS } from "@/data/institutions";
import { REVIEWS, type Review } from "@/data/reviews";
import { getInstitution } from "@/lib/institutions";
import { validateReview } from "@/lib/review-validation";
import { communityReviewsQuery, postReview, type CommunityReview } from "@/lib/reviews-db";
import { cn } from "@/lib/utils";

interface ReviewSearch {
  institution?: string;
}

export const Route = createFileRoute("/reviews")({
  validateSearch: (s: Record<string, unknown>): ReviewSearch =>
    typeof s["institution"] === "string" && getInstitution(s["institution"]) ? { institution: s["institution"] } : {},
  loader: ({ context }) => context.queryClient.ensureQueryData(communityReviewsQuery()),
  head: () => ({
    meta: [
      { title: "Student Reviews & Ratings — CampusCompare AI" },
      { name: "description", content: "Read and post student reviews and ratings for Rajasthan colleges and universities." },
      { property: "og:title", content: "Student Reviews & Ratings — CampusCompare AI" },
      { property: "og:description", content: "Campus reviews by academics, campus life, placements and hostel — post your own." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Reviews,
});

const ALL = "__all";
const SLUGS = INSTITUTIONS.map((i) => i.slug);

type DisplayReview =
  | ({ source: "demo" } & Review)
  | ({ source: "community" } & CommunityReview);

const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

function Reviews() {
  const { institution } = Route.useSearch();
  const navigate = useNavigate({ from: "/reviews" });
  const queryClient = useQueryClient();
  const { data: community } = useSuspenseQuery(communityReviewsQuery());
  const [minRating, setMinRating] = useState(0);
  const emptyDraft = { authorName: "", program: "", title: "", body: "" };
  const [draft, setDraft] = useState({ slug: institution ?? INSTITUTIONS[0]?.slug ?? "", rating: 4, ...emptyDraft });

  const mutation = useMutation({
    mutationFn: postReview,
    onSuccess: (saved) => {
      queryClient.setQueryData(communityReviewsQuery().queryKey, (old) => [saved, ...(old ?? [])]);
      void queryClient.invalidateQueries({ queryKey: communityReviewsQuery().queryKey });
      setDraft((d) => ({ ...d, ...emptyDraft }));
      toast.success("Thanks! Your review is posted.");
    },
    onError: () => toast.error("Couldn't post your review. Please try again."),
  });

  const all: DisplayReview[] = [
    ...community.map((r) => ({ ...r, source: "community" as const })),
    ...REVIEWS.map((r) => ({ ...r, source: "demo" as const })),
  ];
  const list = all.filter((r) => (!institution || r.institutionSlug === institution) && r.rating >= minRating);
  const avg = list.length ? list.reduce((a, r) => a + r.rating, 0) / list.length : 0;
  const dist = [5, 4, 3, 2, 1].map((n) => ({ n, c: list.filter((r) => r.rating === n).length }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateReview(
      { institutionSlug: draft.slug, authorName: draft.authorName, program: draft.program, rating: draft.rating, title: draft.title, body: draft.body },
      SLUGS,
    );
    if (!result.ok) {
      toast.error(result.error);
      return;
    }
    mutation.mutate(result.value);
  };

  return (
    <>
      <PageHeader eyebrow="Reviews" title="Student reviews & ratings" description="Read what students say and share your own experience of campus life." />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[320px_1fr] lg:px-8">
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border bg-card p-5 shadow-card">
            <span className="text-sm font-semibold">Overall</span>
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
            <p className="mt-4 text-[11px] text-muted-foreground">Includes demo reviews and reviews posted by visitors.</p>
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
            <strong>Two kinds of reviews.</strong> Reviews marked "Demo" were written as sample content for this student project.
            Reviews marked "Posted by a visitor" were shared by people using the site and are not verified.
          </DemoNotice>

          <form onSubmit={submit} className="rounded-2xl border bg-card p-5 shadow-card">
            <div className="flex items-center gap-2 font-display font-semibold">
              <MessageSquarePlus className="size-4 text-violet" aria-hidden /> Write a review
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
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <Input value={draft.authorName} maxLength={60} onChange={(e) => setDraft((d) => ({ ...d, authorName: e.target.value }))} placeholder="Your name (optional)" aria-label="Your name" />
              <Input value={draft.program} maxLength={80} onChange={(e) => setDraft((d) => ({ ...d, program: e.target.value }))} placeholder="Course, e.g. B.Tech CSE (optional)" aria-label="Your course" />
            </div>
            <Input className="mt-3" value={draft.title} maxLength={100} onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))} placeholder="Title, e.g. Great labs, busy fests" aria-label="Review title" />
            <Textarea
              className="mt-3"
              rows={3}
              maxLength={2000}
              value={draft.body}
              onChange={(e) => setDraft((d) => ({ ...d, body: e.target.value }))}
              placeholder="Share what campus life, teaching or placements are like…"
              aria-label="Review text"
            />
            <div className="mt-3 flex items-center justify-between gap-3">
              <p className="text-xs text-muted-foreground">Your review will be visible to everyone.</p>
              <Button type="submit" variant="hero" disabled={mutation.isPending}>
                {mutation.isPending && <Loader2 className="size-4 animate-spin" aria-hidden />}
                Post review
              </Button>
            </div>
          </form>

          {list.length === 0 && <p className="rounded-2xl border border-dashed p-10 text-center text-sm text-muted-foreground">No reviews match these filters yet.</p>}

          <div className="grid gap-4 md:grid-cols-2">
            {list.map((r) => {
              const inst = getInstitution(r.institutionSlug);
              const sub = r.source === "demo" ? `${r.program} · ${r.year}` : [r.program, fmtDate(r.createdAt)].filter(Boolean).join(" · ");
              return (
                <article key={r.id} className="flex flex-col rounded-2xl border bg-card p-5 shadow-card">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center rounded-full bg-gradient-brand font-display text-sm font-bold text-primary-foreground">
                        {r.author.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="text-sm font-semibold">{r.author}</div>
                        <div className="text-xs text-muted-foreground">{sub}</div>
                      </div>
                    </div>
                    {r.source === "demo" ? (
                      <SampleBadge label="Demo" />
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full border border-violet/30 bg-accent px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent-foreground">
                        <BadgeCheck className="size-3" aria-hidden /> Posted by a visitor
                      </span>
                    )}
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <StarRating value={r.rating} />
                    <span className="text-sm font-semibold">{r.title}</span>
                  </div>
                  <p className="mt-2 flex-1 whitespace-pre-line text-sm text-muted-foreground">
                    <Quote className="mr-1 inline size-3.5 -translate-y-0.5 text-violet" aria-hidden />
                    {r.body}
                  </p>
                  {r.source === "demo" && (
                    <div className="mt-4 grid grid-cols-4 gap-2 border-t pt-3 text-center text-[11px]">
                      {(Object.entries(r.aspects) as [string, number][]).map(([k, v]) => (
                        <div key={k}>
                          <div className="font-display text-sm font-bold">{v}/5</div>
                          <div className="capitalize text-muted-foreground">{k}</div>
                        </div>
                      ))}
                    </div>
                  )}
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
