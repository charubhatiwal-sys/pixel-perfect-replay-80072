import { useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SearchBar({ className, initial = "" }: { className?: string; initial?: string }) {
  const [q, setQ] = useState(initial);
  const navigate = useNavigate();
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        const query = q.trim();
        void navigate({ to: "/explore", search: query ? { q: query } : {} });
      }}
      className={cn("flex w-full items-center gap-2 rounded-2xl bg-card p-2 shadow-lift ring-1 ring-border", className)}
    >
      <Search className="ml-3 size-5 shrink-0 text-muted-foreground" aria-hidden />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search by college, city, district or course — e.g. “B.Tech Jaipur”"
        aria-label="Search institutions"
        className="h-11 min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground sm:text-base"
      />
      <Button type="submit" variant="hero" size="lg" className="rounded-xl px-5">
        Search
      </Button>
    </form>
  );
}
