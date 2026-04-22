import { useState } from "react";
import { Save, Globe, Smartphone, Bell, Database, ChevronLeft, Upload, ToggleLeft, ToggleRight, Shield, Mail, RefreshCw, AlertTriangle } from "lucide-react";

const S = "'Cairo', sans-serif";

const SECTIONS = [
  { key: "general",       label: "إعدادات عامة",     icon: Globe },
  { key: "app",           label: "إدارة التطبيق",    icon: Smartphone },
  { key: "notifications", label: "الإشعارات",        icon: Bell },
  { key: "system",        label: "إعدادات النظام",   icon: Database },
];

/* ─── Helpers ─── */
const inputStyle: React.CSSProperties = {
  width: "100%", height: "44px", border: "1.5px solid #e8e8f0", borderRadius: "12px",
  padding: "0 14px", fontFamily: S, fontSize: "14px", color: "#1a1a2e", outline: "none",
  direction: "rtl", textAlign: "right", backgroundColor: "#f8f9fc", boxSizing: "border-box",
  transition: "border-color 0.2s",
};

const labelStyle: React.CSSProperties = {
  display: "block", fontSize: "13px", fontWeight: 600, color: "#3a3a5c",
  fontFamily: S, marginBottom: "7px", textAlign: "right",
};

const helpStyle: React.CSSProperties = {
  fontSize: "12px", color: "#9090b0", fontFamily: S, marginTop: "5px", textAlign: "right",
};

function SettingRow({ label, desc, children }: { label: string; desc?: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", borderBottom: "1px solid #f4f5fa" }}>
      <div style={{ flexShrink: 0 }}>{children}</div>
      <div style={{ textAlign: "right", flex: 1, paddingRight: "16px" }}>
        <div style={{ fontFamily: S, fontSize: "14px", fontWeight: 600, color: "#1a1a2e" }}>{label}</div>
        {desc && <div style={{ fontFamily: S, fontSize: "12px", color: "#9090b0", marginTop: "2px" }}>{desc}</div>}
      </div>
    </div>
  );
}

function Toggle({ value, onChange, color = "#713dad" }: { value: boolean; onChange: (v: boolean) => void; color?: string }) {
  return (
    <button onClick={() => onChange(!value)} style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", alignItems: "center", color: value ? color : "#c0c0d0", transition: "color 0.2s" }}>
      {value ? <ToggleRight size={36} strokeWidth={1.6} fill={color} color="#fff" /> : <ToggleLeft size={36} strokeWidth={1.6} />}
    </button>
  );
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ backgroundColor: "#fff", borderRadius: "20px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", overflow: "hidden", marginBottom: "16px" }}>
      <div style={{ padding: "16px 22px", borderBottom: "1.5px solid #f4f4f8", textAlign: "right" }}>
        <span style={{ fontFamily: S, fontSize: "15px", fontWeight: 700, color: "#1a1a2e" }}>{title}</span>
      </div>
      <div style={{ padding: "8px 22px 16px" }}>{children}</div>
    </div>
  );
}

