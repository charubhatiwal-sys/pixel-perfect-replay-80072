import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { ReviewInsert } from "@/lib/review-validation";

/** A review posted by a real visitor and saved in the database. */
export interface CommunityReview {
  id: string;
  institutionSlug: string;
  author: string;
  program: string | null;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
}

type Row = {
  id: string;
  institution_slug: string;
  author_name: string;
  program: string | null;
  rating: number;
  title: string;
  body: string;
  created_at: string;
};

const toReview = (r: Row): CommunityReview => ({
  id: r.id,
  institutionSlug: r.institution_slug,
  author: r.author_name,
  program: r.program,
  rating: r.rating,
  title: r.title,
  body: r.body,
  createdAt: r.created_at,
});

export const communityReviewsQuery = () =>
  queryOptions({
    queryKey: ["community-reviews"],
    queryFn: async (): Promise<CommunityReview[]> => {
      const { data, error } = await supabase
        .from("reviews")
        .select("id, institution_slug, author_name, program, rating, title, body, created_at")
        .order("created_at", { ascending: false })
        .limit(200);
      if (error) throw new Error(error.message);
      return (data ?? []).map(toReview);
    },
  });

export async function postReview(input: ReviewInsert): Promise<CommunityReview> {
  const { data, error } = await supabase
    .from("reviews")
    .insert(input)
    .select("id, institution_slug, author_name, program, rating, title, body, created_at")
    .single();
  if (error) throw new Error(error.message);
  return toReview(data);
}
