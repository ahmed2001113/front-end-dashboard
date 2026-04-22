import { useState } from "react";
import type { CSSProperties } from "react";
import { useNavigate } from "react-router";
import { Eye, Check, X, Plus, Search, Download, ChevronLeft, Edit2 } from "lucide-react";

const S = "'Cairo', sans-serif";

/* ─── Academic Hierarchy Data ─── */
const UNI_FACULTIES: Record<string, string[]> = {
  "جامعة القاهرة":     ["الهندسة", "العلوم", "الطب", "التجارة", "الحاسبات والمعلومات", "الصيدلة"],
  "جامعة الأزهر":      ["أصول الدين", "الطب", "العلوم", "اللغة العربية", "الشريعة"],
  "جامعة عين شمس":    ["الهندسة", "التجارة", "الحاسبات والمعلومات", "الطب", "الألسن"],
  "جامعة المنصورة":    ["الهندسة", "الطب", "الصيدلة", "التجارة", "الحاسبات"],
  "الجامعة الأمريكية": ["الهندسة والعلوم التطبيقية", "إدارة الأعمال", "الفنون والعلوم"],
  "جامعة الإسكندرية":  ["الهندسة", "الطب", "العلوم", "التجارة"],
};

const FACULTY_SPECS: Record<string, string[]> = {
  "الهندسة":                         ["حاسبات وذكاء اصطناعي", "كهربا وإلكترونيات", "ميكانيكا", "مدني", "اتصالات"],
  "العلوم":                           ["فيزياء", "كيمياء", "رياضيات", "أحياء", "جيولوجيا"],
  "التجارة":                          ["محاسبة", "إدارة أعمال", "اقتصاد", "إحصاء وتأمين"],
  "الحاسبات والمعلومات":              ["هندسة برمجيات", "علوم حاسبات", "نظم معلومات", "ذكاء اصطناعي"],
  "الطب":                             ["طب بشري"],
  "الصيدلة":                          ["صيدلة إكلينيكية", "صيدلانيات"],
  "إدارة الأعمال":                    ["إدارة عامة", "تسويق", "مالية", "موارد بشرية"],
  "هندسة والعلوم التطبيقية":         ["هندسة كهربائية", "هندسة ميكانيكية", "هندسة الحاسبات"],
};

const SPEC_SUBJECTS: Record<string, string[]> = {
  "فيزياء":                     ["فيزياء عامة 1", "فيزياء عامة 2", "فيزياء حديثة", "فيزياء إحصائية"],
  "كيمياء":                     ["كيمياء عضوية", "كيمياء غير عضوية", "كيمياء تحليلية", "كيمياء فيزيائية"],
  "رياضيات":                    ["رياضيات 1", "رياضيات 2", "معادلات تفاضلية", "جبر خطي"],
  "محاسبة":                     ["محاسبة مالية", "محاسبة تكاليف", "محاسبة حكومية"],
  "حاسبات وذكاء اصطناعي":       ["برمجة بايثون", "هياكل بيانات", "تعلم آلة", "رؤية حاسوبية"],
  "هندسة برمجيات":              ["برمجة 1", "برمجة 2", "هياكل بيانات", "قواعد بيانات"],
  "طب بشري":                    ["تشريح", "فسيولوجيا", "كيمياء حيوية", "أحياء جزيئية"],
};

const SUBJECT_COURSES: Record<string, string[]> = {
  "فيزياء عامة 1":  ["محاضرات ترم أول", "تمارين وحلول", "مراجعة نهائية"],
  "رياضيات 1":      ["محاضرات", "تمارين", "امتحانات سابقة"],
  "برمجة بايثون":   ["مستوى أول", "مستوى ثاني", "مشاريع عملية"],
  "كيمياء عضوية":   ["محاضرات نظري", "معمل كيمياء", "أسئلة متوقعة"],
  "تشريح":          ["تشريح ترم أول", "تشريح ترم ثاني"],
};

const YEARS = ["سنة 1", "سنة 2", "سنة 3", "سنة 4", "سنة 5", "سنة 6"];
const STATUSES = ["مكتملة", "تحت المراجعة", "معلقة", "ملغية", "قسط جارٍ"];
const PAYMENTS = ["فودافون كاش", "تحويل بنكي", "كاش", "فيزا", "إنستاباي", "قسط"];

/* ─── Types ─── */
export type Order = {
  id: string; student: string; university: string; faculty: string;
  product: string; productType: string; payment: string; status: string;
  orderType: string; amount: string; date: string; phone: string;
  spec?: string; year?: string; subject?: string;
  modificationId?: string;
  addedSubjects?: string[];
  removedSubjects?: string[];
  itemCount?: number;
};

