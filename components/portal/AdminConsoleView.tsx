"use client";

import React, { useState, useEffect } from "react";
import { Project, Milestone, ChangeRequest, ActivityEvent } from "@/types/portal";
import { portalRepository } from "@/lib/portal/repository";
import {
  ShieldCheck,
  PlusCircle,
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  Save,
  Loader2,
  Sliders,
  DollarSign,
  AlertTriangle,
  RefreshCw,
  Send,
  MessageSquare,
  Sparkles,
  Layers,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

interface AdminConsoleViewProps {
  onTriggerToast: (msg: string) => void;
  onSelectProjectToView?: (project: Project) => void;
}

export default function AdminConsoleView({
  onTriggerToast,
  onSelectProjectToView,
}: AdminConsoleViewProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string>("");
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [changeRequests, setChangeRequests] = useState<ChangeRequest[]>([]);
  const [activities, setActivities] = useState<ActivityEvent[]>([]);

  // Editing state for selected project
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isSavingProject, setIsSavingProject] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // New Client Provisioning Modal State
  const [showProvisionModal, setShowProvisionModal] = useState(false);
  const [isProvisioning, setIsProvisioning] = useState(false);
  const [newClientData, setNewClientData] = useState({
    company_name: "",
    display_name: "",
    email: "",
    package_name: "Growth",
    total_price: 2900,
    target_launch_date: "",
    staging_url: "https://staging.nanhuinteractive.dev",
  });

  // New Activity broadcast state
  const [activityTitle, setActivityTitle] = useState("");
  const [activityDesc, setActivityDesc] = useState("");
  const [isPostingActivity, setIsPostingActivity] = useState(false);

  // Load all projects on mount
  const loadAllData = async () => {
    setIsLoading(true);
    try {
      const allProjects = await portalRepository.getAllProjects();
      setProjects(allProjects);

      if (allProjects.length > 0) {
        const activeProj = allProjects.find((p) => p.id === selectedProjectId) || allProjects[0];
        setSelectedProjectId(activeProj.id);
        setSelectedProject({ ...activeProj });

        const [m, cr, a] = await Promise.all([
          portalRepository.getMilestones(activeProj.id),
          portalRepository.getChangeRequests(activeProj.id),
          portalRepository.getActivities(activeProj.id),
        ]);
        setMilestones(m);
        setChangeRequests(cr);
        setActivities(a);
      }
    } catch (err) {
      console.error("[Load Admin Data Error]", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  // When selected project changes
  const handleSelectProject = async (projId: string) => {
    setSelectedProjectId(projId);
    const proj = projects.find((p) => p.id === projId);
    if (proj) {
      setSelectedProject({ ...proj });
      const [m, cr, a] = await Promise.all([
        portalRepository.getMilestones(proj.id),
        portalRepository.getChangeRequests(proj.id),
        portalRepository.getActivities(proj.id),
      ]);
      setMilestones(m);
      setChangeRequests(cr);
      setActivities(a);
    }
  };

  // Save project changes to Supabase
  const handleSaveProjectDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProject) return;

    setIsSavingProject(true);
    try {
      await portalRepository.updateProject(selectedProject.id, selectedProject);
      // Update local projects list
      setProjects((prev) =>
        prev.map((p) => (p.id === selectedProject.id ? { ...selectedProject } : p))
      );
      onTriggerToast(`Changes saved for ${selectedProject.name} in Supabase!`);
    } catch (err) {
      console.error(err);
      onTriggerToast("Failed to save project changes");
    } finally {
      setIsSavingProject(false);
    }
  };

  // Update Milestone Status
  const handleUpdateMilestoneStatus = async (
    milestoneId: string,
    newStatus: "completed" | "in_progress" | "not_started" | "blocked"
  ) => {
    try {
      await portalRepository.updateMilestone(milestoneId, {
        status: newStatus,
      });
      setMilestones((prev) =>
        prev.map((m) =>
          m.id === milestoneId
            ? {
                ...m,
                status: newStatus,
                progressPercent: newStatus === "completed" ? 100 : newStatus === "in_progress" ? 65 : 0,
              }
            : m
        )
      );
      onTriggerToast("Milestone updated in Supabase database!");
    } catch (err) {
      console.error(err);
      onTriggerToast("Failed to update milestone");
    }
  };

  // Update Change Request Status
  const handleUpdateCRStatus = async (crId: string, newStatus: "open" | "in-progress" | "resolved") => {
    try {
      await portalRepository.updateChangeRequestStatus(crId, newStatus);
      setChangeRequests((prev) =>
        prev.map((cr) => (cr.id === crId ? { ...cr, status: newStatus } : cr))
      );
      onTriggerToast(`Change request updated to ${newStatus}`);
    } catch (err) {
      console.error(err);
      onTriggerToast("Failed to update change request");
    }
  };

  // Broadcast Activity to Client Log
  const handleBroadcastActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activityTitle.trim() || !selectedProjectId) return;

    setIsPostingActivity(true);
    try {
      await portalRepository.createActivity(
        selectedProjectId,
        activityTitle.trim(),
        activityDesc.trim() || "Sprint deployment updated by Lead Developer."
      );
      const updatedActs = await portalRepository.getActivities(selectedProjectId);
      setActivities(updatedActs);
      setActivityTitle("");
      setActivityDesc("");
      onTriggerToast("Sprint update broadcasted to client audit log!");
    } catch (err) {
      console.error(err);
      onTriggerToast("Failed to broadcast activity");
    } finally {
      setIsPostingActivity(false);
    }
  };

  // Provision New Client Workspace
  const handleProvisionClient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClientData.company_name || !newClientData.email) {
      onTriggerToast("Please fill in company name and email");
      return;
    }

    setIsProvisioning(true);
    try {
      const res = await portalRepository.provisionClientWorkspace({
        company_name: newClientData.company_name,
        display_name: newClientData.display_name || newClientData.company_name,
        email: newClientData.email,
        project_name: `${newClientData.company_name} Website`,
        package_name: newClientData.package_name,
        total_price: Number(newClientData.total_price),
        target_launch_date: newClientData.target_launch_date || null,
        staging_url: newClientData.staging_url,
      });

      setShowProvisionModal(false);
      setNewClientData({
        company_name: "",
        display_name: "",
        email: "",
        package_name: "Growth",
        total_price: 2900,
        target_launch_date: "",
        staging_url: "https://staging.nanhuinteractive.dev",
      });

      onTriggerToast(`Client workspace provisioned for ${newClientData.company_name}!`);
      await loadAllData();
    } catch (err) {
      console.error(err);
      onTriggerToast("Error provisioning workspace");
    } finally {
      setIsProvisioning(false);
    }
  };

  const totalRevenue = projects.reduce((sum, p) => sum + (p.value || 0), 0);
  const totalPaid = projects.reduce((sum, p) => sum + (p.paidAmount || 0), 0);

  return (
    <section className="portal-view active" data-panel="admin">
      {/* Top Header */}
      <div className="page-heading flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="section-kicker">SUPABASE LIVE DATABASE</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
              ADMIN CONTROL CONSOLE
            </span>
          </div>
          <h2>Agency Client & Project Manager</h2>
          <p>
            Oversee active client workspaces, modify sprint progress, toggle milestones, and provision new client accounts in real time.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={loadAllData}
            disabled={isLoading}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-all flex items-center gap-1.5 shadow-2xs cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
            <span>Sync Supabase</span>
          </button>

          <button
            onClick={() => setShowProvisionModal(true)}
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all flex items-center gap-2 shadow-sm cursor-pointer"
          >
            <PlusCircle className="w-4 h-4 text-emerald-400" />
            <span>Provision New Client</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 my-6">
        <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-2xs space-y-1">
          <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider font-semibold">
            Managed Projects
          </span>
          <div className="text-2xl font-bold text-slate-900 font-sans">
            {projects.length} Workspaces
          </div>
        </div>

        <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-2xs space-y-1">
          <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider font-semibold">
            In Active Dev
          </span>
          <div className="text-2xl font-bold text-sky-600 font-sans">
            {projects.filter((p) => p.status === "in_progress").length} Projects
          </div>
        </div>

        <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-2xs space-y-1">
          <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider font-semibold">
            Open Change Requests
          </span>
          <div className="text-2xl font-bold text-amber-600 font-sans">
            {changeRequests.filter((cr) => cr.status === "open").length} Pending
          </div>
        </div>

        <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-2xs space-y-1">
          <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider font-semibold">
            Total Contract Value
          </span>
          <div className="text-2xl font-bold text-emerald-600 font-sans">
            ${totalRevenue.toLocaleString()} <span className="text-xs text-slate-400 font-normal">(${totalPaid.toLocaleString()} paid)</span>
          </div>
        </div>
      </div>

      {/* Workspace Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200">
        <span className="text-xs font-bold text-slate-400 uppercase font-mono mr-2 shrink-0">
          SELECT CLIENT:
        </span>
        {projects.map((proj) => (
          <button
            key={proj.id}
            onClick={() => handleSelectProject(proj.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer flex items-center gap-2 ${
              selectedProjectId === proj.id
                ? "bg-slate-900 text-white shadow-sm"
                : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Building2 className="w-3.5 h-3.5 text-slate-400" />
            <span>{proj.clientCompany}</span>
            <span
              className={`text-[9px] font-mono px-1.5 py-0.2 rounded-md ${
                proj.status === "in_progress"
                  ? "bg-sky-500/20 text-sky-200"
                  : "bg-slate-200 text-slate-700"
              }`}
            >
              {proj.progressPercent}%
            </span>
          </button>
        ))}
      </div>

      {selectedProject && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 my-6 text-left">
          {/* Column 1: Live Project Editor Form */}
          <div className="lg:col-span-1 bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-slate-900" />
                <h3 className="text-base font-bold text-slate-900 font-sans">
                  Edit Project Details
                </h3>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 font-semibold">
                ID: {selectedProject.id.slice(0, 8)}
              </span>
            </div>

            <form onSubmit={handleSaveProjectDetails} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700 font-mono text-[10px] uppercase">
                  Project Name
                </label>
                <input
                  type="text"
                  value={selectedProject.name}
                  onChange={(e) =>
                    setSelectedProject({ ...selectedProject, name: e.target.value })
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:bg-white focus:outline-none focus:border-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 font-mono text-[10px] uppercase">
                    Status
                  </label>
                  <select
                    value={selectedProject.status}
                    onChange={(e) =>
                      setSelectedProject({
                        ...selectedProject,
                        status: e.target.value as any,
                        statusText: e.target.value.toUpperCase(),
                      })
                    }
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:bg-white focus:outline-none focus:border-slate-900"
                  >
                    <option value="in_progress">In Progress (Active Dev)</option>
                    <option value="completed">Completed / Launched</option>
                    <option value="scheduled">Onboarding / Scheduled</option>
                    <option value="on_hold">On Hold / Paused</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700 font-mono text-[10px] uppercase">
                    Progress: {selectedProject.progressPercent}%
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={selectedProject.progressPercent}
                    onChange={(e) =>
                      setSelectedProject({
                        ...selectedProject,
                        progressPercent: Number(e.target.value),
                      })
                    }
                    className="w-full mt-2 accent-slate-900 cursor-pointer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 font-mono text-[10px] uppercase">
                    Total Value ($)
                  </label>
                  <input
                    type="number"
                    value={selectedProject.value}
                    onChange={(e) =>
                      setSelectedProject({
                        ...selectedProject,
                        value: Number(e.target.value),
                      })
                    }
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:bg-white focus:outline-none focus:border-slate-900"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700 font-mono text-[10px] uppercase">
                    Paid Amount ($)
                  </label>
                  <input
                    type="number"
                    value={selectedProject.paidAmount}
                    onChange={(e) =>
                      setSelectedProject({
                        ...selectedProject,
                        paidAmount: Number(e.target.value),
                      })
                    }
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:bg-white focus:outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 font-mono text-[10px] uppercase">
                  Staging URL
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="url"
                    value={selectedProject.stagingUrl}
                    onChange={(e) =>
                      setSelectedProject({
                        ...selectedProject,
                        stagingUrl: e.target.value,
                      })
                    }
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:bg-white focus:outline-none focus:border-slate-900"
                  />
                  <a
                    href={selectedProject.stagingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 font-mono text-[10px] uppercase">
                  Target Launch Date
                </label>
                <input
                  type="text"
                  value={selectedProject.targetLaunchDate}
                  onChange={(e) =>
                    setSelectedProject({
                      ...selectedProject,
                      targetLaunchDate: e.target.value,
                    })
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:bg-white focus:outline-none focus:border-slate-900"
                />
              </div>

              <button
                type="submit"
                disabled={isSavingProject}
                className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer disabled:opacity-50"
              >
                {isSavingProject ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Saving to Supabase...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 text-emerald-400" />
                    <span>Save Project Changes</span>
                  </>
                )}
              </button>
            </form>

            {/* Quick Impersonation Button */}
            {onSelectProjectToView && (
              <div className="pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => onSelectProjectToView(selectedProject)}
                  className="w-full py-2.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <EyeIcon className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Preview Portal as this Client</span>
                </button>
              </div>
            )}
          </div>

          {/* Column 2: Milestone Sprint Controller */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-sans">
                    Sprint Milestones Manager
                  </h3>
                  <p className="text-xs text-slate-500">
                    Toggle phases to update client portal progress and delivery timeline.
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
                  {milestones.filter((m) => m.status === "completed").length} / {milestones.length} Completed
                </span>
              </div>

              <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                {milestones.map((m) => (
                  <div
                    key={m.id}
                    className="p-3.5 rounded-xl border border-slate-200/90 bg-slate-50/60 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="space-y-0.5">
                      <div className="font-bold text-slate-900 flex items-center gap-2">
                        <span>{m.title}</span>
                        <span className="text-[10px] font-mono text-slate-400 font-normal">
                          {m.dateRange}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-1">{m.description}</p>
                    </div>

                    {/* Status Pill Toggle Buttons */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleUpdateMilestoneStatus(m.id, "completed")}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition-all cursor-pointer ${
                          m.status === "completed"
                            ? "bg-emerald-600 text-white shadow-2xs"
                            : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                        }`}
                      >
                        Done
                      </button>

                      <button
                        type="button"
                        onClick={() => handleUpdateMilestoneStatus(m.id, "in_progress")}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition-all cursor-pointer ${
                          m.status === "in_progress"
                            ? "bg-sky-600 text-white shadow-2xs"
                            : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                        }`}
                      >
                        In Progress
                      </button>

                      <button
                        type="button"
                        onClick={() => handleUpdateMilestoneStatus(m.id, "not_started")}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition-all cursor-pointer ${
                          m.status === "not_started"
                            ? "bg-slate-700 text-white shadow-2xs"
                            : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                        }`}
                      >
                        Pending
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Row: Change Requests & Broadcast Activity */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Client Change Requests */}
              <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-900 font-sans">
                    Client Change Requests
                  </h4>
                  <span className="text-[10px] font-mono font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                    {changeRequests.filter((c) => c.status === "open").length} OPEN
                  </span>
                </div>

                <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                  {changeRequests.length > 0 ? (
                    changeRequests.map((cr) => (
                      <div
                        key={cr.id}
                        className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 text-xs space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900">{cr.title}</span>
                          <span className="text-[10px] font-mono text-slate-400 font-medium">
                            {cr.priority.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 line-clamp-2">{cr.details}</p>

                        <div className="flex items-center gap-1.5 pt-1">
                          <button
                            onClick={() => handleUpdateCRStatus(cr.id, "in-progress")}
                            className={`px-2 py-0.5 rounded text-[9px] font-bold font-mono transition-all ${
                              cr.status === "in-progress"
                                ? "bg-sky-600 text-white"
                                : "bg-white border border-slate-200 text-slate-700"
                            }`}
                          >
                            In Progress
                          </button>
                          <button
                            onClick={() => handleUpdateCRStatus(cr.id, "resolved")}
                            className={`px-2 py-0.5 rounded text-[9px] font-bold font-mono transition-all ${
                              cr.status === "resolved"
                                ? "bg-emerald-600 text-white"
                                : "bg-white border border-slate-200 text-slate-700"
                            }`}
                          >
                            Resolve
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-4 text-center text-xs text-slate-400">
                      No change requests for this project
                    </div>
                  )}
                </div>
              </div>

              {/* Broadcast Sprint Update to Activity Log */}
              <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs space-y-3">
                <h4 className="text-sm font-bold text-slate-900 font-sans">
                  Post Lead Dev Sprint Update
                </h4>
                <p className="text-[11px] text-slate-500">
                  Broadcasts directly to the client's project activity log.
                </p>

                <form onSubmit={handleBroadcastActivity} className="space-y-2.5 text-xs">
                  <input
                    type="text"
                    required
                    placeholder="Update headline (e.g. Staging Build #285 Deployed)"
                    value={activityTitle}
                    onChange={(e) => setActivityTitle(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:bg-white focus:outline-none focus:border-slate-900"
                  />

                  <textarea
                    rows={2}
                    placeholder="Details: WebGL animations polished, mobile cart QA completed..."
                    value={activityDesc}
                    onChange={(e) => setActivityDesc(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:bg-white focus:outline-none focus:border-slate-900 resize-none"
                  />

                  <button
                    type="submit"
                    disabled={isPostingActivity || !activityTitle.trim()}
                    className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{isPostingActivity ? "Posting..." : "Broadcast Update"}</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Provision New Client Modal */}
      {showProvisionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-5 text-left animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 uppercase">
                  ATOMIC CLIENT PROVISIONING
                </span>
                <h3 className="text-xl font-bold text-slate-900 font-sans">
                  Create New Client Workspace
                </h3>
                <p className="text-xs text-slate-500">
                  Creates organization, project, generates default 10 milestones, and sends magic login email.
                </p>
              </div>
              <button
                onClick={() => setShowProvisionModal(false)}
                className="text-slate-400 hover:text-slate-700 p-1.5 cursor-pointer text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleProvisionClient} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 font-mono text-[10px] uppercase">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apex Health"
                    value={newClientData.company_name}
                    onChange={(e) =>
                      setNewClientData({ ...newClientData, company_name: e.target.value })
                    }
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:bg-white focus:outline-none focus:border-slate-900"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700 font-mono text-[10px] uppercase">
                    Contact Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Sarah Connor"
                    value={newClientData.display_name}
                    onChange={(e) =>
                      setNewClientData({ ...newClientData, display_name: e.target.value })
                    }
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:bg-white focus:outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 font-mono text-[10px] uppercase">
                  Client Email * (for Workspace Invite)
                </label>
                <input
                  type="email"
                  required
                  placeholder="sarah@apexhealth.com"
                  value={newClientData.email}
                  onChange={(e) =>
                    setNewClientData({ ...newClientData, email: e.target.value })
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:bg-white focus:outline-none focus:border-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 font-mono text-[10px] uppercase">
                    Package
                  </label>
                  <select
                    value={newClientData.package_name}
                    onChange={(e) =>
                      setNewClientData({ ...newClientData, package_name: e.target.value })
                    }
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:bg-white focus:outline-none focus:border-slate-900"
                  >
                    <option value="Foundation">Foundation ($1,500)</option>
                    <option value="Growth">Growth ($2,900)</option>
                    <option value="Flagship">Flagship ($5,500+)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700 font-mono text-[10px] uppercase">
                    Contract Value ($)
                  </label>
                  <input
                    type="number"
                    value={newClientData.total_price}
                    onChange={(e) =>
                      setNewClientData({ ...newClientData, total_price: Number(e.target.value) })
                    }
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:bg-white focus:outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 font-mono text-[10px] uppercase">
                  Staging URL
                </label>
                <input
                  type="url"
                  value={newClientData.staging_url}
                  onChange={(e) =>
                    setNewClientData({ ...newClientData, staging_url: e.target.value })
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-medium focus:bg-white focus:outline-none focus:border-slate-900"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowProvisionModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isProvisioning}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold flex items-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-50"
                >
                  {isProvisioning ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Provisioning Database...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      <span>Provision Workspace</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

function EyeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  );
}
