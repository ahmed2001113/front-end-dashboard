import { useState } from "react";
import { Download, ChevronLeft, TrendingUp, BarChart2, FileText, CreditCard } from "lucide-react";

const S = "'Cairo', sans-serif";

const TABS = [
  { key: "تقارير مالية",      icon: CreditCard },
  { key: "تقارير الطلبات",   icon: FileText },
  { key: "تقارير المحتوى",   icon: BarChart2 },
  { key: "تقارير التحصيل",   icon: TrendingUp },
];

/* ── Mock data ── */
const financialReports = [
  { name: "تقرير الإيرادات الشهرية",    period: "أبريل 2026",   amount: "487,250",  change: "+15.2%", trend: "up",   records: 341 },
  { name: "تقرير إيرادات الكورسات",     period: "أبريل 2026",   amount: "312,400",  change: "+18.4%", trend: "up",   records: 218 },
  { name: "تقرير إيرادات الباكدجات",    period: "أبريل 2026",   amount: "98,600",   change: "+9.1%",  trend: "up",   records: 55 },
  { name: "تقرير المصروفات",            period: "أبريل 2026",   amount: "24,500",   change: "+3.2%",  trend: "down", records: 28 },
  { name: "تقرير صافي الربح",           period: "أبريل 2026",   amount: "462,750",  change: "+16.1%", trend: "up",   records: 341 },
  { name: "تقرير مستحقات المحاضرين",   period: "أبريل 2026",   amount: "193,824",  change: "",       trend: "none", records: 5 },
];

const ordersReports = [
  { name: "الفيزياء العامة",       university: "جامعة القاهرة",    faculty: "الهندسة",  orders: 98,  revenue: "44,100", completion: "91%" },
  { name: "الكيمياء العضوية",      university: "جامعة الأزهر",      faculty: "العلوم",   orders: 72,  revenue: "27,360", completion: "88%" },
  { name: "الرياضيات المتقدمة",    university: "جامعة عين شمس",     faculty: "التجارة",  orders: 115, revenue: "69,000", completion: "95%" },
  { name: "برمجة بايثون",          university: "الجامعة الأمريكية", faculty: "الحاسبات", orders: 84,  revenue: "46,200", completion: "93%" },
  { name: "الإحصاء التطبيقي",      university: "جامعة المنصورة",    faculty: "التجارة",  orders: 51,  revenue: "21,420", completion: "82%" },
  { name: "علم الأحياء الجزيئي",   university: "جامعة الأزهر",      faculty: "الطب",     orders: 88,  revenue: "33,440", completion: "90%" },
];

const contentReports = [
  { name: "كورس الفيزياء العامة",    type: "كورس",    subject: "الفيزياء",   views: 4820, enrollments: 120, completion: "78%", rating: "4.8" },
  { name: "كورس الكيمياء العضوية",   type: "كورس",    subject: "الكيمياء",   views: 3210, enrollments: 75,  completion: "71%", rating: "4.6" },
  { name: "رياضيات - التفاضل",       type: "كورس",    subject: "الرياضيات",  views: 6540, enrollments: 210, completion: "85%", rating: "4.9" },
  { name: "باكدج الفيزياء الشامل",   type: "باكدج",   subject: "الفيزياء",   views: 2100, enrollments: 88,  completion: "72%", rating: "4.7" },
  { name: "ملزمة الرياضيات",         type: "ملزمة",   subject: "الرياضيات",  views: 1850, enrollments: 210, completion: "—",   rating: "4.5" },
  { name: "بنك أسئلة الفيزياء",      type: "بنك أسئلة", subject: "الفيزياء", views: 980,  enrollments: 48,  completion: "—",   rating: "4.8" },
];