export const ordersData: Order[] = [
  { id: "ORD-10234", student: "أحمد محمد علي",     university: "جامعة القاهرة",      faculty: "الهندسة",   spec: "حاسبات وذكاء اصطناعي", year: "سنة 2", subject: "فيزياء عامة 1", product: "كورس الفيزياء العامة",      productType: "كورس",       payment: "فودافون كاش",  status: "مكتملة",        orderType: "عادي",  amount: "700",   date: "20/04/2026", phone: "0100000001" },
  { id: "ORD-10233", student: "مريم السيد حسن",    university: "جامعة الأزهر",        faculty: "العلوم",    spec: "كيمياء",                year: "سنة 3", subject: "كيمياء عضوية",  product: "باكدج الكيمياء الشامل",    productType: "باكدج",      payment: "فودافون كاش",  status: "تحت المراجعة", orderType: "عادي",  amount: "1,200", date: "19/04/2026", phone: "0100000002" },
  { id: "ORD-10232", student: "خالد إبراهيم نور",  university: "الجامعة الأمريكية",   faculty: "إدارة الأعمال", spec: "مالية",              year: "سنة 4", subject: "رياضيات 1",     product: "ملزمة الرياضيات المتقدمة", productType: "ملزمة",      payment: "تحويل بنكي",   status: "مكتملة",        orderType: "عادي",  amount: "150",   date: "19/04/2026", phone: "0100000003" },
  { id: "ORD-10231", student: "نور أحمد محمود",    university: "جامعة عين شمس",       faculty: "التجارة",   spec: "محاسبة",                year: "سنة 1", subject: "محاسبة مالية",  product: "كورس البرمجة بايثون",      productType: "كورس",       payment: "كاش",          status: "معلقة",         orderType: "عادي",  amount: "600",   date: "18/04/2026", phone: "0100000004" },
  { id: "ORD-10230", student: "محمد الشريف",       university: "جامعة القاهرة",       faculty: "الطب",      spec: "طب بشري",               year: "سنة 2", subject: "تشريح",         product: "بنك أسئلة الفيزياء",       productType: "بنك أسئلة", payment: "تحويل بنكي",   status: "قسط جارٍ",      orderType: "أقساط", amount: "300",   date: "18/04/2026", phone: "0100000005" },
  { id: "ORD-10229", student: "فاطمة حسن علي",     university: "جامعة المنصورة",      faculty: "العلوم",    spec: "فيزياء",                year: "سنة 3", subject: "فيزياء عامة 1", product: "كورس الأحياء الجزيئية",    productType: "كورس",       payment: "فودافون كاش",  status: "ملغية",         orderType: "عادي",  amount: "380",   date: "17/04/2026", phone: "0100000006" },
  { id: "ORD-10228", student: "عمر حسام الدين",    university: "جامعة الإسكندرية",    faculty: "الهندسة",   spec: "كهربا وإلكترونيات",     year: "سنة 2", subject: "رياضيات 1",     product: "كورس الكيمياء التحليلية",  productType: "كورس",       payment: "فودافون كاش",  status: "تحت المراجعة", orderType: "تعديل", amount: "520",   date: "17/04/2026", phone: "0100000007", modificationId: "MOD-008", addedSubjects: ["فيزياء حديثة", "معادلات تفاضلية"], removedSubjects: ["فيزياء إحصائية"] },
  { id: "ORD-10227", student: "سارة عادل منصور",   university: "جامعة القاهرة",       faculty: "الصيدلة",   spec: "صيدلة إكلينيكية",       year: "سنة 4", subject: "كيمياء عضوية",  product: "باكدج الطب الشامل",        productType: "باكدج",      payment: "تحويل بنكي",   status: "مكتملة",        orderType: "سيلز",  amount: "2,400", date: "16/04/2026", phone: "0100000008" },
  { id: "ORD-10226", student: "يوسف كمال رضا",     university: "جامعة القاهرة",       faculty: "الحاسبات والمعلومات", spec: "هندسة برمجيات", year: "سنة 3", subject: "برمجة بايثون", product: "كورس الإحصاء التطبيقي",    productType: "كورس",       payment: "كاش",          status: "معلقة",         orderType: "دكتور", amount: "350",   date: "16/04/2026", phone: "0100000009", itemCount: 3 },
  { id: "ORD-10225", student: "رنا وليد إبراهيم",  university: "جامعة الأزهر",        faculty: "الطب",      spec: "طب بشري",               year: "سنة 1", subject: "تشريح",         product: "ملزمة التشريح",            productType: "ملزمة",      payment: "كاش",          status: "مكتملة",        orderType: "عادي",  amount: "200",   date: "15/04/2026", phone: "0100000010" },
  { id: "ORD-10224", student: "حسين طارق محمد",    university: "جامعة المنصورة",      faculty: "الهندسة",   spec: "مدني",                  year: "سنة 2", subject: "رياضيات 1",     product: "كورس الرياضيات العليا",    productType: "كورس",       payment: "تحويل بنكي",   status: "قسط جارٍ",      orderType: "أقساط", amount: "700",   date: "15/04/2026", phone: "0100000011" },
  { id: "ORD-10223", student: "دينا سامي حسن",     university: "جامعة الأزهر",        faculty: "اللغة العربية", spec: "لغة عربية",          year: "سنة 4", subject: "محاسبة مالية",  product: "كورس اللغة الإنجليزية",    productType: "كورس",       payment: "فودافون كاش",  status: "تحت المراجعة", orderType: "تفعيل", amount: "480",   date: "14/04/2026", phone: "0100000012" },
];

