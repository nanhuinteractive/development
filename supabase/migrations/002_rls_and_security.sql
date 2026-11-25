-- ==============================================================================
-- 002_RLS_AND_SECURITY.SQL
-- Row Level Security (RLS), Access Control Functions & Automation Triggers
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. SECURITY HELPER FUNCTIONS
-- ------------------------------------------------------------------------------

-- Check if current authenticated user is an administrator
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$;

-- Check if current user has access to a specific client organization
CREATE OR REPLACE FUNCTION public.user_has_client_access(target_client_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT (
    public.is_admin()
    OR EXISTS (
      SELECT 1 FROM public.client_members
      WHERE client_id = target_client_id AND user_id = auth.uid()
    )
  );
$$;

-- Check if current user has access to a specific project
CREATE OR REPLACE FUNCTION public.user_has_project_access(target_project_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT (
    public.is_admin()
    OR EXISTS (
      SELECT 1 FROM public.projects p
      JOIN public.client_members cm ON cm.client_id = p.client_id
      WHERE p.id = target_project_id AND cm.user_id = auth.uid()
    )
  );
$$;

-- ------------------------------------------------------------------------------
-- 2. AUTOMATIC DATABASE TRIGGERS
-- ------------------------------------------------------------------------------

-- Generic updated_at trigger function
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- Attach updated_at triggers
DROP TRIGGER IF EXISTS set_profiles_updated_at ON public.profiles;
CREATE TRIGGER set_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS set_clients_updated_at ON public.clients;
CREATE TRIGGER set_clients_updated_at BEFORE UPDATE ON public.clients FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS set_projects_updated_at ON public.projects;
CREATE TRIGGER set_projects_updated_at BEFORE UPDATE ON public.projects FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS set_project_milestones_updated_at ON public.project_milestones;
CREATE TRIGGER set_project_milestones_updated_at BEFORE UPDATE ON public.project_milestones FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS set_revisions_updated_at ON public.revisions;
CREATE TRIGGER set_revisions_updated_at BEFORE UPDATE ON public.revisions FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS set_payments_updated_at ON public.payments;
CREATE TRIGGER set_payments_updated_at BEFORE UPDATE ON public.payments FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS set_project_briefs_updated_at ON public.project_briefs;
CREATE TRIGGER set_project_briefs_updated_at BEFORE UPDATE ON public.project_briefs FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS set_care_plans_updated_at ON public.care_plans;
CREATE TRIGGER set_care_plans_updated_at BEFORE UPDATE ON public.care_plans FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Auto-provision user profile upon auth.users signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, avatar_url, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', ''),
    NEW.email,
    NEW.raw_user_meta_data->>'avatar_url',
    COALESCE(NEW.raw_user_meta_data->>'role', 'client')
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    full_name = COALESCE(EXCLUDED.full_name, public.profiles.full_name),
    avatar_url = COALESCE(EXCLUDED.avatar_url, public.profiles.avatar_url),
    updated_at = NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Automatic project progress calculation trigger based on milestones
CREATE OR REPLACE FUNCTION public.sync_project_progress()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  target_proj_id UUID;
  total_count INTEGER;
  completed_count INTEGER;
  new_progress INTEGER;
BEGIN
  target_proj_id := COALESCE(NEW.project_id, OLD.project_id);

  SELECT COUNT(*), COUNT(*) FILTER (WHERE status = 'completed')
  INTO total_count, completed_count
  FROM public.project_milestones
  WHERE project_id = target_proj_id;

  IF total_count > 0 THEN
    new_progress := ROUND((completed_count::NUMERIC / total_count::NUMERIC) * 100);
    UPDATE public.projects
    SET progress = new_progress, updated_at = NOW()
    WHERE id = target_proj_id;
  END IF;

  RETURN COALESCE(NEW, OLD);
END;
$$;

DROP TRIGGER IF EXISTS on_milestone_progress_change ON public.project_milestones;
CREATE TRIGGER on_milestone_progress_change
  AFTER INSERT OR UPDATE OR DELETE ON public.project_milestones
  FOR EACH ROW EXECUTE FUNCTION public.sync_project_progress();


-- ------------------------------------------------------------------------------
-- 3. ROW LEVEL SECURITY (RLS) POLICIES
-- ------------------------------------------------------------------------------

-- Enable RLS on all 15 tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.client_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.files ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.voice_recordings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.revisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_activity ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_briefs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.approvals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.care_plans ENABLE ROW LEVEL SECURITY;

-- Profiles Policies
CREATE POLICY "Users can read their own profile or admin reads all"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Users can update their own safe profile info"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id AND (role = (SELECT role FROM public.profiles WHERE id = auth.uid())));

CREATE POLICY "Admins have full write access to profiles"
  ON public.profiles FOR ALL
  USING (public.is_admin());

-- Clients Policies
CREATE POLICY "Clients can view their own organization"
  ON public.clients FOR SELECT
  USING (public.user_has_client_access(id));

CREATE POLICY "Admins have full access to clients"
  ON public.clients FOR ALL
  USING (public.is_admin());

-- Client Members Policies
CREATE POLICY "Users can view memberships for their organization"
  ON public.client_members FOR SELECT
  USING (public.user_has_client_access(client_id));

CREATE POLICY "Admins have full access to client members"
  ON public.client_members FOR ALL
  USING (public.is_admin());

-- Projects Policies
CREATE POLICY "Clients can view projects belonging to their organization"
  ON public.projects FOR SELECT
  USING (public.user_has_client_access(client_id));

CREATE POLICY "Admins have full access to projects"
  ON public.projects FOR ALL
  USING (public.is_admin());

-- Project Milestones Policies
CREATE POLICY "Clients can view milestones for their projects"
  ON public.project_milestones FOR SELECT
  USING (public.user_has_project_access(project_id));

CREATE POLICY "Admins have full access to milestones"
  ON public.project_milestones FOR ALL
  USING (public.is_admin());

-- Messages Policies
CREATE POLICY "Users can view messages for accessible projects"
  ON public.messages FOR SELECT
  USING (public.user_has_project_access(project_id));

CREATE POLICY "Users can insert messages into accessible projects"
  ON public.messages FOR INSERT
  WITH CHECK (
    public.user_has_project_access(project_id)
    AND auth.uid() = sender_id
  );

CREATE POLICY "Admins have full control over messages"
  ON public.messages FOR ALL
  USING (public.is_admin());

-- Files Policies
CREATE POLICY "Users can view file metadata for accessible projects"
  ON public.files FOR SELECT
  USING (public.user_has_project_access(project_id));

CREATE POLICY "Users can insert files into accessible projects"
  ON public.files FOR INSERT
  WITH CHECK (
    public.user_has_project_access(project_id)
    AND auth.uid() = uploaded_by
  );

CREATE POLICY "Admins have full control over files"
  ON public.files FOR ALL
  USING (public.is_admin());

-- Voice Recordings Policies
CREATE POLICY "Users can view voice recordings for accessible projects"
  ON public.voice_recordings FOR SELECT
  USING (public.user_has_project_access(project_id));

CREATE POLICY "Users can insert voice recordings for accessible projects"
  ON public.voice_recordings FOR INSERT
  WITH CHECK (
    public.user_has_project_access(project_id)
    AND auth.uid() = uploaded_by
  );

CREATE POLICY "Admins have full control over voice recordings"
  ON public.voice_recordings FOR ALL
  USING (public.is_admin());

-- Revisions Policies
CREATE POLICY "Users can view revisions for accessible projects"
  ON public.revisions FOR SELECT
  USING (public.user_has_project_access(project_id));

CREATE POLICY "Clients can submit revision requests for their projects"
  ON public.revisions FOR INSERT
  WITH CHECK (
    public.user_has_project_access(project_id)
    AND auth.uid() = submitted_by
  );

CREATE POLICY "Admins can update revision statuses"
  ON public.revisions FOR ALL
  USING (public.is_admin());

-- Payments Policies
CREATE POLICY "Clients can view payments for their organization"
  ON public.payments FOR SELECT
  USING (public.user_has_client_access(client_id));

CREATE POLICY "Admins have full access to payments"
  ON public.payments FOR ALL
  USING (public.is_admin());

-- Notifications Policies
CREATE POLICY "Users can view their own notifications"
  ON public.notifications FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own notifications (e.g. mark read)"
  ON public.notifications FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins have full access to notifications"
  ON public.notifications FOR ALL
  USING (public.is_admin());

-- Project Activity Policies
CREATE POLICY "Users can view activity for accessible projects"
  ON public.project_activity FOR SELECT
  USING (public.user_has_project_access(project_id));

CREATE POLICY "Admins can insert/manage project activity"
  ON public.project_activity FOR ALL
  USING (public.is_admin());

-- Project Briefs Policies
CREATE POLICY "Users can view briefs for accessible projects"
  ON public.project_briefs FOR SELECT
  USING (public.user_has_project_access(project_id));

CREATE POLICY "Clients can create/update briefs for their projects"
  ON public.project_briefs FOR INSERT
  WITH CHECK (public.user_has_project_access(project_id));

CREATE POLICY "Clients can update briefs for their projects"
  ON public.project_briefs FOR UPDATE
  USING (public.user_has_project_access(project_id))
  WITH CHECK (public.user_has_project_access(project_id));

CREATE POLICY "Admins have full access to briefs"
  ON public.project_briefs FOR ALL
  USING (public.is_admin());

-- Approvals Policies
CREATE POLICY "Users can view approvals for accessible projects"
  ON public.approvals FOR SELECT
  USING (public.user_has_project_access(project_id));

CREATE POLICY "Clients can update approval responses"
  ON public.approvals FOR UPDATE
  USING (public.user_has_project_access(project_id))
  WITH CHECK (public.user_has_project_access(project_id));

CREATE POLICY "Admins have full access to approvals"
  ON public.approvals FOR ALL
  USING (public.is_admin());

-- Care Plans Policies
CREATE POLICY "Clients can view their care plans"
  ON public.care_plans FOR SELECT
  USING (public.user_has_client_access(client_id));

CREATE POLICY "Admins have full access to care plans"
  ON public.care_plans FOR ALL
  USING (public.is_admin());
