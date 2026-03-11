-- ============================================================
-- Captivate Tune-Up: Initial Database Schema
-- Run this in Supabase SQL Editor to set up all tables
-- ============================================================

-- 0. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- 1. CUSTOM TYPES
-- ============================================================
CREATE TYPE user_role AS ENUM ('admin', 'manager', 'technician');
CREATE TYPE tuneup_status AS ENUM ('draft', 'completed');
CREATE TYPE check_status AS ENUM ('yes', 'no', 'na');
CREATE TYPE system_status AS ENUM ('pass', 'caution', 'fail');
CREATE TYPE priority_level AS ENUM ('urgent', '30-days', '90-days');

-- ============================================================
-- 2. PROFILES (extends auth.users)
-- ============================================================
CREATE TABLE profiles (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name   TEXT NOT NULL,
  email       TEXT NOT NULL,
  role        user_role NOT NULL DEFAULT 'technician',
  avatar_url  TEXT,
  active      BOOLEAN NOT NULL DEFAULT true,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Auto-create profile when a new user signs up
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, full_name, email, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    NEW.email,
    'technician'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- ============================================================
-- 3. TUNEUPS
-- ============================================================
CREATE SEQUENCE tuneup_number_seq START WITH 1;

CREATE TABLE tuneups (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  display_id           TEXT UNIQUE NOT NULL,
  project_name         TEXT NOT NULL,
  site_address         TEXT NOT NULL,
  site_city            TEXT NOT NULL,
  site_state           TEXT NOT NULL DEFAULT 'TX',
  site_zip             TEXT NOT NULL,
  tuneup_date          DATE NOT NULL DEFAULT CURRENT_DATE,
  previous_tuneup_date DATE,
  work_order           TEXT,
  status               tuneup_status NOT NULL DEFAULT 'draft',
  tech_notes           TEXT DEFAULT '',
  technician_id        UUID NOT NULL REFERENCES profiles(id),
  created_by           UUID NOT NULL REFERENCES profiles(id),
  created_at           TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at           TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Auto-generate display_id as TU-YYYY-NNNN
CREATE OR REPLACE FUNCTION generate_tuneup_display_id()
RETURNS TRIGGER AS $$
DECLARE
  seq_val INT;
BEGIN
  seq_val := nextval('tuneup_number_seq');
  NEW.display_id := 'TU-' || EXTRACT(YEAR FROM NEW.tuneup_date)::TEXT
                    || '-' || LPAD(seq_val::TEXT, 4, '0');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_tuneup_display_id
  BEFORE INSERT ON tuneups
  FOR EACH ROW
  WHEN (NEW.display_id IS NULL)
  EXECUTE FUNCTION generate_tuneup_display_id();

-- ============================================================
-- 4. CHECKLIST SECTIONS
-- ============================================================
CREATE TABLE checklist_sections (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tuneup_id          UUID NOT NULL REFERENCES tuneups(id) ON DELETE CASCADE,
  section_key        TEXT NOT NULL,
  title              TEXT NOT NULL,
  icon               TEXT NOT NULL,
  sort_order         INT NOT NULL DEFAULT 0,
  updates_performed  TEXT DEFAULT '',
  notes              TEXT DEFAULT '',
  created_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(tuneup_id, section_key)
);

-- ============================================================
-- 5. CHECKLIST ITEMS
-- ============================================================
CREATE TABLE checklist_items (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section_id  UUID NOT NULL REFERENCES checklist_sections(id) ON DELETE CASCADE,
  item_key    TEXT NOT NULL,
  label       TEXT NOT NULL,
  status      check_status NOT NULL DEFAULT 'na',
  sort_order  INT NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 6. AP LOCATIONS (network section only)
-- ============================================================
CREATE TABLE ap_locations (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section_id  UUID NOT NULL REFERENCES checklist_sections(id) ON DELETE CASCADE,
  location    TEXT DEFAULT '',
  speed       TEXT DEFAULT '',
  notes       TEXT DEFAULT '',
  sort_order  INT NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 7. FINDINGS
-- ============================================================
CREATE TABLE findings (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tuneup_id       UUID NOT NULL REFERENCES tuneups(id) ON DELETE CASCADE,
  system          TEXT NOT NULL,
  finding         TEXT NOT NULL,
  recommendation  TEXT NOT NULL,
  status          system_status NOT NULL,
  sort_order      INT NOT NULL DEFAULT 0,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 8. SERVICE ESTIMATES
-- ============================================================
CREATE TABLE service_estimates (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tuneup_id   UUID NOT NULL REFERENCES tuneups(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  status      system_status NOT NULL,
  cost        DECIMAL(10,2) NOT NULL DEFAULT 0,
  priority    priority_level NOT NULL DEFAULT '90-days',
  approved    BOOLEAN NOT NULL DEFAULT false,
  sort_order  INT NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 9. PHOTOS
-- ============================================================
CREATE TABLE photos (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tuneup_id         UUID NOT NULL REFERENCES tuneups(id) ON DELETE CASCADE,
  checklist_item_id UUID REFERENCES checklist_items(id) ON DELETE SET NULL,
  finding_id        UUID REFERENCES findings(id) ON DELETE SET NULL,
  storage_path      TEXT NOT NULL,
  file_name         TEXT NOT NULL,
  caption           TEXT DEFAULT '',
  photo_type        TEXT DEFAULT 'general',
  uploaded_by       UUID NOT NULL REFERENCES profiles(id),
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 10. INDEXES
-- ============================================================
CREATE INDEX idx_tuneups_technician ON tuneups(technician_id);
CREATE INDEX idx_tuneups_status ON tuneups(status);
CREATE INDEX idx_tuneups_date ON tuneups(tuneup_date DESC);
CREATE INDEX idx_checklist_sections_tuneup ON checklist_sections(tuneup_id);
CREATE INDEX idx_checklist_items_section ON checklist_items(section_id);
CREATE INDEX idx_findings_tuneup ON findings(tuneup_id);
CREATE INDEX idx_service_estimates_tuneup ON service_estimates(tuneup_id);
CREATE INDEX idx_photos_tuneup ON photos(tuneup_id);

-- ============================================================
-- 11. UPDATED_AT TRIGGER (reusable)
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_tuneups_updated_at BEFORE UPDATE ON tuneups FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_checklist_sections_updated_at BEFORE UPDATE ON checklist_sections FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_checklist_items_updated_at BEFORE UPDATE ON checklist_items FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_findings_updated_at BEFORE UPDATE ON findings FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_service_estimates_updated_at BEFORE UPDATE ON service_estimates FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================================
-- 12. ROW LEVEL SECURITY
-- ============================================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE tuneups ENABLE ROW LEVEL SECURITY;
ALTER TABLE checklist_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE checklist_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE ap_locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE findings ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_estimates ENABLE ROW LEVEL SECURITY;
ALTER TABLE photos ENABLE ROW LEVEL SECURITY;

-- Helper: get current user's role
CREATE OR REPLACE FUNCTION get_user_role()
RETURNS user_role AS $$
  SELECT role FROM profiles WHERE id = auth.uid();
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- PROFILES
CREATE POLICY "profiles_select" ON profiles FOR SELECT USING (true);
CREATE POLICY "profiles_update_own" ON profiles FOR UPDATE USING (id = auth.uid());
CREATE POLICY "profiles_admin_all" ON profiles FOR ALL USING (get_user_role() = 'admin');

-- TUNEUPS
CREATE POLICY "tuneups_admin_manager_all" ON tuneups FOR ALL
  USING (get_user_role() IN ('admin', 'manager'));
CREATE POLICY "tuneups_tech_select" ON tuneups FOR SELECT
  USING (get_user_role() = 'technician' AND technician_id = auth.uid());
CREATE POLICY "tuneups_tech_insert" ON tuneups FOR INSERT
  WITH CHECK (get_user_role() = 'technician' AND technician_id = auth.uid());
CREATE POLICY "tuneups_tech_update" ON tuneups FOR UPDATE
  USING (get_user_role() = 'technician' AND technician_id = auth.uid());

-- CHECKLIST SECTIONS (access through parent tuneup)
CREATE POLICY "sections_select" ON checklist_sections FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM tuneups t WHERE t.id = checklist_sections.tuneup_id
    AND (get_user_role() IN ('admin', 'manager') OR t.technician_id = auth.uid())
  ));
CREATE POLICY "sections_insert" ON checklist_sections FOR INSERT
  WITH CHECK (EXISTS (
    SELECT 1 FROM tuneups t WHERE t.id = checklist_sections.tuneup_id
    AND (get_user_role() IN ('admin', 'manager') OR t.technician_id = auth.uid())
  ));
CREATE POLICY "sections_update" ON checklist_sections FOR UPDATE
  USING (EXISTS (
    SELECT 1 FROM tuneups t WHERE t.id = checklist_sections.tuneup_id
    AND (get_user_role() IN ('admin', 'manager') OR t.technician_id = auth.uid())
  ));
CREATE POLICY "sections_delete" ON checklist_sections FOR DELETE
  USING (EXISTS (
    SELECT 1 FROM tuneups t WHERE t.id = checklist_sections.tuneup_id
    AND (get_user_role() IN ('admin', 'manager') OR t.technician_id = auth.uid())
  ));

-- CHECKLIST ITEMS (access through section -> tuneup)
CREATE POLICY "items_select" ON checklist_items FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM checklist_sections cs JOIN tuneups t ON t.id = cs.tuneup_id
    WHERE cs.id = checklist_items.section_id
    AND (get_user_role() IN ('admin', 'manager') OR t.technician_id = auth.uid())
  ));
CREATE POLICY "items_insert" ON checklist_items FOR INSERT
  WITH CHECK (EXISTS (
    SELECT 1 FROM checklist_sections cs JOIN tuneups t ON t.id = cs.tuneup_id
    WHERE cs.id = checklist_items.section_id
    AND (get_user_role() IN ('admin', 'manager') OR t.technician_id = auth.uid())
  ));
CREATE POLICY "items_update" ON checklist_items FOR UPDATE
  USING (EXISTS (
    SELECT 1 FROM checklist_sections cs JOIN tuneups t ON t.id = cs.tuneup_id
    WHERE cs.id = checklist_items.section_id
    AND (get_user_role() IN ('admin', 'manager') OR t.technician_id = auth.uid())
  ));
CREATE POLICY "items_delete" ON checklist_items FOR DELETE
  USING (EXISTS (
    SELECT 1 FROM checklist_sections cs JOIN tuneups t ON t.id = cs.tuneup_id
    WHERE cs.id = checklist_items.section_id
    AND (get_user_role() IN ('admin', 'manager') OR t.technician_id = auth.uid())
  ));

-- AP LOCATIONS (same as checklist items — through section -> tuneup)
CREATE POLICY "ap_select" ON ap_locations FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM checklist_sections cs JOIN tuneups t ON t.id = cs.tuneup_id
    WHERE cs.id = ap_locations.section_id
    AND (get_user_role() IN ('admin', 'manager') OR t.technician_id = auth.uid())
  ));
CREATE POLICY "ap_insert" ON ap_locations FOR INSERT
  WITH CHECK (EXISTS (
    SELECT 1 FROM checklist_sections cs JOIN tuneups t ON t.id = cs.tuneup_id
    WHERE cs.id = ap_locations.section_id
    AND (get_user_role() IN ('admin', 'manager') OR t.technician_id = auth.uid())
  ));
CREATE POLICY "ap_update" ON ap_locations FOR UPDATE
  USING (EXISTS (
    SELECT 1 FROM checklist_sections cs JOIN tuneups t ON t.id = cs.tuneup_id
    WHERE cs.id = ap_locations.section_id
    AND (get_user_role() IN ('admin', 'manager') OR t.technician_id = auth.uid())
  ));
CREATE POLICY "ap_delete" ON ap_locations FOR DELETE
  USING (EXISTS (
    SELECT 1 FROM checklist_sections cs JOIN tuneups t ON t.id = cs.tuneup_id
    WHERE cs.id = ap_locations.section_id
    AND (get_user_role() IN ('admin', 'manager') OR t.technician_id = auth.uid())
  ));

-- FINDINGS (access through parent tuneup)
CREATE POLICY "findings_select" ON findings FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM tuneups t WHERE t.id = findings.tuneup_id
    AND (get_user_role() IN ('admin', 'manager') OR t.technician_id = auth.uid())
  ));
