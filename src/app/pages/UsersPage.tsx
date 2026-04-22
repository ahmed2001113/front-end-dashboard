import { useState } from "react";
import type { CSSProperties } from "react";
import { useNavigate } from "react-router";
import { Plus, Search, Eye, UserCheck, UserX, Shield, GraduationCap, Stethoscope, Briefcase, ShieldCheck } from "lucide-react";
import { X } from "lucide-react";

const S = "'Cairo', sans-serif";

/* ─── Shared types ─── */
export type Student = {
  id: string; name: string; university: string; faculty: string;
  spec: string; year: string; phone: string; email: string;
  status: string; lastActive: string; orders: number;
  totalSpent: string; joinDate: string; walletBalance: number;
  points: number; pointsLevel: string;
};

export type Doctor = {
  id: string; name: string; spec: string; university: string;
  courses: number; students: number; rating: string; status: string;
  lastActive: string; totalDue: number; paid: number; remaining: number;
  joinDate: string; phone: string; email: string; percentage: number;
};

export type SalesMember = {
  id: string; name: string; role: string; orders: number;
  revenue: number; commission: number; status: string;
  lastActive: string; target: number; phone: string;
};

export type Admin = {
  id: string; name: string; role: string; status: string;
  lastActive: string; phone: string; assignedRole: string;
};

/* ─── Mock Data ─── */
export const studentsData: Student[] = [
  { id: "STU-001", name: "أحمد محمد علي",    university: "جامعة القاهرة",      faculty: "الهندسة",       spec: "حاسبات وذكاء اصطناعي", year: "سنة 2", phone: "0100000001", email: "ahmed@sigma.edu",   status: "نشط",   lastActive: "منذ ساعتين",  orders: 8,  totalSpent: "3,400", joinDate: "01/09/2025", walletBalance: 150, points: 1250, pointsLevel: "ذهبي" },
  { id: "STU-002", name: "مريم السيد حسن",   university: "جامعة الأزهر",        faculty: "العلوم",        spec: "كيمياء",                year: "سنة 3", phone: "0100000002", email: "mariam@sigma.edu",  status: "نشط",   lastActive: "منذ يوم",     orders: 5,  totalSpent: "1,800", joinDate: "15/09/2025", walletBalance: 80,  points: 680,  pointsLevel: "فضي" },
  { id: "STU-003", name: "خالد إبراهيم نور", university: "الجامعة الأمريكية",   faculty: "إدارة الأعمال", spec: "مالية",                 year: "سنة 4", phone: "0100000003", email: "khaled@sigma.edu",  status: "نشط",   lastActive: "منذ 3 أيام",  orders: 3,  totalSpent: "750",   joinDate: "20/09/2025", walletBalance: 0,   points: 420,  pointsLevel: "برونزي" },
  { id: "STU-004", name: "نور أحمد محمود",   university: "جامعة عين شمس",       faculty: "التجارة",       spec: "محاسبة",                year: "سنة 1", phone: "0100000004", email: "nour@sigma.edu",    status: "موقوف", lastActive: "منذ أسبوع",   orders: 2,  totalSpent: "400",   joinDate: "05/10/2025", walletBalance: 20,  points: 310,  pointsLevel: "برونزي" },
  { id: "STU-005", name: "محمد الشريف",      university: "جامعة القاهرة",       faculty: "الطب",          spec: "طب بشري",               year: "سنة 2", phone: "0100000005", email: "msharif@sigma.edu", status: "نشط",   lastActive: "منذ ساعة",    orders: 5,  totalSpent: "2,100", joinDate: "01/09/2025", walletBalance: 200, points: 890,  pointsLevel: "فضي" },
  { id: "STU-006", name: "فاطمة حسن علي",    university: "جامعة المنصورة",      faculty: "العلوم",        spec: "فيزياء",                year: "سنة 3", phone: "0100000006", email: "fatma@sigma.edu",   status: "نشط",   lastActive: "منذ 5 ساعات", orders: 4,  totalSpent: "1,520", joinDate: "10/09/2025", walletBalance: 50,  points: 610,  pointsLevel: "فضي" },
  { id: "STU-007", name: "عمر حسام الدين",   university: "جامعة الإسكندرية",   faculty: "الهندسة",       spec: "كهربا وإلكترونيات",    year: "سنة 2", phone: "0100000007", email: "omar@sigma.edu",    status: "نشط",   lastActive: "منذ يومين",   orders: 6,  totalSpent: "2,840", joinDate: "01/09/2025", walletBalance: 120, points: 980,  pointsLevel: "فضي" },
  { id: "STU-008", name: "سارة عادل منصور",  university: "جامعة القاهرة",       faculty: "الصيدلة",       spec: "صيدلة إكلينيكية",       year: "سنة 4", phone: "0100000008", email: "sara@sigma.edu",    status: "نشط",   lastActive: "الآن",        orders: 15, totalSpent: "8,200", joinDate: "01/09/2025", walletBalance: 350, points: 2100, pointsLevel: "بلاتيني" },
];

