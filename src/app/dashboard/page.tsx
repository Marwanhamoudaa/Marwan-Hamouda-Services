"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  DashboardSidebar,
  type DashboardView,
} from "@/components/dashboard/DashboardSidebar";
import { DashboardProjectsPanel } from "@/components/dashboard/DashboardProjectsPanel";
import { DashboardInquiriesPanel } from "@/components/dashboard/DashboardInquiriesPanel";
import { DASHBOARD_STYLES } from "@/lib/dashboard.styles";

export default function DashboardPage() {
  const router = useRouter();
  const [view, setView] = useState<DashboardView>("projects");
  const [inquiryCount, setInquiryCount] = useState(0);

  const handleInquiryCountChange = useCallback((count: number) => {
    setInquiryCount(count);
  }, []);

  const fetchInquiryCount = useCallback(async () => {
    try {
      const res = await fetch("/api/contact", { credentials: "include" });
      if (res.ok) {
        const data = await res.json();
        setInquiryCount(Array.isArray(data) ? data.length : 0);
      }
    } catch {
      console.error("Failed to fetch inquiry count");
    }
  }, []);

  useEffect(() => {
    void fetchInquiryCount();
  }, [fetchInquiryCount]);

  useEffect(() => {
    const html = document.documentElement;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      html.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, []);

  const logout = async () => {
    await fetch("/api/admin/login", { method: "DELETE", credentials: "include" });
    router.push("/admin-login");
  };

  return (
    <>
      <style>{DASHBOARD_STYLES}</style>

      <div className="dashboard">
        <header className="dash-topbar">
          <div className="dash-logo">
            <div className="dash-logo-icon">M</div>
            <span>ADMIN PANEL</span>
          </div>
          <div className="dash-topbar-actions">
            <span className="dash-user-badge">
              <span className="dash-user-dot" />
              Admin
            </span>
            <button type="button" className="dash-logout-btn" onClick={logout}>
              ⏻ Logout
            </button>
          </div>
        </header>

        <div className="dashboard-body">
          <DashboardSidebar
            active={view}
            onChange={setView}
            inquiryCount={inquiryCount}
          />

          <div className="dashboard-main">
            <div className="dashboard-glow" aria-hidden="true" />
            <div className="dashboard-glow-2" aria-hidden="true" />

            <div className="dash-content">
              <div className="dash-panel">
                {view === "projects" ? (
                  <DashboardProjectsPanel />
                ) : (
                  <DashboardInquiriesPanel onCountChange={handleInquiryCountChange} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
