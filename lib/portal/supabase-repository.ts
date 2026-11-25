import { IPortalRepository } from "./repository";
import { createClient } from "@/lib/supabase/client";
import {
  Project,
  Milestone,
  DeliverableFile,
  ChangeRequest,
  FutureUpdate,
  ActivityEvent,
  InvoiceItem,
  VoiceMessage,
} from "@/types/portal";

export class SupabasePortalRepository implements IPortalRepository {
  private get supabase(): any {
    return createClient();
  }

  private isConfigured() {
    return (
      typeof process.env.NEXT_PUBLIC_SUPABASE_URL === "string" &&
      process.env.NEXT_PUBLIC_SUPABASE_URL.includes("supabase.co")
    );
  }

  private mapDbProjectToDomain(p: any): Project {
    const client = p.clients;

    const statusMap: Record<string, 'in_progress' | 'completed' | 'on_hold' | 'scheduled'> = {
      development: 'in_progress',
      design: 'in_progress',
      discovery: 'in_progress',
      client_review: 'in_progress',
      revisions: 'in_progress',
      ready_to_launch: 'in_progress',
      launched: 'completed',
      completed: 'completed',
      paused: 'on_hold',
      onboarding: 'scheduled',
    };

    return {
      id: p.id,
      name: p.project_name || "Client Website",
      clientName: client?.display_name || client?.company_name || "Client Partner",
      clientCompany: client?.company_name || "Client Workspace",
      clientAvatar: (client?.display_name || client?.company_name || "CP").slice(0, 2).toUpperCase(),
      package: (p.package_name as any) || "Growth",
      value: Number(p.total_price) || 0,
      paidAmount: Number(p.amount_paid) || 0,
      status: statusMap[p.status] || "in_progress",
      statusText: (p.status || "development").replace(/_/g, " ").toUpperCase(),
      progressPercent: p.progress || 0,
      currentPhaseText: `Phase ${Math.min(10, Math.max(1, Math.round((p.progress || 10) / 10)))} of 10`,
      currentPhaseNumber: Math.min(10, Math.max(1, Math.round((p.progress || 10) / 10))),
      totalPhases: 10,
      startDate: p.start_date || new Date(p.created_at || Date.now()).toLocaleDateString(),
      targetLaunchDate: p.target_launch_date || "Pending Review",
      pagesCompleted: Math.round(((p.progress || 0) / 100) * 10),
      totalPages: 10,
      stagingUrl: p.staging_url || "https://staging.nanhuinteractive.dev",
      stagingBuildNumber: "#NI-PROD",
      lastDeployedText: "Active in Staging",
      nextReview: {
        title: "Sprint Review & Staging Walkthrough",
        dateText: "Upcoming",
        timeText: "Scheduled with Dev",
        description: "Review staging build, responsive layout, and milestone deliverables.",
      },
    };
  }

  async getProject(projectId?: string): Promise<Project | null> {
    if (!this.isConfigured()) return null;

    try {
      let query = this.supabase
        .from("projects")
        .select(`
          id,
          project_name,
          package_name,
          status,
          progress,
          total_price,
          amount_paid,
          start_date,
          target_launch_date,
          description,
          staging_url,
          production_url,
          created_at,
          clients (
            id,
            company_name,
            display_name
          )
        `);

      if (projectId) {
        query = query.eq("id", projectId).single();
        const { data, error } = await query;
        if (!error && data) return this.mapDbProjectToDomain(data);
      } else {
        query = query.order("created_at", { ascending: false }).limit(1);
        const { data, error } = await query;
        if (!error && data && data.length > 0) return this.mapDbProjectToDomain(data[0]);
      }

      return null;
    } catch {
      return null;
    }
  }