export const doctorsData: Doctor[] = [
  { id: "DOC-001", name: "د. محمد سالم",   spec: "فيزياء",  university: "جامعة القاهرة",    courses: 4, students: 218, rating: "4.8", status: "نشط",   lastActive: "منذ يوم",      totalDue: 32400, paid: 30000, remaining: 2400, joinDate: "01/01/2025", phone: "0111100001", email: "msalem@sigma.edu",   percentage: 60 },
  { id: "DOC-002", name: "د. سارة أحمد",   spec: "كيمياء",  university: "جامعة الأزهر",      courses: 3, students: 150, rating: "4.6", status: "نشط",   lastActive: "منذ ساعتين",   totalDue: 17100, paid: 17100, remaining: 0,    joinDate: "15/01/2025", phone: "0111100002", email: "sahmed@sigma.edu",   percentage: 60 },
  { id: "DOC-003", name: "د. عمر حسين",    spec: "رياضيات", university: "جامعة عين شمس",     courses: 5, students: 310, rating: "4.9", status: "نشط",   lastActive: "الآن",          totalDue: 69300, paid: 60000, remaining: 9300, joinDate: "01/02/2025", phone: "0111100003", email: "ohussein@sigma.edu", percentage: 55 },
  { id: "DOC-004", name: "م. نور الدين",   spec: "برمجة",   university: "الجامعة الأمريكية", courses: 3, students: 180, rating: "4.7", status: "نشط",   lastActive: "منذ 3 ساعات",  totalDue: 59400, paid: 59400, remaining: 0,    joinDate: "01/03/2025", phone: "0111100004", email: "noureldeen@sigma.edu", percentage: 60 },
  { id: "DOC-005", name: "د. فاطمة منصور", spec: "إحصاء",   university: "جامعة المنصورة",    courses: 2, students: 62,  rating: "4.4", status: "موقوف", lastActive: "منذ أسبوع",    totalDue: 15624, paid: 10000, remaining: 5624, joinDate: "01/04/2025", phone: "0111100005", email: "fmansour@sigma.edu", percentage: 60 },
];

export const salesData: SalesMember[] = [
  { id: "SAL-001", name: "سارة منصور",    role: "سيلز أول", orders: 48, revenue: 52400, commission: 5240, status: "نشط",   lastActive: "منذ 30 دقيقة", target: 60000, phone: "0120000001" },
  { id: "SAL-002", name: "محمد العسيلي",  role: "سيلز",     orders: 36, revenue: 38200, commission: 3820, status: "نشط",   lastActive: "منذ ساعة",      target: 50000, phone: "0120000002" },
  { id: "SAL-003", name: "نهى أحمد",      role: "موظفة",    orders: 22, revenue: 24600, commission: 2460, status: "نشط",   lastActive: "منذ ساعتين",   target: 30000, phone: "0120000003" },
  { id: "SAL-004", name: "كريم الشرقاوي", role: "موظف",     orders: 31, revenue: 33800, commission: 3380, status: "نشط",   lastActive: "منذ 4 ساعات",  target: 40000, phone: "0120000004" },
  { id: "SAL-005", name: "رانيا حسن",     role: "سيلز",     orders: 19, revenue: 20100, commission: 2010, status: "إجازة", lastActive: "منذ 3 أيام",   target: 35000, phone: "0120000005" },
];

export const adminsData: Admin[] = [
  { id: "ADM-001", name: "أحمد Edwinani",  role: "مشرف النظام",      status: "نشط", lastActive: "الآن",         phone: "0100000000", assignedRole: "admin" },
  { id: "ADM-002", name: "رانيا خالد",     role: "مسؤولة المحتوى",  status: "نشط", lastActive: "منذ 3 ساعات", phone: "0100000020", assignedRole: "content_manager" },
  { id: "ADM-003", name: "سامي الجوهري",   role: "مسؤول التقارير",  status: "نشط", lastActive: "منذ يوم",      phone: "0100000030", assignedRole: "assistant" },
];

/* ─── Permission Matrix ─── */
const roles = [
  { key: "admin",           label: "مشرف النظام",     color: "#713dad", bg: "#f0e8f7" },
  { key: "sales",           label: "سيلز",             color: "#3b82f6", bg: "#eff6ff" },
  { key: "content_manager", label: "مسؤول المحتوى",   color: "#22c55e", bg: "#f0fdf4" },
  { key: "quiz_manager",    label: "مسؤول الكويزات",  color: "#f59e0b", bg: "#fffbeb" },
  { key: "assistant",       label: "مساعد",            color: "#6b7280", bg: "#f4f5fa" },
];

const permissions = [
  { key: "view_orders",    label: "عرض الطلبات" },
  { key: "manage_orders",  label: "إدارة الطلبات" },
  { key: "create_content", label: "إنشاء محتوى" },
  { key: "edit_content",   label: "تعديل محتوى" },
  { key: "delete_content", label: "حذف محتوى" },
  { key: "manage_users",   label: "إدارة المستخدمين" },
  { key: "view_finance",   label: "عرض المالية" },
  { key: "manage_finance", label: "إدارة المالية" },
  { key: "reports",        label: "التقارير" },
  { key: "settings",       label: "الإعدادات" },
];