CREATE POLICY "findings_insert" ON findings FOR INSERT
  WITH CHECK (EXISTS (
    SELECT 1 FROM tuneups t WHERE t.id = findings.tuneup_id
    AND (get_user_role() IN ('admin', 'manager') OR t.technician_id = auth.uid())
  ));
CREATE POLICY "findings_update" ON findings FOR UPDATE
  USING (EXISTS (
    SELECT 1 FROM tuneups t WHERE t.id = findings.tuneup_id
    AND (get_user_role() IN ('admin', 'manager') OR t.technician_id = auth.uid())
  ));
CREATE POLICY "findings_delete" ON findings FOR DELETE
  USING (EXISTS (
    SELECT 1 FROM tuneups t WHERE t.id = findings.tuneup_id
    AND (get_user_role() IN ('admin', 'manager') OR t.technician_id = auth.uid())
  ));

-- SERVICE ESTIMATES (access through parent tuneup)
CREATE POLICY "services_select" ON service_estimates FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM tuneups t WHERE t.id = service_estimates.tuneup_id
    AND (get_user_role() IN ('admin', 'manager') OR t.technician_id = auth.uid())
  ));
CREATE POLICY "services_insert" ON service_estimates FOR INSERT
  WITH CHECK (EXISTS (
    SELECT 1 FROM tuneups t WHERE t.id = service_estimates.tuneup_id
    AND (get_user_role() IN ('admin', 'manager') OR t.technician_id = auth.uid())
  ));
