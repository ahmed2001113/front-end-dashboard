import { useState } from "react";
import {
  Eye,
  X,
  ChevronLeft,
  CheckCircle,
  Clock,
  XCircle,
  AlertCircle,
} from "lucide-react";

const S = "'Cairo', sans-serif";

interface Request {
  id: string;
  student: string;
  product: string;
  status: "مكتمل" | "قيد المعالجة" | "ملغي" | "قيد الاعتماد";
  date: string;
  amount: string;
  phone: string;
  university: string;
  notes: string;
}

const requests: Request[] = [
  { id: "#1042", student: "أحمد محمد علي",    product: "كورس الفيزياء المتقدم",    status: "مكتمل",         date: "20/04/2026", amount: "1,200 ر.س", phone: "0501234567", university: "جامعة القاهرة",     notes: "دفع كامل — قسط واحد"              },
  { id: "#1041", student: "مريم خالد السيد",  product: "باكدج العلوم الكاملة",      status: "قيد الاعتماد", date: "20/04/2026", amount: "2,500 ر.س", phone: "0509876543", university: "جامعة الأزهر",      notes: "بانتظار موافقة المشرف"            },
  { id: "#1040", student: "عمر فاروق حسن",    product: "مادة الكيمياء العضوية",     status: "قيد المعالجة", date: "19/04/2026", amount: "800 ر.س",   phone: "0555555555", university: "جامعة القاهرة",     notes: "قسط أول من اثنين"                 },
  { id: "#1039", student: "نور الهدى محمود",  product: "كورس الرياضيات التأسيسي",  status: "مكتمل",         date: "18/04/2026", amount: "950 ر.س",   phone: "0512345678", university: "الجامعة الأمريكية", notes: "تم الدفع عبر التطبيق"             },
  { id: "#1038", student: "يوسف إبراهيم عمر", product: "باكدج الأحياء المتكامل",   status: "ملغي",          date: "17/04/2026", amount: "1,750 ر.س", phone: "0598765432", university: "جامعة عين شمس",    notes: "تم الإلغاء بناءً على طلب الطالب" },
  { id: "#1037", student: "سارة عادل رمضان",  product: "مادة الفيزياء الكلاسيكية", status: "قيد الاعتماد", date: "17/04/2026", amount: "600 ر.س",   phone: "0521234567", university: "جامعة القاهرة",     notes: "بانتظار إرفاق الملفات"            },
];

const statusCfg = {
  "مكتمل":        { color: "#22c55e", bg: "#f0fdf4", icon: CheckCircle  },
  "قيد المعالجة": { color: "#f59e0b", bg: "#fffbeb", icon: Clock        },
  "ملغي":         { color: "#ef4444", bg: "#fef2f2", icon: XCircle      },
  "قيد الاعتماد": { color: "#3b82f6", bg: "#eff6ff", icon: AlertCircle  },
};

function StatusBadge({ status }: { status: Request["status"] }) {
  const cfg = statusCfg[status];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "5px",
        backgroundColor: cfg.bg,
        color: cfg.color,
        borderRadius: "9px",
        padding: "5px 11px",
        fontSize: "12px",
        fontWeight: 700,
        fontFamily: S,
        whiteSpace: "nowrap",
      }}
    >
      <cfg.icon size={12} strokeWidth={2} />
      {status}
    </span>
  );
}