const collectionReports = [
  { name: "سارة منصور",    role: "سيلز",   orders: 48, cash: "12,000", digital: "40,400", total: "52,400", commission: "5,240", days: 20 },
  { name: "محمد العسيلي",  role: "سيلز",   orders: 36, cash: "8,200",  digital: "30,000", total: "38,200", commission: "3,820", days: 20 },
  { name: "نهى أحمد",      role: "موظفة",  orders: 22, cash: "6,400",  digital: "18,200", total: "24,600", commission: "2,460", days: 20 },
  { name: "كريم الشرقاوي", role: "موظف",   orders: 31, cash: "9,100",  digital: "24,700", total: "33,800", commission: "3,380", days: 20 },
  { name: "رانيا حسن",     role: "سيلز",   orders: 19, cash: "5,200",  digital: "14,900", total: "20,100", commission: "2,010", days: 12 },
];

/* ── Drill-down data ── */
const subjectDrillData: Record<string, { title: string; rows: { month: string; orders: number; revenue: string; students: number }[] }> = {
  "الفيزياء العامة": {
    title: "الفيزياء العامة — تفاصيل الطلبات",
    rows: [
      { month: "فبراير 2026", orders: 18, revenue: "8,100",  students: 18 },
      { month: "مارس 2026",   orders: 31, revenue: "13,950", students: 31 },
      { month: "أبريل 2026",  orders: 49, revenue: "22,050", students: 49 },
    ],
  },
  "الرياضيات المتقدمة": {
    title: "الرياضيات المتقدمة — تفاصيل الطلبات",
    rows: [
      { month: "فبراير 2026", orders: 32, revenue: "19,200", students: 32 },
      { month: "مارس 2026",   orders: 41, revenue: "24,600", students: 41 },
      { month: "أبريل 2026",  orders: 42, revenue: "25,200", students: 42 },
    ],
  },
};

const thStyle: React.CSSProperties = { padding: "13px 16px", textAlign: "right", fontSize: "13px", fontWeight: 600, color: "#8a8aa8", borderBottom: "1.5px solid #f0f0f6", whiteSpace: "nowrap", fontFamily: S };
const tdStyle: React.CSSProperties = { padding: "13px 16px", textAlign: "right", fontSize: "14px", color: "#1a1a2e", fontFamily: S };

function TableCard({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ backgroundColor: "#fff", borderRadius: "20px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", overflow: "hidden" }}>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: S, direction: "rtl" }}>{children}</table>
      </div>
    </div>
  );
}

const rowHover = {
  onMouseEnter: (e: React.MouseEvent<HTMLTableRowElement>) => (e.currentTarget.style.backgroundColor = "#f8f9fc"),
  onMouseLeave: (e: React.MouseEvent<HTMLTableRowElement>) => (e.currentTarget.style.backgroundColor = "transparent"),
};

/* ── Mini inline bar chart ── */
function MiniBar({ value, max, color }: { value: number; max: number; color: string }) {
  const pct = Math.round((value / max) * 100);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <div style={{ flex: 1, height: "6px", borderRadius: "99px", backgroundColor: "#f0f0f6" }}>
        <div style={{ height: "100%", width: `${pct}%`, borderRadius: "99px", backgroundColor: color, transition: "width 0.4s" }} />
      </div>
      <span style={{ fontSize: "12px", color: "#9090b0", fontFamily: S, minWidth: "30px", textAlign: "left" }}>{pct}%</span>
    </div>
  );
}