const TABS = [
  { key: "الكل",                    label: "الكل" },
  { key: "تحت المراجعة",           label: "تحت المراجعة" },
  { key: "مكتملة",                 label: "مكتملة" },
  { key: "معلقة",                  label: "معلقة" },
  { key: "ملغية",                  label: "ملغية" },
  { key: "طلبات القسط",            label: "طلبات القسط" },
  { key: "طلبات السيلز",           label: "طلبات السيلز" },
  { key: "طلبات التعديل",          label: "طلبات التعديل" },
  { key: "طلبات التفعيل",          label: "طلبات التفعيل" },
  { key: "طلبات الدكتور المعلقة", label: "طلبات الدكتور المعلقة" },
];

function statusBadge(status: string) {
  const map: Record<string, { bg: string; c: string }> = {
    "مكتملة":         { bg: "#f0fdf4", c: "#22c55e" },
    "تحت المراجعة":  { bg: "#fffbeb", c: "#f59e0b" },
    "معلقة":          { bg: "#fff7ed", c: "#f97316" },
    "ملغية":          { bg: "#fef2f2", c: "#ef4444" },
    "قسط جارٍ":       { bg: "#eff6ff", c: "#3b82f6" },
  };
  const s = map[status] || { bg: "#f4f5fa", c: "#7a7a9a" };
  return <span style={{ padding: "3px 11px", borderRadius: "20px", fontSize: "12px", fontWeight: 700, fontFamily: S, backgroundColor: s.bg, color: s.c, whiteSpace: "nowrap" }}>{status}</span>;
}

function paymentChip(p: string) {
  const m: Record<string, string> = { "فودافون كاش": "#ef4444", "تحويل بنكي": "#f59e0b", "كاش": "#22c55e", "فيزا": "#3b82f6", "إنستاباي": "#8b5cf6", "قسط": "#0ea5e9" };
  return <span style={{ fontSize: "13px", color: m[p] || "#7a7a9a", fontFamily: S, fontWeight: 600 }}>{p}</span>;
}

function filterByTab(orders: Order[], tab: string): Order[] {
  if (tab === "الكل") return orders;
  if (tab === "تحت المراجعة") return orders.filter(o => o.status === "تحت المراجعة");
  if (tab === "مكتملة") return orders.filter(o => o.status === "مكتملة");
  if (tab === "معلقة") return orders.filter(o => o.status === "معلقة");
  if (tab === "ملغية") return orders.filter(o => o.status === "ملغية");
  if (tab === "طلبات القسط") return orders.filter(o => o.orderType === "أقساط" || o.payment === "قسط");
  if (tab === "طلبات السيلز") return orders.filter(o => o.orderType === "سيلز");
  if (tab === "طلبات التعديل") return orders.filter(o => o.orderType === "تعديل");
  if (tab === "طلبات التفعيل") return orders.filter(o => o.orderType === "تفعيل");
  if (tab === "طلبات الدكتور المعلقة") return orders.filter(o => o.orderType === "دكتور");
  return orders;
}

const selStyle: CSSProperties = {
  height: "38px", padding: "0 10px", border: "1.5px solid #e8e8f0", borderRadius: "10px",
  fontFamily: S, fontSize: "13px", color: "#3a3a5c", backgroundColor: "#fff",
  outline: "none", cursor: "pointer", direction: "rtl", appearance: "none", minWidth: "120px",
};

const CascadeArrow = () => (
  <ChevronLeft size={14} color="#d0d0e0" strokeWidth={2} style={{ flexShrink: 0 }} />
);

