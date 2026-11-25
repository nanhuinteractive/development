import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { sendPortalEmail, renderWorkspaceInviteEmail } from "@/lib/email/resend";

const DEFAULT_MILESTONES = [
  { title: "1. Project Onboarding & Discovery", description: "Architecture briefing, requirements analysis, and design tokens.", sort_order: 1 },
  { title: "2. Content Collection & IA", description: "Information architecture, copywriting, and asset gathering.", sort_order: 2 },
  { title: "3. Design Direction & Wireframes", description: "Figma design prototypes, components, and art direction.", sort_order: 3 },
  { title: "4. Frontend & Core Development", description: "Next.js engineering, WebGL/animations, and responsive layouts.", sort_order: 4 },
  { title: "5. Internal QA & PageSpeed", description: "Lighthouse 100/100 audits, performance testing, and cross-browser QA.", sort_order: 5 },
  { title: "6. Client Review & Staging", description: "Interactive staging environment preview and structured review.", sort_order: 6 },
  { title: "7. Revisions & Polish", description: "Addressing feedback rounds and refining edge cases.", sort_order: 7 },
  { title: "8. Final QA & Pre-flight", description: "Security audit, SSL certificates, and metadata check.", sort_order: 8 },
  { title: "9. Production Launch", description: "Vercel production deployment and DNS cutover.", sort_order: 9 },
  { title: "10. Handover & Post-Launch", description: "Deliverable package, source code access, and analytics handoff.", sort_order: 10 },
];

export async function POST(req: Request) {
  try {
    // 1. Verify caller is authenticated admin
    const supabaseServer = await createClient();
    const { data: { user } } = await supabaseServer.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data: profile } = (await (supabaseServer as any)
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single()) as { data: { role: string } | null };

    if (profile?.role !== "admin") {
      return NextResponse.json({ error: "Forbidden: Admin access required" }, { status: 403 });
    }

    const body = await req.json();
    const {
      company_name,
      display_name,
      email,
      phone,
      website,
      project_name,
      package_name = "Flagship",
      total_price = 15000,
      currency = "USD",
      start_date,
      target_launch_date,
      description,
    } = body;

    if (!company_name || !email || !project_name) {
      return NextResponse.json({ error: "Missing required client or project fields" }, { status: 400 });
    }

    const admin = createAdminClient() as any;

    // 2. Create Client Organization
    const { data: client, error: clientErr } = await admin
      .from("clients")
      .insert({
        company_name,
        display_name: display_name || company_name,
        email,
        phone: phone || null,
        website: website || null,
        status: "active",
      })
      .select()
      .single();

    if (clientErr || !client) {
      throw clientErr || new Error("Failed to create client organization");
    }

    // 3. Invite or Link User
    const { data: inviteData, error: inviteErr } = await admin.auth.admin.inviteUserByEmail(email, {
      data: {
        full_name: display_name || company_name,
        role: "client",
      },
      redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || "https://portal.nanhuinteractive.dev"}/portal`,
    });

    let userId = inviteData?.user?.id;

    if (inviteErr) {
      // If user already exists in auth.users, fetch their UUID
      const { data: existingUser } = await admin.from("profiles").select("id").eq("email", email).single();
      if (existingUser) {
        userId = existingUser.id;
      } else {
        console.warn("[Client Invite Warning]", inviteErr.message);
      }
    }

    // 4. Map client member relation if user ID available
    if (userId) {
      await admin.from("client_members").insert({
        client_id: client.id,
        user_id: userId,
        role: "owner",
      });
    }

    // 5. Create Initial Project
    const slug = project_name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

    const { data: project, error: projErr } = await admin
      .from("projects")
      .insert({
        client_id: client.id,
        project_name,
        project_slug: slug,
        project_type: "website",
        package_name,
        status: "onboarding",
        progress: 10,
        currency,
        total_price,
        amount_paid: 0,
        start_date: start_date || new Date().toISOString().split("T")[0],
        target_launch_date: target_launch_date || null,
        description: description || "Bespoke digital web experience engineered by Nanhu Interactive.",
      })
      .select()
      .single();

    if (projErr || !project) {
      throw projErr || new Error("Failed to create project");
    }

    // 6. Generate 10 Default Milestones
    const milestonesToInsert = DEFAULT_MILESTONES.map((m) => ({
      project_id: project.id,
      title: m.title,
      description: m.description,
      status: (m.sort_order === 1 ? "in_progress" : "pending"),
      sort_order: m.sort_order,
    }));

    await admin.from("project_milestones").insert(milestonesToInsert);

    // 7. Insert Initial Project Activity & Welcome Message
    await admin.from("project_activity").insert({
      project_id: project.id,
      actor_id: user.id,
      activity_type: "project_created",
      title: "Workspace Provisioned",
      description: `Client workspace created for ${company_name} by Lead Developer.`,
    });

    // 8. Dispatch Welcome Email via Resend
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://portal.nanhuinteractive.dev";
    await sendPortalEmail({
      to: email,
      subject: `Your Nanhu Interactive Client Workspace is Ready — ${company_name}`,
      html: renderWorkspaceInviteEmail({
        clientName: display_name || company_name,
        companyName: company_name,
        inviteLink: `${siteUrl}/portal`,
      }),
    });

    return NextResponse.json({
      success: true,
      client,
      project,
    });
  } catch (error: any) {
    console.error("[Client Provisioning Error]", error);
    return NextResponse.json({ error: error.message || "Failed to provision workspace" }, { status: 500 });
  }
}
