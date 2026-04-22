import { useState } from "react";
import type { ElementType, CSSProperties } from "react";
import { useParams, useNavigate } from "react-router";
import { studentsData } from "./UsersPage";
import {
  ChevronRight, Edit3, Bell, MessageSquare, UserX, UserCheck,
  Plus, Minus, Phone, Mail, Calendar, MapPin, Star,
  ShoppingBag, CreditCard, Award, TrendingUp, X, Save,
} from "lucide-react";

const S = "'Cairo', sans-serif";

/* ─── Mock per-student data ─── */
const studentOrders = [
  { id: "ORD-10234", product: "كورس الفيزياء العامة",     amount: "700",   status: "مكتملة",        date: "20/04/2026" },
  { id: "ORD-10219", product: "باكدج الرياضيات الشامل",   amount: "950",   status: "مكتملة",        date: "15/03/2026" },
  { id: "ORD-10201", product: "ملزمة الفيزياء",            amount: "150",   status: "مكتملة",        date: "01/03/2026" },
  { id: "ORD-10188", product: "كورس الكيمياء العضوية",     amount: "600",   status: "معلقة",         date: "10/02/2026" },
  { id: "ORD-10170", product: "بنك أسئلة الفيزياء",       amount: "300",   status: "قسط جارٍ",      date: "01/02/2026" },
];

const studentTransactions = [
  { id: "TXN-001", type: "دفع",          amount: "700", method: "فودافون كاش",  date: "20/04/2026", sign: "-" },
  { id: "TXN-002", type: "شحن محفظة",   amount: "200", method: "تحويل بنكي",   date: "18/04/2026", sign: "+" },
  { id: "TXN-003", type: "دفع",          amount: "950", method: "فيزا",         date: "15/03/2026", sign: "-" },
  { id: "TXN-004", type: "استرداد",      amount: "100", method: "محفظة",        date: "10/03/2026", sign: "+" },
  { id: "TXN-005", type: "دفع",          amount: "150", method: "كاش",          date: "01/03/2026", sign: "-" },
];

const pointsHistory = [
  { id: "PNT-001", desc: "إتمام طلب ORD-10234",        points: "+50",  balance: 1250, date: "20/04/2026", type: "add" },
  { id: "PNT-002", desc: "استخدام نقاط على خصم",       points: "-100", balance: 1200, date: "15/03/2026", type: "sub" },
  { id: "PNT-003", desc: "إتمام طلب ORD-10219",        points: "+80",  balance: 1300, date: "15/03/2026", type: "add" },
  { id: "PNT-004", desc: "مكافأة تسجيل مادة جديدة",   points: "+30",  balance: 1220, date: "10/03/2026", type: "add" },
  { id: "PNT-005", desc: "إتمام كويز بنتيجة ممتازة",   points: "+20",  balance: 1190, date: "05/03/2026", type: "add" },
];