  async getAllProjects(): Promise<Project[]> {
    if (!this.isConfigured()) return [];

    try {
      const { data, error } = await this.supabase
        .from("projects")
        .select(`
          id,
          project_name,
          package_name,
          status,
          progress,
          total_price,
          amount_paid,
          start_date,
          target_launch_date,
          description,
          staging_url,
          production_url,
          created_at,
          clients (
            id,
            company_name,
            display_name
          )
        `)
        .order("created_at", { ascending: false });

      if (error || !data || data.length === 0) {
        return [];
      }

      return data.map((p: any) => this.mapDbProjectToDomain(p));
    } catch {
      return [];
    }
  }

  async updateProject(id: string, updates: Partial<Project>): Promise<void> {
    if (!this.isConfigured()) return;

    try {
      const dbUpdates: any = {};
      if (updates.name) dbUpdates.project_name = updates.name;
      if (updates.progressPercent !== undefined) dbUpdates.progress = updates.progressPercent;
      if (updates.stagingUrl) dbUpdates.staging_url = updates.stagingUrl;
      if (updates.value !== undefined) dbUpdates.total_price = updates.value;
      if (updates.paidAmount !== undefined) dbUpdates.amount_paid = updates.paidAmount;
      if (updates.status) {
        const reverseStatusMap: Record<string, string> = {
          in_progress: 'development',
          completed: 'launched',
          on_hold: 'paused',
          scheduled: 'onboarding',
        };
        dbUpdates.status = reverseStatusMap[updates.status] || updates.status;
      }

      await this.supabase.from("projects").update(dbUpdates).eq("id", id);
    } catch (e) {
      console.warn("[Update Project Error]", e);
    }
  }

  async getMilestones(projectId?: string): Promise<Milestone[]> {
    if (!this.isConfigured()) return [];

    try {
      let query = this.supabase
        .from("project_milestones")
        .select("*")
        .order("sort_order", { ascending: true });

      if (projectId) {
        query = query.eq("project_id", projectId);
      }

      const { data, error } = await query;

      if (error || !data || data.length === 0) {
        return [];
      }

      const statusMap: Record<string, 'not_started' | 'in_progress' | 'awaiting_client' | 'completed' | 'blocked'> = {
        pending: 'not_started',
        in_progress: 'in_progress',
        completed: 'completed',
        blocked: 'blocked',
      };

      return (data as any[]).map((m, index) => ({
        phaseNumber: m.sort_order || index + 1,
        id: m.id,
        title: m.title,
        dateRange: m.due_date ? `Due ${m.due_date}` : `Phase ${index + 1}`,
        description: m.description || "",
        status: statusMap[m.status] || "in_progress",
        statusLabel: m.status ? String(m.status).toUpperCase() : "IN PROGRESS",
        outputLabel: "Deliverable",
        outputValue: "Verified in staging",
        progressPercent: m.status === "completed" ? 100 : m.status === "in_progress" ? 65 : 0,
      }));
    } catch {
      return [];
    }
  }

  async updateMilestone(id: string, updates: Partial<Milestone>): Promise<void> {
    if (!this.isConfigured()) return;

    try {
      const dbUpdates: any = {};
      if (updates.title) dbUpdates.title = updates.title;
      if (updates.description) dbUpdates.description = updates.description;
      if (updates.status) {
        const reverseStatusMap: Record<string, string> = {
          not_started: 'pending',
          in_progress: 'in_progress',
          completed: 'completed',
          blocked: 'blocked',
          awaiting_client: 'pending',
        };
        dbUpdates.status = reverseStatusMap[updates.status] || updates.status;
      }

      await this.supabase.from("project_milestones").update(dbUpdates).eq("id", id);
    } catch (e) {
      console.warn("[Update Milestone Error]", e);
    }
  }

  async getDeliverables(): Promise<DeliverableFile[]> {
    if (!this.isConfigured()) return [];

    try {
      const { data, error } = await this.supabase
        .from("files")
        .select("*")
        .order("created_at", { ascending: false });

      if (error || !data || data.length === 0) {
        return [];
      }

      return (data as any[]).map((f) => ({
        id: f.id,
        name: f.original_filename,
        filename: f.storage_path,
        category: (f.category as any) || "Development",
        fileType: (f.original_filename.split(".").pop()?.toUpperCase() as any) || "ZIP",
        status: f.is_deliverable ? "approved" : "current",
        statusLabel: f.is_deliverable ? "Final Deliverable" : "Sprint Asset",
        updatedDate: new Date(f.created_at).toLocaleDateString(),
        url: f.storage_path,
      }));
    } catch {
      return [];
    }
  }