CREATE POLICY "services_update" ON service_estimates FOR UPDATE
  USING (EXISTS (
    SELECT 1 FROM tuneups t WHERE t.id = service_estimates.tuneup_id
    AND (get_user_role() IN ('admin', 'manager') OR t.technician_id = auth.uid())
  ));
CREATE POLICY "services_delete" ON service_estimates FOR DELETE
  USING (EXISTS (
    SELECT 1 FROM tuneups t WHERE t.id = service_estimates.tuneup_id
    AND (get_user_role() IN ('admin', 'manager') OR t.technician_id = auth.uid())
  ));

-- PHOTOS (access through parent tuneup)
CREATE POLICY "photos_select" ON photos FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM tuneups t WHERE t.id = photos.tuneup_id
    AND (get_user_role() IN ('admin', 'manager') OR t.technician_id = auth.uid())
  ));
CREATE POLICY "photos_insert" ON photos FOR INSERT
  WITH CHECK (EXISTS (
    SELECT 1 FROM tuneups t WHERE t.id = photos.tuneup_id
    AND (get_user_role() IN ('admin', 'manager') OR t.technician_id = auth.uid())
  ));
CREATE POLICY "photos_delete" ON photos FOR DELETE
  USING (EXISTS (
    SELECT 1 FROM tuneups t WHERE t.id = photos.tuneup_id
    AND (get_user_role() IN ('admin', 'manager') OR t.technician_id = auth.uid())
  ));
