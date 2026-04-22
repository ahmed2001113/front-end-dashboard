import { useState } from "react";
import { Plus, Search, BookOpen, Package, BookMarked, Database, HelpCircle, Tag, FileText, X, Eye, Edit2, Trash2, Download, CheckCircle, BookCheck } from "lucide-react";

const S = "'Cairo', sans-serif";

const SEGMENTS = [
  { key: "المواد",        icon: BookOpen },
  { key: "الكورسات",      icon: FileText },
  { key: "الباكدجات",    icon: Package },
  { key: "الملازم",      icon: BookMarked },
  { key: "بنك الأسئلة",  icon: Database },
  { key: "الاختبارات",   icon: BookCheck },
  { key: "الكويزات",     icon: HelpCircle },
  { key: "الخصومات",     icon: Tag },
];

const subjectsData = [
  { id: "SUB-001", name: "الفيزياء العامة",      university: "جامعة القاهرة",    faculty: "الهندسة",   year: "سنة 2", semester: "ترم 1", doctor: "د. محمد سالم",   centerPrice: "450", doctorPrice: "280", spec: "حاسبات وذكاء اصطناعي", courses: 4, students: 320, status: "نشط" },
  { id: "SUB-002", name: "الكيمياء العضوية",     university: "جامعة الأزهر",      faculty: "العلوم",    year: "سنة 3", semester: "ترم 1", doctor: "د. سارة أحمد",   centerPrice: "380", doctorPrice: "230", spec: "كيمياء",                courses: 3, students: 180, status: "نشط" },
  { id: "SUB-003", name: "الرياضيات المتقدمة",   university: "جامعة عين شمس",     faculty: "التجارة",   year: "سنة 1", semester: "ترم 2", doctor: "د. عمر حسين",    centerPrice: "600", doctorPrice: "360", spec: "محاسبة",                courses: 5, students: 420, status: "نشط" },
  { id: "SUB-004", name: "برمجة بايثون",         university: "الجامعة الأمريكية", faculty: "الحاسبات",  year: "سنة 2", semester: "ترم 1", doctor: "م. نور الدين",   centerPrice: "550", doctorPrice: "330", spec: "علوم حاسبات",           courses: 2, students: 210, status: "نشط" },
  { id: "SUB-005", name: "الإحصاء التطبيقي",     university: "جامعة المنصورة",    faculty: "التجارة",   year: "سنة 3", semester: "ترم 2", doctor: "د. فاطمة منصور", centerPrice: "420", doctorPrice: "250", spec: "إحصاء وتأمين",          courses: 3, students: 150, status: "موقوف" },
  { id: "SUB-006", name: "علم الأحياء الجزيئي",  university: "جامعة الأزهر",      faculty: "الطب",      year: "سنة 2", semester: "ترم 1", doctor: "د. أحمد رشاد",   centerPrice: "500", doctorPrice: "300", spec: "طب بشري",               courses: 4, students: 280, status: "نشط" },
];

const coursesData = [
  { id: "CRS-001", name: "الفيزياء العامة - محاضرات",    subject: "الفيزياء العامة",    instructor: "د. محمد سالم",    hours: 24, price: "450",   students: 120, status: "نشط" },
  { id: "CRS-002", name: "الفيزياء العامة - تمارين",     subject: "الفيزياء العامة",    instructor: "د. محمد سالم",    hours: 12, price: "250",   students: 98,  status: "نشط" },
  { id: "CRS-003", name: "الكيمياء العضوية - نظري",      subject: "الكيمياء العضوية",   instructor: "د. سارة أحمد",    hours: 20, price: "380",   students: 75,  status: "نشط" },
  { id: "CRS-004", name: "رياضيات - التفاضل والتكامل",   subject: "الرياضيات المتقدمة", instructor: "د. عمر حسين",     hours: 30, price: "600",   students: 210, status: "نشط" },
  { id: "CRS-005", name: "برمجة بايثون - مستوى أول",    subject: "برمجة بايثون",       instructor: "م. نور الدين",    hours: 18, price: "550",   students: 180, status: "نشط" },
  { id: "CRS-006", name: "إحصاء تطبيقي - SPSS",        subject: "الإحصاء التطبيقي",   instructor: "د. فاطمة منصور",  hours: 16, price: "420",   students: 62,  status: "موقوف" },
];

const packagesData = [
  { id: "PKG-001", name: "باكدج الفيزياء الشامل",     subjects: 2, courses: 6, price: "950",   discount: "15%", students: 88,  status: "نشط" },
  { id: "PKG-002", name: "باكدج الكيمياء والأحياء",   subjects: 2, courses: 7, price: "1,200", discount: "20%", students: 55,  status: "نشط" },
  { id: "PKG-003", name: "باكدج الرياضيات الكاملة",   subjects: 1, courses: 5, price: "800",   discount: "10%", students: 142, status: "نشط" },
  { id: "PKG-004", name: "باكدج الطب السريري",        subjects: 4, courses: 12, price: "2,400", discount: "25%", students: 36, status: "قادم" },
];

const notesData = [
  { id: "NTS-001", name: "ملزمة الفيزياء - الترم الأول",   subject: "الفيزياء العامة",    university: "جامعة القاهرة",    faculty: "الهندسة",  year: "سنة 2", spec: "حاسبات وذكاء اصطناعي", file: "physics_t1.pdf",     type: "مدفوعة", price: "150", views: 892,  downloads: 340, status: "نشط" },
  { id: "NTS-002", name: "ملزمة الكيمياء العضوية",          subject: "الكيمياء العضوية",   university: "جامعة الأزهر",      faculty: "العلوم",   year: "سنة 3", spec: "كيمياء",                file: "chem_organic.pdf",   type: "مجانية", price: "0",   views: 1240, downloads: 520, status: "نشط" },
  { id: "NTS-003", name: "ملزمة الرياضيات - تمارين محلولة", subject: "الرياضيات المتقدمة", university: "جامعة عين شمس",     faculty: "التجارة",  year: "سنة 1", spec: "محاسبة",                file: "math_exercises.pdf", type: "مدفوعة", price: "120", views: 540,  downloads: 210, status: "نشط" },
  { id: "NTS-004", name: "ملزمة الإحصاء الوصفي",           subject: "الإحصاء التطبيقي",   university: "جامعة المنصورة",    faculty: "التجارة",  year: "سنة 3", spec: "إحصاء وتأمين",          file: "stats_desc.pdf",     type: "مدفوعة", price: "100", views: 210,  downloads: 88,  status: "موقوف" },
];

const questionBanksData = [
  { id: "QBK-001", name: "بنك أسئلة الفيزياء",    subject: "الفيزياء العامة",    university: "جامعة القاهرة", faculty: "الهندسة",  spec: "حاسبات وذكاء اصطناعي", year: "سنة 2", course: "محاضرات ترم أول", questions: 420, status: "نشط" },
  { id: "QBK-002", name: "بنك أسئلة الكيمياء",    subject: "الكيمياء العضوية",   university: "جامعة الأزهر",  faculty: "العلوم",   spec: "كيمياء",                year: "سنة 3", course: "محاضرات نظري",    questions: 280, status: "نشط" },
  { id: "QBK-003", name: "بنك أسئلة الرياضيات",   subject: "الرياضيات المتقدمة", university: "جامعة عين شمس", faculty: "التجارة",  spec: "محاسبة",                year: "سنة 1", course: "محاضرات",         questions: 550, status: "نشط" },
];

const examsData = [
  { id: "EXM-001", title: "اختبار الفيزياء - الفصل الأول", subject: "الفيزياء العامة",    lecture: "محاضرات ترم أول", status: "نشط",   totalScore: 40, duration: "45 دقيقة", questions: 20 },
  { id: "EXM-002", title: "اختبار الكيمياء المتوسط",       subject: "الكيمياء العضوية",   lecture: "محاضرات نظري",   status: "نشط",   totalScore: 50, duration: "60 دقيقة", questions: 25 },
  { id: "EXM-003", title: "اختبار الرياضيات النهائي",      subject: "الرياضيات المتقدمة", lecture: "محاضرات",        status: "مسودة", totalScore: 80, duration: "90 دقيقة", questions: 40 },
  { id: "EXM-004", title: "اختبار برمجة بايثون",           subject: "برمجة بايثون",       lecture: "مستوى أول",      status: "نشط",   totalScore: 30, duration: "30 دقيقة", questions: 15 },
];