  async getChangeRequests(): Promise<ChangeRequest[]> {
    if (!this.isConfigured()) return [];

    try {
      const { data, error } = await this.supabase
        .from("revisions")
        .select("*")
        .order("created_at", { ascending: false });

      if (error || !data || data.length === 0) {
        return [];
      }

      const statusMap: Record<string, 'open' | 'in-progress' | 'resolved'> = {
        submitted: 'open',
        reviewing: 'open',
        in_progress: 'in-progress',
        completed: 'resolved',
        rejected: 'resolved',
      };

      return (data as any[]).map((r, i) => ({
        id: r.id,
        title: r.title,
        details: r.description,
        area: "Interactive Viewport",
        type: "Design adjustment",
        priority: (r.priority as any) || "normal",
        status: statusMap[r.status] || "open",
        date: new Date(r.created_at).toLocaleDateString(),
      }));
    } catch {
      return [];
    }
  }

  async updateChangeRequestStatus(id: string, status: string): Promise<void> {
    if (!this.isConfigured()) return;

    try {
      const dbStatus = status === 'resolved' ? 'completed' : status === 'in-progress' ? 'in_progress' : 'submitted';
      await this.supabase.from("revisions").update({ status: dbStatus }).eq("id", id);
    } catch (e) {
      console.warn("[Update Revision Status Error]", e);
    }
  }

  async createChangeRequest(input: Omit<ChangeRequest, "id" | "status" | "date">): Promise<ChangeRequest> {
    const defaultObj: ChangeRequest = {
      ...input,
      id: `CR-${Date.now().toString().slice(-3)}`,
      status: "open",
      date: "Just now",
    };

    if (!this.isConfigured()) return defaultObj;

    try {
      const { data: { user } } = await this.supabase.auth.getUser();
      const { data: project } = await this.supabase.from("projects").select("id").limit(1).single();

      if (user && project) {
        const { data, error } = await this.supabase
          .from("revisions")
          .insert({
            project_id: project.id,
            submitted_by: user.id,
            title: input.title,
            description: input.details,
            priority: input.priority || "normal",
            status: "submitted",
          })
          .select()
          .single();

        if (data && !error) {
          return {
            ...input,
            id: data.id,
            status: "open",
            date: "Just now",
          };
        }
      }
    } catch (e) {
      console.warn("[Supabase Create Revision Error]", e);
    }

    return defaultObj;
  }

  async getFutureUpdates(): Promise<FutureUpdate[]> {
    return [];
  }

  async createFutureUpdate(input: Omit<FutureUpdate, "id" | "status">): Promise<FutureUpdate> {
    return {
      ...input,
      id: `UPD-${Date.now().toString().slice(-3)}`,
      status: "proposed",
    };
  }