/* ─── Section Contents ─── */
function GeneralSettings() {
  const [lang, setLang] = useState("ar");
  const [currency, setCurrency] = useState("SAR");
  return (
    <div>
      <SectionCard title="هوية المنصة">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", paddingTop: "14px" }}>
          <div style={{ gridColumn: "1 / -1" }}>
            <label style={labelStyle}>اسم المنصة</label>
            <input defaultValue="Sigma" style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>الوصف المختصر</label>
            <input defaultValue="منصة Sigma التعليمية" style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>البريد الرسمي</label>
            <input defaultValue="info@sigma.edu" style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>رقم التواصل</label>
            <input defaultValue="+966 50 000 0000" style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>الرابط الرسمي</label>
            <input defaultValue="https://sigma.edu" style={inputStyle} />
          </div>
        </div>
      </SectionCard>

      <SectionCard title="الشعار والمظهر">
        <div style={{ paddingTop: "14px", display: "flex", gap: "16px", alignItems: "flex-start", flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: "200px" }}>
            <label style={labelStyle}>شعار المنصة</label>
            <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px 16px", borderRadius: "12px", border: "1.5px dashed #ebebf0", cursor: "pointer", backgroundColor: "#f8f9fc", textAlign: "right" }}>
              <input type="file" style={{ display: "none" }} accept="image/*" />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: S, fontSize: "13px", fontWeight: 600, color: "#3a3a5c" }}>رفع شعار جديد</div>
                <div style={{ fontFamily: S, fontSize: "11px", color: "#9090b0", marginTop: "2px" }}>PNG، SVG — الحد الأقصى 2MB</div>
              </div>
              <Upload size={20} color="#9090b0" strokeWidth={1.6} />
            </label>
          </div>
          <div style={{ flex: 1, minWidth: "200px" }}>
            <label style={labelStyle}>اللون الرئيسي</label>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              {["#713dad", "#3b82f6", "#22c55e", "#ef4444", "#f59e0b", "#8b5cf6"].map(c => (
                <button key={c} style={{ width: "32px", height: "32px", borderRadius: "8px", backgroundColor: c, border: c === "#713dad" ? "3px solid #1a1a2e" : "2px solid transparent", cursor: "pointer", transition: "all 0.15s" }} />
              ))}
            </div>
            <p style={helpStyle}>اللون الرئيسي الحالي: #713dad</p>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="الإعدادات الإقليمية">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "14px", paddingTop: "14px" }}>
          <div>
            <label style={labelStyle}>اللغة الافتراضية</label>
            <select value={lang} onChange={e => setLang(e.target.value)} style={{ ...inputStyle, cursor: "pointer", appearance: "none" }}>
              <option value="ar">العربية</option>
              <option value="en">English</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>العملة</label>
            <select value={currency} onChange={e => setCurrency(e.target.value)} style={{ ...inputStyle, cursor: "pointer", appearance: "none" }}>
              <option value="SAR">ريال سعودي (ر.س)</option>
              <option value="EGP">جنيه مصري (ج.م)</option>
              <option value="AED">درهم إماراتي</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>المنطقة الزمنية</label>
            <select style={{ ...inputStyle, cursor: "pointer", appearance: "none" }}>
              <option>UTC+3 (السعودية)</option>
              <option>UTC+2 (مصر)</option>
              <option>UTC+4 (الإمارات)</option>
            </select>
          </div>
        </div>
      </SectionCard>

      <div style={{ display: "flex", justifyContent: "flex-start", gap: "8px", marginTop: "4px" }}>
        <button style={{ display: "flex", alignItems: "center", gap: "7px", padding: "11px 24px", borderRadius: "12px", border: "none", backgroundColor: "#713dad", color: "#fff", fontFamily: S, fontSize: "14px", fontWeight: 700, cursor: "pointer" }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#5e2d95")}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#713dad")}>
          <Save size={15} strokeWidth={2} />حفظ الإعدادات
        </button>
      </div>
    </div>
  );
}

function AppSettings() {
  const [features, setFeatures] = useState({
    registration: true, wallet: true, points: true, installments: true,
    quiz: true, packages: true, freeNotes: false, maintenance: false,
  });
  const toggle = (key: keyof typeof features) => setFeatures(p => ({ ...p, [key]: !p[key] }));

  return (
    <div>
      <SectionCard title="ميزات المنصة">
        {[
          { key: "registration", label: "التسجيل الجديد",        desc: "السماح بإنشاء حسابات جديدة" },
          { key: "wallet",       label: "المحفظة الإلكترونية",   desc: "تفعيل نظام المحفظة للطلاب" },
          { key: "points",       label: "نقاط المكافآت",         desc: "منح نقاط عند إتمام الطلبات" },
          { key: "installments", label: "نظام الأقساط",          desc: "السماح بالدفع على دفعات" },
          { key: "quiz",         label: "الكويزات التفاعلية",    desc: "تفعيل نظام الاختبارات" },
          { key: "packages",     label: "الباكدجات",             desc: "عرض وبيع الحزم التعليمية" },
          { key: "freeNotes",    label: "الملازم المجانية",      desc: "السماح بتحميل ملازم مجانية" },
        ].map(f => (
          <SettingRow key={f.key} label={f.label} desc={f.desc}>
            <Toggle value={features[f.key as keyof typeof features]} onChange={() => toggle(f.key as keyof typeof features)} />
          </SettingRow>
        ))}
      </SectionCard>

      <SectionCard title="وضع الصيانة">
        <SettingRow label="تفعيل وضع الصيانة" desc="إيقاف الوصول للمستخدمين مؤقتاً أثناء التحديثات">
          <Toggle value={features.maintenance} onChange={() => toggle("maintenance")} color="#ef4444" />
        </SettingRow>
        {features.maintenance && (
          <div style={{ margin: "12px 0 4px", padding: "12px 16px", backgroundColor: "#fef2f2", borderRadius: "10px", border: "1px solid #fee2e2", display: "flex", alignItems: "center", gap: "10px", justifyContent: "flex-end" }}>
            <span style={{ fontFamily: S, fontSize: "13px", color: "#ef4444", fontWeight: 600, textAlign: "right" }}>
              تحذير: وضع الصيانة مفعّل — المستخدمون لا يستطيعون الوصول للمنصة الآن
            </span>
            <AlertTriangle size={18} color="#ef4444" strokeWidth={1.8} />
          </div>
        )}
      </SectionCard>

      <SectionCard title="حدود النظام">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", paddingTop: "14px" }}>
          <div>
            <label style={labelStyle}>الحد الأقصى لحجم الملف (MB)</label>
            <input type="number" defaultValue="500" style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>الحد الأقصى لجلسات المستخدمين</label>
            <input type="number" defaultValue="5000" style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>مدة انتهاء الجلسة (دقيقة)</label>
            <input type="number" defaultValue="120" style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>الحد الأقصى للأقساط لكل طلب</label>
            <input type="number" defaultValue="12" style={inputStyle} />
          </div>
        </div>
      </SectionCard>

      <div style={{ display: "flex", justifyContent: "flex-start" }}>
        <button style={{ display: "flex", alignItems: "center", gap: "7px", padding: "11px 24px", borderRadius: "12px", border: "none", backgroundColor: "#713dad", color: "#fff", fontFamily: S, fontSize: "14px", fontWeight: 700, cursor: "pointer" }}>
          <Save size={15} strokeWidth={2} />حفظ الإعدادات
        </button>
      </div>
    </div>
  );
}

