-- ==============================================================================
-- 004_SEED_DATA.SQL
-- Development-only seed data for local testing & preview verification
-- ==============================================================================

-- 1. Create Demo Client Organization
INSERT INTO public.clients (
  id,
  company_name,
  display_name,
  email,
  phone,
  website,
  country,
  timezone,
  billing_email,
  status
)
VALUES (
  'a0000000-0000-0000-0000-000000000001',
  'Meridian Health Group',
  'Meridian Health',
  'alex.morgan@gmail.com',
  '+1 (555) 234-5678',
  'https://meridianhealth.com',
  'United States',
  'America/New_York',
  'billing@meridianhealth.com',
  'active'
)
ON CONFLICT (id) DO NOTHING;

-- 2. Create Demo Flagship Project
INSERT INTO public.projects (
  id,
  client_id,
  project_name,
  project_slug,
  project_type,
  package_name,
  status,
  progress,
  currency,
  total_price,
  amount_paid,
  start_date,
  target_launch_date,
  description,
  staging_url,
  production_url
)
VALUES (
  'b0000000-0000-0000-0000-000000000001',
  'a0000000-0000-0000-0000-000000000001',
  'Meridian Health Digital Flagship',
  'meridian-health',
  'website',
  'Flagship Web Experience',
  'development',
  60,
  'USD',
  18500.00,
  12500.00,
  '2026-08-15',
  '2026-09-28',
  'Next.js 16 bespoke web engineering with WebGL shaders, responsive patient portals, and CMS integration.',
  'https://meridian-staging.nanhuinteractive.dev',
  'https://meridianhealth.com'
)
ON CONFLICT (id) DO NOTHING;

-- 3. Create Default Milestones
INSERT INTO public.project_milestones (project_id, title, description, status, sort_order, due_date, completed_at)
VALUES
  ('b0000000-0000-0000-0000-000000000001', '1. Project Onboarding & Discovery', 'Architectural briefing, brand design tokens, and technical stack alignment.', 'completed', 1, '2026-08-18', '2026-08-18'),
  ('b0000000-0000-0000-0000-000000000001', '2. Content Collection & IA', 'Information architecture, patient journeys, and content collection.', 'completed', 2, '2026-08-22', '2026-08-22'),
  ('b0000000-0000-0000-0000-000000000001', '3. Design Direction & Wireframes', 'High-fidelity Figma prototypes and bespoke design token design.', 'completed', 3, '2026-08-29', '2026-08-29'),
  ('b0000000-0000-0000-0000-000000000001', '4. Frontend & WebGL Development', 'Next.js 16 engineering with interactive shader background.', 'in_progress', 4, '2026-09-12', NULL),
  ('b0000000-0000-0000-0000-000000000001', '5. Internal QA & PageSpeed Optimization', 'Lighthouse 100/100 audits, cross-device QA, and mobile gestures.', 'pending', 5, '2026-09-18', NULL),
  ('b0000000-0000-0000-0000-000000000001', '6. Client Staging Review & Revisions', 'Interactive staging walk-through and structured revision rounds.', 'pending', 6, '2026-09-22', NULL),
  ('b0000000-0000-0000-0000-000000000001', '7. Final Launch & DNS Propagation', 'Zero-downtime Vercel production deployment and analytics setup.', 'pending', 7, '2026-09-28', NULL)
ON CONFLICT (id) DO NOTHING;

-- 4. Create Demo Payment Records
INSERT INTO public.payments (
  project_id,
  client_id,
  amount,
  currency,
  status,
  payment_type,
  paid_at
)
VALUES
  ('b0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000001', 6000.00, 'USD', 'paid', 'deposit', '2026-08-15'),
  ('b0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000001', 6500.00, 'USD', 'paid', 'milestone', '2026-08-30'),
  ('b0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000001', 6000.00, 'USD', 'pending', 'final', NULL)
ON CONFLICT (id) DO NOTHING;