const quizzesData = [
  { id: "QUZ-001", name: "كويز الفيزياء - الفصل الأول",   course: "CRS-001", questions: 20, duration: "30 دقيقة", attempts: 96,  status: "نشط" },
  { id: "QUZ-002", name: "كويز الكيمياء الأولي",           course: "CRS-003", questions: 15, duration: "20 دقيقة", attempts: 60,  status: "نشط" },
  { id: "QUZ-003", name: "اختبار منتصف الفصل - رياضيات",  course: "CRS-004", questions: 30, duration: "45 دقيقة", attempts: 185, status: "نشط" },
  { id: "QUZ-004", name: "كويز بايثون - المتغيرات",       course: "CRS-005", questions: 10, duration: "15 دقيقة", attempts: 142, status: "مسودة" },
];

const discountsData = [
  { id: "DSC-001", name: "خصم الطلاب الجدد",    type: "نسبة مئوية", value: "15%",     applies: "جميع المنتجات",  used: 48,  expires: "30/06/2026", status: "نشط" },
  { id: "DSC-002", name: "كود SIGMA20",         type: "نسبة مئوية", value: "20%",     applies: "الكورسات فقط",   used: 122, expires: "31/05/2026", status: "نشط" },
  { id: "DSC-003", name: "خصم الباكدجات",       type: "مبلغ ثابت",  value: "200 ج.م", applies: "الباكدجات فقط",  used: 33,  expires: "15/05/2026", status: "نشط" },
  { id: "DSC-004", name: "خصم الصيف",           type: "نسبة مئوية", value: "30%",     applies: "جميع المنتجات",  used: 0,   expires: "01/07/2026", status: "مجدول" },
];

const UNIVERSITIES  = ["جامعة القاهرة", "جامعة الأزهر", "الجامعة الأمريكية", "جامعة عين شمس", "جامعة المنصورة"];
const FACULTIES     = ["الهندسة", "العلوم", "الطب", "التجارة", "الحاسبات", "الصيدلة"];
const SPECS         = ["حاسبات وذكاء اصطناعي", "كيمياء", "محاسبة", "طب بشري", "إحصاء وتأمين", "علوم حاسبات"];
const YEARS_LIST    = ["سنة 1", "سنة 2", "سنة 3", "سنة 4", "سنة 5", "سنة 6"];
const SUBJECTS_LIST = ["الفيزياء العامة", "الكيمياء العضوية", "الرياضيات المتقدمة", "برمجة بايثون", "الإحصاء التطبيقي"];

/* ── Shared styles ── */
const thSt: React.CSSProperties = { padding: "13px 16px", textAlign: "right", fontSize: "13px", fontWeight: 600, color: "#8a8aa8", borderBottom: "1.5px solid #f0f0f6", whiteSpace: "nowrap", fontFamily: S };
const tdSt: React.CSSProperties = { padding: "12px 16px", textAlign: "right", fontSize: "14px", color: "#1a1a2e", fontFamily: S };
const tdSub: React.CSSProperties = { ...tdSt, fontSize: "12px", color: "#9090b0" };

