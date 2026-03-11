-- ============================================================
-- Captivate Tune-Up: Storage Bucket + Policies
-- Run this in Supabase SQL Editor after 001_initial_schema.sql
-- ============================================================

-- Create the private bucket for tune-up photos
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'tuneup-photos',
  'tuneup-photos',
  false,
  10485760,  -- 10MB
  ARRAY['image/jpeg', 'image/png', 'image/heic', 'image/webp']
);

-- Allow authenticated users to upload to their own tune-up folders
CREATE POLICY "upload_photos" ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'tuneup-photos'
    AND auth.role() = 'authenticated'
    AND EXISTS (
      SELECT 1 FROM tuneups t
      WHERE t.id::text = (storage.foldername(name))[1]
      AND (
        (SELECT role FROM profiles WHERE id = auth.uid()) IN ('admin', 'manager')
        OR t.technician_id = auth.uid()
      )
    )
  );

-- Allow reading photos for tune-ups the user has access to
CREATE POLICY "read_photos" ON storage.objects FOR SELECT
  USING (
    bucket_id = 'tuneup-photos'
    AND auth.role() = 'authenticated'
    AND EXISTS (
      SELECT 1 FROM tuneups t
      WHERE t.id::text = (storage.foldername(name))[1]
      AND (
        (SELECT role FROM profiles WHERE id = auth.uid()) IN ('admin', 'manager')
        OR t.technician_id = auth.uid()
      )
    )
  );

-- Admin/manager can delete photos
CREATE POLICY "delete_photos" ON storage.objects FOR DELETE
  USING (
    bucket_id = 'tuneup-photos'
    AND (SELECT role FROM profiles WHERE id = auth.uid()) IN ('admin', 'manager')
  );
