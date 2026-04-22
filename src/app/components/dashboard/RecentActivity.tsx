import {
  ShoppingBag,
  UserCheck,
  CreditCard,
  BookOpen,
  Bell,
  AlertCircle,
} from "lucide-react";

const S = "'Cairo', sans-serif";

const activities = [
  { id: 1, text: "طلب جديد من",       name: "أحمد محمد",     sub: "كورس الفيزياء المتقدم",   time: "منذ 3 دق",   icon: ShoppingBag, color: "#713dad", bg: "#f0e8f7" },
  { id: 2, text: "تسجيل طالب جديد",   name: "مريم خالد",    sub: "جامعة القاهرة",            time: "منذ 11 دق",  icon: UserCheck,   color: "#22c55e", bg: "#f0fdf4" },
  { id: 3, text: "تم استلام قسط من",  name: "عمر فاروق",    sub: "800 ر.س — القسط الأول",   time: "منذ 28 دق",  icon: CreditCard,  color: "#3b82f6", bg: "#eff6ff" },
  { id: 4, text: "كورس جديد أُضيف",   name: "الكيمياء العضوية", sub: "د. سامي محمود",        time: "منذ ساعة",   icon: BookOpen,    color: "#f59e0b", bg: "#fffbeb" },
  { id: 5, text: "إشعار أُرسل لـ",   name: "312 طالباً",   sub: "تذكير بموعد الاختبار",    time: "منذ ساعتين", icon: Bell,        color: "#ec4899", bg: "#fdf2f8" },
  { id: 6, text: "طلب قيد الاعتماد", name: "سارة عادل",    sub: "باكدج العلوم الكاملة",     time: "منذ 3 ساعات",icon: AlertCircle, color: "#ef4444", bg: "#fef2f2" },
];

export function RecentActivity() {
  return (
    <div style={{ backgroundColor: "#fff", borderRadius: "20px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", overflow: "hidden" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 22px 18px", borderBottom: "1px solid #f0f0f6" }}>
        <h2 style={{ fontSize: "17px", fontWeight: 700, color: "#1a1a2e", fontFamily: S, margin: 0 }}>
          آخر الأنشطة
        </h2>
        <button style={{ fontSize: "13px", color: "#713dad", fontFamily: S, fontWeight: 600, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
          عرض الكل
        </button>
      </div>

      {/* List */}
      <div>
        {activities.map((a, i) => (
          <div
            key={a.id}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "14px",
              padding: "15px 22px",
              borderBottom: i < activities.length - 1 ? "1px solid #f8f8fc" : "none",
              cursor: "pointer",
              transition: "background-color 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f8f9fc")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
          >
            {/* Time */}
            <span style={{ fontSize: "11px", color: "#c0c0d0", fontFamily: S, whiteSpace: "nowrap", marginTop: "4px", flexShrink: 0 }}>
              {a.time}
            </span>

            {/* Text */}
            <div style={{ flex: 1, textAlign: "right", minWidth: 0 }}>
              <div style={{ fontSize: "14px", color: "#1a1a2e", fontFamily: S, fontWeight: 500, lineHeight: 1.45 }}>
                {a.text}{" "}
                <span style={{ color: a.color, fontWeight: 700 }}>{a.name}</span>
              </div>
              <div style={{ fontSize: "12px", color: "#9090b0", fontFamily: S, marginTop: "2px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {a.sub}
              </div>
            </div>

            {/* Icon */}
            <div style={{ width: "36px", height: "36px", borderRadius: "11px", backgroundColor: a.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <a.icon size={17} color={a.color} strokeWidth={1.6} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
