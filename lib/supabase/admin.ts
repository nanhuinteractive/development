import "server-only";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { Database } from "@/types/database.types";

/**
 * Server-only Supabase Admin Client.
 * Uses the high-privilege SUPABASE_SERVICE_ROLE_KEY to bypass Row Level Security.
 * ONLY use this for operations that genuinely require administrative privileges:
 * - Provisioning new client organizations and projects
 * - Inviting new auth users
 * - Processing backend webhooks (e.g. Stripe checkout)
 */
export function createAdminClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder-project.supabase.co";
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!serviceRoleKey) {
    console.warn("SUPABASE_SERVICE_ROLE_KEY is not defined in environment.");
  }

  return createSupabaseClient<Database>(
    supabaseUrl,
    serviceRoleKey || "placeholder-service-key",
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}