export function ReportsPage() {
  const [activeTab, setActiveTab] = useState("تقارير مالية");
  const [drillSubject, setDrillSubject] = useState<string | null>(null);
  const [dateFrom, setDateFrom] = useState("2026-01-01");
  const [dateTo, setDateTo] = useState("2026-04-21");

  const inputStyle: React.CSSProperties = { height: "40px", padding: "0 12px", border: "1.5px solid #ebebf0", borderRadius: "10px", fontFamily: S, fontSize: "13px", color: "#3a3a5c", backgroundColor: "#fff", outline: "none", direction: "rtl" };

  const renderContent = () => {
    /* ── تقارير مالية ── */
    if (activeTab === "تقارير مالية") return (
      <>
        {/* summary cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
          {[
            { label: "إجمالي الإيرادات",  value: "487,250 ر.س", color: "#713dad", bg: "#f0e8f7" },
            { label: "صافي الربح",        value: "462,750 ر.س", color: "#22c55e", bg: "#f0fdf4" },
            { label: "إجمالي المصروفات", value: "24,500 ر.س",  color: "#ef4444", bg: "#fef2f2" },
          ].map(s => (
            <div key={s.label} style={{ backgroundColor: "#fff", borderRadius: "16px", padding: "18px 20px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 6px rgba(0,0,0,0.04)" }}>
              <div style={{ fontSize: "22px", fontWeight: 800, color: s.color, fontFamily: S }}>{s.value}</div>
              <div style={{ fontSize: "13px", color: "#8a8aa8", fontFamily: S, marginTop: "5px" }}>{s.label}</div>
            </div>
          ))}
        </div>
        <TableCard>
          <thead><tr style={{ backgroundColor: "#f8f9fc" }}>
            {["التقرير", "الفترة", "الإجمالي", "التغيير", "السجلات", ""].map(c => <th key={c} style={thStyle}>{c}</th>)}
          </tr></thead>
          <tbody>{financialReports.map((row, i) => (
            <tr key={row.name} style={{ borderBottom: i < financialReports.length - 1 ? "1px solid #f4f4f8" : "none", cursor: "pointer" }} {...rowHover}>
              <td style={{ ...tdStyle, fontWeight: 600 }}>{row.name}</td>
              <td style={{ ...tdStyle, fontSize: "13px", color: "#9090b0" }}>{row.period}</td>
              <td style={{ ...tdStyle, fontWeight: 700, color: "#1a1a2e" }}>{row.amount} ر.س</td>
              <td style={tdStyle}>
                {row.change && (
                  <span style={{ color: row.trend === "up" ? "#22c55e" : "#ef4444", fontWeight: 700, fontSize: "13px", fontFamily: S }}>
                    {row.trend === "up" ? "▲" : "▼"} {row.change}
                  </span>
                )}
              </td>
              <td style={tdStyle}>{row.records}</td>
              <td style={tdStyle}>
                <button style={{ padding: "6px 14px", borderRadius: "8px", border: "none", backgroundColor: "#f0e8f7", color: "#713dad", fontFamily: S, fontSize: "12px", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}>
                  <Download size={12} />تصدير
                </button>
              </td>
            </tr>
          ))}</tbody>
        </TableCard>
      </>
    );

    /* ── تقارير الطلبات ── */
    if (activeTab === "تقارير الطلبات") {
      if (drillSubject && subjectDrillData[drillSubject]) {
        const drill = subjectDrillData[drillSubject];
        return (
          <>
            {/* Breadcrumb */}
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ fontSize: "14px", fontWeight: 700, color: "#1a1a2e", fontFamily: S }}>{drillSubject}</span>
              <ChevronLeft size={13} color="#c0c0d0" />
              <button onClick={() => setDrillSubject(null)} style={{ fontSize: "14px", color: "#713dad", fontFamily: S, fontWeight: 600, background: "none", border: "none", cursor: "pointer" }}>
                تقارير الطلبات
              </button>
            </div>
            <TableCard>
              <thead><tr style={{ backgroundColor: "#f8f9fc" }}>
                {["الشهر", "الطلبات", "الإيرادات", "الطلاب"].map(c => <th key={c} style={thStyle}>{c}</th>)}
              </tr></thead>
              <tbody>{drill.rows.map((row, i) => (
                <tr key={row.month} style={{ borderBottom: i < drill.rows.length - 1 ? "1px solid #f4f4f8" : "none" }} {...rowHover}>
                  <td style={{ ...tdStyle, fontWeight: 600 }}>{row.month}</td>
                  <td style={tdStyle}>{row.orders}</td>
                  <td style={{ ...tdStyle, fontWeight: 700, color: "#713dad" }}>{row.revenue} ر.س</td>
                  <td style={tdStyle}>{row.students}</td>
                </tr>
              ))}</tbody>
            </TableCard>
          </>
        );
      }
      const maxOrders = Math.max(...ordersReports.map(r => r.orders));
      return (
        <TableCard>
          <thead><tr style={{ backgroundColor: "#f8f9fc" }}>
            {["المادة", "الجامعة", "الكلية", "الطلبات", "الإيرادات", "نسبة الإكمال", "تفاصيل"].map(c => <th key={c} style={thStyle}>{c}</th>)}
          </tr></thead>
          <tbody>{ordersReports.map((row, i) => (
            <tr key={row.name} style={{ borderBottom: i < ordersReports.length - 1 ? "1px solid #f4f4f8" : "none", cursor: "pointer" }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = "#f8f9fc"}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = "transparent"}
            >
              <td style={{ ...tdStyle, fontWeight: 700 }}>{row.name}</td>
              <td style={{ ...tdStyle, fontSize: "13px", color: "#6a6a8a" }}>{row.university}</td>
              <td style={{ ...tdStyle, fontSize: "13px", color: "#9090b0" }}>{row.faculty}</td>
              <td style={{ ...tdStyle, minWidth: "120px" }}>
                <div style={{ marginBottom: "4px", fontWeight: 700 }}>{row.orders}</div>
                <MiniBar value={row.orders} max={maxOrders} color="#713dad" />
              </td>
              <td style={{ ...tdStyle, fontWeight: 700, color: "#22c55e" }}>{row.revenue} ر.س</td>
              <td style={tdStyle}>
                <span style={{ backgroundColor: parseInt(row.completion) >= 90 ? "#f0fdf4" : "#fffbeb", color: parseInt(row.completion) >= 90 ? "#22c55e" : "#f59e0b", padding: "3px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 700, fontFamily: S }}>
                  {row.completion}
                </span>
              </td>
              <td style={tdStyle}>
                <button
                  onClick={() => setDrillSubject(row.name)}
                  style={{ padding: "6px 12px", borderRadius: "8px", border: "none", backgroundColor: "#f0e8f7", color: "#713dad", fontFamily: S, fontSize: "12px", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}
                >
                  <ChevronLeft size={12} strokeWidth={2} />تفاصيل
                </button>
              </td>
            </tr>
          ))}</tbody>
        </TableCard>
      );
    }

    /* ── تقارير المحتوى ── */
    if (activeTab === "تقارير المحتوى") {
      const maxViews = Math.max(...contentReports.map(r => r.views));
      return (
        <TableCard>
          <thead><tr style={{ backgroundColor: "#f8f9fc" }}>
            {["المحتوى", "النوع", "المادة", "المشاهدات", "التسجيلات", "الإكمال", "التقييم"].map(c => <th key={c} style={thStyle}>{c}</th>)}
          </tr></thead>
          <tbody>{contentReports.map((row, i) => (
            <tr key={row.name} style={{ borderBottom: i < contentReports.length - 1 ? "1px solid #f4f4f8" : "none", cursor: "pointer" }} {...rowHover}>
              <td style={{ ...tdStyle, fontWeight: 700 }}>{row.name}</td>
              <td style={tdStyle}>
                <span style={{ backgroundColor: "#eff6ff", color: "#3b82f6", padding: "3px 9px", borderRadius: "20px", fontSize: "12px", fontWeight: 600, fontFamily: S }}>{row.type}</span>
              </td>
              <td style={{ ...tdStyle, fontSize: "13px", color: "#9090b0" }}>{row.subject}</td>
              <td style={{ ...tdStyle, minWidth: "140px" }}>
                <div style={{ marginBottom: "4px", fontWeight: 700 }}>{row.views.toLocaleString()}</div>
                <MiniBar value={row.views} max={maxViews} color="#3b82f6" />
              </td>
              <td style={{ ...tdStyle, fontWeight: 700 }}>{row.enrollments}</td>
              <td style={tdStyle}>
                {row.completion !== "—" ? (
                  <span style={{ backgroundColor: "#f0fdf4", color: "#22c55e", padding: "3px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 700, fontFamily: S }}>{row.completion}</span>
                ) : <span style={{ color: "#c0c0d0", fontSize: "13px" }}>—</span>}
              </td>
              <td style={tdStyle}>
                <span style={{ color: "#f59e0b", fontWeight: 700, fontFamily: S, display: "flex", alignItems: "center", gap: "3px", fontSize: "14px" }}>
                  ★ {row.rating}
                </span>
              </td>
            </tr>
          ))}</tbody>
        </TableCard>
      );
    }

    /* ── تقارير التحصيل ── */
    if (activeTab === "تقارير التحصيل") {
      const maxTotal = Math.max(...collectionReports.map(r => parseInt(r.total.replace(/,/g, ""))));
      return (
        <TableCard>
          <thead><tr style={{ backgroundColor: "#f8f9fc" }}>
            {["الموظف", "الدور", "الطلبات", "كاش", "دفع إلكتروني", "الإجمالي", "أداء التحصيل", "العمولة"].map(c => <th key={c} style={thStyle}>{c}</th>)}
          </tr></thead>
          <tbody>{collectionReports.map((row, i) => (
            <tr key={row.name} style={{ borderBottom: i < collectionReports.length - 1 ? "1px solid #f4f4f8" : "none", cursor: "pointer" }} {...rowHover}>
              <td style={{ ...tdStyle, fontWeight: 700 }}>{row.name}</td>
              <td style={tdStyle}>
                <span style={{ backgroundColor: "#f0e8f7", color: "#713dad", padding: "3px 9px", borderRadius: "20px", fontSize: "12px", fontWeight: 600, fontFamily: S }}>{row.role}</span>
              </td>
              <td style={tdStyle}>{row.orders}</td>
              <td style={{ ...tdStyle, color: "#22c55e", fontWeight: 600 }}>{row.cash} ر.س</td>
              <td style={{ ...tdStyle, color: "#3b82f6", fontWeight: 600 }}>{row.digital} ر.س</td>
              <td style={{ ...tdStyle, fontWeight: 800, color: "#1a1a2e", fontSize: "15px" }}>{row.total} ر.س</td>
              <td style={{ ...tdStyle, minWidth: "150px" }}>
                <MiniBar value={parseInt(row.total.replace(/,/g, ""))} max={maxTotal} color="#713dad" />
              </td>
              <td style={{ ...tdStyle, fontWeight: 700, color: "#713dad" }}>{row.commission} ر.س</td>
            </tr>
          ))}</tbody>
        </TableCard>
      );
    }

    return null;
  };

  return (
    <div style={{ padding: "28px 28px 40px", display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <button style={{ display: "flex", alignItems: "center", gap: "6px", padding: "10px 18px", border: "1.5px solid #ebebf0", borderRadius: "12px", fontFamily: S, fontSize: "14px", color: "#7a7a9a", backgroundColor: "#fff", cursor: "pointer" }}>
            <Download size={15} strokeWidth={1.6} />تصدير الكل
          </button>
          <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
            <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} style={inputStyle} />
            <span style={{ color: "#c0c0d0", fontFamily: S, fontSize: "13px" }}>—</span>
            <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} style={inputStyle} />
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <h1 style={{ fontSize: "26px", fontWeight: 800, color: "#1a1a2e", fontFamily: S, margin: 0 }}>التقارير</h1>
          <p style={{ fontSize: "14px", color: "#9090b0", fontFamily: S, margin: "4px 0 0 0" }}>تحليلات شاملة لأداء المنصة</p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ backgroundColor: "#fff", borderRadius: "16px", padding: "6px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 6px rgba(0,0,0,0.04)", display: "flex", gap: "4px" }}>
        {TABS.map(({ key, icon: Icon }) => {
          const isActive = activeTab === key;
          return (
            <button key={key} onClick={() => { setActiveTab(key); setDrillSubject(null); }}
              style={{ padding: "10px 20px", borderRadius: "10px", border: "none", cursor: "pointer", fontFamily: S, fontSize: "14px", fontWeight: isActive ? 600 : 400, color: isActive ? "#713dad" : "#7a7a9a", backgroundColor: isActive ? "#f0e8f7" : "transparent", transition: "all 0.18s", display: "flex", alignItems: "center", gap: "7px" }}
              onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.backgroundColor = "#f8f8fc"; }}
              onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.backgroundColor = "transparent"; }}
            >
              <Icon size={16} strokeWidth={1.6} />{key}
            </button>
          );
        })}
      </div>

      {/* Content */}
      {renderContent()}
    </div>
  );
}
