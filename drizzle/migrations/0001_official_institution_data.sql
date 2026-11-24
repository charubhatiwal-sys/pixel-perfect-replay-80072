-- Roles
CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read their own roles" ON public.user_roles FOR SELECT TO authenticated USING (user_id = auth.uid());

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END;
$$;

-- Institutions
CREATE TABLE public.institutions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]{2,80}$'),
  name TEXT NOT NULL CHECK (char_length(btrim(name)) BETWEEN 2 AND 200),
  institution_type TEXT,
  city TEXT,
  district TEXT,
  state TEXT NOT NULL DEFAULT 'Rajasthan',
  address TEXT,
  introduction TEXT,
  official_website TEXT CHECK (official_website IS NULL OR official_website ~ '^https?://'),
  logo_url TEXT CHECK (logo_url IS NULL OR logo_url ~ '^https?://'),
  source_url TEXT CHECK (source_url IS NULL OR source_url ~ '^https?://'),
  verification_status TEXT NOT NULL DEFAULT 'pending' CHECK (verification_status IN ('pending', 'verified', 'rejected')),
  last_verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
COMMENT ON COLUMN public.institutions.verification_status IS 'Only verified (approved) rows are visible to the public.';
CREATE TRIGGER institutions_updated_at BEFORE UPDATE ON public.institutions FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
GRANT SELECT ON public.institutions TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.institutions TO authenticated;
GRANT ALL ON public.institutions TO service_role;
ALTER TABLE public.institutions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read approved institutions" ON public.institutions FOR SELECT TO anon, authenticated
  USING (verification_status = 'verified');
CREATE POLICY "Admins manage institutions" ON public.institutions FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Visible-parent helper for child tables
CREATE OR REPLACE FUNCTION public.institution_is_public(_id UUID)
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.institutions WHERE id = _id AND verification_status = 'verified')
$$;

-- Courses
CREATE TABLE public.courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  institution_id UUID NOT NULL REFERENCES public.institutions(id) ON DELETE CASCADE,
  course_name TEXT NOT NULL CHECK (char_length(btrim(course_name)) BETWEEN 1 AND 200),
  duration TEXT,
  annual_fees NUMERIC(12,2) CHECK (annual_fees IS NULL OR annual_fees >= 0),
  source_url TEXT CHECK (source_url IS NULL OR source_url ~ '^https?://'),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
COMMENT ON COLUMN public.courses.annual_fees IS 'Annual fees in INR (rupees).';
CREATE INDEX courses_institution_idx ON public.courses (institution_id);
GRANT SELECT ON public.courses TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.courses TO authenticated;
GRANT ALL ON public.courses TO service_role;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read courses of approved institutions" ON public.courses FOR SELECT TO anon, authenticated
  USING (public.institution_is_public(institution_id));
CREATE POLICY "Admins manage courses" ON public.courses FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Placements
CREATE TABLE public.placements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  institution_id UUID NOT NULL REFERENCES public.institutions(id) ON DELETE CASCADE,
  course_name TEXT,
  placement_year INTEGER CHECK (placement_year IS NULL OR placement_year BETWEEN 1990 AND 2100),
  average_package NUMERIC(8,2) CHECK (average_package IS NULL OR average_package >= 0),
  highest_package NUMERIC(8,2) CHECK (highest_package IS NULL OR highest_package >= 0),
  placement_percentage NUMERIC(5,2) CHECK (placement_percentage IS NULL OR placement_percentage BETWEEN 0 AND 100),
  source_url TEXT CHECK (source_url IS NULL OR source_url ~ '^https?://'),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
COMMENT ON COLUMN public.placements.average_package IS 'Lakh INR per annum (LPA).';
COMMENT ON COLUMN public.placements.highest_package IS 'Lakh INR per annum (LPA).';
CREATE INDEX placements_institution_idx ON public.placements (institution_id);
GRANT SELECT ON public.placements TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.placements TO authenticated;
GRANT ALL ON public.placements TO service_role;
ALTER TABLE public.placements ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read placements of approved institutions" ON public.placements FOR SELECT TO anon, authenticated
  USING (public.institution_is_public(institution_id));
