import { INSTITUTIONS, type CourseType, type Institution, type InstitutionKind, type Ownership } from "@/data/institutions";

/**
 * Data access layer. Today it reads the bundled demo list; later these functions
 * can query a database table with the same shape without changing the pages.
 */
export interface InstitutionFilters {
  q?: string;
  district?: string;
  ownership?: Ownership;
  kind?: InstitutionKind;
  course?: CourseType;
}

export function filterInstitutions(list: Institution[], f: InstitutionFilters): Institution[] {
  const q = f.q?.trim().toLowerCase() ?? "";
  return list.filter((i) => {
    if (q) {
      const hay = [i.name, i.shortName, i.city, i.district, i.category, ...i.programs, ...i.courseTypes]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (f.district && i.district !== f.district) return false;
    if (f.ownership && i.ownership !== f.ownership) return false;
    if (f.kind && i.kind !== f.kind) return false;
    if (f.course && !i.courseTypes.includes(f.course)) return false;
    return true;
  });
}

export function listInstitutions(f: InstitutionFilters = {}): Institution[] {
  return filterInstitutions(INSTITUTIONS, f);
}

export function getInstitution(slug: string): Institution | undefined {
  return INSTITUTIONS.find((i) => i.slug === slug);
}

export function formatFees(i: Institution): string {
  const { feesLakhMin: a, feesLakhMax: b } = i.sample;
  const fmt = (n: number) => (n < 1 ? `₹${Math.round(n * 100)}K` : `₹${n.toFixed(1)}L`);
  return `${fmt(a)} – ${fmt(b)} / yr`;
}

export function hasPlacementData(i: Institution): boolean {
  return i.sample.placementRate > 0;
}

export function countByDistrict(): { district: string; count: number }[] {
  const map = new Map<string, number>();
  for (const i of INSTITUTIONS) map.set(i.district, (map.get(i.district) ?? 0) + 1);
  return [...map.entries()].map(([district, count]) => ({ district, count })).sort((a, b) => b.count - a.count);
}