function RequestDrawer({ request, onClose }: { request: Request; onClose: () => void }) {
  return (
    <>
      <div
        onClick={onClose}
        style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.3)", zIndex: 200, backdropFilter: "blur(2px)" }}
      />
      <div
        style={{
          position: "fixed", top: 0, right: 0, bottom: 0, width: "420px",
          backgroundColor: "#fff", zIndex: 201, boxShadow: "-4px 0 40px rgba(0,0,0,0.12)",
          display: "flex", flexDirection: "column",
          animation: "slideInRight 0.25s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        <style>{`@keyframes slideInRight { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }`}</style>

        {/* Header */}
        <div style={{ padding: "22px 22px 18px", borderBottom: "1px solid #f0f0f6", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button
            onClick={onClose}
            style={{ width: "36px", height: "36px", borderRadius: "10px", border: "1px solid #f0f0f6", backgroundColor: "#f8f8fc", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#7a7a9a" }}
          >
            <ChevronLeft size={17} />
          </button>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "18px", fontWeight: 800, color: "#1a1a2e", fontFamily: S }}>تفاصيل الطلب</div>
            <div style={{ fontSize: "13px", color: "#8a8aa8", fontFamily: S, marginTop: "2px" }}>{request.id}</div>
          </div>
        </div>

        {/* Status banner */}
        <div style={{ margin: "18px 22px 0", padding: "13px 16px", borderRadius: "14px", backgroundColor: statusCfg[request.status].bg, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <StatusBadge status={request.status} />
          <span style={{ fontFamily: S, fontSize: "13px", color: "#8a8aa8" }}>{request.date}</span>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: "auto", padding: "22px" }}>
          <div style={{ backgroundColor: "#f8f9fc", borderRadius: "16px", padding: "20px", textAlign: "center", marginBottom: "22px" }}>
            <div style={{ fontSize: "32px", fontWeight: 800, color: "#713dad", fontFamily: S }}>{request.amount}</div>
            <div style={{ fontSize: "13px", color: "#8a8aa8", fontFamily: S, marginTop: "5px" }}>إجمالي الطلب</div>
          </div>

          {[
            { label: "الطالب",     value: request.student    },
            { label: "المنتج",     value: request.product    },
            { label: "الجامعة",    value: request.university },
            { label: "رقم الهاتف", value: request.phone      },
            { label: "ملاحظات",    value: request.notes      },
          ].map((f) => (
            <div key={f.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "14px 0", borderBottom: "1px solid #f8f8fc" }}>
              <span style={{ fontSize: "14px", color: "#3a3a5c", fontFamily: S, fontWeight: 500, maxWidth: "60%", textAlign: "right" }}>{f.value}</span>
              <span style={{ fontSize: "13px", color: "#8a8aa8", fontFamily: S }}>{f.label}</span>
            </div>
          ))}
        </div>

        {/* Footer actions */}
        <div style={{ padding: "18px 22px", borderTop: "1px solid #f0f0f6", display: "flex", gap: "10px" }}>
          <button style={{ flex: 1, height: "46px", backgroundColor: "#f8f8fc", border: "1.5px solid #ebebf0", borderRadius: "12px", fontFamily: S, fontSize: "14px", fontWeight: 600, color: "#4a4a6a", cursor: "pointer" }}>
            إلغاء الطلب
          </button>
          <button style={{ flex: 1, height: "46px", backgroundColor: "#713dad", border: "none", borderRadius: "12px", fontFamily: S, fontSize: "14px", fontWeight: 700, color: "#fff", cursor: "pointer" }}>
            اعتماد الطلب
          </button>
        </div>
      </div>
    </>
  );
}

export function RequestsTable() {
  const [hov, setHov] = useState<string | null>(null);
  const [selected, setSelected] = useState<Request | null>(null);

  return (
    <>
      <div style={{ backgroundColor: "#fff", borderRadius: "20px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", overflow: "hidden" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 22px 18px", borderBottom: "1px solid #f0f0f6" }}>
          <h2 style={{ fontSize: "17px", fontWeight: 700, color: "#1a1a2e", fontFamily: S, margin: 0 }}>
            آخر الطلبات
          </h2>
          <button style={{ fontSize: "13px", color: "#713dad", fontFamily: S, fontWeight: 600, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
            عرض الكل
          </button>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: S, direction: "rtl" }}>
            <thead>
              <tr style={{ backgroundColor: "#f8f9fc" }}>
                {["رقم الطلب", "الطالب", "المنتج", "الحالة", "التاريخ", "العملية"].map((col) => (
                  <th key={col} style={{ padding: "13px 18px", textAlign: "right", fontSize: "13px", fontWeight: 600, color: "#8a8aa8", borderBottom: "1px solid #f0f0f6", whiteSpace: "nowrap" }}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {requests.map((req, i) => {
                const isH = hov === req.id;
                return (
                  <tr
                    key={req.id}
                    onClick={() => setSelected(req)}
                    onMouseEnter={() => setHov(req.id)}
                    onMouseLeave={() => setHov(null)}
                    style={{ backgroundColor: isH ? "#f8f9fc" : "transparent", cursor: "pointer", transition: "background-color 0.15s", borderBottom: i < requests.length - 1 ? "1px solid #f8f8fc" : "none" }}
                  >
                    {/* رقم الطلب — FAR RIGHT */}
                    <td style={{ padding: "14px 18px", textAlign: "right", fontSize: "14px", fontWeight: 700, color: "#713dad", whiteSpace: "nowrap" }}>{req.id}</td>
                    {/* الطالب */}
                    <td style={{ padding: "14px 18px", textAlign: "right", whiteSpace: "nowrap" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "10px" }}>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ fontSize: "14px", fontWeight: 600, color: "#1a1a2e" }}>{req.student}</div>
                          <div style={{ fontSize: "12px", color: "#9090b0", marginTop: "1px" }}>{req.university}</div>
                        </div>
                        <div style={{ width: "34px", height: "34px", borderRadius: "50%", background: "linear-gradient(135deg, #713dad, #9b59d3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: 700, color: "#fff", fontFamily: S, flexShrink: 0 }}>
                          {req.student[0]}
                        </div>
                      </div>
                    </td>
                    {/* المنتج */}
                    <td style={{ padding: "14px 18px", textAlign: "right", fontSize: "14px", color: "#3a3a5c", maxWidth: "200px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{req.product}</td>
                    {/* الحالة */}
                    <td style={{ padding: "14px 18px", textAlign: "right" }}><StatusBadge status={req.status} /></td>
                    {/* التاريخ */}
                    <td style={{ padding: "14px 18px", textAlign: "right", fontSize: "13px", color: "#9090b0", whiteSpace: "nowrap" }}>{req.date}</td>
                    {/* العملية — FAR LEFT */}
                    <td style={{ padding: "14px 18px" }} onClick={e => e.stopPropagation()}>
                      <button
                        onClick={(e) => { e.stopPropagation(); setSelected(req); }}
                        style={{ display: "flex", alignItems: "center", gap: "5px", padding: "6px 12px", backgroundColor: isH ? "#f0e8f7" : "#f8f8fc", border: "1px solid #ebebf0", borderRadius: "9px", cursor: "pointer", fontFamily: S, fontSize: "12px", fontWeight: 600, color: "#713dad", whiteSpace: "nowrap" }}
                      >
                        <Eye size={13} strokeWidth={1.6} />
                        عرض
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {selected && <RequestDrawer request={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
