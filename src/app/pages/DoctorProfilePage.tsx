import { useState } from "react";
import type { ElementType } from "react";
import { useParams, useNavigate } from "react-router";
import { doctorsData } from "./UsersPage";
import { ChevronRight, Edit3, Bell, UserX, UserCheck, Plus, BookOpen, DollarSign, Star, TrendingUp, Users, BarChart2, X, Save, CheckCircle, Phone, Mail, Percent } from "lucide-react";

const S = "'Cairo', sans-serif";

/* ─── Mock data per doctor ─── */
const doctorSubjects = [
  { id: "SUB-001", name: "الفيزياء العامة 1",   university: "جامعة القاهرة", year: "سنة 1 و 2", students: 120, status: "نشط" },
  { id: "SUB-002", name: "الفيزياء الحديثة",    university: "جامعة القاهرة", year: "سنة 3",      students: 58,  status: "نشط" },
  { id: "SUB-003", name: "ميكانيكا الكم",        university: "جامعة عين شمس", year: "سنة 4",      students: 40,  status: "نشط" },
];

const doctorCourses = [
  { id: "CRS-001", name: "محاضرات الفيزياء العامة",  subject: "الفيزياء العامة 1", price: 450,  students: 120, completion: "78%", rating: "4.9" },
  { id: "CRS-002", name: "تمارين وحلول الفيزياء",    subject: "الفيزياء العامة 1", price: 250,  students: 98,  completion: "85%", rating: "4.8" },
  { id: "CRS-003", name: "الفيزياء الحديثة — نظري", subject: "الفيزياء الحديثة",  price: 380,  students: 58,  completion: "72%", rating: "4.7" },
  { id: "CRS-004", name: "ميكانيكا الكم — مقدمة",   subject: "ميكانيكا الكم",     price: 520,  students: 40,  completion: "68%", rating: "4.6" },
];

const paymentHistory = [
  { id: "PAY-D001", amount: 10000, date: "01/04/2026", method: "تحويل بنكي", notes: "دفعة الربع الأول", status: "مكتمل" },
  { id: "PAY-D002", amount: 8000,  date: "01/03/2026", method: "تحويل بنكي", notes: "دفعة فبراير",       status: "مكتمل" },
  { id: "PAY-D003", amount: 7000,  date: "01/02/2026", method: "كاش",        notes: "دفعة يناير",        status: "مكتمل" },
  { id: "PAY-D004", amount: 5000,  date: "01/01/2026", method: "تحويل بنكي", notes: "بداية العقد",       status: "مكتمل" },
];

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

