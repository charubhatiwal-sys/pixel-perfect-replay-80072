import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { getInstitution } from "@/lib/institutions";
import { MAX_COMPARE, toggleCompare } from "@/lib/compare-logic";

const STORAGE_KEY = "campuscompare:compare";

interface CompareCtx {
  slugs: string[];
  toggle: (slug: string) => void;
  remove: (slug: string) => void;
  set: (slugs: string[]) => void;
  clear: () => void;
  has: (slug: string) => boolean;
}

const Ctx = createContext<CompareCtx | null>(null);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSlugs(parsed.filter((s): s is string => typeof s === "string" && !!getInstitution(s)).slice(0, MAX_COMPARE));
        }
      }
    } catch {
      /* ignore corrupt storage */
    }
  }, []);

  const persist = useCallback((next: string[]) => {
    setSlugs(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable */
    }
  }, []);

  const toggle = useCallback(
    (slug: string) => {
      const name = getInstitution(slug)?.shortName ?? "Institution";
      const r = toggleCompare(slugs, slug);
      if (r.status === "full") {
        toast.error(`You can compare up to ${MAX_COMPARE} institutions`, {
          description: "Remove one from the compare tray first.",
        });
        return;
      }
      persist(r.list);
      if (r.status === "added") toast.success(`${name} added to compare`);
      else toast(`${name} removed from compare`);
    },
    [slugs, persist],
  );

  const value = useMemo<CompareCtx>(
    () => ({
      slugs,
      toggle,
      remove: (slug) => persist(slugs.filter((s) => s !== slug)),
      set: (next) => persist(next.slice(0, MAX_COMPARE)),
      clear: () => persist([]),
      has: (slug) => slugs.includes(slug),
    }),
    [slugs, toggle, persist],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCompare() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCompare must be used inside CompareProvider");
  return ctx;
}