  async getActivities(): Promise<ActivityEvent[]> {
    if (!this.isConfigured()) return [];

    try {
      const { data, error } = await this.supabase
        .from("project_activity")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(25);

      if (error || !data || data.length === 0) {
        return [];
      }

      return (data as any[]).map((a) => ({
        id: a.id,
        type: (a.activity_type as any) || "build",
        title: a.title,
        description: a.description || "",
        timeText: new Date(a.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        author: "Lead Developer",
        dateGroup: "TODAY",
      }));
    } catch {
      return [];
    }
  }

  async createActivity(projectId: string, title: string, description: string, type: string = "build"): Promise<void> {
    if (!this.isConfigured()) return;

    try {
      const { data: { user } } = await this.supabase.auth.getUser();
      await this.supabase.from("project_activity").insert({
        project_id: projectId,
        actor_id: user?.id || null,
        activity_type: type,
        title,
        description,
      });
    } catch (e) {
      console.warn("[Create Activity Error]", e);
    }
  }

  async getInvoices(): Promise<InvoiceItem[]> {
    if (!this.isConfigured()) return [];

    try {
      const { data, error } = await this.supabase
        .from("payments")
        .select("*")
        .order("created_at", { ascending: false });

      if (error || !data || data.length === 0) {
        return [];
      }

      return (data as any[]).map((p) => ({
        id: p.id,
        title: `${String(p.payment_type || 'milestone').toUpperCase()} Payment`,
        description: `Stripe Ref: ${p.stripe_payment_intent_id || p.stripe_checkout_session_id || 'Direct'}`,
        amount: Number(p.amount) || 2900,
        status: p.status === "paid" ? "paid" : "upcoming",
        dueDate: p.paid_at ? new Date(p.paid_at).toLocaleDateString() : "Upon Milestone Completion",
      }));
    } catch {
      return [];
    }
  }

  async getVoiceMessages(): Promise<VoiceMessage[]> {
    if (!this.isConfigured()) return [];

    try {
      const { data, error } = await this.supabase
        .from("voice_recordings")
        .select("*")
        .order("created_at", { ascending: false });

      if (error || !data || data.length === 0) {
        return [];
      }

      return (data as any[]).map((v) => ({
        id: v.id,
        sender: v.recording_type === "project_brief" ? "founder" : "client",
        authorName: v.recording_type === "project_brief" ? "Nitin Kumar (Lead Developer)" : "Client Partner",
        title: v.original_filename || "Voice Note",
        durationSeconds: v.duration_seconds || 30,
        durationText: `${Math.floor((v.duration_seconds || 30) / 60).toString().padStart(2, "0")}:${((v.duration_seconds || 30) % 60).toString().padStart(2, "0")}`,
        createdAt: new Date(v.created_at).toLocaleDateString(),
        audioUrl: v.storage_path,
        transcription: v.transcript || undefined,
        areaTag: v.recording_type,
        status: v.transcription_status === "completed" ? "reviewed" : "sent",
      }));
    } catch {
      return [];
    }
  }

  async createVoiceMessage(input: Omit<VoiceMessage, "id" | "createdAt" | "status">): Promise<VoiceMessage> {
    const defaultObj: VoiceMessage = {
      ...input,
      id: `vm-${Date.now()}`,
      createdAt: "Just now",
      status: "sent",
    };

    if (!this.isConfigured()) return defaultObj;

    try {
      const { data: { user } } = await this.supabase.auth.getUser();
      const { data: project } = await this.supabase.from("projects").select("id").limit(1).single();

      if (user && project) {
        const { data, error } = await this.supabase
          .from("voice_recordings")
          .insert({
            project_id: project.id,
            uploaded_by: user.id,
            original_filename: input.title,
            storage_path: input.audioUrl || "simulated",
            duration_seconds: input.durationSeconds,
            recording_type: (input.areaTag as any) || "feedback",
            transcript: input.transcription,
            transcription_status: "pending",
          })
          .select()
          .single();

        if (data && !error) {
          return {
            ...input,
            id: data.id,
            createdAt: "Just now",
            status: "sent",
          };
        }
      }
    } catch (e) {
      console.warn("[Supabase Create Voice Message Error]", e);
    }

    return defaultObj;
  }

  async deleteVoiceMessage(id: string): Promise<void> {
    if (!this.isConfigured()) return;
    try {
      await this.supabase.from("voice_recordings").delete().eq("id", id);
    } catch (e) {
      console.warn("[Supabase Delete Voice Message Error]", e);
    }
  }

  async provisionClientWorkspace(payload: any): Promise<any> {
    try {
      const res = await fetch("/api/portal/admin/provision-client", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      return await res.json();
    } catch (e) {
      console.error("[Provision API Error]", e);
      throw e;
    }
  }
}
