"use client";

import { useEffect, useState } from "react";
import PortalSidebar from "./PortalSidebar";
import PortalHeader from "./PortalHeader";
import OverviewView from "./OverviewView";
import ProgressView from "./ProgressView";
import DeliverablesView from "./DeliverablesView";
import ChangesView from "./ChangesView";
import UpdatesView from "./UpdatesView";
import ActivityView from "./ActivityView";
import BillingView from "./BillingView";
import SettingsView from "./SettingsView";
import VoiceMessagesView from "./VoiceMessagesView";
import AdminConsoleView from "./AdminConsoleView";
import PortalLogin, { AuthenticatedUser } from "./PortalLogin";
import { portalRepository } from "@/lib/portal/repository";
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
import {
  Sparkles,
  Building2,
  Mail,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

const VIEW_TITLES: Record<string, string> = {
  overview: "Project overview",
  progress: "Project progress",
  deliverables: "Deliverables",
  voice: "Voice messages",
  changes: "Change requests",
  updates: "Future updates",
  activity: "Project activity",
  billing: "Billing & scope",
  settings: "Workspace settings",
  admin: "Admin Console & Database Manager",
};

export default function PortalShell() {
  const [currentUser, setCurrentUser] = useState<AuthenticatedUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  const [activeView, setActiveView] = useState(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash.replace("#", "");
      if (VIEW_TITLES[hash]) return hash;
    }
    return "overview";
  });
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Live Database States
  const [project, setProject] = useState<Project | null>(null);
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [deliverables, setDeliverables] = useState<DeliverableFile[]>([]);
  const [requests, setRequests] = useState<ChangeRequest[]>([]);
  const [updates, setUpdates] = useState<FutureUpdate[]>([]);
  const [activities, setActivities] = useState<ActivityEvent[]>([]);
  const [invoices, setInvoices] = useState<InvoiceItem[]>([]);
  const [voiceMessages, setVoiceMessages] = useState<VoiceMessage[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(true);

  const supabase = createClient();

  useEffect(() => {
    // 1. Check Supabase Auth User or LocalStorage Session
    const checkAuth = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { data: profile } = await (supabase as any)
            .from("profiles")
            .select("role, full_name")
            .eq("id", user.id)
            .single();

          const role = profile?.role || "client";
          const displayName = profile?.full_name || user.user_metadata?.full_name || user.email?.split("@")[0] || "Client Partner";

          const authUser: AuthenticatedUser = {
            name: displayName,
            email: user.email || "",
            avatar: displayName.slice(0, 2).toUpperCase(),
            company: role === "admin" ? "Nanhu Interactive" : "Client Workspace",
            provider: (user.app_metadata?.provider as any) || "email",
            role: role as any,
          };
          setCurrentUser(authUser);

          if (role === "admin" && window.location.hash === "") {
            setActiveView("admin");
          }
        } else if (typeof window !== "undefined") {
          const savedAuth = localStorage.getItem("nanhu_portal_user");
          if (savedAuth) {
            try {
              setCurrentUser(JSON.parse(savedAuth));
            } catch {
              localStorage.removeItem("nanhu_portal_user");
            }
          }
        }
      } catch (e) {
        console.warn("[Auth Check Warning]", e);
      } finally {
        setAuthChecked(true);
      }
    };

    checkAuth();

    // 2. Listen to live Supabase Auth State
    const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        const { data: profile } = await (supabase as any)
          .from("profiles")
          .select("role, full_name")
          .eq("id", session.user.id)
          .single();

        const role = profile?.role || "client";
        const displayName = profile?.full_name || session.user.user_metadata?.full_name || session.user.email?.split("@")[0] || "Client Partner";

        setCurrentUser({
          name: displayName,
          email: session.user.email || "",
          avatar: displayName.slice(0, 2).toUpperCase(),
          company: role === "admin" ? "Nanhu Interactive" : "Client Workspace",
          provider: (session.user.app_metadata?.provider as any) || "email",
          role: role as any,
        });

        if (role === "admin" && window.location.hash === "") {
          setActiveView("admin");
        }
      } else if (event === "SIGNED_OUT") {
        setCurrentUser(null);
      }
    });

    // 3. Load Real Portal Data from Supabase
    const loadData = async () => {
      setIsLoadingData(true);
      try {
        const p = await portalRepository.getProject();
        if (p) {
          setProject(p);
          const [m, d, cr, fu, a, inv, vm] = await Promise.all([
            portalRepository.getMilestones(p.id),
            portalRepository.getDeliverables(p.id),
            portalRepository.getChangeRequests(p.id),
            portalRepository.getFutureUpdates(),
            portalRepository.getActivities(p.id),
            portalRepository.getInvoices(p.id),
            portalRepository.getVoiceMessages(p.id),
          ]);

          setMilestones(m);
          setDeliverables(d);
          setRequests(cr);
          setUpdates(fu);
          setActivities(a);
          setInvoices(inv);
          setVoiceMessages(vm);
        }
      } catch (err) {
        console.error("[Load Real Data Error]", err);
      } finally {
        setIsLoadingData(false);
      }
    };

    loadData();

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const handleLogin = (user: AuthenticatedUser) => {
    setCurrentUser(user);
    if (typeof window !== "undefined") {
      localStorage.setItem("nanhu_portal_user", JSON.stringify(user));
    }
    triggerToast(`Welcome back, ${user.name}`);
    if (user.role === "admin") {
      setActiveView("admin");
    }
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
    } catch {
      // ignore
    }
    setCurrentUser(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem("nanhu_portal_user");
    }
    triggerToast("Signed out successfully");
  };

  const handleSelectView = (view: string) => {
    setActiveView(view);
    setMobileSidebarOpen(false);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${view}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleImpersonateProject = async (proj: Project) => {
    setProject(proj);
    const [m, cr, a] = await Promise.all([
      portalRepository.getMilestones(proj.id),
      portalRepository.getChangeRequests(proj.id),
      portalRepository.getActivities(proj.id),
    ]);
    setMilestones(m);
    setRequests(cr);
    setActivities(a);
    handleSelectView("overview");
    triggerToast(`Viewing client workspace for ${proj.clientCompany}`);
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleCreateRequest = async (input: Omit<ChangeRequest, "id" | "status" | "date">) => {
    const created = await portalRepository.createChangeRequest(input);
    setRequests((prev) => [created, ...prev]);
  };

  const handleCreateUpdate = async (input: Omit<FutureUpdate, "id" | "status">) => {
    const created = await portalRepository.createFutureUpdate(input);
    setUpdates((prev) => [created, ...prev]);
  };

  const handleCreateVoiceMessage = async (input: Omit<VoiceMessage, "id" | "createdAt" | "status">) => {
    const created = await portalRepository.createVoiceMessage(input);
    setVoiceMessages((prev) => [created, ...prev]);
  };

  const handleDeleteVoiceMessage = async (id: string) => {
    await portalRepository.deleteVoiceMessage(id);
    setVoiceMessages((prev) => prev.filter((m) => m.id !== id));
  };

  if (!authChecked) {
    return (
      <div
        className="min-h-screen flex items-center justify-center text-xs text-[#0a1020]"
        style={{ backgroundColor: "#fffdf8" }}
      >
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-[#0a1020] animate-ping" />
          <span className="font-mono uppercase tracking-wider font-semibold">
            Authenticating workspace session…
          </span>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return <PortalLogin onLogin={handleLogin} />;
  }

  // If no project exists yet for this client
  const fallbackProject: Project = project || {
    id: "unassigned",
    name: `${currentUser.company} Project`,
    clientName: currentUser.name,
    clientCompany: currentUser.company,
    clientAvatar: currentUser.avatar,
    package: "Growth",
    value: 0,
    paidAmount: 0,
    status: "scheduled",
    statusText: "ONBOARDING",
    progressPercent: 0,
    currentPhaseText: "Phase 1 of 10",
    currentPhaseNumber: 1,
    totalPhases: 10,
    startDate: "Awaiting Kickoff",
    targetLaunchDate: "Pending Review",
    pagesCompleted: 0,
    totalPages: 10,
    stagingUrl: "https://staging.nanhuinteractive.dev",
    stagingBuildNumber: "#NI-PENDING",
    lastDeployedText: "Awaiting initial sprint build",
    nextReview: {
      title: "Project Kickoff Briefing",
      dateText: "Upcoming",
      timeText: "Scheduled with PM",
      description: "Initial discovery and architecture onboarding.",
    },
  };

  return (
    <div className="portal-root">
      <div
        className={`portal-overlay ${mobileSidebarOpen ? "visible" : ""}`}
        onClick={() => setMobileSidebarOpen(false)}
      />

      <PortalSidebar
        project={fallbackProject}
        activeView={activeView}
        onSelectView={handleSelectView}
        open={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
        openRequestsCount={requests.filter((r) => r.status === "open").length}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      <div className="portal-main">
        <PortalHeader
          viewTitle={VIEW_TITLES[activeView] || "Project overview"}
          onOpenMobileMenu={() => setMobileSidebarOpen(true)}
          onTriggerToast={triggerToast}
          currentUser={currentUser}
          onLogout={handleLogout}
          onNavigate={handleSelectView}
          activeView={activeView}
        />

        <main className="workspace">
          {/* If non-admin has no real project in Supabase yet */}
          {!project && currentUser.role !== "admin" && activeView === "overview" && (
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm text-center space-y-4 max-w-lg mx-auto my-12">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <Sparkles className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 font-sans">
                Workspace Initialized
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                Welcome, <strong>{currentUser.name}</strong>. Your account is connected to the Nanhu Interactive portal. Your lead developer is provisioning your project workspace and milestones.
              </p>
              <div className="pt-2 flex justify-center">
                <a
                  href="mailto:hello@nanhuinteractive.dev"
                  className="px-4 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center gap-2 hover:bg-slate-800 transition-all"
                >
                  <Mail className="w-4 h-4 text-emerald-400" />
                  <span>Contact Lead Developer</span>
                </a>
              </div>
            </div>
          )}

          {activeView === "overview" && (project || currentUser.role === "admin") && (
            <OverviewView
              project={fallbackProject}
              onNavigate={handleSelectView}
              onTriggerToast={triggerToast}
              openRequestsCount={requests.filter((r) => r.status === "open").length}
            />
          )}

          {activeView === "progress" && (
            <ProgressView
              milestones={milestones}
              onNavigate={handleSelectView}
              onTriggerToast={triggerToast}
            />
          )}

          {activeView === "deliverables" && (
            <DeliverablesView
              deliverables={deliverables}
              onTriggerToast={triggerToast}
            />
          )}

          {activeView === "voice" && (
            <VoiceMessagesView
              messages={voiceMessages}
              onCreateVoiceMessage={handleCreateVoiceMessage}
              onDeleteVoiceMessage={handleDeleteVoiceMessage}
              onTriggerToast={triggerToast}
              clientName={currentUser.name}
            />
          )}

          {activeView === "changes" && (
            <ChangesView
              requests={requests}
              onCreateRequest={handleCreateRequest}
              onTriggerToast={triggerToast}
            />
          )}

          {activeView === "updates" && (
            <UpdatesView
              updates={updates}
              onCreateUpdate={handleCreateUpdate}
              onTriggerToast={triggerToast}
            />
          )}

          {activeView === "activity" && (
            <ActivityView
              activities={activities}
              onTriggerToast={triggerToast}
            />
          )}

          {activeView === "billing" && (
            <BillingView
              project={fallbackProject}
              invoices={invoices}
              onTriggerToast={triggerToast}
            />
          )}

          {activeView === "settings" && (
            <SettingsView
              project={fallbackProject}
              onTriggerToast={triggerToast}
            />
          )}

          {activeView === "admin" && (
            <AdminConsoleView
              onTriggerToast={triggerToast}
              onSelectProjectToView={handleImpersonateProject}
            />
          )}
        </main>
      </div>

      {toastMessage && (
        <div className="portal-toast">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