const defaultMatrix: Record<string, Record<string, boolean>> = {
  admin:           { view_orders: true,  manage_orders: true,  create_content: true,  edit_content: true,  delete_content: true,  manage_users: true,  view_finance: true,  manage_finance: true,  reports: true,  settings: true },
  sales:           { view_orders: true,  manage_orders: true,  create_content: false, edit_content: false, delete_content: false, manage_users: false, view_finance: false, manage_finance: false, reports: false, settings: false },
  content_manager: { view_orders: false, manage_orders: false, create_content: true,  edit_content: true,  delete_content: false, manage_users: false, view_finance: false, manage_finance: false, reports: true,  settings: false },
  quiz_manager:    { view_orders: false, manage_orders: false, create_content: true,  edit_content: true,  delete_content: false, manage_users: false, view_finance: false, manage_finance: false, reports: false, settings: false },
  assistant:       { view_orders: true,  manage_orders: false, create_content: false, edit_content: false, delete_content: false, manage_users: false, view_finance: false, manage_finance: false, reports: true,  settings: false },
};

/* ─── Small Helpers ─── */
const S_STATUS: Record<string, { bg: string; c: string }> = {
  "نشط":   { bg: "#f0fdf4", c: "#22c55e" },
  "موقوف": { bg: "#fef2f2", c: "#ef4444" },
  "إجازة": { bg: "#fffbeb", c: "#f59e0b" },
};