function PaymentModal({ onClose }: { onClose: () => void }) {
  const fieldStyle: React.CSSProperties = { width: "100%", height: "42px", border: "1.5px solid #ebebf0", borderRadius: "11px", padding: "0 12px", fontFamily: S, fontSize: "14px", color: "#1a1a2e", outline: "none", direction: "rtl", textAlign: "right", backgroundColor: "#f8f9fc", boxSizing: "border-box" };
  return (
    <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ backgroundColor: "#fff", borderRadius: "22px", width: "460px", boxShadow: "0 24px 64px rgba(0,0,0,0.18)", overflow: "hidden" }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid #f0f0f6", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button onClick={onClose} style={{ width: "32px", height: "32px", borderRadius: "9px", border: "1px solid #ebebf0", backgroundColor: "#f8f8fc", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#7a7a9a" }}><X size={14} /></button>
          <span style={{ fontFamily: S, fontSize: "17px", fontWeight: 800, color: "#1a1a2e" }}>تسجيل دفعة للمحاضر</span>
        </div>
        <div style={{ padding: "22px 24px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ backgroundColor: "#eff6ff", borderRadius: "12px", padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: S, fontSize: "16px", fontWeight: 800, color: "#ef4444" }}>2,400 ر.س</span>
            <span style={{ fontFamily: S, fontSize: "13px", color: "#6a6a8a" }}>المتبقي المستحق</span>
          </div>
          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#3a3a5c", fontFamily: S, marginBottom: "6px", textAlign: "right" }}>المبلغ</label>
            <input type="number" placeholder="0.00" style={fieldStyle} />
          </div>
          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#3a3a5c", fontFamily: S, marginBottom: "6px", textAlign: "right" }}>طريقة الدفع</label>
            <select style={{ ...fieldStyle, cursor: "pointer", appearance: "none" }}>
              <option>تحويل بنكي</option>
              <option>كاش</option>
              <option>فودافون كاش</option>
            </select>
          </div>
          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#3a3a5c", fontFamily: S, marginBottom: "6px", textAlign: "right" }}>ملاحظات</label>
            <input placeholder="وصف الدفعة..." style={fieldStyle} />
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <button onClick={onClose} style={{ flex: 1, height: "46px", border: "1.5px solid #ebebf0", borderRadius: "12px", backgroundColor: "#fff", fontFamily: S, fontSize: "14px", fontWeight: 600, color: "#7a7a9a", cursor: "pointer" }}>إلغاء</button>
            <button onClick={onClose} style={{ flex: 2, height: "46px", border: "none", borderRadius: "12px", backgroundColor: "#22c55e", fontFamily: S, fontSize: "14px", fontWeight: 700, color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "7px" }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#16a34a")}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#22c55e")}>
              <Save size={14} strokeWidth={2} />تسجيل الدفعة
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DoctorProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const doctor = doctorsData.find(d => d.id === id) || doctorsData[0];
  const [showPayModal, setShowPayModal] = useState(false);
  const [isActive, setIsActive] = useState(doctor.status === "نشط");
  const [percentage, setPercentage] = useState(doctor.percentage);

  const ActionBtn = ({ label, icon: Icon, color, bg, solid, onClick }: { label: string; icon: ElementType; color: string; bg: string; solid?: boolean; onClick?: () => void }) => (
    <button onClick={onClick} style={{ display: "flex", alignItems: "center", gap: "6px", padding: "9px 16px", backgroundColor: solid ? color : bg, color: solid ? "#fff" : color, border: `1.5px solid ${color}28`, borderRadius: "11px", fontFamily: S, fontSize: "13px", fontWeight: 600, cursor: "pointer", transition: "all 0.15s" }}
      onMouseEnter={e => { e.currentTarget.style.backgroundColor = color; e.currentTarget.style.color = "#fff"; }}
      onMouseLeave={e => { e.currentTarget.style.backgroundColor = solid ? color : bg; e.currentTarget.style.color = solid ? "#fff" : color; }}>
      <Icon size={14} strokeWidth={2} />{label}
    </button>
  );

  const thSt: React.CSSProperties = { padding: "11px 14px", textAlign: "right", fontSize: "12px", fontWeight: 600, color: "#8a8aa8", borderBottom: "1.5px solid #f0f0f6", whiteSpace: "nowrap", fontFamily: S };
  const tdSt: React.CSSProperties = { padding: "11px 14px", textAlign: "right", fontSize: "13px", color: "#1a1a2e", fontFamily: S, borderBottom: "1px solid #f4f4f8" };

  const collectionPct = Math.round((doctor.paid / doctor.totalDue) * 100);

  return (
    <div style={{ padding: "24px 28px 40px", display: "flex", flexDirection: "column", gap: "18px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
        <div style={{ display: "flex", gap: "7px", flexWrap: "wrap" }}>
          <ActionBtn label="تعديل النسبة"   icon={Percent}    color="#713dad" bg="#f0e8f7" />
          <ActionBtn label="إضافة مادة"     icon={Plus}       color="#3b82f6" bg="#eff6ff" />
          <ActionBtn label="إضافة كورس"     icon={BookOpen}   color="#22c55e" bg="#f0fdf4" />
          <ActionBtn label="تسجيل دفعة"    icon={DollarSign} color="#22c55e" bg="#f0fdf4" solid onClick={() => setShowPayModal(true)} />
          <ActionBtn label="اعتماد مستحقات" icon={CheckCircle} color="#f59e0b" bg="#fffbeb" />
          <ActionBtn label="إرسال إشعار"    icon={Bell}       color="#8b5cf6" bg="#f5f3ff" />
          <ActionBtn label={isActive ? "إيقاف" : "تفعيل"} icon={isActive ? UserX : UserCheck}
            color={isActive ? "#ef4444" : "#22c55e"} bg={isActive ? "#fef2f2" : "#f0fdf4"}
            onClick={() => setIsActive(!isActive)} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ fontSize: "15px", fontWeight: 700, color: "#1a1a2e", fontFamily: S }}>{doctor.name}</span>
          <ChevronRight size={13} color="#c0c0d0" />
          <button onClick={() => navigate("/users?tab=doctors")} style={{ fontSize: "14px", color: "#713dad", fontFamily: S, fontWeight: 600, background: "none", border: "none", cursor: "pointer", padding: 0 }}>المستخدمون</button>
        </div>
      </div>

      {/* Identity bar */}
      <div style={{ backgroundColor: "#fff", borderRadius: "18px", padding: "18px 22px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", display: "flex", alignItems: "center", gap: "18px" }}>
        <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "linear-gradient(135deg, #3b82f6, #6366f1)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: S, fontSize: "24px", fontWeight: 800, color: "#fff", flexShrink: 0 }}>
          {doctor.name.replace("د. ", "").replace("م. ", "")[0]}
        </div>
        <div style={{ flex: 1, textAlign: "right" }}>
          <div style={{ fontFamily: S, fontSize: "20px", fontWeight: 800, color: "#1a1a2e" }}>{doctor.name}</div>
          <div style={{ fontFamily: S, fontSize: "13px", color: "#9090b0", marginTop: "3px" }}>{doctor.spec} — {doctor.university}</div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "8px", justifyContent: "flex-end" }}>
            <span style={{ fontFamily: S, fontSize: "13px", color: "#f59e0b", fontWeight: 700 }}>★ {doctor.rating}</span>
            <span style={{ padding: "3px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 700, fontFamily: S, backgroundColor: isActive ? "#f0fdf4" : "#fef2f2", color: isActive ? "#22c55e" : "#ef4444" }}>{isActive ? "نشط" : "موقوف"}</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: "24px", borderRight: "1.5px solid #f0f0f6", paddingRight: "24px" }}>
          {[
            { label: "الكورسات",  v: doctor.courses,  c: "#3b82f6" },
            { label: "الطلاب",   v: doctor.students,  c: "#713dad" },
            { label: "التقييم",  v: `${doctor.rating}`, c: "#f59e0b" },
          ].map(q => (
            <div key={q.label} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: S, fontSize: "22px", fontWeight: 800, color: q.c, lineHeight: 1 }}>{q.v}</div>
              <div style={{ fontFamily: S, fontSize: "12px", color: "#9090b0", marginTop: "4px" }}>{q.label}</div>
            </div>
          ))}
        </div>
        <div style={{ borderRight: "1.5px solid #f0f0f6", paddingRight: "24px", textAlign: "right" }}>
          <div style={{ fontFamily: S, fontSize: "12px", color: "#9090b0" }}>نسبة المحاضر</div>
          <div style={{ fontFamily: S, fontSize: "28px", fontWeight: 900, color: "#713dad", lineHeight: 1, marginTop: "3px" }}>{percentage}%</div>
          <div style={{ display: "flex", alignItems: "center", gap: "4px", marginTop: "4px", justifyContent: "flex-end" }}>
            <button onClick={() => setPercentage(p => Math.min(90, p + 5))} style={{ width: "22px", height: "22px", borderRadius: "6px", border: "none", backgroundColor: "#f0e8f7", color: "#713dad", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "14px" }}>+</button>
            <button onClick={() => setPercentage(p => Math.max(30, p - 5))} style={{ width: "22px", height: "22px", borderRadius: "6px", border: "none", backgroundColor: "#f4f5fa", color: "#7a7a9a", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "14px" }}>−</button>
          </div>
        </div>
      </div>

      {/* Two-column layout */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "16px", alignItems: "start" }}>
        {/* Right column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

          {/* Basic info */}
          <SectionCard title="البيانات الأساسية" icon={Edit3} accent="#3b82f6">
            <InfoRow label="الاسم" value={<span style={{ fontWeight: 700 }}>{doctor.name}</span>} />
            <InfoRow label="التخصص" value={doctor.spec} />
            <InfoRow label="الجامعة" value={doctor.university} />
            <InfoRow label="رقم الهاتف" value={<span style={{ display: "flex", alignItems: "center", gap: "5px", fontFamily: S }}><Phone size={12} color="#9090b0" />{doctor.phone}</span>} />
            <InfoRow label="البريد الإلكتروني" value={<span style={{ display: "flex", alignItems: "center", gap: "5px", fontFamily: S }}><Mail size={12} color="#9090b0" />{doctor.email}</span>} />
            <InfoRow label="تاريخ الانضمام" value={doctor.joinDate} />
            <InfoRow label="نسبة الاستحقاق" value={<span style={{ fontFamily: S, fontSize: "14px", fontWeight: 700, color: "#713dad" }}>{percentage}%</span>} />
          </SectionCard>

          {/* Subjects */}
          <SectionCard title="المواد المرتبطة" icon={BookOpen} accent="#713dad">
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", direction: "rtl" }}>
                <thead><tr style={{ backgroundColor: "#f8f9fc" }}>
                  {["المعرّف", "المادة", "الجامعة", "المرحلة", "الطلاب", "الحالة"].map(c => <th key={c} style={thSt}>{c}</th>)}
                </tr></thead>
                <tbody>
                  {doctorSubjects.map((s, i) => (
                    <tr key={s.id} style={{ borderBottom: i < doctorSubjects.length - 1 ? "1px solid #f4f4f8" : "none" }}
                      onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#f8f9fc")}
                      onMouseLeave={e => (e.currentTarget.style.backgroundColor = "transparent")}>
                      <td style={{ ...tdSt, color: "#713dad", fontWeight: 700, fontSize: "12px" }}>{s.id}</td>
                      <td style={{ ...tdSt, fontWeight: 600 }}>{s.name}</td>
                      <td style={{ ...tdSt, fontSize: "12px", color: "#6a6a8a" }}>{s.university}</td>
                      <td style={{ ...tdSt, fontSize: "12px", color: "#9090b0" }}>{s.year}</td>
                      <td style={{ ...tdSt, fontWeight: 700, color: "#713dad" }}>{s.students}</td>
                      <td style={tdSt}><span style={{ padding: "3px 9px", borderRadius: "12px", fontSize: "11px", fontWeight: 700, fontFamily: S, backgroundColor: "#f0fdf4", color: "#22c55e" }}>{s.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>

          {/* Courses */}
          <SectionCard title="الكورسات" icon={BarChart2} accent="#22c55e">
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", direction: "rtl" }}>
                <thead><tr style={{ backgroundColor: "#f8f9fc" }}>
                  {["الكورس", "المادة", "السعر", "الطلاب", "الإكمال", "التقييم"].map(c => <th key={c} style={thSt}>{c}</th>)}
                </tr></thead>
                <tbody>
                  {doctorCourses.map((c, i) => (
                    <tr key={c.id} style={{ borderBottom: i < doctorCourses.length - 1 ? "1px solid #f4f4f8" : "none" }}
                      onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#f8f9fc")}
                      onMouseLeave={e => (e.currentTarget.style.backgroundColor = "transparent")}>
                      <td style={{ ...tdSt, fontWeight: 600 }}>{c.name}</td>
                      <td style={{ ...tdSt, fontSize: "12px", color: "#6a6a8a" }}>{c.subject}</td>
                      <td style={{ ...tdSt, fontWeight: 700, color: "#22c55e" }}>{c.price} ر.س</td>
                      <td style={{ ...tdSt, fontWeight: 700, color: "#713dad" }}>{c.students}</td>
                      <td style={tdSt}>
                        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                          <div style={{ flex: 1, height: "5px", borderRadius: "99px", backgroundColor: "#f0f0f6" }}>
                            <div style={{ height: "100%", width: c.completion, borderRadius: "99px", backgroundColor: "#22c55e" }} />
                          </div>
                          <span style={{ fontSize: "12px", fontWeight: 600, fontFamily: S, color: "#6a6a8a", minWidth: "30px" }}>{c.completion}</span>
                        </div>
                      </td>
                      <td style={tdSt}><span style={{ color: "#f59e0b", fontWeight: 700, fontFamily: S }}>★ {c.rating}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>

          {/* Payment history */}
          <SectionCard title="سجل التحصيل" icon={DollarSign} accent="#f59e0b">
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", direction: "rtl" }}>
                <thead><tr style={{ backgroundColor: "#f8f9fc" }}>
                  {["رقم الدفعة", "المبلغ", "طريقة الدفع", "التاريخ", "ملاحظات", "الحالة"].map(c => <th key={c} style={thSt}>{c}</th>)}
                </tr></thead>
                <tbody>
                  {paymentHistory.map((p, i) => (
                    <tr key={p.id} style={{ borderBottom: i < paymentHistory.length - 1 ? "1px solid #f4f4f8" : "none" }}>
                      <td style={{ ...tdSt, color: "#713dad", fontWeight: 700, fontSize: "12px" }}>{p.id}</td>
                      <td style={{ ...tdSt, fontWeight: 700, color: "#1a1a2e" }}>{p.amount.toLocaleString()} ر.س</td>
                      <td style={{ ...tdSt, fontSize: "12px", color: "#6a6a8a" }}>{p.method}</td>
                      <td style={{ ...tdSt, fontSize: "12px", color: "#9090b0" }}>{p.date}</td>
                      <td style={{ ...tdSt, fontSize: "12px", color: "#6a6a8a" }}>{p.notes}</td>
                      <td style={tdSt}><span style={{ padding: "3px 9px", borderRadius: "12px", fontSize: "11px", fontWeight: 700, fontFamily: S, backgroundColor: "#f0fdf4", color: "#22c55e" }}>{p.status}</span></td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr style={{ backgroundColor: "#f8f9fc", borderTop: "1.5px solid #f0f0f6" }}>
                    <td colSpan={2} style={{ ...thSt, color: "#1a1a2e", fontWeight: 800, fontSize: "14px" }}>
                      إجمالي المدفوع: {doctor.paid.toLocaleString()} ر.س
                    </td>
                    <td colSpan={4} />
                  </tr>
                </tfoot>
              </table>
            </div>
          </SectionCard>
        </div>

        {/* Left column — financial + performance */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", position: "sticky", top: "24px" }}>

          {/* Financial summary */}
          <div style={{ backgroundColor: "#fff", borderRadius: "18px", border: "1.5px solid #f0f0f6", boxShadow: "0 4px 20px rgba(113,61,173,0.10)", overflow: "hidden" }}>
            <div style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)", padding: "18px 20px" }}>
              <div style={{ fontFamily: S, fontSize: "12px", color: "rgba(255,255,255,0.75)", marginBottom: "4px", textAlign: "right" }}>إجمالي المستحقات</div>
              <div style={{ fontFamily: S, fontSize: "30px", fontWeight: 900, color: "#fff", lineHeight: 1, textAlign: "right" }}>
                {doctor.totalDue.toLocaleString()}
                <span style={{ fontSize: "14px", fontWeight: 600, marginRight: "4px" }}>ر.س</span>
              </div>
            </div>
            <div style={{ padding: "14px 18px" }}>
              {/* Collection progress */}
              <div style={{ marginBottom: "14px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <span style={{ fontFamily: S, fontSize: "13px", fontWeight: 700, color: "#22c55e" }}>{collectionPct}% محصّل</span>
                  <span style={{ fontFamily: S, fontSize: "13px", color: "#9090b0" }}>نسبة التحصيل</span>
                </div>
                <div style={{ height: "10px", borderRadius: "99px", backgroundColor: "#f0f0f6" }}>
                  <div style={{ height: "100%", width: `${collectionPct}%`, borderRadius: "99px", background: "linear-gradient(90deg, #22c55e, #4ade80)" }} />
                </div>
              </div>
              {/* Breakdown */}
              {[
                { label: "المدفوع",   v: doctor.paid,      c: "#22c55e" },
                { label: "المتبقي",  v: doctor.remaining, c: doctor.remaining > 0 ? "#ef4444" : "#22c55e" },
              ].map(f => (
                <div key={f.label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f4f5fa" }}>
                  <span style={{ fontFamily: S, fontSize: "16px", fontWeight: 800, color: f.c }}>
                    {f.v === 0 ? "مسوّى ✓" : `${f.v.toLocaleString()} ر.س`}
                  </span>
                  <span style={{ fontFamily: S, fontSize: "13px", color: "#9090b0" }}>{f.label}</span>
                </div>
              ))}
              <button onClick={() => setShowPayModal(true)}
                style={{ width: "100%", marginTop: "12px", height: "44px", borderRadius: "12px", border: "none", backgroundColor: "#22c55e", color: "#fff", fontFamily: S, fontSize: "14px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "7px" }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#16a34a")}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#22c55e")}>
                <DollarSign size={15} strokeWidth={2} />تسجيل دفعة
              </button>
            </div>
          </div>

          {/* Performance */}
          <SectionCard title="الأداء" icon={TrendingUp} accent="#f59e0b">
            {[
              { label: "إجمالي الطلاب",   v: doctor.students,           c: "#713dad" },
              { label: "عدد الكورسات",    v: doctor.courses,            c: "#3b82f6" },
              { label: "التقييم العام",   v: `★ ${doctor.rating}`,       c: "#f59e0b" },
              { label: "نسبة الاستحقاق", v: `${percentage}%`,           c: "#22c55e" },
            ].map(s => (
              <div key={s.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #f4f5fa" }}>
                <span style={{ fontFamily: S, fontSize: "16px", fontWeight: 800, color: s.c }}>{s.v}</span>
                <span style={{ fontFamily: S, fontSize: "13px", color: "#9090b0" }}>{s.label}</span>
              </div>
            ))}
          </SectionCard>

          {/* Subjects quick view */}
          <SectionCard title="نظرة سريعة" icon={Users} accent="#8b5cf6">
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {doctorSubjects.map(s => (
                <div key={s.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px", backgroundColor: "#f8f9fc", borderRadius: "10px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <span style={{ fontFamily: S, fontSize: "13px", fontWeight: 700, color: "#713dad" }}>{s.students} طالب</span>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: S, fontSize: "13px", fontWeight: 600, color: "#1a1a2e" }}>{s.name}</div>
                    <div style={{ fontFamily: S, fontSize: "11px", color: "#9090b0", marginTop: "2px" }}>{s.year}</div>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>

      {showPayModal && <PaymentModal onClose={() => setShowPayModal(false)} />}
    </div>
  );
}