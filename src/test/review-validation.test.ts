import { describe, expect, it } from "vitest";
import { validateReview, type ReviewDraft } from "@/lib/review-validation";

const SLUGS = ["jecrc-university", "mnit-jaipur"];
const base: ReviewDraft = {
  institutionSlug: "jecrc-university",
  authorName: "Charu",
  program: "B.Tech CSE",
  rating: 4,
  title: "Lots of clubs",
  body: "Friendly teachers and plenty of tech events every term.",
};

describe("review rules", () => {
  it("accepts a valid review", () => {
    const r = validateReview(base, SLUGS);
    expect(r.ok).toBe(true);
  });

  it("rejects a rating outside 1 to 5 stars", () => {
    expect(validateReview({ ...base, rating: 0 }, SLUGS).ok).toBe(false);
    expect(validateReview({ ...base, rating: 6 }, SLUGS).ok).toBe(false);
  });

  it("requires at least 20 characters of review text", () => {
    expect(validateReview({ ...base, body: "x".repeat(19) }, SLUGS).ok).toBe(false);
    expect(validateReview({ ...base, body: "x".repeat(20) }, SLUGS).ok).toBe(true);
  });

  it("rejects a review over 2000 characters", () => {
    expect(validateReview({ ...base, body: "x".repeat(2001) }, SLUGS).ok).toBe(false);
  });

  it("rejects an institution not in the list", () => {
    expect(validateReview({ ...base, institutionSlug: "made-up-college" }, SLUGS).ok).toBe(false);
  });

  it("uses 'Anonymous student' when no name is given", () => {
    const r = validateReview({ ...base, authorName: "  " }, SLUGS);
    expect(r.ok && r.value.author_name).toBe("Anonymous student");
  });
});
