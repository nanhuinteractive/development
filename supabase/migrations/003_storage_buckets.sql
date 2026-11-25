-- ==============================================================================
-- 003_STORAGE_BUCKETS.SQL
-- Supabase Storage Buckets & Multi-Tenant Storage RLS Policies
-- ==============================================================================

-- 1. Create Private Storage Buckets
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  (
    'client-assets',
    'client-assets',
    false,
    52428800, -- 50 MB
    ARRAY[
      'image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'image/gif',
      'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain', 'application/zip', 'application/x-zip-compressed'
    ]
  ),
  (
    'voice-recordings',
    'voice-recordings',
    false,
    15728640, -- 15 MB
    ARRAY['audio/webm', 'audio/ogg', 'audio/mp4', 'audio/mpeg', 'audio/wav', 'audio/x-m4a']
  ),
  (
    'deliverables',
    'deliverables',
    false,
    104857600, -- 100 MB
    NULL -- All MIME types permitted for final deliverable packages
  ),
  (
    'avatars',
    'avatars',
    true,
    5242880, -- 5 MB
    ARRAY['image/jpeg', 'image/png', 'image/webp']
  )
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- 2. Storage RLS Policies (storage.objects)
-- Storage path structure: BUCKET / CLIENT_UUID / PROJECT_UUID / ...

-- CLIENT-ASSETS POLICIES
CREATE POLICY "Users can view assets for their client organization"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'client-assets'
    AND (
      public.is_admin()
      OR public.user_has_client_access((storage.foldername(name))[1]::uuid)
    )
  );

CREATE POLICY "Users can upload assets for their client organization"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'client-assets'
    AND (
      public.is_admin()
      OR public.user_has_client_access((storage.foldername(name))[1]::uuid)
    )
  );

CREATE POLICY "Admins can delete assets"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'client-assets'
    AND public.is_admin()
  );

-- VOICE-RECORDINGS POLICIES
CREATE POLICY "Users can view voice recordings for their organization"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'voice-recordings'
    AND (
      public.is_admin()
      OR public.user_has_client_access((storage.foldername(name))[1]::uuid)
    )
  );

CREATE POLICY "Users can upload voice recordings for their organization"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'voice-recordings'
    AND (
      public.is_admin()
      OR public.user_has_client_access((storage.foldername(name))[1]::uuid)
    )
  );

CREATE POLICY "Admins can delete voice recordings"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'voice-recordings'
    AND public.is_admin()
  );

-- DELIVERABLES POLICIES
CREATE POLICY "Users can view deliverables for their organization"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'deliverables'
    AND (
      public.is_admin()
      OR public.user_has_client_access((storage.foldername(name))[1]::uuid)
    )
  );

CREATE POLICY "Admins can upload deliverables"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'deliverables'
    AND public.is_admin()
  );

CREATE POLICY "Admins can delete deliverables"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'deliverables'
    AND public.is_admin()
  );

-- AVATARS POLICIES
CREATE POLICY "Public can view avatars"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'avatars');

CREATE POLICY "Users can upload their own avatar"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'avatars'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );
