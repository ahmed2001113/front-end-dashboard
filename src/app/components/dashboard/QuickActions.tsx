import { useState } from "react";
import {
  FileText,
  BookOpen,
  Building2,
  Package,
  UserPlus,
  FileQuestion,
  Database,
  BookMarked,
  Tag,
  ClipboardPlus,
  Bell,
  ShoppingCart,
} from "lucide-react";

const S = "'Cairo', sans-serif";

const actions = [
  { id: 1,  label: "إضافة مادة",       icon: FileText,      color: "#713dad", bg: "#f0e8f7" },
  { id: 2,  label: "إضافة كورس",       icon: BookOpen,      color: "#3b82f6", bg: "#eff6ff" },
  { id: 3,  label: "إضافة جامعة",      icon: Building2,     color: "#f59e0b", bg: "#fffbeb" },
  { id: 4,  label: "إنشاء باكدج",      icon: Package,       color: "#22c55e", bg: "#f0fdf4" },
  { id: 5,  label: "إضافة مستخدم",    icon: UserPlus,      color: "#ec4899", bg: "#fdf2f8" },
  { id: 6,  label: "إضافة اختبار",    icon: FileQuestion,  color: "#14b8a6", bg: "#f0fdfa" },
  { id: 7,  label: "إضافة بنك أسئلة", icon: Database,      color: "#8b5cf6", bg: "#f5f3ff" },
  { id: 8,  label: "إضافة ملزمة",     icon: BookMarked,    color: "#0ea5e9", bg: "#f0f9ff" },
  { id: 9,  label: "إنشاء خصم",       icon: Tag,           color: "#f97316", bg: "#fff7ed" },
  { id: 10, label: "إضافة طلبات",     icon: ClipboardPlus, color: "#713dad", bg: "#f0e8f7" },
  { id: 11, label: "إرسال إشعار",     icon: Bell,          color: "#ef4444", bg: "#fef2f2" },
  { id: 12, label: "إنشاء طلب",       icon: ShoppingCart,  color: "#22c55e", bg: "#f0fdf4" },
];

export function QuickActions() {
  const [hov, setHov] = useState<number | null>(null);

  return (
    <div
      style={{
        backgroundColor: "#fff",
        borderRadius: "20px",
        padding: "22px 22px 20px",
        border: "1.5px solid #f0f0f6",
        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "20px",
        }}
      >
        <h2
          style={{
            fontSize: "17px",
            fontWeight: 700,
            color: "#1a1a2e",
            fontFamily: S,
            margin: 0,
          }}
        >
          إجراءات سريعة
        </h2>
        <button
          style={{
            fontSize: "13px",
            color: "#713dad",
            fontFamily: S,
            fontWeight: 600,
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
          }}
        >
          عرض الكل
        </button>
      </div>

      {/* 4-column grid — 12 items = 3 rows, all identical size */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "12px",
        }}
      >
        {actions.map((action) => {
          const isH = hov === action.id;
          return (
            <button
              key={action.id}
              onMouseEnter={() => setHov(action.id)}
              onMouseLeave={() => setHov(null)}
              style={{
                backgroundColor: isH ? action.bg : "#f8f9fc",
                border: `1.5px solid ${isH ? action.color + "30" : "#f0f0f6"}`,
                borderRadius: "14px",
                padding: "18px 14px",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "10px",
                transition: "all 0.2s cubic-bezier(0.4,0,0.2,1)",
                transform: isH ? "translateY(-2px)" : "none",
                boxShadow: isH ? `0 6px 20px ${action.color}18` : "none",
              }}
            >
              {/* Icon */}
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "13px",
                  backgroundColor: isH ? action.color : action.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "background-color 0.2s",
                  flexShrink: 0,
                }}
              >
                <action.icon
                  size={20}
                  color={isH ? "#fff" : action.color}
                  strokeWidth={1.6}
                />
              </div>

              {/* Label */}
              <span
                style={{
                  fontFamily: S,
                  fontSize: "13px",
                  fontWeight: 600,
                  color: isH ? action.color : "#3a3a5c",
                  transition: "color 0.2s",
                  whiteSpace: "nowrap",
                  textAlign: "center",
                }}
              >
                {action.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}