CREATE POLICY "Admins manage placements" ON public.placements FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Facilities (one row per institution)
CREATE TABLE public.facilities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  institution_id UUID NOT NULL UNIQUE REFERENCES public.institutions(id) ON DELETE CASCADE,
  hostel TEXT,
  library TEXT,
  laboratories TEXT,
  transport TEXT,
  sports TEXT,
  other_facilities TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.facilities TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.facilities TO authenticated;
GRANT ALL ON public.facilities TO service_role;
ALTER TABLE public.facilities ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read facilities of approved institutions" ON public.facilities FOR SELECT TO anon, authenticated
  USING (public.institution_is_public(institution_id));
CREATE POLICY "Admins manage facilities" ON public.facilities FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Accreditation
CREATE TABLE public.accreditation (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  institution_id UUID NOT NULL REFERENCES public.institutions(id) ON DELETE CASCADE,
  accreditation_name TEXT NOT NULL CHECK (char_length(btrim(accreditation_name)) BETWEEN 1 AND 120),
  grade_or_status TEXT,
  validity TEXT,
  source_url TEXT CHECK (source_url IS NULL OR source_url ~ '^https?://'),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX accreditation_institution_idx ON public.accreditation (institution_id);
GRANT SELECT ON public.accreditation TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.accreditation TO authenticated;
GRANT ALL ON public.accreditation TO service_role;
ALTER TABLE public.accreditation ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read accreditation of approved institutions" ON public.accreditation FOR SELECT TO anon, authenticated
  USING (public.institution_is_public(institution_id));
CREATE POLICY "Admins manage accreditation" ON public.accreditation FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Data sources
CREATE TABLE public.data_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  institution_id UUID NOT NULL REFERENCES public.institutions(id) ON DELETE CASCADE,
  source_name TEXT NOT NULL CHECK (char_length(btrim(source_name)) BETWEEN 1 AND 200),
  source_url TEXT NOT NULL CHECK (source_url ~ '^https?://'),
  last_checked TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX data_sources_institution_idx ON public.data_sources (institution_id);
GRANT SELECT ON public.data_sources TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.data_sources TO authenticated;
GRANT ALL ON public.data_sources TO service_role;
ALTER TABLE public.data_sources ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read sources of approved institutions" ON public.data_sources FOR SELECT TO anon, authenticated
  USING (public.institution_is_public(institution_id));
CREATE POLICY "Admins manage data sources" ON public.data_sources FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Reviews: link to institution + verification status
ALTER TABLE public.reviews ADD COLUMN institution_id UUID REFERENCES public.institutions(id) ON DELETE SET NULL;
ALTER TABLE public.reviews ADD COLUMN verification_status TEXT NOT NULL DEFAULT 'unverified'
  CHECK (verification_status IN ('unverified', 'verified', 'rejected'));
COMMENT ON COLUMN public.reviews.body IS 'Review text.';
CREATE INDEX reviews_institution_id_idx ON public.reviews (institution_id);

CREATE OR REPLACE FUNCTION public.prepare_review()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  NEW.institution_id := (SELECT id FROM public.institutions WHERE slug = NEW.institution_slug);
  IF NOT public.has_role(auth.uid(), 'admin') THEN
    NEW.verification_status := 'unverified';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER reviews_prepare BEFORE INSERT ON public.reviews FOR EACH ROW EXECUTE FUNCTION public.prepare_review();

UPDATE public.reviews r SET institution_id = i.id FROM public.institutions i WHERE i.slug = r.institution_slug;

DROP POLICY "Anyone can read reviews" ON public.reviews;
DROP POLICY "Anyone can post a review" ON public.reviews;
GRANT UPDATE, DELETE ON public.reviews TO authenticated;
CREATE POLICY "Public can read non-rejected reviews" ON public.reviews FOR SELECT TO anon, authenticated
  USING (verification_status <> 'rejected');
CREATE POLICY "Anyone can post an unverified review" ON public.reviews FOR INSERT TO anon, authenticated
  WITH CHECK (verification_status = 'unverified' OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins manage reviews" ON public.reviews FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));