export function OrdersPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("الكل");
  const [search, setSearch] = useState("");

  // Cascade filters
  const [fUni, setFUni] = useState("");
  const [fFaculty, setFFaculty] = useState("");
  const [fSpec, setFSpec] = useState("");
  const [fYear, setFYear] = useState("");
  const [fSubject, setFSubject] = useState("");
  const [fCourse, setFCourse] = useState("");

  // Extra filters
  const [fStatus, setFStatus] = useState("");
  const [fPayment, setFPayment] = useState("");
  const [fDateFrom, setFDateFrom] = useState("");
  const [fDateTo, setFDateTo] = useState("");

  const faculties = fUni ? (UNI_FACULTIES[fUni] || []) : [];
  const specs = fFaculty ? (FACULTY_SPECS[fFaculty] || []) : [];
  const subjects = fSpec ? (SPEC_SUBJECTS[fSpec] || []) : [];
  const courses = fSubject ? (SUBJECT_COURSES[fSubject] || []) : [];

  const resetFilters = () => {
    setFUni(""); setFFaculty(""); setFSpec(""); setFYear(""); setFSubject(""); setFCourse("");
    setFStatus(""); setFPayment(""); setFDateFrom(""); setFDateTo(""); setSearch("");
  };

  const filtered = filterByTab(ordersData, activeTab).filter(o => {
    if (search && !o.student.includes(search) && !o.id.includes(search) && !o.product.includes(search)) return false;
    if (fUni && o.university !== fUni) return false;
    if (fFaculty && o.faculty !== fFaculty) return false;
    if (fSpec && o.spec !== fSpec) return false;
    if (fYear && o.year !== fYear) return false;
    if (fSubject && o.subject !== fSubject) return false;
    if (fStatus && o.status !== fStatus) return false;
    if (fPayment && o.payment !== fPayment) return false;
    return true;
  });

  const counts = {
    total: ordersData.length,
    completed: ordersData.filter(o => o.status === "مكتملة").length,
    review: ordersData.filter(o => o.status === "تحت المراجعة").length,
    pending: ordersData.filter(o => o.status === "معلقة").length,
    cancelled: ordersData.filter(o => o.status === "ملغية").length,
  };

  return (
    <div style={{ padding: "28px 28px 40px", display: "flex", flexDirection: "column", gap: "18px" }}>
      {/* Page header */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <button
          style={{ display: "flex", alignItems: "center", gap: "7px", padding: "10px 20px", backgroundColor: "#713dad", color: "#fff", border: "none", borderRadius: "12px", fontFamily: S, fontSize: "14px", fontWeight: 600, cursor: "pointer" }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#5e2d95")}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#713dad")}
        >
          <Plus size={16} strokeWidth={2.5} />إنشاء طلب
        </button>
        <div style={{ textAlign: "right" }}>
          <h1 style={{ fontSize: "26px", fontWeight: 800, color: "#1a1a2e", fontFamily: S, margin: 0, lineHeight: 1.2 }}>الطلبات</h1>
          <p style={{ fontSize: "14px", color: "#9090b0", fontFamily: S, margin: "4px 0 0 0" }}>إدارة ومتابعة جميع الطلبات</p>
        </div>
      </div>

      {/* KPI row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "12px" }}>
        {[
          { label: "إجمالي الطلبات", v: counts.total,     c: "#713dad", bg: "#f0e8f7" },
          { label: "مكتملة",         v: counts.completed,  c: "#22c55e", bg: "#f0fdf4" },
          { label: "قيد المراجعة",   v: counts.review,     c: "#f59e0b", bg: "#fffbeb" },
          { label: "معلقة",          v: counts.pending,    c: "#f97316", bg: "#fff7ed" },
          { label: "ملغية",          v: counts.cancelled,  c: "#ef4444", bg: "#fef2f2" },
        ].map(k => (
          <div key={k.label} style={{ backgroundColor: "#fff", borderRadius: "14px", padding: "14px 16px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 6px rgba(0,0,0,0.04)", display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "38px", height: "38px", borderRadius: "10px", backgroundColor: k.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <span style={{ fontFamily: S, fontSize: "17px", fontWeight: 800, color: k.c }}>{k.v}</span>
            </div>
            <span style={{ fontFamily: S, fontSize: "12px", color: "#6a6a8a", fontWeight: 500, lineHeight: 1.3 }}>{k.label}</span>
          </div>
        ))}
      </div>

      {/* ── Filter Block ── */}
      <div style={{ backgroundColor: "#fff", borderRadius: "18px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 6px rgba(0,0,0,0.04)", overflow: "hidden" }}>
        {/* Row 1 – Academic Hierarchy */}
        <div style={{ padding: "14px 18px", borderBottom: "1px solid #f4f4f8", display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
          <span style={{ fontSize: "12px", color: "#b0b0c8", fontFamily: S, fontWeight: 600, whiteSpace: "nowrap" }}>التسلسل الأكاديمي:</span>

          <select value={fUni} onChange={e => { setFUni(e.target.value); setFFaculty(""); setFSpec(""); setFYear(""); setFSubject(""); setFCourse(""); }} style={selStyle}>
            <option value="">الجامعة</option>
            {Object.keys(UNI_FACULTIES).map(u => <option key={u}>{u}</option>)}
          </select>
          <CascadeArrow />

          <select value={fFaculty} onChange={e => { setFFaculty(e.target.value); setFSpec(""); setFYear(""); setFSubject(""); setFCourse(""); }} style={{ ...selStyle, opacity: !fUni ? 0.45 : 1 }} disabled={!fUni}>
            <option value="">الكلية</option>
            {faculties.map(f => <option key={f}>{f}</option>)}
          </select>
          <CascadeArrow />

          <select value={fSpec} onChange={e => { setFSpec(e.target.value); setFYear(""); setFSubject(""); setFCourse(""); }} style={{ ...selStyle, opacity: !fFaculty ? 0.45 : 1 }} disabled={!fFaculty}>
            <option value="">التخصص</option>
            {specs.map(s => <option key={s}>{s}</option>)}
          </select>
          <CascadeArrow />

          <select value={fYear} onChange={e => { setFYear(e.target.value); }} style={{ ...selStyle, opacity: !fSpec ? 0.45 : 1 }} disabled={!fSpec}>
            <option value="">السنة</option>
            {YEARS.map(y => <option key={y}>{y}</option>)}
          </select>
          <CascadeArrow />

          <select value={fSubject} onChange={e => { setFSubject(e.target.value); setFCourse(""); }} style={{ ...selStyle, opacity: !fYear ? 0.45 : 1 }} disabled={!fYear}>
            <option value="">المادة</option>
            {subjects.map(s => <option key={s}>{s}</option>)}
          </select>
          <CascadeArrow />

          <select value={fCourse} onChange={e => setFCourse(e.target.value)} style={{ ...selStyle, opacity: !fSubject ? 0.45 : 1 }} disabled={!fSubject}>
            <option value="">الكورس</option>
            {courses.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>

        {/* Row 2 – Extra Filters */}
        <div style={{ padding: "12px 18px", display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          {/* Search student */}
          <div style={{ position: "relative", flex: "1 1 180px", minWidth: "150px" }}>
            <div style={{ position: "absolute", right: "11px", top: "50%", transform: "translateY(-50%)", color: "#c0c0d0", pointerEvents: "none" }}>
              <Search size={14} strokeWidth={1.6} />
            </div>
            <input
              type="text" placeholder="بحث بالطالب أو رقم الطلب..." value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ width: "100%", height: "38px", backgroundColor: "#f4f5fa", border: "1.5px solid transparent", borderRadius: "10px", padding: "0 32px 0 10px", fontFamily: S, fontSize: "13px", color: "#1a1a2e", outline: "none", direction: "rtl", textAlign: "right", boxSizing: "border-box" }}
            />
          </div>

          <select value={fStatus} onChange={e => setFStatus(e.target.value)} style={selStyle}>
            <option value="">الحالة</option>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>

          <select value={fPayment} onChange={e => setFPayment(e.target.value)} style={selStyle}>
            <option value="">طريقة الدفع</option>
            {PAYMENTS.map(p => <option key={p}>{p}</option>)}
          </select>

          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <input type="date" value={fDateTo} onChange={e => setFDateTo(e.target.value)} style={{ ...selStyle, minWidth: "130px" }} />
            <span style={{ color: "#c0c0d0", fontSize: "12px" }}>—</span>
            <input type="date" value={fDateFrom} onChange={e => setFDateFrom(e.target.value)} style={{ ...selStyle, minWidth: "130px" }} />
          </div>

          <button onClick={resetFilters} style={{ height: "38px", padding: "0 14px", border: "1.5px solid #ebebf0", borderRadius: "10px", fontFamily: S, fontSize: "13px", color: "#7a7a9a", backgroundColor: "#fff", cursor: "pointer" }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = "#fef2f2"; e.currentTarget.style.color = "#ef4444"; }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = "#fff"; e.currentTarget.style.color = "#7a7a9a"; }}>
            إعادة تعيين
          </button>

          <button style={{ height: "38px", padding: "0 14px", border: "1.5px solid #ebebf0", borderRadius: "10px", fontFamily: S, fontSize: "13px", color: "#7a7a9a", backgroundColor: "#fff", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px", marginRight: "auto" }}>
            <Download size={13} strokeWidth={1.6} />تصدير
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ backgroundColor: "#fff", borderRadius: "14px", padding: "5px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 6px rgba(0,0,0,0.04)", display: "flex", gap: "1px", overflowX: "auto", scrollbarWidth: "none" }}>
        {TABS.map(tab => {
          const cnt = filterByTab(ordersData, tab.key).length;
          const isA = activeTab === tab.key;
          return (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              style={{ padding: "8px 13px", borderRadius: "9px", border: "none", cursor: "pointer", fontFamily: S, fontSize: "13px", fontWeight: isA ? 600 : 400, color: isA ? "#713dad" : "#7a7a9a", backgroundColor: isA ? "#f0e8f7" : "transparent", transition: "all 0.15s", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: "5px" }}
              onMouseEnter={e => { if (!isA) e.currentTarget.style.backgroundColor = "#f8f8fc"; }}
              onMouseLeave={e => { if (!isA) e.currentTarget.style.backgroundColor = "transparent"; }}>
              {tab.label}
              <span style={{ fontSize: "11px", backgroundColor: isA ? "#713dad" : "#ebebf0", color: isA ? "#fff" : "#9090b0", borderRadius: "10px", padding: "1px 6px", fontWeight: 700 }}>{cnt}</span>
            </button>
          );
        })}
      </div>

      {/* Table */}
      <div style={{ backgroundColor: "#fff", borderRadius: "20px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: S, direction: "rtl" }}>
            <thead>
              <tr style={{ backgroundColor: "#f8f9fc" }}>
                {getTabHeaders(activeTab).map(col => (
                  <th key={col} style={{ padding: "14px 16px", textAlign: "right", fontSize: "13px", fontWeight: 600, color: "#8a8aa8", borderBottom: "1.5px solid #f0f0f6", whiteSpace: "nowrap", fontFamily: S }}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={getTabHeaders(activeTab).length} style={{ padding: "60px", textAlign: "center", color: "#c0c0d0", fontFamily: S, fontSize: "15px" }}>لا توجد طلبات مطابقة</td></tr>
              ) : filtered.map((order, i) => (
                <tr key={order.id} onClick={() => navigate(`/orders/${order.id}`)}
                  style={{ cursor: "pointer", borderBottom: i < filtered.length - 1 ? "1px solid #f4f4f8" : "none", transition: "background-color 0.12s" }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#f8f9fc")}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = "transparent")}>
                  {renderTabCells(order, activeTab, navigate)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding: "13px 18px", borderTop: "1px solid #f4f4f8", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "13px", color: "#b0b0c8", fontFamily: S }}>عرض {filtered.length} من {ordersData.length} طلب</span>
          <div style={{ display: "flex", gap: "5px" }}>
            {[1, 2, 3].map(p => (
              <button key={p} style={{ width: "32px", height: "32px", borderRadius: "8px", border: "1.5px solid", borderColor: p === 1 ? "#713dad" : "#ebebf0", backgroundColor: p === 1 ? "#f0e8f7" : "#fff", fontFamily: S, fontSize: "13px", color: p === 1 ? "#713dad" : "#7a7a9a", cursor: "pointer", fontWeight: p === 1 ? 700 : 400 }}>
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Tab column helpers ─── */
function getTabHeaders(tab: string): string[] {
  switch (tab) {
    case "تحت المراجعة":
    case "معلقة":
    case "ملغية":
      return ["رقم الطلب", "تاريخ الطلب", "اسم الطالب", "رقم الطالب", "إجمالي الطلب", "التخصص", "حالة الطلب", "المنتج", "طريقة الدفع", "العملية"];
    case "مكتملة":
      return ["رقم الطلب", "تاريخ الطلب", "اسم الطالب", "رقم الطالب", "إجمالي الطلب", "التخصص", "السنة", "المنتج", "طريقة الدفع", "العملية"];
    case "طلبات القسط":
      return ["رقم الطلب", "تاريخ الطلب", "اسم الطالب", "رقم الطالب", "الإجمالي", "التخصص", "الفرقة", "المنتج", "العملية"];
    case "طلبات الدكتور المعلقة":
      return ["رقم الطلب", "تاريخ الطلب", "اسم الطالب", "رقم الطالب", "عدد المواد", "حالة الطلب", "العملية"];
    case "طلبات التعديل":
      return ["رقم التعديل", "رقم الطلب الأصلي", "الطالب", "مواد – إضافة", "مواد – حذف", "الحالة", "التاريخ", "العملية"];
    default:
      return ["رقم الطلب", "الطالب", "المنتج", "طريقة الدفع", "الحالة", "التاريخ", "العملية"];
  }
}

function renderTabCells(order: Order, tab: string, navigate: (p: string) => void) {
  const td: CSSProperties = { padding: "14px 16px", textAlign: "right", fontFamily: S };

  const ViewBtn = () => (
    <button title="تفاصيل" onClick={(e) => { e.stopPropagation(); navigate(`/orders/${order.id}`); }}
      style={{ width: "30px", height: "30px", borderRadius: "8px", border: "none", backgroundColor: "#f0e8f7", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#713dad" }}
      onMouseEnter={e => e.currentTarget.style.backgroundColor = "#e8d5f5"}
      onMouseLeave={e => e.currentTarget.style.backgroundColor = "#f0e8f7"}>
      <Eye size={13} strokeWidth={1.6} />
    </button>
  );
  const ApproveBtn = () => (
    <button title="قبول" onClick={(e) => e.stopPropagation()}
      style={{ width: "30px", height: "30px", borderRadius: "8px", border: "none", backgroundColor: "#f0fdf4", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#22c55e" }}
      onMouseEnter={e => e.currentTarget.style.backgroundColor = "#dcfce7"}
      onMouseLeave={e => e.currentTarget.style.backgroundColor = "#f0fdf4"}>
      <Check size={13} strokeWidth={2.2} />
    </button>
  );
  const RejectBtn = () => (
    <button title="رفض" onClick={(e) => e.stopPropagation()}
      style={{ width: "30px", height: "30px", borderRadius: "8px", border: "none", backgroundColor: "#fef2f2", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#ef4444" }}
      onMouseEnter={e => e.currentTarget.style.backgroundColor = "#fee2e2"}
      onMouseLeave={e => e.currentTarget.style.backgroundColor = "#fef2f2"}>
      <X size={13} strokeWidth={2.2} />
    </button>
  );
  const DoneBtn = () => (
    <button title="تم التعامل" onClick={(e) => e.stopPropagation()}
      style={{ height: "30px", padding: "0 10px", borderRadius: "8px", border: "1.5px solid #22c55e28", backgroundColor: "#f0fdf4", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px", color: "#22c55e", fontFamily: S, fontSize: "11px", fontWeight: 700 }}
      onMouseEnter={e => e.currentTarget.style.backgroundColor = "#dcfce7"}
      onMouseLeave={e => e.currentTarget.style.backgroundColor = "#f0fdf4"}>
      <Check size={10} strokeWidth={2.5} />تم
    </button>
  );
  const EditBtn = () => (
    <button title="تعديل" onClick={(e) => e.stopPropagation()}
      style={{ width: "30px", height: "30px", borderRadius: "8px", border: "none", backgroundColor: "#fffbeb", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#f59e0b" }}
      onMouseEnter={e => e.currentTarget.style.backgroundColor = "#fef3c7"}
      onMouseLeave={e => e.currentTarget.style.backgroundColor = "#fffbeb"}>
      <Edit2 size={13} strokeWidth={1.8} />
    </button>
  );

  const idCell = (
    <td style={{ ...td, fontWeight: 700, color: "#713dad", fontSize: "13px", whiteSpace: "nowrap" }}>{order.id}</td>
  );
  const dateCell = (
    <td style={{ ...td, fontSize: "13px", color: "#8a8aa8", whiteSpace: "nowrap" }}>{order.date}</td>
  );
  const studentCell = (
    <td style={td}>
      <div style={{ fontSize: "14px", color: "#1a1a2e", fontWeight: 600 }}>{order.student}</div>
      <div style={{ fontSize: "12px", color: "#b0b0c8", marginTop: "2px" }}>{order.university}</div>
    </td>
  );
  const phoneCell = (
    <td style={{ ...td, fontSize: "13px", color: "#6a6a8a", whiteSpace: "nowrap" }}>{order.phone}</td>
  );
  const specCell = (
    <td style={{ ...td, fontSize: "13px", color: "#6a6a8a" }}>{order.spec || "—"}</td>
  );
  const productCell = (
    <td style={td}>
      <div style={{ fontSize: "14px", color: "#1a1a2e", fontWeight: 500 }}>{order.product}</div>
      <div style={{ fontSize: "12px", color: "#b0b0c8", marginTop: "2px" }}>{order.productType}</div>
    </td>
  );

  switch (tab) {
    case "تحت المراجعة":
      return (<>
        {idCell}{dateCell}{studentCell}{phoneCell}
        <td style={{ ...td, fontSize: "14px", fontWeight: 700, color: "#1a1a2e" }}>{order.amount} ج.م</td>
        {specCell}
        <td style={td}>{statusBadge(order.status)}</td>
        {productCell}
        <td style={td}>{paymentChip(order.payment)}</td>
        <td style={td} onClick={e => e.stopPropagation()}>
          <div style={{ display: "flex", gap: "4px" }}><DoneBtn /><ApproveBtn /><RejectBtn /><EditBtn /><ViewBtn /></div>
        </td>
      </>);

    case "مكتملة":
      return (<>
        {idCell}{dateCell}{studentCell}{phoneCell}
        <td style={{ ...td, fontSize: "14px", fontWeight: 700, color: "#22c55e" }}>{order.amount} ج.م</td>
        {specCell}
        <td style={td}>
          <span style={{ padding: "3px 10px", borderRadius: "10px", fontSize: "12px", fontWeight: 600, backgroundColor: "#f0e8f7", color: "#713dad", fontFamily: S }}>{order.year || "—"}</span>
        </td>
        {productCell}
        <td style={td}>{paymentChip(order.payment)}</td>
        <td style={td} onClick={e => e.stopPropagation()}>
          <div style={{ display: "flex", gap: "4px" }}><ViewBtn /></div>
        </td>
      </>);

    case "معلقة":
      return (<>
        {idCell}{dateCell}{studentCell}{phoneCell}
        <td style={{ ...td, fontSize: "14px", fontWeight: 700, color: "#f97316" }}>{order.amount} ج.م</td>
        {specCell}
        <td style={td}>{statusBadge(order.status)}</td>
        {productCell}
        <td style={td}>{paymentChip(order.payment)}</td>
        <td style={td} onClick={e => e.stopPropagation()}>
          <div style={{ display: "flex", gap: "4px" }}><ApproveBtn /><RejectBtn /><EditBtn /><ViewBtn /></div>
        </td>
      </>);

    case "ملغية":
      return (<>
        {idCell}{dateCell}{studentCell}{phoneCell}
        <td style={{ ...td, fontSize: "14px", fontWeight: 700, color: "#ef4444" }}>{order.amount} ج.م</td>
        {specCell}
        <td style={td}>{statusBadge(order.status)}</td>
        {productCell}
        <td style={td}>{paymentChip(order.payment)}</td>
        <td style={td} onClick={e => e.stopPropagation()}>
          <div style={{ display: "flex", gap: "4px" }}><ViewBtn /></div>
        </td>
      </>);

    case "طلبات القسط":
      return (<>
        {idCell}{dateCell}{studentCell}{phoneCell}
        <td style={{ ...td, fontSize: "14px", fontWeight: 700, color: "#3b82f6" }}>{order.amount} ج.م</td>
        {specCell}
        <td style={td}>
          <span style={{ padding: "3px 10px", borderRadius: "10px", fontSize: "12px", fontWeight: 600, backgroundColor: "#f0e8f7", color: "#713dad", fontFamily: S }}>{order.year || "—"}</span>
        </td>
        {productCell}
        <td style={td} onClick={e => e.stopPropagation()}>
          <div style={{ display: "flex", gap: "4px" }}><ViewBtn /></div>
        </td>
      </>);

    case "طلبات الدكتور المعلقة":
      return (<>
        {idCell}{dateCell}{studentCell}{phoneCell}
        <td style={td}>
          <span style={{ padding: "4px 12px", borderRadius: "10px", fontSize: "13px", fontWeight: 700, backgroundColor: "#eff6ff", color: "#3b82f6", fontFamily: S }}>
            {order.itemCount || 1} مادة
          </span>
        </td>
        <td style={td}>{statusBadge(order.status)}</td>
        <td style={td} onClick={e => e.stopPropagation()}>
          <div style={{ display: "flex", gap: "4px" }}><ApproveBtn /><RejectBtn /><ViewBtn /></div>
        </td>
      </>);

    case "طلبات التعديل":
      return (<>
        <td style={{ ...td, fontSize: "13px", fontWeight: 700, color: "#8b5cf6", whiteSpace: "nowrap" }}>{order.modificationId || `MOD-${order.id.slice(-4)}`}</td>
        {idCell}
        {studentCell}
        <td style={td}>
          {order.addedSubjects?.length
            ? order.addedSubjects.map(s => <span key={s} style={{ display: "inline-block", margin: "2px", padding: "2px 8px", borderRadius: "8px", fontSize: "11px", fontWeight: 600, backgroundColor: "#f0fdf4", color: "#22c55e" }}>{s}</span>)
            : <span style={{ color: "#b0b0c8", fontSize: "13px" }}>—</span>}
        </td>
        <td style={td}>
          {order.removedSubjects?.length
            ? order.removedSubjects.map(s => <span key={s} style={{ display: "inline-block", margin: "2px", padding: "2px 8px", borderRadius: "8px", fontSize: "11px", fontWeight: 600, backgroundColor: "#fef2f2", color: "#ef4444" }}>{s}</span>)
            : <span style={{ color: "#b0b0c8", fontSize: "13px" }}>—</span>}
        </td>
        <td style={td}>{statusBadge(order.status)}</td>
        {dateCell}
        <td style={td} onClick={e => e.stopPropagation()}>
          <div style={{ display: "flex", gap: "4px" }}><ApproveBtn /><RejectBtn /><ViewBtn /></div>
        </td>
      </>);

    default: // الكل, طلبات السيلز, طلبات التفعيل
      return (<>
        {idCell}
        <td style={td}>
          <div style={{ fontSize: "14px", color: "#1a1a2e", fontWeight: 600 }}>{order.student}</div>
          <div style={{ fontSize: "12px", color: "#b0b0c8", marginTop: "2px" }}>{order.university} — {order.faculty}</div>
        </td>
        {productCell}
        <td style={td}>{paymentChip(order.payment)}</td>
        <td style={td}>{statusBadge(order.status)}</td>
        <td style={{ ...td, fontSize: "13px", color: "#8a8aa8", whiteSpace: "nowrap" }}>{order.date}</td>
        <td style={td} onClick={e => e.stopPropagation()}>
          <div style={{ display: "flex", gap: "4px" }}>
            {order.status === "تحت المراجعة" && <><DoneBtn /><ApproveBtn /><RejectBtn /></>}
            {order.status === "معلقة" && <><ApproveBtn /><RejectBtn /></>}
            <EditBtn /><ViewBtn />
          </div>
        </td>
      </>);
  }
}