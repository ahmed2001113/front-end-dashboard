import { KPISection } from "../components/dashboard/KPISection";
import { QuickActions } from "../components/dashboard/QuickActions";
import { AnalyticsSection } from "../components/dashboard/AnalyticsSection";
import { RequestsTable } from "../components/dashboard/RequestsTable";
import { RecentActivity } from "../components/dashboard/RecentActivity";
import { NotificationsWidget } from "../components/dashboard/NotificationsWidget";

const S = "'Cairo', sans-serif";

export function HomePage() {
  return (
    <div style={{ padding: "28px 28px 40px", display: "flex", flexDirection: "column", gap: "22px" }}>
      {/* Page Title */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "7px", backgroundColor: "#fff", border: "1px solid #ebebf0", borderRadius: "10px", padding: "7px 13px" }}>
          <span style={{ width: "7px", height: "7px", borderRadius: "50%", backgroundColor: "#22c55e", display: "inline-block" }} />
          <span style={{ fontSize: "13px", color: "#6a6a8a", fontFamily: S, fontWeight: 500 }}>
            الثلاثاء، 21 أبريل 2026
          </span>
        </div>
        <div style={{ textAlign: "right" }}>
          <h1 style={{ fontSize: "28px", fontWeight: 800, color: "#1a1a2e", fontFamily: S, margin: 0, lineHeight: 1.2 }}>
            لوحة التحكم
          </h1>
          <p style={{ fontSize: "14px", color: "#9090b0", fontFamily: S, margin: "5px 0 0 0", fontWeight: 400 }}>
            مرحباً، أحمد! هذا ملخص اليوم
          </p>
        </div>
      </div>

      <KPISection />
      <QuickActions />
      <AnalyticsSection />
      <RequestsTable />

      <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: "22px", alignItems: "start" }}>
        <RecentActivity />
        <NotificationsWidget />
      </div>
    </div>
  );
}
