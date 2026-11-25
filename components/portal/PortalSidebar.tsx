"use client";

import Image from "next/image";
import { Project } from "@/types/portal";
import { LogOut } from "lucide-react";
import { AuthenticatedUser } from "./PortalLogin";

interface PortalSidebarProps {
  project: Project;
  activeView: string;
  onSelectView: (view: string) => void;
  open: boolean;
  onClose: () => void;
  openRequestsCount: number;
  currentUser?: AuthenticatedUser | null;
  onLogout?: () => void;
}

export default function PortalSidebar({
  project,
  activeView,
  onSelectView,
  open,
  onClose,
  openRequestsCount,
  currentUser,
  onLogout,
}: PortalSidebarProps) {
  const displayName = currentUser?.name || project.clientName;
  const displayCompany = currentUser?.company || project.clientCompany;
  const displayAvatar = currentUser?.avatar || project.clientAvatar;

  const handleNav = (view: string) => {
    onSelectView(view);
    onClose();
  };

  return (
    <>
      <aside className={`sidebar ${open ? "open" : ""}`} id="sidebar">
        <div className="sidebar-top">
          <a className="portal-brand" href="/" aria-label="Nanhu Interactive website">
            <Image src="/logo.png" alt="Nanhu Interactive" width={40} height={40} />
            <div>
              <strong>Nanhu Interactive</strong>
              <span>Client Portal</span>
            </div>
          </a>
          <button className="sidebar-close" onClick={onClose} aria-label="Close navigation">
            ×
          </button>
        </div>

        <div className="project-switcher">
          <span>ACTIVE PROJECT</span>
          <button type="button">
            <i className="project-dot"></i>
            <div>
              <strong>{project.name}</strong>
              <small>{project.package} Website</small>
            </div>
            <b>⌄</b>
          </button>
        </div>

        <nav className="portal-nav" aria-label="Client portal navigation">
          <span className="nav-label">WORKSPACE</span>
          <button
            className={`nav-item ${activeView === "overview" ? "active" : ""}`}
            onClick={() => handleNav("overview")}
          >
            <i>⌂</i>
            <span>Overview</span>
          </button>
          <button
            className={`nav-item ${activeView === "progress" ? "active" : ""}`}
            onClick={() => handleNav("progress")}
          >
            <i>◷</i>
            <span>Project progress</span>
            <b>{project.progressPercent}%</b>
          </button>
          <button
            className={`nav-item ${activeView === "deliverables" ? "active" : ""}`}
            onClick={() => handleNav("deliverables")}
          >
            <i>▤</i>
            <span>Deliverables</span>
            <b>8</b>
          </button>

          <span className="nav-label">REQUESTS & VOICE</span>
          <button
            className={`nav-item ${activeView === "voice" ? "active" : ""}`}
            onClick={() => handleNav("voice")}
          >
            <i>🎙</i>
            <span>Voice messages</span>
            <b style={{ background: "rgba(184, 255, 114, 0.2)", color: "#2ea56f", fontSize: "9px" }}>NEW</b>
          </button>
          <button
            className={`nav-item ${activeView === "changes" ? "active" : ""}`}
            onClick={() => handleNav("changes")}
          >
            <i>✎</i>
            <span>Change requests</span>
            <b id="sidebarRequestCount">{openRequestsCount}</b>
          </button>
          <button
            className={`nav-item ${activeView === "updates" ? "active" : ""}`}
            onClick={() => handleNav("updates")}
          >
            <i>↻</i>
            <span>Future updates</span>
          </button>

          <span className="nav-label">ACCOUNT</span>
          <button
            className={`nav-item ${activeView === "activity" ? "active" : ""}`}
            onClick={() => handleNav("activity")}
          >
            <i>≋</i>
            <span>Activity</span>
          </button>
          <button
            className={`nav-item ${activeView === "billing" ? "active" : ""}`}
            onClick={() => handleNav("billing")}
          >
            <i>◇</i>
            <span>Billing</span>
          </button>
          <button
            className={`nav-item ${activeView === "settings" ? "active" : ""}`}
            onClick={() => handleNav("settings")}
          >
            <i>⚙</i>
            <span>Settings</span>
          </button>

          {currentUser?.role === "admin" && (
            <>
              <span className="nav-label" style={{ color: "#059669", fontWeight: 700, marginTop: "12px" }}>
                ADMINISTRATION
              </span>
              <button
                className={`nav-item ${activeView === "admin" ? "active" : ""}`}
                onClick={() => handleNav("admin")}
                style={{
                  background: activeView === "admin" ? "rgba(16, 185, 129, 0.12)" : "rgba(16, 185, 129, 0.05)",
                  border: "1px solid rgba(16, 185, 129, 0.25)",
                }}
              >
                <i style={{ color: "#059669" }}>⚡</i>
                <span style={{ color: "#065f46", fontWeight: 700 }}>
                  Admin Console
                </span>
                <b style={{ background: "#10b981", color: "#fff", fontSize: "9px" }}>DB</b>
              </button>
            </>
          )}
        </nav>

        <div className="sidebar-help">
          <span>Need help?</span>
          <strong>Talk directly to the studio.</strong>
          <a href="mailto:hello@nanhuinteractive.dev">
            Email Nanhu <span>↗</span>
          </a>
        </div>

        <div className="sidebar-account">
          <div className="avatar">{displayAvatar}</div>
          <div className="truncate">
            <strong className="truncate block">{displayName}</strong>
            <span className="truncate block">{displayCompany}</span>
          </div>
          {onLogout && (
            <button
              onClick={onLogout}
              title="Sign Out"
              className="text-gray-400 hover:text-red-400 transition-colors p-1.5 rounded-lg hover:bg-white/5 cursor-pointer"
              aria-label="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </aside>

      <div
        className={`sidebar-overlay ${open ? "show" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      ></div>
    </>
  );
}
