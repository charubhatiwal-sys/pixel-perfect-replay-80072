CREATE TABLE public.reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  institution_slug TEXT NOT NULL CHECK (institution_slug ~ '^[a-z0-9-]{2,80}$'),
  author_name TEXT NOT NULL DEFAULT 'Anonymous student' CHECK (char_length(btrim(author_name)) BETWEEN 1 AND 60),
  program TEXT CHECK (program IS NULL OR char_length(program) <= 80),
  rating SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  title TEXT NOT NULL CHECK (char_length(btrim(title)) BETWEEN 3 AND 100),
  body TEXT NOT NULL CHECK (char_length(btrim(body)) BETWEEN 20 AND 2000),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX reviews_institution_created_idx ON public.reviews (institution_slug, created_at DESC);

GRANT SELECT, INSERT ON public.reviews TO anon, authenticated;
GRANT ALL ON public.reviews TO service_role;

ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read reviews" ON public.reviews FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Anyone can post a review" ON public.reviews FOR INSERT TO anon, authenticated WITH CHECK (true);