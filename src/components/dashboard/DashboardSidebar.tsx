export type DashboardView = "projects" | "inquiries";

interface DashboardSidebarProps {
  active: DashboardView;
  onChange: (view: DashboardView) => void;
  inquiryCount: number;
}

export function DashboardSidebar({
  active,
  onChange,
  inquiryCount,
}: DashboardSidebarProps) {
  return (
    <aside className="dash-sidebar" aria-label="Dashboard navigation">
      <span className="dash-sidebar-label">Menu</span>
      <button
        type="button"
        className={`dash-nav-btn${active === "projects" ? " active" : ""}`}
        onClick={() => onChange("projects")}
      >
        <span>📁 Projects</span>
      </button>
      <button
        type="button"
        className={`dash-nav-btn${active === "inquiries" ? " active" : ""}`}
        onClick={() => onChange("inquiries")}
      >
        <span>✉ Inquiries</span>
        {inquiryCount > 0 && (
          <span className="dash-nav-badge">{inquiryCount}</span>
        )}
      </button>
    </aside>
  );
}
