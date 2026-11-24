import { Link, useRouterState } from "@tanstack/react-router";
import { GitCompareArrows, X } from "lucide-react";
import { useCompare } from "@/lib/compare";
import { MAX_COMPARE } from "@/lib/compare-logic";
import { getInstitution } from "@/lib/institutions";
import { Button } from "@/components/ui/button";

export function CompareTray() {
  const { slugs, remove, clear } = useCompare();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (slugs.length === 0 || pathname === "/compare" || pathname === "/assistant") return null;
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-3xl animate-rise">
      <div className="flex flex-col gap-3 rounded-2xl border border-hero-foreground/10 bg-navy-deep/95 p-3 text-hero-foreground shadow-lift backdrop-blur-md sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 px-1 text-sm font-semibold">
          <GitCompareArrows className="size-4 text-violet-soft" aria-hidden />
          Compare ({slugs.length}/{MAX_COMPARE})
        </div>
        <div className="flex flex-1 flex-wrap gap-2">
          {slugs.map((s) => {
            const inst = getInstitution(s);
            if (!inst) return null;
            return (
              <span key={s} className="inline-flex items-center gap-1 rounded-full bg-hero-foreground/10 py-1 pl-3 pr-1 text-xs">
                {inst.shortName}
                <button
                  onClick={() => remove(s)}
                  className="rounded-full p-1 hover:bg-hero-foreground/20"
                  aria-label={`Remove ${inst.shortName} from compare`}
                >
                  <X className="size-3" />
                </button>
              </span>
            );
          })}
        </div>
        <div className="flex gap-2">
          <Button variant="glass" size="sm" onClick={clear}>
            Clear
          </Button>
          <Button variant="hero" size="sm" asChild>
            <Link to="/compare">Compare now</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
