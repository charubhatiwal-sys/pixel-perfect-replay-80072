import { Link } from "@tanstack/react-router";
import mark from "@/assets/assistant-mark.png";
import { cn } from "@/lib/utils";

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="CampusCompare AI home">
      <img src={mark} alt="" className="size-9 rounded-xl shadow-glow" width={36} height={36} />
      <span className={cn("font-display text-lg font-bold tracking-tight", inverted ? "text-hero-foreground" : "text-foreground")}>
        CampusCompare<span className="text-violet"> AI</span>
      </span>
    </Link>
  );
}