function StatusBadge({ s }: { s: string }) {
  const st = S_STATUS[s] || { bg: "#f4f5fa", c: "#7a7a9a" };
  return <span style={{ padding: "3px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 700, fontFamily: S, backgroundColor: st.bg, color: st.c, whiteSpace: "nowrap" }}>{s}</span>;
}

function Avatar({ name, color = "#713dad", size = 36 }: { name: string; color?: string; size?: number }) {
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: `linear-gradient(135deg, ${color}, ${color}aa)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontFamily: S, fontWeight: 700, color: "#fff", fontSize: size * 0.38 }}>
      {name[0]}
    </div>
  );
}

const thStyle: CSSProperties = { padding: "13px 16px", textAlign: "right", fontSize: "13px", fontWeight: 600, color: "#8a8aa8", borderBottom: "1.5px solid #f0f0f6", whiteSpace: "nowrap", fontFamily: S };
const tdStyle: CSSProperties = { padding: "13px 16px", textAlign: "right", fontSize: "14px", color: "#1a1a2e", fontFamily: S, borderBottom: "1px solid #f4f4f8" };

const UNI_LIST = ["جامعة القاهرة", "جامعة الأزهر", "جامعة عين مس", "الجامعة الأمريكية", "جامعة المنصورة", "جامعة الإسكندرية"];
const TABS = [
  { key: "students",    label: "الطلاب",      icon: GraduationCap },
  { key: "doctors",     label: "المحاضرين",    icon: Stethoscope },
  { key: "sales",       label: "السيلز",       icon: Briefcase },
  { key: "admins",      label: "الأدمن",       icon: ShieldCheck },
  { key: "permissions", label: "الصلاحيات",   icon: Shield },
];

/* ─── Permissions Tab ─── */
function PermissionsTab() {
  const [matrix, setMatrix] = useState(defaultMatrix);
  const toggle = (role: string, perm: string) => {
    if (role === "admin") return; // admin always full
    setMatrix(prev => ({ ...prev, [role]: { ...prev[role], [perm]: !prev[role][perm] } }));
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {/* Role cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "12px" }}>
        {roles.map(r => (
          <div key={r.key} style={{ backgroundColor: "#fff", borderRadius: "14px", border: "1.5px solid #f0f0f6", padding: "14px 16px", textAlign: "right" }}>
            <div style={{ width: "36px", height: "36px", borderRadius: "10px", backgroundColor: r.bg, display: "flex", alignItems: "center", justifyContent: "center", marginRight: "auto", marginBottom: "8px" }}>
              <Shield size={17} color={r.color} strokeWidth={1.6} />
            </div>
            <div style={{ fontFamily: S, fontSize: "14px", fontWeight: 700, color: "#1a1a2e" }}>{r.label}</div>
            <div style={{ fontFamily: S, fontSize: "12px", color: "#9090b0", marginTop: "3px" }}>
              {Object.values(matrix[r.key]).filter(Boolean).length} صلاحية
            </div>
          </div>
        ))}
      </div>

      {/* Matrix */}
      <div style={{ backgroundColor: "#fff", borderRadius: "20px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", overflow: "hidden" }}>
        <div style={{ padding: "16px 20px", borderBottom: "1.5px solid #f4f4f8", textAlign: "right" }}>
          <span style={{ fontFamily: S, fontSize: "16px", fontWeight: 700, color: "#1a1a2e" }}>مصفوفة الصلاحيات</span>
          <span style={{ fontFamily: S, fontSize: "13px", color: "#9090b0", marginRight: "10px" }}>انقر على الخانة لتفعيل / تعطيل الصلاحية</span>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", direction: "rtl" }}>
            <thead>
              <tr style={{ backgroundColor: "#f8f9fc" }}>
                <th style={{ ...thStyle, minWidth: "160px" }}>الصلاحية</th>
                {roles.map(r => (
                  <th key={r.key} style={{ ...thStyle, textAlign: "center" }}>
                    <span style={{ padding: "3px 10px", borderRadius: "12px", backgroundColor: r.bg, color: r.color, fontFamily: S, fontSize: "12px", fontWeight: 700 }}>{r.label}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {permissions.map((perm, pi) => (
                <tr key={perm.key} style={{ borderBottom: pi < permissions.length - 1 ? "1px solid #f4f4f8" : "none" }}>
                  <td style={{ ...tdStyle, fontWeight: 600 }}>{perm.label}</td>
                  {roles.map(role => {
                    const active = matrix[role.key][perm.key];
                    const locked = role.key === "admin";
                    return (
                      <td key={role.key} style={{ ...tdStyle, textAlign: "center" }}>
                        <button
                          onClick={() => toggle(role.key, perm.key)}
                          style={{ width: "38px", height: "22px", borderRadius: "11px", border: "none", cursor: locked ? "default" : "pointer", backgroundColor: active ? role.color : "#e8e8f0", transition: "all 0.2s", position: "relative", display: "inline-flex", alignItems: "center", padding: "0 3px", justifyContent: active ? "flex-start" : "flex-end" }}
                          title={locked ? "لا يمكن تعديل صلاحيات المشرف" : ""}
                        >
                          <div style={{ width: "16px", height: "16px", borderRadius: "50%", backgroundColor: "#fff", boxShadow: "0 1px 3px rgba(0,0,0,0.2)", transition: "all 0.2s" }} />
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding: "14px 20px", borderTop: "1px solid #f4f4f8", display: "flex", justifyContent: "flex-start", gap: "8px" }}>
          <button style={{ padding: "9px 20px", borderRadius: "10px", border: "none", backgroundColor: "#713dad", color: "#fff", fontFamily: S, fontSize: "14px", fontWeight: 600, cursor: "pointer" }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#5e2d95")}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#713dad")}>
            حفظ الصلاحيات
          </button>
          <button style={{ padding: "9px 18px", borderRadius: "10px", border: "1.5px solid #ebebf0", backgroundColor: "#fff", fontFamily: S, fontSize: "14px", fontWeight: 400, color: "#7a7a9a", cursor: "pointer" }}>
            إعادة تعيين
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Page ─── */
export function UsersPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("students");
  const [search, setSearch] = useState("");
  const [filterUni, setFilterUni] = useState("");
  const [showAddUser, setShowAddUser] = useState(false);

  const selStyle: CSSProperties = { height: "38px", padding: "0 10px", border: "1.5px solid #e8e8f0", borderRadius: "10px", fontFamily: S, fontSize: "13px", color: "#3a3a5c", backgroundColor: "#fff", outline: "none", cursor: "pointer", direction: "rtl", appearance: "none", minWidth: "130px" };

  const filterStudent = (s: Student) => {
    if (search && !s.name.includes(search) && !s.id.includes(search)) return false;
    if (filterUni && s.university !== filterUni) return false;
    return true;
  };
  const filterDoctor = (d: Doctor) => {
    if (search && !d.name.includes(search) && !d.id.includes(search)) return false;
    return true;
  };

  const actionBtn = (label: string, onClick?: () => void, danger?: boolean) => (
    <button onClick={onClick}
      style={{ padding: "5px 12px", borderRadius: "8px", border: "none", backgroundColor: danger ? "#fef2f2" : "#f0e8f7", color: danger ? "#ef4444" : "#713dad", fontFamily: S, fontSize: "12px", fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}
      onMouseEnter={e => { e.currentTarget.style.opacity = "0.85"; }}
      onMouseLeave={e => { e.currentTarget.style.opacity = "1"; }}>
      {label}
    </button>
  );

  const totals = {
    students: studentsData.length,
    doctors:  doctorsData.length,
    sales:    salesData.length,
    admins:   adminsData.length,
  };

  const renderTable = () => {
    if (activeTab === "students") {
      const list = studentsData.filter(filterStudent);
      return (
        <div style={{ backgroundColor: "#fff", borderRadius: "20px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", overflow: "hidden" }}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", direction: "rtl" }}>
              <thead><tr style={{ backgroundColor: "#f8f9fc" }}>
                {["الطالب", "الجامعة / الكلية", "التخصص / السنة", "الطلبات", "إجمالي الإنفاق", "الحالة", "آخر نشاط", "العمليات"].map(c => <th key={c} style={thStyle}>{c}</th>)}
              </tr></thead>
              <tbody>
                {list.map((s, i) => (
                  <tr key={s.id} onClick={() => navigate(`/users/student/${s.id}`)} style={{ cursor: "pointer", borderBottom: i < list.length - 1 ? "1px solid #f4f4f8" : "none" }}
                    onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#f8f9fc")}
                    onMouseLeave={e => (e.currentTarget.style.backgroundColor = "transparent")}>
                    <td style={tdStyle}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", justifyContent: "flex-end" }}>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ fontWeight: 700, fontSize: "14px", fontFamily: S }}>{s.name}</div>
                          <div style={{ fontSize: "12px", color: "#b0b0c8", fontFamily: S, marginTop: "2px" }}>{s.id}</div>
                        </div>
                        <Avatar name={s.name} color="#713dad" />
                      </div>
                    </td>
                    <td style={{ ...tdStyle, fontSize: "13px" }}>
                      <div style={{ fontFamily: S }}>{s.university}</div>
                      <div style={{ fontSize: "12px", color: "#9090b0", fontFamily: S }}>{s.faculty}</div>
                    </td>
                    <td style={{ ...tdStyle, fontSize: "13px" }}>
                      <div style={{ fontFamily: S }}>{s.spec}</div>
                      <div style={{ fontSize: "12px", color: "#9090b0", fontFamily: S }}>{s.year}</div>
                    </td>
                    <td style={tdStyle}><span style={{ fontWeight: 700, color: "#713dad", fontFamily: S }}>{s.orders}</span></td>
                    <td style={{ ...tdStyle, fontWeight: 600 }}>{s.totalSpent} ر.س</td>
                    <td style={tdStyle}><StatusBadge s={s.status} /></td>
                    <td style={{ ...tdStyle, fontSize: "12px", color: "#9090b0" }}>{s.lastActive}</td>
                    <td style={tdStyle} onClick={e => e.stopPropagation()}>
                      <div style={{ display: "flex", gap: "5px", justifyContent: "flex-end" }}>
                        <button onClick={() => navigate(`/users/student/${s.id}`)} style={{ width: "30px", height: "30px", borderRadius: "8px", border: "none", backgroundColor: "#f0e8f7", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#713dad" }}>
                          <Eye size={13} strokeWidth={1.6} />
                        </button>
                        {actionBtn(s.status === "نشط" ? "إيقاف" : "تفعيل", undefined, s.status === "نشط")}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    if (activeTab === "doctors") {
      const list = doctorsData.filter(filterDoctor);
      return (
        <div style={{ backgroundColor: "#fff", borderRadius: "20px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", overflow: "hidden" }}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", direction: "rtl" }}>
              <thead><tr style={{ backgroundColor: "#f8f9fc" }}>
                {["المحاضر", "التخصص / الجامعة", "الكورسات", "الطلاب", "التقييم", "المستحق", "المتبقي", "الحالة", "العمليات"].map(c => <th key={c} style={thStyle}>{c}</th>)}
              </tr></thead>
              <tbody>
                {list.map((d, i) => (
                  <tr key={d.id} onClick={() => navigate(`/users/doctor/${d.id}`)} style={{ cursor: "pointer", borderBottom: i < list.length - 1 ? "1px solid #f4f4f8" : "none" }}
                    onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#f8f9fc")}
                    onMouseLeave={e => (e.currentTarget.style.backgroundColor = "transparent")}>
                    <td style={tdStyle}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", justifyContent: "flex-end" }}>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ fontWeight: 700, fontSize: "14px", fontFamily: S }}>{d.name}</div>
                          <div style={{ fontSize: "12px", color: "#b0b0c8", fontFamily: S }}>{d.id}</div>
                        </div>
                        <Avatar name={d.name} color="#3b82f6" />
                      </div>
                    </td>
                    <td style={{ ...tdStyle, fontSize: "13px" }}>
                      <div style={{ fontFamily: S }}>{d.spec}</div>
                      <div style={{ fontSize: "12px", color: "#9090b0", fontFamily: S }}>{d.university}</div>
                    </td>
                    <td style={tdStyle}>{d.courses}</td>
                    <td style={{ ...tdStyle, fontWeight: 600, color: "#713dad" }}>{d.students}</td>
                    <td style={tdStyle}><span style={{ color: "#f59e0b", fontWeight: 700, fontFamily: S }}>★ {d.rating}</span></td>
                    <td style={{ ...tdStyle, fontWeight: 700 }}>{d.totalDue.toLocaleString()} ر.س</td>
                    <td style={{ ...tdStyle, fontWeight: 700, color: d.remaining > 0 ? "#ef4444" : "#22c55e" }}>
                      {d.remaining > 0 ? `${d.remaining.toLocaleString()} ر.س` : "مسوّى ✓"}
                    </td>
                    <td style={tdStyle}><StatusBadge s={d.status} /></td>
                    <td style={tdStyle} onClick={e => e.stopPropagation()}>
                      <div style={{ display: "flex", gap: "5px", justifyContent: "flex-end" }}>
                        <button onClick={() => navigate(`/users/doctor/${d.id}`)} style={{ width: "30px", height: "30px", borderRadius: "8px", border: "none", backgroundColor: "#f0e8f7", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#713dad" }}>
                          <Eye size={13} strokeWidth={1.6} />
                        </button>
                        {actionBtn("تسجيل دفعة")}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    if (activeTab === "sales") {
      return (
        <div style={{ backgroundColor: "#fff", borderRadius: "20px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", overflow: "hidden" }}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", direction: "rtl" }}>
              <thead><tr style={{ backgroundColor: "#f8f9fc" }}>
                {["الموظف", "الدور", "الطلبات", "الإيرادات", "العمولة", "نسبة الهدف", "الحالة", "آخر نشاط", "العمليات"].map(c => <th key={c} style={thStyle}>{c}</th>)}
              </tr></thead>
              <tbody>
                {salesData.map((s, i) => {
                  const pct = Math.round((s.revenue / s.target) * 100);
                  return (
                    <tr key={s.id} style={{ cursor: "pointer", borderBottom: i < salesData.length - 1 ? "1px solid #f4f4f8" : "none" }}
                      onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#f8f9fc")}
                      onMouseLeave={e => (e.currentTarget.style.backgroundColor = "transparent")}>
                      <td style={tdStyle}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px", justifyContent: "flex-end" }}>
                          <div style={{ textAlign: "right" }}>
                            <div style={{ fontWeight: 700, fontSize: "14px", fontFamily: S }}>{s.name}</div>
                            <div style={{ fontSize: "12px", color: "#b0b0c8", fontFamily: S }}>{s.phone}</div>
                          </div>
                          <Avatar name={s.name} color="#22c55e" />
                        </div>
                      </td>
                      <td style={tdStyle}><span style={{ backgroundColor: "#eff6ff", color: "#3b82f6", padding: "3px 10px", borderRadius: "12px", fontFamily: S, fontSize: "12px", fontWeight: 600 }}>{s.role}</span></td>
                      <td style={{ ...tdStyle, fontWeight: 700, color: "#713dad" }}>{s.orders}</td>
                      <td style={{ ...tdStyle, fontWeight: 700 }}>{s.revenue.toLocaleString()} ر.س</td>
                      <td style={{ ...tdStyle, fontWeight: 700, color: "#22c55e" }}>{s.commission.toLocaleString()} ر.س</td>
                      <td style={{ ...tdStyle, minWidth: "120px" }}>
                        <div style={{ marginBottom: "3px", fontFamily: S, fontSize: "12px", fontWeight: 700, color: pct >= 80 ? "#22c55e" : "#f59e0b" }}>{pct}%</div>
                        <div style={{ height: "6px", borderRadius: "99px", backgroundColor: "#f0f0f6" }}>
                          <div style={{ height: "100%", width: `${Math.min(pct, 100)}%`, borderRadius: "99px", backgroundColor: pct >= 80 ? "#22c55e" : "#f59e0b" }} />
                        </div>
                      </td>
                      <td style={tdStyle}><StatusBadge s={s.status} /></td>
                      <td style={{ ...tdStyle, fontSize: "12px", color: "#9090b0" }}>{s.lastActive}</td>
                      <td style={tdStyle}>
                        <div style={{ display: "flex", gap: "5px", justifyContent: "flex-end" }}>
                          {actionBtn("عرض التفاصيل")}
                          {actionBtn(s.status === "نشط" ? "إيقاف" : "تفعيل", undefined, true)}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    if (activeTab === "admins") {
      const roleLabel: Record<string, { label: string; color: string; bg: string }> = {
        admin:           { label: "مشرف النظام",   color: "#713dad", bg: "#f0e8f7" },
        content_manager: { label: "مسؤول المحتوى", color: "#22c55e", bg: "#f0fdf4" },
        assistant:       { label: "مساعد",          color: "#6b7280", bg: "#f4f5fa" },
      };
      return (
        <div style={{ backgroundColor: "#fff", borderRadius: "20px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", overflow: "hidden" }}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", direction: "rtl" }}>
              <thead><tr style={{ backgroundColor: "#f8f9fc" }}>
                {["الأدمن", "الدور", "الصلاحية المخصصة", "الحالة", "آخر نشاط", "العمليات"].map(c => <th key={c} style={thStyle}>{c}</th>)}
              </tr></thead>
              <tbody>
                {adminsData.map((a, i) => {
                  const rl = roleLabel[a.assignedRole] || { label: a.assignedRole, color: "#7a7a9a", bg: "#f4f5fa" };
                  return (
                    <tr key={a.id} style={{ cursor: "pointer", borderBottom: i < adminsData.length - 1 ? "1px solid #f4f4f8" : "none" }}
                      onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#f8f9fc")}
                      onMouseLeave={e => (e.currentTarget.style.backgroundColor = "transparent")}>
                      <td style={tdStyle}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px", justifyContent: "flex-end" }}>
                          <div style={{ textAlign: "right" }}>
                            <div style={{ fontWeight: 700, fontSize: "14px", fontFamily: S }}>{a.name}</div>
                            <div style={{ fontSize: "12px", color: "#b0b0c8", fontFamily: S }}>{a.phone}</div>
                          </div>
                          <Avatar name={a.name} color="#713dad" />
                        </div>
                      </td>
                      <td style={tdStyle}><span style={{ backgroundColor: "#f0e8f7", color: "#713dad", padding: "3px 10px", borderRadius: "12px", fontFamily: S, fontSize: "12px", fontWeight: 600 }}>{a.role}</span></td>
                      <td style={tdStyle}><span style={{ backgroundColor: rl.bg, color: rl.color, padding: "3px 10px", borderRadius: "12px", fontFamily: S, fontSize: "12px", fontWeight: 600 }}>{rl.label}</span></td>
                      <td style={tdStyle}><StatusBadge s={a.status} /></td>
                      <td style={{ ...tdStyle, fontSize: "12px", color: "#9090b0" }}>{a.lastActive}</td>
                      <td style={tdStyle}>
                        <div style={{ display: "flex", gap: "5px", justifyContent: "flex-end" }}>
                          {actionBtn("تعديل الصلاحية")}
                          {a.assignedRole !== "admin" && actionBtn("إزالة", undefined, true)}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    if (activeTab === "permissions") return <PermissionsTab />;
    return null;
  };

  const showFilters = activeTab !== "permissions" && activeTab !== "admins";

  return (
    <div style={{ padding: "28px 28px 40px", display: "flex", flexDirection: "column", gap: "18px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <button style={{ display: "flex", alignItems: "center", gap: "7px", padding: "10px 20px", backgroundColor: "#713dad", color: "#fff", border: "none", borderRadius: "12px", fontFamily: S, fontSize: "14px", fontWeight: 600, cursor: "pointer" }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#5e2d95")}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#713dad")}
          onClick={() => setShowAddUser(true)}>
          <Plus size={16} strokeWidth={2.5} />إضافة مستخدم
        </button>
        <div style={{ textAlign: "right" }}>
          <h1 style={{ fontSize: "26px", fontWeight: 800, color: "#1a1a2e", fontFamily: S, margin: 0, lineHeight: 1.2 }}>المستخدمون</h1>
          <p style={{ fontSize: "14px", color: "#9090b0", fontFamily: S, margin: "4px 0 0 0" }}>إدارة جميع أنواع المستخدمين والصلاحيات</p>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
        {[
          { label: "الطلاب",     v: totals.students, c: "#713dad", bg: "#f0e8f7" },
          { label: "المحاضرين", v: totals.doctors,  c: "#3b82f6", bg: "#eff6ff" },
          { label: "السيلز",    v: totals.sales,    c: "#22c55e", bg: "#f0fdf4" },
          { label: "الأدمن",   v: totals.admins,   c: "#f59e0b", bg: "#fffbeb" },
        ].map(k => (
          <div key={k.label} style={{ backgroundColor: "#fff", borderRadius: "14px", padding: "14px 16px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 6px rgba(0,0,0,0.04)", display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "40px", height: "40px", borderRadius: "10px", backgroundColor: k.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <span style={{ fontFamily: S, fontSize: "18px", fontWeight: 800, color: k.c }}>{k.v}</span>
            </div>
            <span style={{ fontFamily: S, fontSize: "13px", color: "#6a6a8a", fontWeight: 500 }}>{k.label}</span>
          </div>
        ))}
      </div>

      {/* Filter bar */}
      {showFilters && (
        <div style={{ backgroundColor: "#fff", borderRadius: "14px", padding: "12px 16px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 6px rgba(0,0,0,0.04)", display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ position: "relative", flex: "1 1 200px" }}>
            <div style={{ position: "absolute", right: "11px", top: "50%", transform: "translateY(-50%)", color: "#c0c0d0", pointerEvents: "none" }}><Search size={14} strokeWidth={1.6} /></div>
            <input type="text" placeholder="بحث بالاسم أو الكود..." value={search} onChange={e => setSearch(e.target.value)}
              style={{ width: "100%", height: "38px", backgroundColor: "#f4f5fa", border: "1.5px solid transparent", borderRadius: "10px", padding: "0 34px 0 10px", fontFamily: S, fontSize: "13px", color: "#1a1a2e", outline: "none", direction: "rtl", textAlign: "right", boxSizing: "border-box" }} />
          </div>
          {activeTab === "students" && (
            <select value={filterUni} onChange={e => setFilterUni(e.target.value)} style={selStyle}>
              <option value="">جميع الجامعات</option>
              {UNI_LIST.map(u => <option key={u}>{u}</option>)}
            </select>
          )}
          <button onClick={() => { setSearch(""); setFilterUni(""); }}
            style={{ height: "38px", padding: "0 14px", border: "1.5px solid #ebebf0", borderRadius: "10px", fontFamily: S, fontSize: "13px", color: "#7a7a9a", backgroundColor: "#fff", cursor: "pointer" }}>
            مسح
          </button>
        </div>
      )}

      {/* Tabs */}
      <div style={{ backgroundColor: "#fff", borderRadius: "14px", padding: "5px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 6px rgba(0,0,0,0.04)", display: "flex", gap: "3px" }}>
        {TABS.map(tab => {
          const isA = activeTab === tab.key;
          return (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              style={{ padding: "9px 18px", borderRadius: "10px", border: "none", cursor: "pointer", fontFamily: S, fontSize: "14px", fontWeight: isA ? 600 : 400, color: isA ? "#713dad" : "#7a7a9a", backgroundColor: isA ? "#f0e8f7" : "transparent", transition: "all 0.15s", display: "flex", alignItems: "center", gap: "7px", whiteSpace: "nowrap" }}
              onMouseEnter={e => { if (!isA) e.currentTarget.style.backgroundColor = "#f8f8fc"; }}
              onMouseLeave={e => { if (!isA) e.currentTarget.style.backgroundColor = "transparent"; }}>
              <tab.icon size={15} strokeWidth={1.6} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      {renderTable()}

      {/* Add User Modal */}
      {showAddUser && <AddUserModal onClose={() => setShowAddUser(false)} />}
    </div>
  );
}

/* ─── Add User Modal ─── */
function AddUserModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", whatsapp: "", role: "", password: "", confirmPassword: "" });
  const [showPass, setShowPass] = useState(false);

  const ALL_ROLES = [
    { value: "student",         label: "طالب" },
    { value: "doctor",          label: "دكتور" },
    { value: "admin",           label: "مشرف النظام" },
    { value: "sales",           label: "سيلز" },
    { value: "content_manager", label: "مسؤول المحتوى" },
    { value: "quiz_manager",    label: "مسؤول الكويزات" },
    { value: "assistant",       label: "مساعد" },
  ];

  const inp: React.CSSProperties = { width: "100%", height: "44px", border: "1.5px solid #ebebf0", borderRadius: "12px", padding: "0 14px", fontFamily: S, fontSize: "14px", color: "#1a1a2e", outline: "none", textAlign: "right", direction: "rtl", backgroundColor: "#f8f9fc", boxSizing: "border-box" };
  const lbl: React.CSSProperties = { display: "block", fontSize: "13px", fontWeight: 600, color: "#3a3a5c", fontFamily: S, marginBottom: "7px", textAlign: "right" };

  const canSave = form.name && form.email && form.phone && form.role && form.password && form.password === form.confirmPassword;

  return (
    <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "20px" }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ backgroundColor: "#fff", borderRadius: "22px", width: "100%", maxWidth: "560px", boxShadow: "0 24px 64px rgba(0,0,0,0.18)", overflow: "hidden" }}>
        {/* Header */}
        <div style={{ padding: "22px 26px", borderBottom: "1px solid #f0f0f6", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button onClick={onClose} style={{ width: "34px", height: "34px", borderRadius: "10px", border: "1px solid #ebebf0", backgroundColor: "#f8f8fc", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#7a7a9a" }}>
            <X size={15} />
          </button>
          <div style={{ textAlign: "right" }}>
            <h2 style={{ fontFamily: S, fontSize: "18px", fontWeight: 800, color: "#1a1a2e", margin: 0 }}>إضافة مستخدم جديد</h2>
            <p style={{ fontFamily: S, fontSize: "13px", color: "#9090b0", margin: "4px 0 0" }}>أدخل بيانات المستخدم الجديد</p>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: "24px 26px", display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* Name + Role */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <div>
              <label style={lbl}>الاسم الكامل *</label>
              <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={inp} placeholder="أدخل الاسم الكامل" />
            </div>
            <div>
              <label style={lbl}>الصلاحية / الدور *</label>
              <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}
                style={{ ...inp, cursor: "pointer", appearance: "none", color: form.role ? "#1a1a2e" : "#9090b0" }}>
                <option value="">اختر الدور</option>
                {ALL_ROLES.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
              </select>
            </div>
          </div>

          {/* Email */}
          <div>
            <label style={lbl}>البريد الإلكتروني *</label>
            <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={inp} placeholder="example@sigma.edu" />
          </div>

          {/* Phone + WhatsApp */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <div>
              <label style={lbl}>رقم الهاتف *</label>
              <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} style={inp} placeholder="01xxxxxxxxx" />
            </div>
            <div>
              <label style={lbl}>رقم الواتساب</label>
              <input value={form.whatsapp} onChange={e => setForm({ ...form, whatsapp: e.target.value })} style={inp} placeholder="01xxxxxxxxx" />
            </div>
          </div>

          {/* Password */}
          <div>
            <label style={lbl}>كلمة المرور *</label>
            <div style={{ position: "relative" }}>
              <input type={showPass ? "text" : "password"} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} style={inp} placeholder="••••••••" />
              <button onClick={() => setShowPass(!showPass)}
                style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#9090b0", fontSize: "12px", fontFamily: S }}>
                {showPass ? "إخفاء" : "إظهار"}
              </button>
            </div>
          </div>
          <div>
            <label style={lbl}>تأكيد كلمة المرور *</label>
            <input type={showPass ? "text" : "password"} value={form.confirmPassword} onChange={e => setForm({ ...form, confirmPassword: e.target.value })}
              style={{ ...inp, borderColor: form.confirmPassword && form.confirmPassword !== form.password ? "#ef4444" : "#ebebf0" }}
              placeholder="••••••••" />
            {form.confirmPassword && form.confirmPassword !== form.password && (
              <span style={{ fontSize: "12px", color: "#ef4444", fontFamily: S, marginTop: "4px", display: "block", textAlign: "right" }}>كلمتا المرور غير متطابقتين</span>
            )}
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding: "16px 26px", borderTop: "1px solid #f0f0f6", display: "flex", gap: "10px" }}>
          <button onClick={onClose} style={{ flex: 1, height: "46px", border: "1.5px solid #ebebf0", borderRadius: "12px", backgroundColor: "#fff", fontFamily: S, fontSize: "14px", fontWeight: 600, color: "#7a7a9a", cursor: "pointer" }}>إلغاء</button>
          <button onClick={onClose} disabled={!canSave}
            style={{ flex: 2, height: "46px", border: "none", borderRadius: "12px", backgroundColor: canSave ? "#713dad" : "#e0d0f0", fontFamily: S, fontSize: "14px", fontWeight: 700, color: "#fff", cursor: canSave ? "pointer" : "default", transition: "background-color 0.15s" }}
            onMouseEnter={e => { if (canSave) e.currentTarget.style.backgroundColor = "#5e2d95"; }}
            onMouseLeave={e => { if (canSave) e.currentTarget.style.backgroundColor = "#713dad"; }}>
            إضافة المستخدم
          </button>
        </div>
      </div>
    </div>
  );
}