function StatusBadge({ status }: { status: string }) {
  const m: Record<string, { bg: string; c: string }> = {
    "نشط":    { bg: "#f0fdf4", c: "#22c55e" },
    "موقوف":  { bg: "#fef2f2", c: "#ef4444" },
    "قادم":   { bg: "#eff6ff", c: "#3b82f6" },
    "مجدول":  { bg: "#fffbeb", c: "#f59e0b" },
    "مسودة":  { bg: "#f5f3ff", c: "#8b5cf6" },
  };
  const s = m[status] || { bg: "#f4f5fa", c: "#7a7a9a" };
  return <span style={{ padding: "3px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 700, fontFamily: S, backgroundColor: s.bg, color: s.c, whiteSpace: "nowrap" }}>{status}</span>;
}

function ActBtns() {
  return (
    <div style={{ display: "flex", gap: "5px" }}>
      <button style={{ width: "28px", height: "28px", borderRadius: "8px", border: "none", backgroundColor: "#fffbeb", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#f59e0b" }}
        onMouseEnter={e => e.currentTarget.style.backgroundColor = "#fef3c7"}
        onMouseLeave={e => e.currentTarget.style.backgroundColor = "#fffbeb"}>
        <Edit2 size={12} strokeWidth={1.8} />
      </button>
      <button style={{ width: "28px", height: "28px", borderRadius: "8px", border: "none", backgroundColor: "#fef2f2", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#ef4444" }}
        onMouseEnter={e => e.currentTarget.style.backgroundColor = "#fee2e2"}
        onMouseLeave={e => e.currentTarget.style.backgroundColor = "#fef2f2"}>
        <Trash2 size={12} strokeWidth={1.8} />
      </button>
      <button style={{ width: "28px", height: "28px", borderRadius: "8px", border: "none", backgroundColor: "#f0e8f7", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#713dad" }}
        onMouseEnter={e => e.currentTarget.style.backgroundColor = "#e8d5f5"}
        onMouseLeave={e => e.currentTarget.style.backgroundColor = "#f0e8f7"}>
        <Eye size={12} strokeWidth={1.6} />
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────────────────
   ADD NOTE MODAL – 2-step form
──────────────────────────────────────────────────────*/
type NoteItem = { id: number; sectionName: string; noteName: string; desc: string; file: string; status: string; isFree: boolean };

function AddNoteModal({ onClose }: { onClose: () => void }) {
  const [step, setStep]       = useState(1);
  const [uni, setUni]         = useState("");
  const [faculty, setFaculty] = useState("");
  const [spec, setSpec]       = useState("");
  const [year, setYear]       = useState("");
  const [subject, setSubject] = useState("");
  const [notes, setNotes]     = useState<NoteItem[]>([
    { id: 1, sectionName: "", noteName: "", desc: "", file: "", status: "نشط", isFree: false }
  ]);

  const inp: React.CSSProperties = { width: "100%", height: "42px", border: "1.5px solid #ebebf0", borderRadius: "11px", padding: "0 14px", fontFamily: S, fontSize: "13px", color: "#1a1a2e", outline: "none", textAlign: "right", direction: "rtl", backgroundColor: "#f8f9fc", boxSizing: "border-box" };
  const lbl: React.CSSProperties = { display: "block", fontSize: "12px", fontWeight: 600, color: "#3a3a5c", fontFamily: S, marginBottom: "6px", textAlign: "right" };
  const sel: React.CSSProperties = { ...inp, cursor: "pointer", appearance: "none" };

  const addNote    = () => setNotes(prev => [...prev, { id: Date.now(), sectionName: "", noteName: "", desc: "", file: "", status: "نشط", isFree: false }]);
  const removeNote = (id: number) => setNotes(prev => prev.filter(n => n.id !== id));
  const updateNote = (id: number, field: keyof NoteItem, val: string | boolean) =>
    setNotes(prev => prev.map(n => n.id === id ? { ...n, [field]: val } : n));
  const canNext = !!(uni && faculty && spec && year && subject);

  return (
    <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "20px" }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ backgroundColor: "#fff", borderRadius: "22px", width: "100%", maxWidth: "680px", maxHeight: "90vh", display: "flex", flexDirection: "column", boxShadow: "0 24px 64px rgba(0,0,0,0.18)", overflow: "hidden" }}>

        {/* Header */}
        <div style={{ padding: "20px 24px", borderBottom: "1px solid #f0f0f6", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <button onClick={onClose} style={{ width: "32px", height: "32px", borderRadius: "9px", border: "1px solid #ebebf0", backgroundColor: "#f8f8fc", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#7a7a9a" }}>
            <X size={14} />
          </button>
          <div style={{ textAlign: "right" }}>
            <h2 style={{ fontFamily: S, fontSize: "17px", fontWeight: 800, color: "#1a1a2e", margin: 0 }}>إضافة ملازم جديدة</h2>
            {/* Steps indicator */}
            <div style={{ display: "flex", alignItems: "center", gap: "6px", justifyContent: "flex-end", marginTop: "8px" }}>
              {[{ s: 1, label: "اختيار المادة" }, { s: 2, label: "الملازم" }].map(({ s, label }, idx) => (
                <div key={s} style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  {idx > 0 && <div style={{ width: "28px", height: "1.5px", backgroundColor: step > 1 ? "#713dad" : "#e0e0ee" }} />}
                  <div style={{ width: "22px", height: "22px", borderRadius: "50%", backgroundColor: step >= s ? "#713dad" : "#f0f0f6", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {step > s
                      ? <CheckCircle size={13} color="#fff" />
                      : <span style={{ fontSize: "11px", fontWeight: 700, color: step === s ? "#fff" : "#b0b0c8" }}>{s}</span>}
                  </div>
                  <span style={{ fontSize: "11px", color: step >= s ? "#713dad" : "#b0b0c8", fontFamily: S, fontWeight: step === s ? 700 : 400, whiteSpace: "nowrap" }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: "auto", padding: "22px 24px" }}>
          {step === 1 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <p style={{ fontFamily: S, fontSize: "13px", color: "#8a8aa8", margin: 0, textAlign: "right" }}>حدد التسلسل الأكاديمي للمادة المرتبطة بالملازم</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div><label style={lbl}>الجامعة</label>
                  <select value={uni} onChange={e => { setUni(e.target.value); setFaculty(""); setSpec(""); setYear(""); setSubject(""); }} style={sel}>
                    <option value="">اختر الجامعة</option>{UNIVERSITIES.map(u => <option key={u}>{u}</option>)}
                  </select>
                </div>
                <div><label style={lbl}>الكلية</label>
                  <select value={faculty} onChange={e => { setFaculty(e.target.value); setSpec(""); setYear(""); setSubject(""); }} style={{ ...sel, opacity: !uni ? 0.5 : 1 }} disabled={!uni}>
                    <option value="">اختر الكلية</option>{FACULTIES.map(f => <option key={f}>{f}</option>)}
                  </select>
                </div>
                <div><label style={lbl}>التخصص</label>
                  <select value={spec} onChange={e => { setSpec(e.target.value); setYear(""); setSubject(""); }} style={{ ...sel, opacity: !faculty ? 0.5 : 1 }} disabled={!faculty}>
                    <option value="">اختر التخصص</option>{SPECS.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div><label style={lbl}>السنة الدراسية</label>
                  <select value={year} onChange={e => { setYear(e.target.value); setSubject(""); }} style={{ ...sel, opacity: !spec ? 0.5 : 1 }} disabled={!spec}>
                    <option value="">اختر السنة</option>{YEARS_LIST.map(y => <option key={y}>{y}</option>)}
                  </select>
                </div>
              </div>
              <div><label style={lbl}>المادة</label>
                <select value={subject} onChange={e => setSubject(e.target.value)} style={{ ...sel, opacity: !year ? 0.5 : 1 }} disabled={!year}>
                  <option value="">اختر المادة</option>{SUBJECTS_LIST.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              {canNext && (
                <div style={{ backgroundColor: "#f0e8f7", borderRadius: "12px", padding: "12px 16px", display: "flex", gap: "12px", alignItems: "center" }}>
                  <BookOpen size={18} color="#713dad" strokeWidth={1.6} style={{ flexShrink: 0 }} />
                  <div style={{ flex: 1, textAlign: "right" }}>
                    <div style={{ fontSize: "14px", fontWeight: 700, color: "#713dad", fontFamily: S }}>{subject}</div>
                    <div style={{ fontSize: "12px", color: "#9060c0", fontFamily: S, marginTop: "2px" }}>{uni} · {faculty} · {spec} · {year}</div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <button onClick={addNote} style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 14px", borderRadius: "10px", border: "1.5px dashed #713dad", backgroundColor: "#f0e8f7", color: "#713dad", fontFamily: S, fontSize: "13px", fontWeight: 600, cursor: "pointer" }}>
                  <Plus size={14} strokeWidth={2.5} />إضافة ملزمة أخرى
                </button>
                <span style={{ fontSize: "13px", color: "#9090b0", fontFamily: S }}>
                  المادة: <strong style={{ color: "#713dad" }}>{subject}</strong>
                </span>
              </div>
              {notes.map((note, idx) => (
                <div key={note.id} style={{ backgroundColor: "#f8f9fc", borderRadius: "14px", padding: "16px", border: "1.5px solid #f0f0f6" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                    <span style={{ fontSize: "13px", fontWeight: 700, color: "#713dad", fontFamily: S, backgroundColor: "#f0e8f7", padding: "3px 10px", borderRadius: "8px" }}>ملزمة {idx + 1}</span>
                    {notes.length > 1 && (
                      <button onClick={() => removeNote(note.id)} style={{ width: "26px", height: "26px", borderRadius: "7px", border: "none", backgroundColor: "#fef2f2", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#ef4444" }}>
                        <X size={12} />
                      </button>
                    )}
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                    <div><label style={lbl}>اسم القسم</label>
                      <input value={note.sectionName} onChange={e => updateNote(note.id, "sectionName", e.target.value)} style={inp} placeholder="مثل: الفصل الأول" />
                    </div>
                    <div><label style={lbl}>اسم الملزمة</label>
                      <input value={note.noteName} onChange={e => updateNote(note.id, "noteName", e.target.value)} style={inp} placeholder="اسم الملزمة" />
                    </div>
                  </div>
                  <div style={{ marginTop: "10px" }}><label style={lbl}>الوصف</label>
                    <textarea value={note.desc} onChange={e => updateNote(note.id, "desc", e.target.value)}
                      style={{ ...inp, height: "64px", padding: "10px 14px", resize: "none" } as React.CSSProperties} placeholder="وصف مختصر للملزمة..." />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px", marginTop: "10px" }}>
                    <div><label style={lbl}>ملف الملزمة (PDF)</label>
                      <label style={{ ...inp, display: "flex", alignItems: "center", gap: "6px", cursor: "pointer", color: note.file ? "#1a1a2e" : "#8a8aa8", fontSize: "12px" } as React.CSSProperties}>
                        <Download size={13} color="#713dad" />
                        <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{note.file || "رفع ملف PDF"}</span>
                        <input type="file" accept=".pdf" style={{ display: "none" }} onChange={e => updateNote(note.id, "file", e.target.files?.[0]?.name || "")} />
                      </label>
                    </div>
                    <div><label style={lbl}>الحالة</label>
                      <select value={note.status} onChange={e => updateNote(note.id, "status", e.target.value)} style={sel}>
                        <option>نشط</option><option>موقوف</option><option>مسودة</option>
                      </select>
                    </div>
                    <div><label style={lbl}>التسعير</label>
                      <button onClick={() => updateNote(note.id, "isFree", !note.isFree)}
                        style={{ width: "100%", height: "42px", borderRadius: "11px", border: `1.5px solid ${note.isFree ? "#22c55e" : "#ebebf0"}`, backgroundColor: note.isFree ? "#f0fdf4" : "#f8f9fc", fontFamily: S, fontSize: "13px", fontWeight: 600, color: note.isFree ? "#22c55e" : "#7a7a9a", cursor: "pointer", transition: "all 0.15s" }}>
                        {note.isFree ? "✓ مجاني" : "مدفوع"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{ padding: "16px 24px", borderTop: "1px solid #f0f0f6", display: "flex", gap: "10px", flexShrink: 0 }}>
          {step === 1 ? (
            <>
              <button onClick={onClose} style={{ flex: 1, height: "44px", border: "1.5px solid #ebebf0", borderRadius: "12px", backgroundColor: "#fff", fontFamily: S, fontSize: "14px", fontWeight: 600, color: "#7a7a9a", cursor: "pointer" }}>إلغاء</button>
              <button onClick={() => setStep(2)} disabled={!canNext}
                style={{ flex: 2, height: "44px", border: "none", borderRadius: "12px", backgroundColor: canNext ? "#713dad" : "#e0d0f0", fontFamily: S, fontSize: "14px", fontWeight: 700, color: "#fff", cursor: canNext ? "pointer" : "default", transition: "background-color 0.15s" }}>
                التالي: إضافة الملازم ←
              </button>
            </>
          ) : (
            <>
              <button onClick={() => setStep(1)} style={{ flex: 1, height: "44px", border: "1.5px solid #ebebf0", borderRadius: "12px", backgroundColor: "#fff", fontFamily: S, fontSize: "14px", fontWeight: 600, color: "#7a7a9a", cursor: "pointer" }}>→ رجوع</button>
              <button onClick={onClose} style={{ flex: 2, height: "44px", border: "none", borderRadius: "12px", backgroundColor: "#713dad", fontFamily: S, fontSize: "14px", fontWeight: 700, color: "#fff", cursor: "pointer" }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = "#5e2d95"}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = "#713dad"}>
                حفظ {notes.length} ملزمة
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────
   ADD EXAM MODAL – 2-step form with questions
──────────────────────────────────────────────────────*/
type ExamQuestion = { id: number; text: string; score: number; choices: [string, string, string, string]; correct: number; videoUrl: string };

function AddExamModal({ onClose }: { onClose: () => void }) {
  const [step, setStep]     = useState(1);
  const [title, setTitle]   = useState("");
  const [desc, setDesc]     = useState("");
  const [uni, setUni]       = useState("");
  const [faculty, setFaculty] = useState("");
  const [spec, setSpec]     = useState("");
  const [year, setYear]     = useState("");
  const [subject, setSubject] = useState("");
  const [totalScore, setTotalScore] = useState(40);
  const [duration, setDuration]     = useState("45");
  const [questions, setQuestions]   = useState<ExamQuestion[]>([
    { id: 1, text: "", score: 2, choices: ["", "", "", ""], correct: 0, videoUrl: "" }
  ]);

  const inp: React.CSSProperties = { width: "100%", height: "42px", border: "1.5px solid #ebebf0", borderRadius: "11px", padding: "0 14px", fontFamily: S, fontSize: "13px", color: "#1a1a2e", outline: "none", textAlign: "right", direction: "rtl", backgroundColor: "#f8f9fc", boxSizing: "border-box" };
  const lbl: React.CSSProperties = { display: "block", fontSize: "12px", fontWeight: 600, color: "#3a3a5c", fontFamily: S, marginBottom: "6px", textAlign: "right" };
  const sel: React.CSSProperties = { ...inp, cursor: "pointer", appearance: "none" };

  const addQ    = () => setQuestions(prev => [...prev, { id: Date.now(), text: "", score: 2, choices: ["", "", "", ""], correct: 0, videoUrl: "" }]);
  const removeQ = (id: number) => setQuestions(prev => prev.filter(q => q.id !== id));
  const updQ    = (id: number, field: string, val: string | number) => setQuestions(prev => prev.map(q => q.id === id ? { ...q, [field]: val } : q));
  const updChoice = (qId: number, ci: number, val: string) =>
    setQuestions(prev => prev.map(q => q.id === qId ? { ...q, choices: q.choices.map((c, i) => i === ci ? val : c) as [string,string,string,string] } : q));

  const canNext = !!(title && uni && subject && duration);

  return (
    <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "20px" }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ backgroundColor: "#fff", borderRadius: "22px", width: "100%", maxWidth: "760px", maxHeight: "92vh", display: "flex", flexDirection: "column", boxShadow: "0 24px 64px rgba(0,0,0,0.18)", overflow: "hidden" }}>

        {/* Header */}
        <div style={{ padding: "20px 24px", borderBottom: "1px solid #f0f0f6", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <button onClick={onClose} style={{ width: "32px", height: "32px", borderRadius: "9px", border: "1px solid #ebebf0", backgroundColor: "#f8f8fc", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#7a7a9a" }}>
            <X size={14} />
          </button>
          <div style={{ textAlign: "right" }}>
            <h2 style={{ fontFamily: S, fontSize: "17px", fontWeight: 800, color: "#1a1a2e", margin: 0 }}>إنشاء اختبار جديد</h2>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", justifyContent: "flex-end", marginTop: "8px" }}>
              {[{ s: 1, label: "معلومات الاختبار" }, { s: 2, label: "الأسئلة" }].map(({ s, label }, idx) => (
                <div key={s} style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  {idx > 0 && <div style={{ width: "28px", height: "1.5px", backgroundColor: step > 1 ? "#713dad" : "#e0e0ee" }} />}
                  <div style={{ width: "22px", height: "22px", borderRadius: "50%", backgroundColor: step >= s ? "#713dad" : "#f0f0f6", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ fontSize: "11px", fontWeight: 700, color: step >= s ? "#fff" : "#b0b0c8" }}>{s}</span>
                  </div>
                  <span style={{ fontSize: "11px", color: step >= s ? "#713dad" : "#b0b0c8", fontFamily: S, fontWeight: step === s ? 700 : 400, whiteSpace: "nowrap" }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: "auto", padding: "22px 24px" }}>
          {step === 1 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div><label style={lbl}>عنوان الاختبار *</label>
                <input value={title} onChange={e => setTitle(e.target.value)} style={inp} placeholder="مثل: اختبار الفيزياء – الفصل الأول" />
              </div>
              <div><label style={lbl}>الوصف</label>
                <textarea value={desc} onChange={e => setDesc(e.target.value)}
                  style={{ ...inp, height: "68px", padding: "10px 14px", resize: "none" } as React.CSSProperties} placeholder="وصف الاختبار..." />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
                <div><label style={lbl}>الجامعة</label>
                  <select value={uni} onChange={e => setUni(e.target.value)} style={sel}>
                    <option value="">اختر</option>{UNIVERSITIES.map(u => <option key={u}>{u}</option>)}
                  </select>
                </div>
                <div><label style={lbl}>الكلية</label>
                  <select value={faculty} onChange={e => setFaculty(e.target.value)} style={sel}>
                    <option value="">اختر</option>{FACULTIES.map(f => <option key={f}>{f}</option>)}
                  </select>
                </div>
                <div><label style={lbl}>التخصص</label>
                  <select value={spec} onChange={e => setSpec(e.target.value)} style={sel}>
                    <option value="">اختر</option>{SPECS.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div><label style={lbl}>الفرقة</label>
                  <select value={year} onChange={e => setYear(e.target.value)} style={sel}>
                    <option value="">اختر</option>{YEARS_LIST.map(y => <option key={y}>{y}</option>)}
                  </select>
                </div>
                <div><label style={lbl}>المادة *</label>
                  <select value={subject} onChange={e => setSubject(e.target.value)} style={sel}>
                    <option value="">اختر المادة</option>{SUBJECTS_LIST.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div><label style={lbl}>الكورس</label>
                  <select style={sel}><option value="">اختر الكورس</option></select>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div><label style={lbl}>الدرجات الكلية</label>
                  <input type="number" value={totalScore} onChange={e => setTotalScore(Number(e.target.value))} style={inp} />
                </div>
                <div><label style={lbl}>الوقت المحدد (بالدقائق) *</label>
                  <input type="number" value={duration} onChange={e => setDuration(e.target.value)} style={inp} placeholder="45" />
                </div>
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <button onClick={addQ} style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 14px", borderRadius: "10px", border: "1.5px dashed #713dad", backgroundColor: "#f0e8f7", color: "#713dad", fontFamily: S, fontSize: "13px", fontWeight: 600, cursor: "pointer" }}>
                  <Plus size={14} strokeWidth={2.5} />إضافة سؤال
                </button>
                <span style={{ fontSize: "13px", color: "#9090b0", fontFamily: S }}>
                  {questions.length} سؤال · إجمالي <strong style={{ color: "#713dad" }}>{questions.reduce((s, q) => s + q.score, 0)}</strong> درجة
                </span>
              </div>
              {questions.map((q, idx) => (
                <div key={q.id} style={{ backgroundColor: "#f8f9fc", borderRadius: "14px", padding: "16px", border: "1.5px solid #f0f0f6" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                    <span style={{ fontSize: "13px", fontWeight: 700, color: "#713dad", fontFamily: S, backgroundColor: "#f0e8f7", padding: "3px 10px", borderRadius: "8px" }}>سؤال {idx + 1}</span>
                    {questions.length > 1 && (
                      <button onClick={() => removeQ(q.id)} style={{ width: "26px", height: "26px", borderRadius: "7px", border: "none", backgroundColor: "#fef2f2", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#ef4444" }}>
                        <X size={12} />
                      </button>
                    )}
                  </div>
                  <div style={{ marginBottom: "10px" }}><label style={lbl}>نص السؤال *</label>
                    <textarea value={q.text} onChange={e => updQ(q.id, "text", e.target.value)}
                      style={{ ...inp, height: "64px", padding: "10px 14px", resize: "none" } as React.CSSProperties} placeholder="اكتب نص السؤال هنا..." />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "10px" }}>
                    {q.choices.map((ch, ci) => (
                      <div key={ci} style={{ display: "flex", gap: "7px", alignItems: "center" }}>
                        <button onClick={() => updQ(q.id, "correct", ci)}
                          style={{ width: "20px", height: "20px", borderRadius: "50%", border: `2.5px solid ${q.correct === ci ? "#22c55e" : "#d0d0e0"}`, backgroundColor: q.correct === ci ? "#22c55e" : "#fff", cursor: "pointer", flexShrink: 0, transition: "all 0.15s" }}
                          title="تحديد الإجابة الصحيحة" />
                        <input value={ch} onChange={e => updChoice(q.id, ci, e.target.value)}
                          style={{ ...inp, flex: 1, height: "38px" }} placeholder={`الاختيار ${ci + 1}${q.correct === ci ? " ✓" : ""}`} />
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                    <div><label style={lbl}>درجة السؤال</label>
                      <input type="number" value={q.score} onChange={e => updQ(q.id, "score", Number(e.target.value))} style={{ ...inp, height: "38px" }} min={0.5} step={0.5} />
                    </div>
                    <div><label style={lbl}>فيديو شرح (اختياري)</label>
                      <input value={q.videoUrl} onChange={e => updQ(q.id, "videoUrl", e.target.value)} style={{ ...inp, height: "38px" }} placeholder="رابط فيديو YouTube" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{ padding: "16px 24px", borderTop: "1px solid #f0f0f6", display: "flex", gap: "10px", flexShrink: 0 }}>
          {step === 1 ? (
            <>
              <button onClick={onClose} style={{ flex: 1, height: "44px", border: "1.5px solid #ebebf0", borderRadius: "12px", backgroundColor: "#fff", fontFamily: S, fontSize: "14px", fontWeight: 600, color: "#7a7a9a", cursor: "pointer" }}>إلغاء</button>
              <button onClick={() => setStep(2)} disabled={!canNext}
                style={{ flex: 2, height: "44px", border: "none", borderRadius: "12px", backgroundColor: canNext ? "#713dad" : "#e0d0f0", fontFamily: S, fontSize: "14px", fontWeight: 700, color: "#fff", cursor: canNext ? "pointer" : "default" }}>
                التالي: إضافة الأسئلة ←
              </button>
            </>
          ) : (
            <>
              <button onClick={() => setStep(1)} style={{ flex: 1, height: "44px", border: "1.5px solid #ebebf0", borderRadius: "12px", backgroundColor: "#fff", fontFamily: S, fontSize: "14px", fontWeight: 600, color: "#7a7a9a", cursor: "pointer" }}>→ رجوع</button>
              <button onClick={onClose} style={{ flex: 2, height: "44px", border: "none", borderRadius: "12px", backgroundColor: "#713dad", fontFamily: S, fontSize: "14px", fontWeight: 700, color: "#fff", cursor: "pointer" }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = "#5e2d95"}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = "#713dad"}>
                حفظ الاختبار ({questions.length} أسئلة)
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────
   GENERIC CREATE MODAL — Material / Course / Package / QBank / Discount / Quiz
──────────────────────────────────────────────────────*/
function GenericCreateModal({ segment, onClose }: { segment: string; onClose: () => void }) {
  const [uni, setUni]         = useState("");
  const [faculty, setFaculty] = useState("");
  const [spec, setSpec]       = useState("");
  const [year, setYear]       = useState("");
  const [subject, setSubject] = useState("");
  const [name, setName]       = useState("");
  const [price, setPrice]     = useState("");
  const [doctor, setDoctor]   = useState("");
  const [semester, setSemester] = useState("");

  const inp: React.CSSProperties = { width: "100%", height: "44px", border: "1.5px solid #ebebf0", borderRadius: "12px", padding: "0 14px", fontFamily: S, fontSize: "14px", color: "#1a1a2e", outline: "none", textAlign: "right", direction: "rtl", backgroundColor: "#f8f9fc", boxSizing: "border-box" };
  const lbl: React.CSSProperties = { display: "block", fontSize: "13px", fontWeight: 600, color: "#3a3a5c", fontFamily: S, marginBottom: "7px", textAlign: "right" };
  const sel: React.CSSProperties = { ...inp, cursor: "pointer", appearance: "none" };

  const DOCTORS = ["د. محمد سالم", "د. سارة أحمد", "د. عمر حسين", "م. نور الدين", "د. فاطمة منصور", "د. أحمد رشاد"];
  const LECTURE_TYPES = ["نظري", "عملي", "مراجعة", "اختبار"];
  const DISC_TYPES = ["نسبة مئوية", "مبلغ ثابت"];

  const titles: Record<string, string> = {
    "المواد": "إضافة مادة دراسية",
    "الكورسات": "إضافة كورس جديد",
    "الباكدجات": "إنشاء باكدج",
    "بنك الأسئلة": "إضافة بنك أسئلة",
    "الكويزات": "إنشاء كويز جديد",
    "الخصومات": "إنشاء خصم / كود",
  };

  const renderFields = () => {
    const shared = (
      <>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <div><label style={lbl}>الجامعة</label>
            <select value={uni} onChange={e => setUni(e.target.value)} style={sel}>
              <option value="">اختر الجامعة</option>{UNIVERSITIES.map(u => <option key={u}>{u}</option>)}
            </select>
          </div>
          <div><label style={lbl}>الكلية</label>
            <select value={faculty} onChange={e => setFaculty(e.target.value)} style={{ ...sel, opacity: !uni ? 0.5 : 1 }} disabled={!uni}>
              <option value="">اختر الكلية</option>{FACULTIES.map(f => <option key={f}>{f}</option>)}
            </select>
          </div>
          <div><label style={lbl}>التخصص</label>
            <select value={spec} onChange={e => setSpec(e.target.value)} style={sel}>
              <option value="">اختر التخصص</option>{SPECS.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div><label style={lbl}>الفرقة (السنة)</label>
            <select value={year} onChange={e => setYear(e.target.value)} style={sel}>
              <option value="">اختر السنة</option>{YEARS_LIST.map(y => <option key={y}>{y}</option>)}
            </select>
          </div>
        </div>
      </>
    );

    if (segment === "المواد") return (
      <>
        <div><label style={lbl}>اسم المادة *</label><input value={name} onChange={e => setName(e.target.value)} style={inp} placeholder="مثل: الفيزياء العامة" /></div>
        {shared}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <div><label style={lbl}>الفصل الدراسي</label>
            <select value={semester} onChange={e => setSemester(e.target.value)} style={sel}>
              <option value="">اختر الترم</option><option>ترم 1</option><option>ترم 2</option>
            </select>
          </div>
          <div><label style={lbl}>اسم الدكتور</label>
            <select value={doctor} onChange={e => setDoctor(e.target.value)} style={sel}>
              <option value="">اختر الدكتور</option>{DOCTORS.map(d => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div><label style={lbl}>سعر السنتر (ج.م)</label><input type="number" value={price} onChange={e => setPrice(e.target.value)} style={inp} placeholder="0" /></div>
          <div><label style={lbl}>سعر الدكتور (ج.م)</label><input type="number" style={inp} placeholder="0" /></div>
        </div>
        <div><label style={lbl}>تفاصيل المادة</label><textarea style={{ ...inp, height: "72px", padding: "10px 14px", resize: "none" } as React.CSSProperties} placeholder="وصف مختصر..." /></div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <div><label style={lbl}>تاريخ البداية</label><input type="date" style={inp} /></div>
          <div><label style={lbl}>تاريخ النهاية</label><input type="date" style={inp} /></div>
        </div>
        <div><label style={lbl}>صورة المادة</label>
          <label style={{ ...inp, display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", color: "#8a8aa8" } as React.CSSProperties}>
            📷 اختر صورة للمادة<input type="file" accept="image/*" style={{ display: "none" }} />
          </label>
        </div>
      </>
    );

    if (segment === "الكورسات") return (
      <>
        <div><label style={lbl}>عنوان الكورس *</label><input value={name} onChange={e => setName(e.target.value)} style={inp} placeholder="مثل: الفيزياء العامة - محاضرات" /></div>
        {shared}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <div><label style={lbl}>المادة</label>
            <select style={sel}><option value="">اختر المادة</option>{SUBJECTS_LIST.map(s => <option key={s}>{s}</option>)}</select>
          </div>
          <div><label style={lbl}>نوع المحاضرة</label>
            <select style={sel}><option value="">اختر النوع</option>{LECTURE_TYPES.map(t => <option key={t}>{t}</option>)}</select>
          </div>
          <div><label style={lbl}>سعر الكورس (ج.م)</label><input type="number" value={price} onChange={e => setPrice(e.target.value)} style={inp} /></div>
          <div><label style={lbl}>اسم الدكتور</label>
            <select value={doctor} onChange={e => setDoctor(e.target.value)} style={sel}>
              <option value="">اختر الدكتور</option>{DOCTORS.map(d => <option key={d}>{d}</option>)}
            </select>
          </div>
        </div>
        <div><label style={lbl}>الوصف</label><textarea style={{ ...inp, height: "68px", padding: "10px 14px", resize: "none" } as React.CSSProperties} placeholder="وصف الكورس..." /></div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <div><label style={lbl}>رفع ملف الملزمة (اختياري)</label>
            <label style={{ ...inp, display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", color: "#8a8aa8" } as React.CSSProperties}>
              📄 رفع ملف PDF<input type="file" accept=".pdf" style={{ display: "none" }} />
            </label>
          </div>
          <div><label style={lbl}>رفع الفيديو (اختياري)</label>
            <label style={{ ...inp, display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", color: "#8a8aa8" } as React.CSSProperties}>
              🎬 رفع فيديو<input type="file" accept="video/*" style={{ display: "none" }} />
            </label>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", justifyContent: "flex-end" }}>
          <label style={{ fontFamily: S, fontSize: "13px", fontWeight: 600, color: "#3a3a5c" }}>الملزمة مجانية؟</label>
          <input type="checkbox" style={{ width: "18px", height: "18px", accentColor: "#713dad" }} />
        </div>
      </>
    );

    if (segment === "الباكدجات") return (
      <>
        <div><label style={lbl}>اسم الباكدج *</label><input value={name} onChange={e => setName(e.target.value)} style={inp} placeholder="مثل: باكدج الفيزياء الشامل" /></div>
        {shared}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <div><label style={lbl}>سعر الباكدج (ج.م)</label><input type="number" value={price} onChange={e => setPrice(e.target.value)} style={inp} /></div>
          <div><label style={lbl}>نسبة الخصم %</label><input type="number" style={inp} placeholder="مثل: 15" min="0" max="50" /></div>
        </div>
        <div><label style={lbl}>المواد / الكورسات المضمنة</label>
          <select multiple style={{ ...inp, height: "100px" }}>
            {SUBJECTS_LIST.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div><label style={lbl}>الوصف</label><textarea style={{ ...inp, height: "68px", padding: "10px 14px", resize: "none" } as React.CSSProperties} placeholder="وصف الباكدج..." /></div>
      </>
    );

    if (segment === "بنك الأسئلة") return (
      <>
        <div><label style={lbl}>اسم بنك الأسئلة *</label><input value={name} onChange={e => setName(e.target.value)} style={inp} placeholder="مثل: بنك أسئلة الفيزياء" /></div>
        <div><label style={lbl}>وصف البنك</label><textarea style={{ ...inp, height: "68px", padding: "10px 14px", resize: "none" } as React.CSSProperties} placeholder="وصف مختصر..." /></div>
        {shared}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <div><label style={lbl}>الترم</label>
            <select style={sel}><option value="">اختر الترم</option><option>ترم 1</option><option>ترم 2</option></select>
          </div>
          <div><label style={lbl}>المادة</label>
            <select value={subject} onChange={e => setSubject(e.target.value)} style={sel}>
              <option value="">اختر المادة</option>{SUBJECTS_LIST.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>
        <div><label style={lbl}>الكورس</label>
          <select style={sel}><option value="">اختر الكورس</option></select>
        </div>
      </>
    );

    if (segment === "الخصومات") return (
      <>
        <div><label style={lbl}>اسم الخصم / الكود *</label><input value={name} onChange={e => setName(e.target.value)} style={inp} placeholder="مثل: SIGMA20" /></div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <div><label style={lbl}>نوع الخصم</label>
            <select style={sel}><option value="">اختر النوع</option>{DISC_TYPES.map(t => <option key={t}>{t}</option>)}</select>
          </div>
          <div><label style={lbl}>القيمة</label><input type="number" value={price} onChange={e => setPrice(e.target.value)} style={inp} placeholder="مثل: 20" /></div>
        </div>
        <div><label style={lbl}>يطبق على</label>
          <select style={sel}><option value="">اختر</option><option>جميع المنتجات</option><option>الكورسات فقط</option><option>الباكدجات فقط</option><option>الملازم فقط</option></select>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <div><label style={lbl}>تاريخ البداية</label><input type="date" style={inp} /></div>
          <div><label style={lbl}>تاريخ الانتهاء</label><input type="date" style={inp} /></div>
        </div>
        <div><label style={lbl}>الحد الأقصى للاستخدام</label><input type="number" style={inp} placeholder="مثل: 100 (0 = غير محدود)" /></div>
      </>
    );

    return (
      <>
        <div><label style={lbl}>الاسم *</label><input value={name} onChange={e => setName(e.target.value)} style={inp} placeholder="الاسم" /></div>
        {shared}
      </>
    );
  };

  return (
    <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "20px" }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ backgroundColor: "#fff", borderRadius: "22px", width: "100%", maxWidth: "640px", maxHeight: "90vh", display: "flex", flexDirection: "column", boxShadow: "0 24px 64px rgba(0,0,0,0.18)", overflow: "hidden" }}>
        <div style={{ padding: "20px 26px", borderBottom: "1px solid #f0f0f6", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <button onClick={onClose} style={{ width: "34px", height: "34px", borderRadius: "10px", border: "1px solid #ebebf0", backgroundColor: "#f8f8fc", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#7a7a9a" }}>
            <X size={15} />
          </button>
          <h2 style={{ fontFamily: S, fontSize: "18px", fontWeight: 800, color: "#1a1a2e", margin: 0 }}>{titles[segment] || "إنشاء جديد"}</h2>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "22px 26px", display: "flex", flexDirection: "column", gap: "14px" }}>
          {renderFields()}
        </div>
        <div style={{ padding: "16px 26px", borderTop: "1px solid #f0f0f6", display: "flex", gap: "10px", flexShrink: 0 }}>
          <button onClick={onClose} style={{ flex: 1, height: "46px", border: "1.5px solid #ebebf0", borderRadius: "12px", backgroundColor: "#fff", fontFamily: S, fontSize: "14px", fontWeight: 600, color: "#7a7a9a", cursor: "pointer" }}>إلغاء</button>
          <button onClick={onClose} style={{ flex: 2, height: "46px", border: "none", borderRadius: "12px", backgroundColor: "#713dad", fontFamily: S, fontSize: "14px", fontWeight: 700, color: "#fff", cursor: "pointer" }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = "#5e2d95"}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = "#713dad"}>
            {titles[segment]?.split(" ")[0] || "حفظ"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────
   MAIN PAGE
──────────────────────────────────────────────────────*/
export function AcademicContentPage() {
  const [activeSegment, setActiveSegment] = useState("المواد");
  const [showCreate,   setShowCreate]     = useState(false);
  const [showAddNote,  setShowAddNote]    = useState(false);
  const [showAddExam,  setShowAddExam]    = useState(false);
  const [filterUni,    setFilterUni]      = useState("");
  const [filterFaculty, setFilterFaculty] = useState("");
  const [search, setSearch]               = useState("");

  const selSt: React.CSSProperties = { height: "40px", padding: "0 12px", border: "1.5px solid #ebebf0", borderRadius: "10px", fontFamily: S, fontSize: "13px", color: "#3a3a5c", backgroundColor: "#fff", outline: "none", cursor: "pointer", direction: "rtl", appearance: "none", minWidth: "130px" };

  const TableWrap = ({ children }: { children: React.ReactNode }) => (
    <div style={{ backgroundColor: "#fff", borderRadius: "20px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", overflow: "hidden" }}>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: S, direction: "rtl" }}>{children}</table>
      </div>
    </div>
  );

  const rowHover = {
    onMouseEnter: (e: React.MouseEvent<HTMLTableRowElement>) => (e.currentTarget.style.backgroundColor = "#f8f9fc"),
    onMouseLeave: (e: React.MouseEvent<HTMLTableRowElement>) => (e.currentTarget.style.backgroundColor = "transparent"),
  };
  const bdr = (last: boolean) => last ? "none" : "1px solid #f4f4f8";

  const addBtnLabel = activeSegment === "الملازم" ? "إضافة ملازم" : activeSegment === "الاختبارات" ? "إنشاء اختبار" : `إضافة ${activeSegment === "المواد" ? "مادة" : activeSegment === "الكورسات" ? "كورس" : activeSegment === "الباكدجات" ? "باكدج" : activeSegment === "بنك الأسئلة" ? "بنك أسئلة" : activeSegment === "الكويزات" ? "كويز" : activeSegment === "الخصومات" ? "خصم" : "جديد"}`;
  const handleAdd   = () => { if (activeSegment === "الملازم") setShowAddNote(true); else if (activeSegment === "الاختبارات") setShowAddExam(true); else setShowCreate(true); };

  const renderTable = () => {

    /* ── Materials ── */
    if (activeSegment === "المواد") return (
      <TableWrap>
        <thead><tr style={{ backgroundColor: "#f8f9fc" }}>
          {["رقم المادة","اسم المادة","الجامعة","الكلية","السنة","الفصل","اسم الدكتور","سعر السنتر","سعر الدكتور","التخصص","العملية"].map(c=><th key={c} style={thSt}>{c}</th>)}
        </tr></thead>
        <tbody>{subjectsData.map((r,i)=>{const last=i===subjectsData.length-1;return(
          <tr key={r.id} style={{ cursor:"pointer" }} {...rowHover}>
            <td style={{ ...tdSt, color:"#713dad", fontWeight:700, fontSize:"13px", borderBottom:bdr(last) }}>{r.id}</td>
            <td style={{ ...tdSt, fontWeight:600, borderBottom:bdr(last) }}><div>{r.name}</div><div style={{fontSize:"11px",color:"#b0b0c8",marginTop:"2px"}}>{r.students} طالب</div></td>
            <td style={{ ...tdSub, borderBottom:bdr(last) }}>{r.university}</td>
            <td style={{ ...tdSub, borderBottom:bdr(last) }}>{r.faculty}</td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}><span style={{padding:"3px 9px",borderRadius:"10px",fontSize:"12px",fontWeight:600,backgroundColor:"#f0e8f7",color:"#713dad"}}>{r.year}</span></td>
            <td style={{ ...tdSub, borderBottom:bdr(last) }}>{r.semester}</td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}>{r.doctor}</td>
            <td style={{ ...tdSt, fontWeight:700, color:"#22c55e", borderBottom:bdr(last) }}>{r.centerPrice} ج.م</td>
            <td style={{ ...tdSt, fontWeight:700, color:"#3b82f6", borderBottom:bdr(last) }}>{r.doctorPrice} ج.م</td>
            <td style={{ ...tdSub, borderBottom:bdr(last) }}>{r.spec}</td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}><ActBtns /></td>
          </tr>
        );})}</tbody>
      </TableWrap>
    );

    /* ── Courses ── */
    if (activeSegment === "الكورسات") return (
      <TableWrap>
        <thead><tr style={{ backgroundColor:"#f8f9fc" }}>
          {["المعرّف","اسم الكورس","المادة","المحاضر","الساعات","السعر","الطلاب","الحالة","العملية"].map(c=><th key={c} style={thSt}>{c}</th>)}
        </tr></thead>
        <tbody>{coursesData.map((r,i)=>{const last=i===coursesData.length-1;return(
          <tr key={r.id} style={{ cursor:"pointer" }} {...rowHover}>
            <td style={{ ...tdSt, color:"#713dad", fontWeight:700, fontSize:"13px", borderBottom:bdr(last) }}>{r.id}</td>
            <td style={{ ...tdSt, fontWeight:600, borderBottom:bdr(last) }}>{r.name}</td>
            <td style={{ ...tdSub, borderBottom:bdr(last) }}>{r.subject}</td>
            <td style={{ ...tdSub, borderBottom:bdr(last) }}>{r.instructor}</td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}>{r.hours}س</td>
            <td style={{ ...tdSt, fontWeight:700, color:"#22c55e", borderBottom:bdr(last) }}>{r.price} ج.م</td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}>{r.students}</td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}><StatusBadge status={r.status} /></td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}><ActBtns /></td>
          </tr>
        );})}</tbody>
      </TableWrap>
    );

    /* ── Packages ── */
    if (activeSegment === "الباكدجات") return (
      <TableWrap>
        <thead><tr style={{ backgroundColor:"#f8f9fc" }}>
          {["المعرّف","اسم الباكدج","المواد","الكورسات","السعر","الخصم","الطلاب","الحالة","العملية"].map(c=><th key={c} style={thSt}>{c}</th>)}
        </tr></thead>
        <tbody>{packagesData.map((r,i)=>{const last=i===packagesData.length-1;return(
          <tr key={r.id} style={{ cursor:"pointer" }} {...rowHover}>
            <td style={{ ...tdSt, color:"#713dad", fontWeight:700, fontSize:"13px", borderBottom:bdr(last) }}>{r.id}</td>
            <td style={{ ...tdSt, fontWeight:600, borderBottom:bdr(last) }}>{r.name}</td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}>{r.subjects}</td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}>{r.courses}</td>
            <td style={{ ...tdSt, fontWeight:700, borderBottom:bdr(last) }}>{r.price} ج.م</td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}><span style={{backgroundColor:"#f0fdf4",color:"#22c55e",padding:"3px 9px",borderRadius:"20px",fontSize:"12px",fontWeight:700}}>{r.discount}</span></td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}>{r.students}</td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}><StatusBadge status={r.status} /></td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}><ActBtns /></td>
          </tr>
        );})}</tbody>
      </TableWrap>
    );

    /* ── Notes (الملازم) ── */
    if (activeSegment === "الملازم") return (
      <TableWrap>
        <thead><tr style={{ backgroundColor:"#f8f9fc" }}>
          {["كود الملزمة","اسم الملزمة","المادة","الجامعة","الكلية","الفرقة","التخصص","الملف","الحالة","الإحصائيات","العملية"].map(c=><th key={c} style={thSt}>{c}</th>)}
        </tr></thead>
        <tbody>{notesData.map((r,i)=>{const last=i===notesData.length-1;return(
          <tr key={r.id} style={{ cursor:"pointer" }} {...rowHover}>
            <td style={{ ...tdSt, color:"#713dad", fontWeight:700, fontSize:"13px", borderBottom:bdr(last) }}>{r.id}</td>
            <td style={{ ...tdSt, fontWeight:600, borderBottom:bdr(last) }}>
              <div>{r.name}</div>
              <span style={{padding:"2px 7px",borderRadius:"8px",fontSize:"11px",fontWeight:700,backgroundColor:r.type==="مجانية"?"#f0fdf4":"#eff6ff",color:r.type==="مجانية"?"#22c55e":"#3b82f6"}}>{r.type}</span>
            </td>
            <td style={{ ...tdSub, borderBottom:bdr(last) }}>{r.subject}</td>
            <td style={{ ...tdSub, borderBottom:bdr(last) }}>{r.university}</td>
            <td style={{ ...tdSub, borderBottom:bdr(last) }}>{r.faculty}</td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}><span style={{padding:"3px 9px",borderRadius:"10px",fontSize:"12px",fontWeight:600,backgroundColor:"#f0e8f7",color:"#713dad"}}>{r.year}</span></td>
            <td style={{ ...tdSub, borderBottom:bdr(last) }}>{r.spec}</td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}>
              <div style={{display:"flex",alignItems:"center",gap:"5px"}}><Download size={13} color="#3b82f6" strokeWidth={1.6}/><span style={{fontSize:"12px",color:"#3b82f6",fontWeight:600}}>{r.file}</span></div>
            </td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}><StatusBadge status={r.status} /></td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}>
              <div><span style={{fontSize:"12px",color:"#6a6a8a",fontFamily:S}}><strong style={{color:"#713dad"}}>{r.views.toLocaleString()}</strong> مشاهدة</span></div>
              <div><span style={{fontSize:"12px",color:"#6a6a8a",fontFamily:S,marginTop:"2px"}}><strong style={{color:"#3b82f6"}}>{r.downloads.toLocaleString()}</strong> تحميل</span></div>
            </td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}><ActBtns /></td>
          </tr>
        );})}</tbody>
      </TableWrap>
    );

    /* ── Question Bank ── */
    if (activeSegment === "بنك الأسئلة") return (
      <TableWrap>
        <thead><tr style={{ backgroundColor:"#f8f9fc" }}>
          {["كود البنك","اسم المادة","الجامعة","الكلية","التخصص","الفرقة","الكورس","عدد الأسئلة","الحالة","العملية"].map(c=><th key={c} style={thSt}>{c}</th>)}
        </tr></thead>
        <tbody>{questionBanksData.map((r,i)=>{const last=i===questionBanksData.length-1;return(
          <tr key={r.id} style={{ cursor:"pointer" }} {...rowHover}>
            <td style={{ ...tdSt, color:"#8b5cf6", fontWeight:700, fontSize:"13px", borderBottom:bdr(last) }}>{r.id}</td>
            <td style={{ ...tdSt, fontWeight:600, borderBottom:bdr(last) }}>{r.name}</td>
            <td style={{ ...tdSub, borderBottom:bdr(last) }}>{r.university}</td>
            <td style={{ ...tdSub, borderBottom:bdr(last) }}>{r.faculty}</td>
            <td style={{ ...tdSub, borderBottom:bdr(last) }}>{r.spec}</td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}><span style={{padding:"3px 9px",borderRadius:"10px",fontSize:"12px",fontWeight:600,backgroundColor:"#f0e8f7",color:"#713dad"}}>{r.year}</span></td>
            <td style={{ ...tdSub, borderBottom:bdr(last) }}>{r.course}</td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}><span style={{backgroundColor:"#f0e8f7",color:"#713dad",padding:"3px 10px",borderRadius:"20px",fontSize:"12px",fontWeight:700}}>{r.questions} سؤال</span></td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}><StatusBadge status={r.status} /></td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}><ActBtns /></td>
          </tr>
        );})}</tbody>
      </TableWrap>
    );

    /* ── Exams (الاختبارات) ── */
    if (activeSegment === "الاختبارات") return (
      <TableWrap>
        <thead><tr style={{ backgroundColor:"#f8f9fc" }}>
          {["كود الاختبار","العنوان","المادة","المحاضرة","الحالة","الدرجة الكلية","الوقت المحدد","الأسئلة","العملية"].map(c=><th key={c} style={thSt}>{c}</th>)}
        </tr></thead>
        <tbody>{examsData.map((r,i)=>{const last=i===examsData.length-1;return(
          <tr key={r.id} style={{ cursor:"pointer" }} {...rowHover}>
            <td style={{ ...tdSt, color:"#713dad", fontWeight:700, fontSize:"13px", borderBottom:bdr(last) }}>{r.id}</td>
            <td style={{ ...tdSt, fontWeight:600, borderBottom:bdr(last) }}>{r.title}</td>
            <td style={{ ...tdSub, borderBottom:bdr(last) }}>{r.subject}</td>
            <td style={{ ...tdSub, borderBottom:bdr(last) }}>{r.lecture}</td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}><StatusBadge status={r.status} /></td>
            <td style={{ ...tdSt, fontWeight:700, borderBottom:bdr(last) }}>{r.totalScore} درجة</td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}><span style={{padding:"3px 9px",borderRadius:"10px",fontSize:"12px",fontWeight:600,backgroundColor:"#fffbeb",color:"#f59e0b"}}>{r.duration}</span></td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}><span style={{backgroundColor:"#eff6ff",color:"#3b82f6",padding:"3px 10px",borderRadius:"20px",fontSize:"12px",fontWeight:700}}>{r.questions}</span></td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}><ActBtns /></td>
          </tr>
        );})}</tbody>
      </TableWrap>
    );

    /* ── Quizzes ── */
    if (activeSegment === "الكويزات") return (
      <TableWrap>
        <thead><tr style={{ backgroundColor:"#f8f9fc" }}>
          {["المعرّف","اسم الكويز","الكورس","الأسئلة","المدة","المحاولات","الحالة","العملية"].map(c=><th key={c} style={thSt}>{c}</th>)}
        </tr></thead>
        <tbody>{quizzesData.map((r,i)=>{const last=i===quizzesData.length-1;return(
          <tr key={r.id} style={{ cursor:"pointer" }} {...rowHover}>
            <td style={{ ...tdSt, color:"#713dad", fontWeight:700, fontSize:"13px", borderBottom:bdr(last) }}>{r.id}</td>
            <td style={{ ...tdSt, fontWeight:600, borderBottom:bdr(last) }}>{r.name}</td>
            <td style={{ ...tdSub, borderBottom:bdr(last) }}>{r.course}</td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}>{r.questions}</td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}>{r.duration}</td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}>{r.attempts}</td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}><StatusBadge status={r.status} /></td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}><ActBtns /></td>
          </tr>
        );})}</tbody>
      </TableWrap>
    );

    /* ── Discounts ── */
    if (activeSegment === "الخصومات") return (
      <TableWrap>
        <thead><tr style={{ backgroundColor:"#f8f9fc" }}>
          {["المعرّف","اسم الخصم","النوع","القيمة","يطبق على","الاستخدامات","ينتهي","الحالة","العملية"].map(c=><th key={c} style={thSt}>{c}</th>)}
        </tr></thead>
        <tbody>{discountsData.map((r,i)=>{const last=i===discountsData.length-1;return(
          <tr key={r.id} style={{ cursor:"pointer" }} {...rowHover}>
            <td style={{ ...tdSt, color:"#713dad", fontWeight:700, fontSize:"13px", borderBottom:bdr(last) }}>{r.id}</td>
            <td style={{ ...tdSt, fontWeight:600, borderBottom:bdr(last) }}>{r.name}</td>
            <td style={{ ...tdSub, borderBottom:bdr(last) }}>{r.type}</td>
            <td style={{ ...tdSt, fontWeight:700, color:"#f97316", borderBottom:bdr(last) }}>{r.value}</td>
            <td style={{ ...tdSub, borderBottom:bdr(last) }}>{r.applies}</td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}>{r.used}</td>
            <td style={{ ...tdSub, borderBottom:bdr(last) }}>{r.expires}</td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}><StatusBadge status={r.status} /></td>
            <td style={{ ...tdSt, borderBottom:bdr(last) }}><ActBtns /></td>
          </tr>
        );})}</tbody>
      </TableWrap>
    );

    return null;
  };

  return (
    <div style={{ padding: "28px 28px 40px", display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <button onClick={handleAdd}
          style={{ display: "flex", alignItems: "center", gap: "7px", padding: "10px 20px", backgroundColor: "#713dad", color: "#fff", border: "none", borderRadius: "12px", fontFamily: S, fontSize: "14px", fontWeight: 600, cursor: "pointer" }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = "#5e2d95"}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = "#713dad"}>
          <Plus size={16} strokeWidth={2.5} />{addBtnLabel}
        </button>
        <div style={{ textAlign: "right" }}>
          <h1 style={{ fontSize: "26px", fontWeight: 800, color: "#1a1a2e", fontFamily: S, margin: 0 }}>المحتوى الأكاديمي</h1>
          <p style={{ fontSize: "14px", color: "#9090b0", fontFamily: S, margin: "4px 0 0 0" }}>إدارة المواد والكورسات والمحتوى التعليمي</p>
        </div>
      </div>

      {/* Filters */}
      <div style={{ backgroundColor: "#fff", borderRadius: "16px", padding: "14px 18px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 6px rgba(0,0,0,0.04)", display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", flex: "1 1 200px" }}>
          <div style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", color: "#c0c0d0", pointerEvents: "none" }}>
            <Search size={15} strokeWidth={1.6} />
          </div>
          <input type="text" placeholder="بحث..." value={search} onChange={e => setSearch(e.target.value)}
            style={{ width: "100%", height: "40px", backgroundColor: "#f4f5fa", border: "1.5px solid transparent", borderRadius: "10px", padding: "0 36px 0 12px", fontFamily: S, fontSize: "13px", color: "#1a1a2e", outline: "none", direction: "rtl", textAlign: "right", boxSizing: "border-box" }} />
        </div>
        <select value={filterUni} onChange={e => setFilterUni(e.target.value)} style={selSt}>
          <option value="">جميع الجامعات</option>{UNIVERSITIES.map(u => <option key={u} value={u}>{u}</option>)}
        </select>
        <select value={filterFaculty} onChange={e => setFilterFaculty(e.target.value)} style={selSt}>
          <option value="">جميع الكليات</option>{FACULTIES.map(f => <option key={f} value={f}>{f}</option>)}
        </select>
        <select style={selSt}><option value="">التخصص</option>{SPECS.map(s => <option key={s}>{s}</option>)}</select>
        <select style={selSt}><option value="">السنة</option>{YEARS_LIST.map(y => <option key={y}>{y}</option>)}</select>
      </div>

      {/* Segmented Control */}
      <div style={{ backgroundColor: "#fff", borderRadius: "16px", padding: "6px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 6px rgba(0,0,0,0.04)", display: "flex", gap: "4px", overflowX: "auto", scrollbarWidth: "none" }}>
        {SEGMENTS.map(({ key, icon: Icon }) => {
          const isA = activeSegment === key;
          return (
            <button key={key} onClick={() => setActiveSegment(key)}
              style={{ padding: "9px 16px", borderRadius: "10px", border: "none", cursor: "pointer", fontFamily: S, fontSize: "13px", fontWeight: isA ? 600 : 400, color: isA ? "#713dad" : "#7a7a9a", backgroundColor: isA ? "#f0e8f7" : "transparent", transition: "all 0.18s", display: "flex", alignItems: "center", gap: "6px", whiteSpace: "nowrap" }}
              onMouseEnter={e => { if (!isA) e.currentTarget.style.backgroundColor = "#f8f8fc"; }}
              onMouseLeave={e => { if (!isA) e.currentTarget.style.backgroundColor = "transparent"; }}>
              <Icon size={15} strokeWidth={1.6} />{key}
            </button>
          );
        })}
      </div>

      {/* Table */}
      {renderTable()}

      {showCreate  && <GenericCreateModal segment={activeSegment} onClose={() => setShowCreate(false)} />}
      {showAddNote && <AddNoteModal onClose={() => setShowAddNote(false)} />}
      {showAddExam && <AddExamModal onClose={() => setShowAddExam(false)} />}
    </div>
  );
}
