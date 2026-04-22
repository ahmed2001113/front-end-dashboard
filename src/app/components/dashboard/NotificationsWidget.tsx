import { useState } from "react";
import { Bell, AlertTriangle, CheckCircle2, Info, TrendingUp, X } from "lucide-react";

const S = "'Cairo', sans-serif";

const initialNotifs = [
  { id: 1, title: "طلب يحتاج اعتماداً",    body: "طلب مريم خالد بانتظار موافقتك منذ ساعتين",                 time: "منذ ساعتين",  icon: AlertTriangle, color: "#f59e0b", bg: "#fffbeb", unread: true  },
  { id: 2, title: "تم إتمام 3 مدفوعات",   body: "تم استلام مبلغ 3,550 ر.س من 3 طلاب",                       time: "منذ 3 ساعات", icon: CheckCircle2,  color: "#22c55e", bg: "#f0fdf4", unread: true  },
  { id: 3, title: "تحديث النظام",           body: "ستتوقف المنصة الجمعة من 2–4 صباحاً للصيانة",               time: "أمس",         icon: Info,          color: "#3b82f6", bg: "#eff6ff", unread: false },
  { id: 4, title: "ارتفاع في المبيعات",    body: "ارتفعت الإيرادات هذا الأسبوع بنسبة 18% عن الأسبوع الماضي",time: "أمس",         icon: TrendingUp,    color: "#713dad", bg: "#f0e8f7", unread: false },
  { id: 5, title: "طالب جديد مسجّل",      body: "سجّل يوسف إبراهيم في باكدج الأحياء المتكامل",               time: "منذ يومين",   icon: Bell,          color: "#ec4899", bg: "#fdf2f8", unread: false },
];

export function NotificationsWidget() {
  const [items, setItems] = useState(initialNotifs);
  const [hovId, setHovId] = useState<number | null>(null);
  const unread = items.filter((n) => n.unread).length;

  return (
    <div style={{ backgroundColor: "#fff", borderRadius: "20px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", overflow: "hidden" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 22px 18px", borderBottom: "1px solid #f0f0f6" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "9px" }}>
          <h2 style={{ fontSize: "17px", fontWeight: 700, color: "#1a1a2e", fontFamily: S, margin: 0 }}>
            الإشعارات
          </h2>
          {unread > 0 && (
            <span style={{ backgroundColor: "#ef4444", color: "#fff", fontSize: "11px", fontWeight: 700, fontFamily: S, borderRadius: "20px", padding: "2px 8px" }}>
              {unread}
            </span>
          )}
        </div>

        {unread > 0 ? (
          <button
            onClick={() => setItems((p) => p.map((n) => ({ ...n, unread: false })))}
            style={{ fontSize: "13px", color: "#713dad", fontFamily: S, fontWeight: 600, background: "none", border: "none", cursor: "pointer", padding: 0 }}
          >
            قراءة الكل
          </button>
        ) : (
          <span style={{ fontSize: "12px", color: "#b0b0c8", fontFamily: S }}>لا توجد جديدة</span>
        )}
      </div>

      {/* List */}
      <div>
        {items.map((n, i) => (
          <div
            key={n.id}
            onMouseEnter={() => setHovId(n.id)}
            onMouseLeave={() => setHovId(null)}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "13px",
              padding: "15px 22px",
              borderBottom: i < items.length - 1 ? "1px solid #f8f8fc" : "none",
              backgroundColor: hovId === n.id ? "#f8f9fc" : n.unread ? "#fdfcff" : "transparent",
              position: "relative",
              cursor: "pointer",
              transition: "background-color 0.15s",
            }}
          >
            {/* Dismiss button */}
            <button
              onClick={(e) => { e.stopPropagation(); setItems((p) => p.filter((x) => x.id !== n.id)); }}
              style={{
                position: "absolute",
                top: "10px",
                left: "14px",
                width: "22px",
                height: "22px",
                borderRadius: "6px",
                border: "none",
                backgroundColor: hovId === n.id ? "#fef2f2" : "transparent",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ef4444",
                opacity: hovId === n.id ? 1 : 0,
                transition: "opacity 0.15s, background-color 0.15s",
              }}
            >
              <X size={12} strokeWidth={2} />
            </button>

            {/* Text */}
            <div style={{ flex: 1, textAlign: "right", minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "6px", marginBottom: "4px" }}>
                {n.unread && (
                  <span style={{ width: "7px", height: "7px", borderRadius: "50%", backgroundColor: "#713dad", flexShrink: 0, display: "inline-block" }} />
                )}
                <span style={{ fontSize: "14px", fontWeight: n.unread ? 700 : 500, color: "#1a1a2e", fontFamily: S }}>
                  {n.title}
                </span>
              </div>
              <div style={{ fontSize: "12px", color: "#7a7a9a", fontFamily: S, lineHeight: 1.55 }}>
                {n.body}
              </div>
              <div style={{ fontSize: "11px", color: "#c0c0d0", fontFamily: S, marginTop: "4px" }}>
                {n.time}
              </div>
            </div>

            {/* Icon */}
            <div style={{ width: "36px", height: "36px", borderRadius: "11px", backgroundColor: n.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <n.icon size={17} color={n.color} strokeWidth={1.6} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
