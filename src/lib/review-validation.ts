/** Rules for a student-submitted review. Mirrors the limits enforced by the database. */
export interface ReviewDraft {
  institutionSlug: string;
  authorName: string;
  program: string;
  rating: number;
  title: string;
  body: string;
}

export const REVIEW_LIMITS = {
  bodyMin: 20,
  bodyMax: 2000,
  titleMin: 3,
  titleMax: 100,
  nameMax: 60,
  programMax: 80,
} as const;

export type ReviewInsert = {
  institution_slug: string;
  author_name: string;
  program: string | null;
  rating: number;
  title: string;
  body: string;
};

export type ValidationResult = { ok: true; value: ReviewInsert } | { ok: false; error: string };

export function validateReview(d: ReviewDraft, knownSlugs: readonly string[]): ValidationResult {
  const body = d.body.trim();
  const title = d.title.trim();
  const name = d.authorName.trim() || "Anonymous student";
  const program = d.program.trim();

  if (!knownSlugs.includes(d.institutionSlug)) return { ok: false, error: "Please choose an institution." };
  if (!Number.isInteger(d.rating) || d.rating < 1 || d.rating > 5) return { ok: false, error: "Please pick a rating from 1 to 5 stars." };
  if (title.length < REVIEW_LIMITS.titleMin) return { ok: false, error: "Please add a short title (at least 3 characters)." };
  if (title.length > REVIEW_LIMITS.titleMax) return { ok: false, error: "Title is too long (max 100 characters)." };
  if (body.length < REVIEW_LIMITS.bodyMin) return { ok: false, error: "Please write at least 20 characters." };
  if (body.length > REVIEW_LIMITS.bodyMax) return { ok: false, error: "Review is too long (max 2000 characters)." };
  if (name.length > REVIEW_LIMITS.nameMax) return { ok: false, error: "Name is too long (max 60 characters)." };
  if (program.length > REVIEW_LIMITS.programMax) return { ok: false, error: "Course name is too long (max 80 characters)." };

  return {
    ok: true,
    value: { institution_slug: d.institutionSlug, author_name: name, program: program || null, rating: d.rating, title, body },
  };
}
