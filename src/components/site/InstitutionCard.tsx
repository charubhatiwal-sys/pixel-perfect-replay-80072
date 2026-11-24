import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, GitCompareArrows, MapPin } from "lucide-react";
import type { Institution } from "@/data/institutions";
import { formatFees, hasPlacementData } from "@/lib/institutions";
import { useCompare } from "@/lib/compare";
import { Button } from "@/components/ui/button";
import { SampleBadge } from "./SampleBadge";
import { StarRating } from "./StarRating";

export function InstitutionCard({ inst }: { inst: Institution }) {
  const { has, toggle } = useCompare();
  const inCompare = has(inst.slug);
  return (
    <article className="group card-hover flex flex-col overflow-hidden rounded-2xl border bg-card shadow-card">
      <Link to="/college/$slug" params={{ slug: inst.slug }} className="relative block aspect-[16/10] overflow-hidden">
        <img
          src={inst.image}
          alt={`${inst.name} campus (illustrative photo)`}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/10 to-transparent" />
        <div className="absolute left-3 top-3 flex gap-1.5">
          <span className="rounded-full bg-card/95 px-2.5 py-1 text-[11px] font-semibold text-primary">{inst.ownership}</span>
          <span className="rounded-full bg-violet px-2.5 py-1 text-[11px] font-semibold text-violet-foreground">{inst.kind}</span>
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1.5 text-xs font-medium text-hero-foreground">
          <MapPin className="size-3.5" aria-hidden />
          {inst.city}, {inst.district} district
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <p className="text-xs font-medium text-violet">{inst.category}</p>
          <Link to="/college/$slug" params={{ slug: inst.slug }}>
            <h3 className="mt-1 line-clamp-2 text-lg font-semibold leading-snug transition-colors hover:text-violet">{inst.name}</h3>
          </Link>
          <p className="mt-1 text-xs text-muted-foreground">Est. {inst.established}</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {inst.courseTypes.slice(0, 4).map((c) => (
            <span key={c} className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
              {c}
            </span>
          ))}
          {inst.courseTypes.length > 4 && (
            <span className="rounded-md bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">+{inst.courseTypes.length - 4}</span>
          )}
        </div>
        <div className="mt-auto rounded-xl bg-muted/70 p-3">
          <div className="mb-2 flex items-center justify-between">
            <StarRating value={inst.sample.rating} />
            <SampleBadge />
          </div>
          <dl className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <dt className="text-muted-foreground">Fees</dt>
              <dd className="font-semibold">{formatFees(inst)}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Avg. package</dt>
              <dd className="font-semibold">{hasPlacementData(inst) ? `₹${inst.sample.avgPackageLpa} LPA` : "N/A"}</dd>
            </div>
          </dl>
        </div>
        <div className="flex gap-2">
          <Button
            variant={inCompare ? "violet" : "outline"}
            size="sm"
            className="flex-1"
            onClick={() => toggle(inst.slug)}
            aria-pressed={inCompare}
          >
            {inCompare ? <Check aria-hidden /> : <GitCompareArrows aria-hidden />}
            {inCompare ? "In compare" : "Add to compare"}
          </Button>
          <Button asChild size="sm" variant="default">
            <Link to="/college/$slug" params={{ slug: inst.slug }}>
              Details <ArrowUpRight aria-hidden />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
