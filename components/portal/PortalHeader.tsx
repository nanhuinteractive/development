"use client";

import Link from "next/link";
import { LogOut, ShieldCheck } from "lucide-react";
import { AuthenticatedUser } from "./PortalLogin";

interface PortalHeaderProps {
  viewTitle: string;
  onOpenMobileMenu: () => void;
  onTriggerToast: (msg: string) => void;
  currentUser?: AuthenticatedUser | null;
  onLogout?: () => void;
  onNavigate?: (view: string) => void;
  activeView?: string;
}

export default function PortalHeader({
  viewTitle,
  onOpenMobileMenu,
  onTriggerToast,
  currentUser,
  onLogout,
  onNavigate,
  activeView,
}: PortalHeaderProps) {
  const isAdmin = currentUser?.role === "admin";

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="mobile-menu" onClick={onOpenMobileMenu} aria-label="Open navigation">
          ☰
        </button>
        <div>
          <span className="top-kicker">
            {isAdmin ? "LEAD DEVELOPER PORTAL" : "CLIENT WORKSPACE"}
          </span>
          <h1>{viewTitle}</h1>
        </div>
      </div>

      <div className="topbar-actions">
        {isAdmin && onNavigate && (
          <button
            onClick={() => onNavigate(activeView === "admin" ? "overview" : "admin")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all shadow-2xs cursor-pointer ${
              activeView === "admin"
                ? "bg-slate-900 text-white"
                : "bg-emerald-50 border border-emerald-300 text-emerald-800 hover:bg-emerald-100"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>{activeView === "admin" ? "View Client View" : "Admin Console"}</span>
          </button>
        )}

        {currentUser && (
          <div className="hidden sm:flex items-center gap-2 bg-white/60 border border-gray-200/80 rounded-full px-3 py-1 text-xs">
            <span
              className={`w-2 h-2 rounded-full ${
                isAdmin ? "bg-emerald-500 animate-ping" : "bg-emerald-500 animate-pulse"
              }`}
            />
            <span className="text-gray-700 font-medium truncate max-w-[140px]">
              {currentUser.email}
            </span>
            {isAdmin && (
              <span className="text-[9px] font-mono px-1.5 py-0.2 rounded-md bg-emerald-100 text-emerald-800 font-bold uppercase">
                ADMIN
              </span>
            )}
          </div>
        )}

        <button
          className="icon-btn"
          onClick={() => onTriggerToast("No new notifications")}
          aria-label="Notifications"
        >
          ◌<i></i>
        </button>

        <a className="preview-btn" href="/" target="_blank" rel="noopener noreferrer">
          Open staging <span>↗</span>
        </a>

        {onLogout && (
          <button
            onClick={onLogout}
            title="Sign Out"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-mono text-gray-600 hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-all cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Sign Out</span>
          </button>
        )}
      </div>
    </header>
  );
}