function NotificationSettings() {
  const [settings, setSettings] = useState({
    emailNewOrder:    true,  smsNewOrder:    false, pushNewOrder:    true,
    emailPayment:     true,  smsPayment:     true,  pushPayment:     true,
    emailInstallment: true,  smsInstallment: true,  pushInstallment: false,
    emailNewUser:     false, smsNewUser:     false, pushNewUser:     true,
    emailReports:     true,  smsReports:     false, pushReports:     false,
  });
  const toggle = (key: string) => setSettings(p => ({ ...p, [key]: !p[key as keyof typeof p] }));

  const rows = [
    { label: "طلب جديد",        email: "emailNewOrder",    sms: "smsNewOrder",    push: "pushNewOrder" },
    { label: "دفعة جديدة",      email: "emailPayment",    sms: "smsPayment",    push: "pushPayment" },
    { label: "قسط متأخر",       email: "emailInstallment", sms: "smsInstallment", push: "pushInstallment" },
    { label: "مستخدم جديد",     email: "emailNewUser",    sms: "smsNewUser",    push: "pushNewUser" },
    { label: "تقرير يومي",      email: "emailReports",    sms: "smsReports",    push: "pushReports" },
  ];

  return (
    <div>
      <SectionCard title="قنوات الإشعارات">
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", direction: "rtl" }}>
            <thead>
              <tr style={{ backgroundColor: "#f8f9fc" }}>
                <th style={{ padding: "12px 16px", textAlign: "right", fontSize: "13px", fontWeight: 600, color: "#8a8aa8", borderBottom: "1.5px solid #f0f0f6", fontFamily: S }}>الحدث</th>
                {[
                  { label: "بريد إلكتروني", icon: Mail },
                  { label: "رسالة SMS", icon: Smartphone },
                  { label: "إشعار Push", icon: Bell },
                ].map(col => (
                  <th key={col.label} style={{ padding: "12px 16px", textAlign: "center", fontSize: "13px", fontWeight: 600, color: "#8a8aa8", borderBottom: "1.5px solid #f0f0f6", fontFamily: S }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "5px" }}>
                      <col.icon size={13} strokeWidth={1.8} />{col.label}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={row.label} style={{ borderBottom: i < rows.length - 1 ? "1px solid #f4f4f8" : "none" }}>
                  <td style={{ padding: "14px 16px", textAlign: "right", fontFamily: S, fontSize: "14px", fontWeight: 500, color: "#1a1a2e" }}>{row.label}</td>
                  {[row.email, row.sms, row.push].map(k => (
                    <td key={k} style={{ padding: "14px 16px", textAlign: "center" }}>
                      <Toggle value={settings[k as keyof typeof settings]} onChange={() => toggle(k)} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <SectionCard title="إعدادات البريد الإلكتروني">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", paddingTop: "14px" }}>
          <div><label style={labelStyle}>بريد المُرسِل</label><input defaultValue="noreply@sigma.edu" style={inputStyle} /></div>
          <div><label style={labelStyle}>اسم المُرسِل</label><input defaultValue="منصة Sigma" style={inputStyle} /></div>
          <div><label style={labelStyle}>SMTP Server</label><input defaultValue="smtp.sigma.edu" style={inputStyle} /></div>
          <div><label style={labelStyle}>SMTP Port</label><input defaultValue="587" style={inputStyle} /></div>
        </div>
      </SectionCard>

      <div style={{ display: "flex", justifyContent: "flex-start" }}>
        <button style={{ display: "flex", alignItems: "center", gap: "7px", padding: "11px 24px", borderRadius: "12px", border: "none", backgroundColor: "#713dad", color: "#fff", fontFamily: S, fontSize: "14px", fontWeight: 700, cursor: "pointer" }}>
          <Save size={15} strokeWidth={2} />حفظ إعدادات الإشعارات
        </button>
      </div>
    </div>
  );
}

function SystemSettings() {
  return (
    <div>
      <SectionCard title="معلومات النظام">
        {[
          { label: "إصدار النظام",     v: "v2.4.1" },
          { label: "آخر تحديث",        v: "21/04/2026" },
          { label: "حالة الخادم",      v: <span style={{ color: "#22c55e", fontWeight: 700, fontFamily: S }}>● يعمل بشكل طبيعي</span> },
          { label: "استخدام قاعدة البيانات", v: "4.2 GB / 20 GB (21%)" },
          { label: "مساحة التخزين",    v: "128 GB / 500 GB (25.6%)" },
        ].map(r => (
          <div key={r.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #f4f5fa" }}>
            <span style={{ fontFamily: S, fontSize: "14px", color: "#1a1a2e", fontWeight: 500 }}>{r.v}</span>
            <span style={{ fontFamily: S, fontSize: "13px", color: "#9090b0" }}>{r.label}</span>
          </div>
        ))}
      </SectionCard>

      <SectionCard title="الأمان">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", paddingTop: "14px" }}>
          <div>
            <label style={labelStyle}>مفتاح API العام</label>
            <div style={{ position: "relative" }}>
              <input defaultValue="pk_live_sigma_xxxxxxxxxxxxxxxx" readOnly style={{ ...inputStyle, backgroundColor: "#f0e8f7", fontFamily: "monospace", color: "#713dad", fontWeight: 600 }} />
            </div>
          </div>
          <div>
            <label style={labelStyle}>مفتاح API الخاص</label>
            <input type="password" defaultValue="sk_live_sigma_xxxxxxxxxxxxxxxx" readOnly style={{ ...inputStyle, backgroundColor: "#f0e8f7", fontFamily: "monospace", color: "#713dad", fontWeight: 600 }} />
          </div>
        </div>
        <div style={{ marginTop: "14px" }}>
          <SettingRow label="التحقق الثنائي (2FA)" desc="إلزامي لجميع المشرفين">
            <Toggle value={true} onChange={() => {}} />
          </SettingRow>
          <SettingRow label="تشفير البيانات (TLS)" desc="تشفير جميع الاتصالات">
            <Toggle value={true} onChange={() => {}} />
          </SettingRow>
          <SettingRow label="حماية CSRF" desc="حماية من طلبات التزوير">
            <Toggle value={true} onChange={() => {}} />
          </SettingRow>
        </div>
      </SectionCard>

      <SectionCard title="النسخ الاحتياطي">
        <SettingRow label="نسخ احتياطي تلقائي يومي" desc="يتم النسخ يومياً عند الساعة 3 صباحاً">
          <Toggle value={true} onChange={() => {}} />
        </SettingRow>
        <div style={{ marginTop: "14px", display: "flex", gap: "10px" }}>
          <button style={{ display: "flex", alignItems: "center", gap: "7px", padding: "10px 18px", borderRadius: "10px", border: "1.5px solid #ebebf0", backgroundColor: "#fff", fontFamily: S, fontSize: "13px", fontWeight: 600, color: "#7a7a9a", cursor: "pointer" }}>
            <RefreshCw size={14} strokeWidth={1.8} />نسخ احتياطي الآن
          </button>
          <button style={{ display: "flex", alignItems: "center", gap: "7px", padding: "10px 18px", borderRadius: "10px", border: "1.5px solid #ebebf0", backgroundColor: "#fff", fontFamily: S, fontSize: "13px", fontWeight: 600, color: "#7a7a9a", cursor: "pointer" }}>
            <Database size={14} strokeWidth={1.8} />استعادة نسخة احتياطية
          </button>
          <div style={{ marginRight: "auto", padding: "10px 14px", backgroundColor: "#f0fdf4", borderRadius: "10px", border: "1px solid #dcfce7" }}>
            <span style={{ fontFamily: S, fontSize: "13px", color: "#22c55e", fontWeight: 600 }}>آخر نسخة: اليوم 03:00 صباحاً ✓</span>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="المنطقة الخطرة">
        <div style={{ padding: "16px", backgroundColor: "#fef2f2", borderRadius: "14px", border: "1.5px solid #fee2e2" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", justifyContent: "flex-end", marginBottom: "12px" }}>
            <span style={{ fontFamily: S, fontSize: "15px", fontWeight: 700, color: "#ef4444" }}>تحذير — إجراءات لا يمكن عكسها</span>
            <Shield size={20} color="#ef4444" strokeWidth={1.8} />
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <button style={{ display: "flex", alignItems: "center", gap: "6px", padding: "9px 16px", borderRadius: "10px", border: "1.5px solid #ef4444", backgroundColor: "#fff", color: "#ef4444", fontFamily: S, fontSize: "13px", fontWeight: 600, cursor: "pointer" }}>
              <RefreshCw size={13} />إعادة تعيين الإعدادات
            </button>
            <button style={{ display: "flex", alignItems: "center", gap: "6px", padding: "9px 16px", borderRadius: "10px", border: "none", backgroundColor: "#ef4444", color: "#fff", fontFamily: S, fontSize: "13px", fontWeight: 700, cursor: "pointer" }}>
              <AlertTriangle size={13} />حذف جميع البيانات
            </button>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

/* ─── Main ─── */
export function SettingsPage() {
  const [active, setActive] = useState("general");

  const renderContent = () => {
    if (active === "general")       return <GeneralSettings />;
    if (active === "app")           return <AppSettings />;
    if (active === "notifications") return <NotificationSettings />;
    if (active === "system")        return <SystemSettings />;
    return null;
  };

  return (
    <div style={{ padding: "28px 28px 40px" }}>
      {/* Header */}
      <div style={{ marginBottom: "22px", textAlign: "right" }}>
        <h1 style={{ fontSize: "26px", fontWeight: 800, color: "#1a1a2e", fontFamily: S, margin: 0, lineHeight: 1.2 }}>الإعدادات</h1>
        <p style={{ fontSize: "14px", color: "#9090b0", fontFamily: S, margin: "4px 0 0 0" }}>إدارة إعدادات المنصة والنظام</p>
      </div>

      {/* Two-column layout — RTL: nav on right, content on left */}
      <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: "20px", alignItems: "start" }}>

        {/* Right: nav */}
        <div style={{ backgroundColor: "#fff", borderRadius: "18px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", overflow: "hidden", position: "sticky", top: "24px" }}>
          {SECTIONS.map((sec, i) => {
            const isA = active === sec.key;
            return (
              <button key={sec.key} onClick={() => setActive(sec.key)}
                style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", padding: "14px 16px", border: "none", backgroundColor: isA ? "#f0e8f7" : "#fff", color: isA ? "#713dad" : "#6a6a8a", cursor: "pointer", borderBottom: i < SECTIONS.length - 1 ? "1px solid #f4f4f8" : "none", transition: "all 0.15s" }}
                onMouseEnter={e => { if (!isA) e.currentTarget.style.backgroundColor = "#f8f8fc"; }}
                onMouseLeave={e => { if (!isA) e.currentTarget.style.backgroundColor = "#fff"; }}>
                <ChevronLeft size={14} color={isA ? "#713dad" : "#d0d0e0"} strokeWidth={2} />
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontFamily: S, fontSize: "14px", fontWeight: isA ? 700 : 400 }}>{sec.label}</span>
                  <div style={{ width: "32px", height: "32px", borderRadius: "9px", backgroundColor: isA ? "#f0e8f7" : "#f4f5fa", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <sec.icon size={16} color={isA ? "#713dad" : "#9090b0"} strokeWidth={1.6} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Left: content */}
        <div>{renderContent()}</div>
      </div>
    </div>
  );
}