/* ─── Helpers ─── */
function StatusBadge({ s }: { s: string }) {
  const m: Record<string, { bg: string; c: string }> = {
    "نشط":        { bg: "#f0fdf4", c: "#22c55e" }, "موقوف":  { bg: "#fef2f2", c: "#ef4444" },
    "مكتملة":     { bg: "#f0fdf4", c: "#22c55e" }, "معلقة":  { bg: "#fff7ed", c: "#f97316" },
    "قسط جارٍ":   { bg: "#eff6ff", c: "#3b82f6" },
  };
  const st = m[s] || { bg: "#f4f5fa", c: "#7a7a9a" };
  return <span style={{ padding: "3px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 700, fontFamily: S, backgroundColor: st.bg, color: st.c, whiteSpace: "nowrap" }}>{s}</span>;
}

function SectionCard({ title, icon: Icon, accent = "#713dad", children }: { title: string; icon: ElementType; accent?: string; children: React.ReactNode }) {
  return (
    <div style={{ backgroundColor: "#fff", borderRadius: "18px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", overflow: "hidden" }}>
      <div style={{ padding: "14px 20px", borderBottom: "1.5px solid #f4f4f8", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "10px" }}>
        <span style={{ fontSize: "15px", fontWeight: 700, color: "#1a1a2e", fontFamily: S }}>{title}</span>
        <div style={{ width: "34px", height: "34px", borderRadius: "10px", backgroundColor: `${accent}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon size={17} strokeWidth={1.6} color={accent} />
        </div>
      </div>
      <div style={{ padding: "16px 20px" }}>{children}</div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #f4f5fa" }}>
      <span style={{ fontSize: "14px", color: "#1a1a2e", fontFamily: S, fontWeight: 500 }}>{value}</span>
      <span style={{ fontSize: "13px", color: "#9090b0", fontFamily: S }}>{label}</span>
    </div>
  );
}

function LevelBadge({ level }: { level: string }) {
  const m: Record<string, { bg: string; c: string }> = {
    "بلاتيني": { bg: "#f0f9ff", c: "#0ea5e9" }, "ذهبي": { bg: "#fffbeb", c: "#f59e0b" },
    "فضي":     { bg: "#f4f5fa", c: "#7a7a9a" }, "برونزي": { bg: "#fff7ed", c: "#f97316" },
  };
  const st = m[level] || { bg: "#f4f5fa", c: "#7a7a9a" };
  return <span style={{ padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: 700, fontFamily: S, backgroundColor: st.bg, color: st.c, display: "flex", alignItems: "center", gap: "4px", width: "fit-content" }}>
    <Star size={10} fill="currentColor" />{level}
  </span>;
}

/* ─── Points Modal ─── */
function PointsModal({ type, onClose }: { type: "add" | "sub"; onClose: () => void }) {
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const isAdd = type === "add";
  const color = isAdd ? "#22c55e" : "#ef4444";
  const bg = isAdd ? "#f0fdf4" : "#fef2f2";

  return (
    <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ backgroundColor: "#fff", borderRadius: "22px", width: "420px", boxShadow: "0 24px 64px rgba(0,0,0,0.18)", overflow: "hidden" }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid #f0f0f6", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button onClick={onClose} style={{ width: "32px", height: "32px", borderRadius: "9px", border: "1px solid #ebebf0", backgroundColor: "#f8f8fc", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#7a7a9a" }}><X size={14} /></button>
          <span style={{ fontFamily: S, fontSize: "17px", fontWeight: 800, color: "#1a1a2e" }}>{isAdd ? "إضافة نقاط" : "خصم نقاط"}</span>
        </div>
        <div style={{ padding: "22px 24px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ backgroundColor: bg, borderRadius: "12px", padding: "14px 16px", textAlign: "right" }}>
            <div style={{ fontFamily: S, fontSize: "13px", color, fontWeight: 600 }}>الرصيد الحالي: 1,250 نقطة</div>
          </div>
          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#3a3a5c", fontFamily: S, marginBottom: "7px", textAlign: "right" }}>عدد النقاط</label>
            <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0"
              style={{ width: "100%", height: "44px", border: `2px solid ${color}40`, borderRadius: "12px", padding: "0 14px", fontFamily: S, fontSize: "16px", fontWeight: 700, color, outline: "none", textAlign: "right", direction: "rtl", backgroundColor: bg, boxSizing: "border-box" }} />
          </div>
          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#3a3a5c", fontFamily: S, marginBottom: "7px", textAlign: "right" }}>السبب</label>
            <input value={reason} onChange={e => setReason(e.target.value)} placeholder="سبب الإضافة أو الخصم..."
              style={{ width: "100%", height: "44px", border: "1.5px solid #ebebf0", borderRadius: "12px", padding: "0 14px", fontFamily: S, fontSize: "14px", color: "#1a1a2e", outline: "none", direction: "rtl", textAlign: "right", backgroundColor: "#f8f9fc", boxSizing: "border-box" }} />
          </div>
          <div style={{ display: "flex", gap: "8px", marginTop: "4px" }}>
            <button onClick={onClose} style={{ flex: 1, height: "46px", border: "1.5px solid #ebebf0", borderRadius: "12px", backgroundColor: "#fff", fontFamily: S, fontSize: "14px", fontWeight: 600, color: "#7a7a9a", cursor: "pointer" }}>إلغاء</button>
            <button onClick={onClose} style={{ flex: 2, height: "46px", border: "none", borderRadius: "12px", backgroundColor: color, fontFamily: S, fontSize: "14px", fontWeight: 700, color: "#fff", cursor: "pointer" }}>
              {isAdd ? "إضافة النقاط" : "خصم النقاط"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Edit Profile Modal ─── */
function EditModal({ student, onClose }: { student: ReturnType<typeof studentsData[0]["name"]["toString"]> | any; onClose: () => void }) {
  const fieldStyle: React.CSSProperties = { width: "100%", height: "42px", border: "1.5px solid #ebebf0", borderRadius: "11px", padding: "0 12px", fontFamily: S, fontSize: "14px", color: "#1a1a2e", outline: "none", direction: "rtl", textAlign: "right", backgroundColor: "#f8f9fc", boxSizing: "border-box" };
  const labelStyle: React.CSSProperties = { display: "block", fontSize: "13px", fontWeight: 600, color: "#3a3a5c", fontFamily: S, marginBottom: "6px", textAlign: "right" };
  return (
    <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "20px" }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ backgroundColor: "#fff", borderRadius: "22px", width: "100%", maxWidth: "560px", boxShadow: "0 24px 64px rgba(0,0,0,0.18)", overflow: "hidden" }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid #f0f0f6", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button onClick={onClose} style={{ width: "32px", height: "32px", borderRadius: "9px", border: "1px solid #ebebf0", backgroundColor: "#f8f8fc", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#7a7a9a" }}><X size={14} /></button>
          <span style={{ fontFamily: S, fontSize: "17px", fontWeight: 800, color: "#1a1a2e" }}>تعديل بيانات الطالب</span>
        </div>
        <div style={{ padding: "22px 24px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div><label style={labelStyle}>الاسم الكامل</label><input defaultValue={student.name} style={fieldStyle} /></div>
            <div><label style={labelStyle}>رقم الهاتف</label><input defaultValue={student.phone} style={fieldStyle} /></div>
            <div><label style={labelStyle}>البريد الإلكتروني</label><input defaultValue={student.email} style={fieldStyle} /></div>
            <div><label style={labelStyle}>السنة الدراسية</label>
              <select defaultValue={student.year} style={{ ...fieldStyle, cursor: "pointer", appearance: "none" }}>
                {["سنة 1","سنة 2","سنة 3","سنة 4","سنة 5","سنة 6"].map(y => <option key={y}>{y}</option>)}
              </select>
            </div>
            <div><label style={labelStyle}>الجامعة</label><input defaultValue={student.university} style={fieldStyle} /></div>
            <div><label style={labelStyle}>الكلية</label><input defaultValue={student.faculty} style={fieldStyle} /></div>
          </div>
          <div><label style={labelStyle}>التخصص</label><input defaultValue={student.spec} style={fieldStyle} /></div>
          <div style={{ display: "flex", gap: "8px", marginTop: "4px" }}>
            <button onClick={onClose} style={{ flex: 1, height: "46px", border: "1.5px solid #ebebf0", borderRadius: "12px", backgroundColor: "#fff", fontFamily: S, fontSize: "14px", fontWeight: 600, color: "#7a7a9a", cursor: "pointer" }}>إلغاء</button>
            <button onClick={onClose} style={{ flex: 2, height: "46px", border: "none", borderRadius: "12px", backgroundColor: "#713dad", fontFamily: S, fontSize: "14px", fontWeight: 700, color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "7px" }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#5e2d95")}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#713dad")}>
              <Save size={14} strokeWidth={2} />حفظ التعديلات
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Component ─── */
export function StudentProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const student = studentsData.find(s => s.id === id) || studentsData[0];

  const [showEdit, setShowEdit] = useState(false);
  const [pointsModal, setPointsModal] = useState<"add" | "sub" | null>(null);
  const [isActive, setIsActive] = useState(student.status === "نشط");

  const nextLevelPoints = { "بلاتيني": 3000, "ذهبي": 2000, "فضي": 1000, "برونزي": 500 }[student.pointsLevel] || 2000;
  const progressPct = Math.min(Math.round((student.points / nextLevelPoints) * 100), 100);

  const ActionBtn = ({ label, icon: Icon, color, bg, solid, onClick }: { label: string; icon: ElementType; color: string; bg: string; solid?: boolean; onClick?: () => void }) => (
    <button onClick={onClick} style={{ display: "flex", alignItems: "center", gap: "6px", padding: "9px 16px", backgroundColor: solid ? color : bg, color: solid ? "#fff" : color, border: `1.5px solid ${color}28`, borderRadius: "11px", fontFamily: S, fontSize: "13px", fontWeight: 600, cursor: "pointer", transition: "all 0.15s" }}
      onMouseEnter={e => { e.currentTarget.style.backgroundColor = color; e.currentTarget.style.color = "#fff"; }}
      onMouseLeave={e => { e.currentTarget.style.backgroundColor = solid ? color : bg; e.currentTarget.style.color = solid ? "#fff" : color; }}>
      <Icon size={14} strokeWidth={2} />{label}
    </button>
  );

  const thSt: CSSProperties = { padding: "11px 14px", textAlign: "right", fontSize: "12px", fontWeight: 600, color: "#8a8aa8", borderBottom: "1.5px solid #f0f0f6", whiteSpace: "nowrap", fontFamily: S };
  const tdSt: CSSProperties = { padding: "11px 14px", textAlign: "right", fontSize: "13px", color: "#1a1a2e", fontFamily: S, borderBottom: "1px solid #f4f4f8" };

  return (
    <div style={{ padding: "24px 28px 40px", display: "flex", flexDirection: "column", gap: "18px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
        <div style={{ display: "flex", gap: "7px", flexWrap: "wrap" }}>
          <ActionBtn label="تعديل البيانات"   icon={Edit3}         color="#713dad" bg="#f0e8f7" onClick={() => setShowEdit(true)} />
          <ActionBtn label="إضافة نقاط"       icon={Plus}          color="#22c55e" bg="#f0fdf4" onClick={() => setPointsModal("add")} />
          <ActionBtn label="خصم نقاط"         icon={Minus}         color="#f97316" bg="#fff7ed" onClick={() => setPointsModal("sub")} />
          <ActionBtn label="إرسال إشعار"       icon={Bell}          color="#f59e0b" bg="#fffbeb" />
          <ActionBtn label="إرسال رسالة"       icon={MessageSquare} color="#3b82f6" bg="#eff6ff" onClick={() => navigate("/chat")} />
          <ActionBtn label={isActive ? "إيقاف الحساب" : "تفعيل الحساب"} icon={isActive ? UserX : UserCheck}
            color={isActive ? "#ef4444" : "#22c55e"} bg={isActive ? "#fef2f2" : "#f0fdf4"}
            onClick={() => setIsActive(!isActive)} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ fontSize: "15px", fontWeight: 700, color: "#1a1a2e", fontFamily: S }}>{student.name}</span>
          <ChevronRight size={13} color="#c0c0d0" />
          <button onClick={() => navigate("/users")} style={{ fontSize: "14px", color: "#713dad", fontFamily: S, fontWeight: 600, background: "none", border: "none", cursor: "pointer", padding: 0 }}>المستخدمون</button>
        </div>
      </div>

      {/* Identity bar */}
      <div style={{ backgroundColor: "#fff", borderRadius: "18px", padding: "18px 22px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", display: "flex", alignItems: "center", gap: "18px" }}>
        {/* Avatar */}
        <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "linear-gradient(135deg, #713dad, #9b59d3)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: S, fontSize: "26px", fontWeight: 800, color: "#fff", flexShrink: 0 }}>
          {student.name[0]}
        </div>
        <div style={{ flex: 1, textAlign: "right" }}>
          <div style={{ fontFamily: S, fontSize: "20px", fontWeight: 800, color: "#1a1a2e" }}>{student.name}</div>
          <div style={{ fontFamily: S, fontSize: "13px", color: "#9090b0", marginTop: "3px" }}>
            {student.university} — {student.faculty} — {student.spec} — {student.year}
          </div>
        </div>
        {/* Quick stats */}
        <div style={{ display: "flex", gap: "20px", borderRight: "1.5px solid #f0f0f6", paddingRight: "20px" }}>
          {[
            { label: "الطلبات",     v: student.orders,        c: "#713dad" },
            { label: "الإنفاق",     v: `${student.totalSpent} ر.س`, c: "#1a1a2e" },
            { label: "الحالة",      v: <span style={{ padding: "3px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 700, fontFamily: S, backgroundColor: isActive ? "#f0fdf4" : "#fef2f2", color: isActive ? "#22c55e" : "#ef4444" }}>{isActive ? "نشط" : "موقوف"}</span>, c: "#1a1a2e" },
          ].map(q => (
            <div key={q.label} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: S, fontSize: "18px", fontWeight: 800, color: q.c, lineHeight: 1 }}>{q.v}</div>
              <div style={{ fontFamily: S, fontSize: "12px", color: "#9090b0", marginTop: "3px" }}>{q.label}</div>
            </div>
          ))}
        </div>
        <div style={{ fontFamily: S, fontSize: "12px", color: "#b0b0c8", paddingRight: "20px", borderRight: "1.5px solid #f0f0f6", textAlign: "right" }}>
          <div>تاريخ الانضمام</div>
          <div style={{ fontWeight: 600, color: "#6a6a8a", marginTop: "2px" }}>{student.joinDate}</div>
          <div style={{ marginTop: "8px" }}>آخر نشاط</div>
          <div style={{ fontWeight: 600, color: "#6a6a8a", marginTop: "2px" }}>{student.lastActive}</div>
        </div>
      </div>

      {/* Two-column layout */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "16px", alignItems: "start" }}>

        {/* Right column — main data */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

          {/* Basic info */}
          <SectionCard title="البيانات الأساسية" icon={Edit3} accent="#713dad">
            <InfoRow label="الاسم الكامل" value={<span style={{ fontWeight: 700 }}>{student.name}</span>} />
            <InfoRow label="رقم الهاتف" value={<span style={{ display: "flex", alignItems: "center", gap: "5px", fontFamily: S }}><Phone size={12} color="#9090b0" />{student.phone}</span>} />
            <InfoRow label="البريد الإلكتروني" value={<span style={{ display: "flex", alignItems: "center", gap: "5px", fontFamily: S }}><Mail size={12} color="#9090b0" />{student.email}</span>} />
            <InfoRow label="تاريخ الانضمام" value={<span style={{ display: "flex", alignItems: "center", gap: "5px", fontFamily: S }}><Calendar size={12} color="#9090b0" />{student.joinDate}</span>} />
          </SectionCard>

          {/* Academic info */}
          <SectionCard title="البيانات الأكاديمية" icon={MapPin} accent="#3b82f6">
            <InfoRow label="الجامعة"    value={student.university} />
            <InfoRow label="الكلية"     value={student.faculty} />
            <InfoRow label="التخصص"    value={student.spec} />
            <InfoRow label="السنة"     value={<span style={{ backgroundColor: "#f0e8f7", color: "#713dad", padding: "2px 10px", borderRadius: "10px", fontFamily: S, fontSize: "13px", fontWeight: 600 }}>{student.year}</span>} />
          </SectionCard>

          {/* Previous orders */}
          <SectionCard title="الطلبات السابقة" icon={ShoppingBag} accent="#22c55e">
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", direction: "rtl" }}>
                <thead><tr style={{ backgroundColor: "#f8f9fc" }}>
                  {["رقم الطلب", "المنتج", "المبلغ", "الحالة", "التاريخ"].map(c => <th key={c} style={thSt}>{c}</th>)}
                </tr></thead>
                <tbody>
                  {studentOrders.map((o, i) => {
                    const stMap: Record<string, { bg: string; c: string }> = { "مكتملة": { bg: "#f0fdf4", c: "#22c55e" }, "معلقة": { bg: "#fff7ed", c: "#f97316" }, "قسط جارٍ": { bg: "#eff6ff", c: "#3b82f6" } };
                    const st2 = stMap[o.status] || { bg: "#f4f5fa", c: "#7a7a9a" };
                    return (
                      <tr key={o.id} style={{ borderBottom: i < studentOrders.length - 1 ? "1px solid #f4f4f8" : "none", cursor: "pointer" }}
                        onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#f8f9fc")}
                        onMouseLeave={e => (e.currentTarget.style.backgroundColor = "transparent")}>
                        <td style={{ ...tdSt, color: "#713dad", fontWeight: 700, fontSize: "12px" }}>{o.id}</td>
                        <td style={{ ...tdSt, fontWeight: 600 }}>{o.product}</td>
                        <td style={{ ...tdSt, fontWeight: 700 }}>{o.amount} ر.س</td>
                        <td style={tdSt}><span style={{ padding: "3px 9px", borderRadius: "12px", fontSize: "11px", fontWeight: 700, fontFamily: S, backgroundColor: st2.bg, color: st2.c }}>{o.status}</span></td>
                        <td style={{ ...tdSt, color: "#9090b0", fontSize: "12px" }}>{o.date}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div style={{ marginTop: "10px", textAlign: "left" }}>
              <button style={{ fontFamily: S, fontSize: "13px", color: "#713dad", fontWeight: 600, background: "none", border: "none", cursor: "pointer" }}>عرض جميع الطلبات ←</button>
            </div>
          </SectionCard>

          {/* Transactions */}
          <SectionCard title="المعاملات المالية" icon={CreditCard} accent="#f59e0b">
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", direction: "rtl" }}>
                <thead><tr style={{ backgroundColor: "#f8f9fc" }}>
                  {["الكود", "النوع", "المبلغ", "الطريقة", "التاريخ"].map(c => <th key={c} style={thSt}>{c}</th>)}
                </tr></thead>
                <tbody>
                  {studentTransactions.map((t, i) => (
                    <tr key={t.id} style={{ borderBottom: i < studentTransactions.length - 1 ? "1px solid #f4f4f8" : "none" }}>
                      <td style={{ ...tdSt, color: "#713dad", fontWeight: 700, fontSize: "12px" }}>{t.id}</td>
                      <td style={{ ...tdSt, fontWeight: 600 }}>{t.type}</td>
                      <td style={{ ...tdSt, fontWeight: 700, color: t.sign === "+" ? "#22c55e" : "#ef4444" }}>
                        {t.sign}{t.amount} ر.س
                      </td>
                      <td style={{ ...tdSt, fontSize: "12px", color: "#6a6a8a" }}>{t.method}</td>
                      <td style={{ ...tdSt, fontSize: "12px", color: "#9090b0" }}>{t.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>

          {/* Points history */}
          <SectionCard title="سجل النقاط" icon={Award} accent="#8b5cf6">
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", direction: "rtl" }}>
                <thead><tr style={{ backgroundColor: "#f8f9fc" }}>
                  {["الوصف", "النقاط", "الرصيد التراكمي", "التاريخ"].map(c => <th key={c} style={thSt}>{c}</th>)}
                </tr></thead>
                <tbody>
                  {pointsHistory.map((p, i) => (
                    <tr key={p.id} style={{ borderBottom: i < pointsHistory.length - 1 ? "1px solid #f4f4f8" : "none" }}>
                      <td style={{ ...tdSt, fontWeight: 500 }}>{p.desc}</td>
                      <td style={{ ...tdSt, fontWeight: 700, color: p.type === "add" ? "#22c55e" : "#ef4444" }}>{p.points} نقطة</td>
                      <td style={{ ...tdSt, fontWeight: 600, color: "#713dad" }}>{p.balance.toLocaleString()}</td>
                      <td style={{ ...tdSt, fontSize: "12px", color: "#9090b0" }}>{p.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>
        </div>

        {/* Left column — wallet, points, stats */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", position: "sticky", top: "24px" }}>

          {/* Wallet */}
          <div style={{ backgroundColor: "#fff", borderRadius: "18px", border: "1.5px solid #f0f0f6", boxShadow: "0 4px 16px rgba(113,61,173,0.08)", overflow: "hidden" }}>
            <div style={{ background: "linear-gradient(135deg, #713dad, #9b59d3)", padding: "20px 20px 16px", textAlign: "right" }}>
              <div style={{ fontFamily: S, fontSize: "12px", color: "rgba(255,255,255,0.7)", marginBottom: "6px" }}>رصيد المحفظة</div>
              <div style={{ fontFamily: S, fontSize: "32px", fontWeight: 900, color: "#fff", lineHeight: 1 }}>
                {student.walletBalance}
                <span style={{ fontSize: "16px", fontWeight: 600, marginRight: "5px" }}>ر.س</span>
              </div>
              <div style={{ fontFamily: S, fontSize: "12px", color: "rgba(255,255,255,0.6)", marginTop: "4px" }}>تم التحديث: {student.lastActive}</div>
            </div>
            <div style={{ padding: "14px 16px", display: "flex", gap: "8px" }}>
              <button style={{ flex: 1, padding: "9px", borderRadius: "10px", border: "none", backgroundColor: "#f0e8f7", color: "#713dad", fontFamily: S, fontSize: "13px", fontWeight: 700, cursor: "pointer" }}>
                + إضافة رصيد
              </button>
              <button style={{ flex: 1, padding: "9px", borderRadius: "10px", border: "1.5px solid #ebebf0", backgroundColor: "#fff", color: "#7a7a9a", fontFamily: S, fontSize: "13px", fontWeight: 600, cursor: "pointer" }}>
                خصم رصيد
              </button>
            </div>
          </div>

          {/* Points */}
          <div style={{ backgroundColor: "#fff", borderRadius: "18px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1.5px solid #f4f4f8", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <LevelBadge level={student.pointsLevel} />
              <span style={{ fontFamily: S, fontSize: "15px", fontWeight: 700, color: "#1a1a2e" }}>نقاط المكافآت</span>
            </div>
            <div style={{ padding: "16px 20px" }}>
              <div style={{ textAlign: "right", marginBottom: "12px" }}>
                <div style={{ fontFamily: S, fontSize: "28px", fontWeight: 900, color: "#f59e0b", lineHeight: 1 }}>{student.points.toLocaleString()}</div>
                <div style={{ fontFamily: S, fontSize: "12px", color: "#9090b0", marginTop: "3px" }}>نقطة متاحة</div>
              </div>
              {/* Progress to next level */}
              <div style={{ marginBottom: "6px", display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontFamily: S, fontSize: "12px", color: "#9090b0" }}>{nextLevelPoints.toLocaleString()} للمستوى التالي</span>
                <span style={{ fontFamily: S, fontSize: "12px", fontWeight: 600, color: "#f59e0b" }}>{progressPct}%</span>
              </div>
              <div style={{ height: "8px", borderRadius: "99px", backgroundColor: "#f0f0f6" }}>
                <div style={{ height: "100%", width: `${progressPct}%`, borderRadius: "99px", background: "linear-gradient(90deg, #f59e0b, #fbbf24)", transition: "width 0.5s" }} />
              </div>
              <div style={{ display: "flex", gap: "8px", marginTop: "14px" }}>
                <button onClick={() => setPointsModal("add")} style={{ flex: 1, padding: "8px", borderRadius: "10px", border: "none", backgroundColor: "#f0fdf4", color: "#22c55e", fontFamily: S, fontSize: "12px", fontWeight: 700, cursor: "pointer" }}>+ إضافة</button>
                <button onClick={() => setPointsModal("sub")} style={{ flex: 1, padding: "8px", borderRadius: "10px", border: "none", backgroundColor: "#fef2f2", color: "#ef4444", fontFamily: S, fontSize: "12px", fontWeight: 700, cursor: "pointer" }}>− خصم</button>
              </div>
            </div>
          </div>

          {/* Performance stats */}
          <SectionCard title="الإحصائيات" icon={TrendingUp} accent="#22c55e">
            {[
              { label: "إجمالي الإنفاق",     v: `${student.totalSpent} ر.س`, c: "#713dad" },
              { label: "عدد الطلبات",         v: student.orders,              c: "#3b82f6" },
              { label: "متوسط قيمة الطلب",   v: `${Math.round(Number(student.totalSpent.replace(/,/g,"")) / student.orders)} ر.س`, c: "#22c55e" },
              { label: "نقاط المكافآت",       v: student.points.toLocaleString(), c: "#f59e0b" },
            ].map(stat => (
              <div key={stat.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #f4f5fa" }}>
                <span style={{ fontFamily: S, fontSize: "15px", fontWeight: 800, color: stat.c }}>{stat.v}</span>
                <span style={{ fontFamily: S, fontSize: "13px", color: "#9090b0" }}>{stat.label}</span>
              </div>
            ))}
          </SectionCard>

          {/* Quick actions */}
          <div style={{ backgroundColor: "#fff", borderRadius: "18px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", padding: "16px 20px" }}>
            <div style={{ fontFamily: S, fontSize: "15px", fontWeight: 700, color: "#1a1a2e", textAlign: "right", marginBottom: "12px" }}>إجراءات سريعة</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {[
                { label: "عرض جميع الطلبات",   icon: ShoppingBag,  color: "#713dad", bg: "#f0e8f7" },
                { label: "إرسال إشعار",         icon: Bell,         color: "#f59e0b", bg: "#fffbeb" },
                { label: "فتح المحادثة",        icon: MessageSquare,color: "#3b82f6", bg: "#eff6ff" },
              ].map(a => (
                <button key={a.label} onClick={() => a.label.includes("محادثة") && navigate("/chat")}
                  style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", borderRadius: "11px", border: "1.5px solid #f0f0f6", backgroundColor: "#fff", cursor: "pointer", transition: "all 0.15s" }}
                  onMouseEnter={e => { e.currentTarget.style.backgroundColor = a.bg; e.currentTarget.style.borderColor = `${a.color}30`; }}
                  onMouseLeave={e => { e.currentTarget.style.backgroundColor = "#fff"; e.currentTarget.style.borderColor = "#f0f0f6"; }}>
                  <div style={{ width: "30px", height: "30px", borderRadius: "8px", backgroundColor: a.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <a.icon size={14} color={a.color} strokeWidth={1.8} />
                  </div>
                  <span style={{ fontFamily: S, fontSize: "13px", fontWeight: 600, color: "#3a3a5c" }}>{a.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showEdit && <EditModal student={student} onClose={() => setShowEdit(false)} />}
      {pointsModal && <PointsModal type={pointsModal} onClose={() => setPointsModal(null)} />}
    </div>
  );
}