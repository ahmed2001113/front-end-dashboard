import { useNavigate, useLocation } from "react-router";
import {
  LayoutDashboard,
  ShoppingBag,
  BookOpen,
  Wallet,
  BarChart2,
  Users,
  MessageSquare,
  Bell,
  Settings,
  ChevronRight,
  ChevronLeft,
  LogOut,
} from "lucide-react";
import logoImg from "../../../imports/Untitled-1-03_3-Picsart-AiImageEnhancer_(1).png";

const S = "'Cairo', sans-serif";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const navGroups = [
  {
    label: "الرئيسية",
    items: [
      { label: "لوحة التحكم",      icon: LayoutDashboard, path: "/" },
      { label: "الطلبات",           icon: ShoppingBag,     path: "/orders" },
      { label: "المحتوى الأكاديمي", icon: BookOpen,         path: "/content" },
      { label: "المالية",           icon: Wallet,           path: "/finance" },
      { label: "التقارير",          icon: BarChart2,        path: "/reports" },
    ],
  },
  {
    label: "الإدارة",
    items: [
      { label: "المستخدمون", icon: Users,          path: "/users" },
      { label: "الشات",       icon: MessageSquare,  path: "/chat" },
      { label: "الإشعارات",  icon: Bell,            path: "/notifications" },
      { label: "الإعدادات",  icon: Settings,        path: "/settings" },
    ],
  },
];

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const navigate  = useNavigate();
  const location  = useLocation();

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname === path || location.pathname.startsWith(path + "/");
  };

  return (
    <aside
      style={{
        width: collapsed ? "72px" : "248px",
        transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        backgroundColor: "#ffffff",
        borderLeft: "1px solid #ebebf0",
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        flexShrink: 0,
        overflow: "hidden",
        position: "relative",
        zIndex: 10,
        boxShadow: "4px 0 24px rgba(0,0,0,0.04)",
      }}
    >
      {/* Logo */}
      <div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "space-between", padding: collapsed ? "0 16px" : "0 20px", borderBottom: "1px solid #f0f0f6", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", overflow: "hidden", flex: 1 }}>
          <img src={logoImg} alt="Sigma" style={{ width: "36px", height: "36px", objectFit: "contain", flexShrink: 0, borderRadius: "8px" }} />
          {!collapsed && <span style={{ fontFamily: S, fontWeight: 800, fontSize: "18px", color: "#713dad", whiteSpace: "nowrap" }}>Sigma</span>}
        </div>
        <button
          onClick={onToggle}
          style={{ width: "28px", height: "28px", borderRadius: "8px", backgroundColor: "#f8f8fc", border: "1px solid #ebebf0", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0, transition: "background-color 0.2s" }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#f0e8f7")}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#f8f8fc")}
        >
          {collapsed ? <ChevronLeft size={14} color="#713dad" /> : <ChevronRight size={14} color="#713dad" />}
        </button>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 10px", overflowY: "auto", overflowX: "hidden" }}>
        {navGroups.map(group => (
          <div key={group.label} style={{ marginBottom: "8px" }}>
            <div style={{ fontSize: "10px", fontWeight: 600, color: "#b0b0c0", fontFamily: S, letterSpacing: "0.5px", padding: collapsed ? "8px 0" : "8px 10px", textAlign: collapsed ? "center" : "right", whiteSpace: "nowrap", overflow: "hidden", marginBottom: "4px" }}>
              {!collapsed ? group.label : "•"}
            </div>
            {group.items.map(item => {
              const active = isActive(item.path);
              return (
                <button
                  key={item.label}
                  onClick={() => navigate(item.path)}
                  style={{ width: "100%", display: "flex", alignItems: "center", gap: "12px", padding: collapsed ? "10px 0" : "10px 12px", borderRadius: "12px", marginBottom: "2px", backgroundColor: active ? "#f0e8f7" : "transparent", color: active ? "#713dad" : "#7a7a9a", border: "none", cursor: "pointer", justifyContent: collapsed ? "center" : "flex-start", transition: "all 0.2s", textAlign: "right", position: "relative" }}
                  onMouseEnter={e => { if (!active) { e.currentTarget.style.backgroundColor = "#f8f8fc"; e.currentTarget.style.color = "#4a4a6a"; } }}
                  onMouseLeave={e => { if (!active) { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "#7a7a9a"; } }}
                >
                  {active && <div style={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", width: "3px", height: "60%", backgroundColor: "#713dad", borderRadius: "3px 0 0 3px" }} />}
                  <item.icon size={19} strokeWidth={1.6} style={{ flexShrink: 0 }} />
                  {!collapsed && <span style={{ fontFamily: S, fontWeight: active ? 600 : 400, fontSize: "14px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.label}</span>}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* User */}
      <div style={{ borderTop: "1px solid #f0f0f6", padding: collapsed ? "12px 10px" : "12px 16px", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "34px", height: "34px", borderRadius: "50%", background: "linear-gradient(135deg, #713dad, #9b59d3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "13px", fontWeight: 700, color: "#fff", fontFamily: S }}>أ</div>
          {!collapsed && (
            <>
              <div style={{ flex: 1, minWidth: 0, textAlign: "right" }}>
                <div style={{ fontSize: "13px", fontWeight: 600, color: "#1e1b4b", fontFamily: S, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>أحمد العدواني</div>
                <div style={{ fontSize: "11px", color: "#a0a0ba", fontFamily: S }}>مشرف النظام</div>
              </div>
              <button style={{ background: "none", border: "none", cursor: "pointer", color: "#c0c0d0", padding: "4px", display: "flex", alignItems: "center", borderRadius: "6px", transition: "color 0.2s", flexShrink: 0 }}
                onMouseEnter={e => (e.currentTarget.style.color = "#ef4444")}
                onMouseLeave={e => (e.currentTarget.style.color = "#c0c0d0")}>
                <LogOut size={15} strokeWidth={1.6} />
              </button>
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
