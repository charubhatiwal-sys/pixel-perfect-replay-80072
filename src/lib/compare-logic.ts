export const MAX_COMPARE = 3;

export type ToggleResult = { list: string[]; status: "added" | "removed" | "full" };

/** Pure rule: a student can compare at most three institutions at once. */
export function toggleCompare(list: string[], slug: string): ToggleResult {
  if (list.includes(slug)) return { list: list.filter((s) => s !== slug), status: "removed" };
  if (list.length >= MAX_COMPARE) return { list, status: "full" };
  return { list: [...list, slug], status: "added" };
}
