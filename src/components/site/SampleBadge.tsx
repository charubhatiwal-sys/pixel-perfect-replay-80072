import { FlaskConical, Info } from "lucide-react";
import { cn } from "@/lib/utils";

/** Small pill that marks a figure as illustrative demo data. */
export function SampleBadge({ className, label = "Sample data" }: { className?: string; label?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-warning/40 bg-warning-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-warning-foreground",
        className,
      )}
    >
      <FlaskConical className="size-3" aria-hidden />
      {label}
    </span>
  );
}

/** Full-width notice explaining that figures are not official. */
export function DemoNotice({ className, children }: { className?: string; children?: React.ReactNode }) {
  return (
    <div
      role="note"
      className={cn(
        "flex items-start gap-3 rounded-xl border border-warning/40 bg-warning-soft px-4 py-3 text-sm text-warning-foreground",
        className,
      )}
    >
      <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
      <p>
        {children ?? (
          <>
            <strong>Demonstration data.</strong> Fees, placement figures and ratings shown here are illustrative samples for a
            student project — not official numbers. Always confirm details, including accreditation, on the institution's
            official website, NAAC and NIRF.
          </>
        )}
      </p>
    </div>
  );
}
