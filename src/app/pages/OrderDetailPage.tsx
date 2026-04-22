import { useState, useRef } from "react";
import type { ElementType } from "react";
import { useParams, useNavigate } from "react-router";
import { ordersData } from "./OrdersPage";
import {
  ChevronRight, CheckCircle, XCircle, Edit3, Save, Printer, Download,
  ArrowRightLeft, Upload, Plus, Trash2, Phone, Mail, Lock, Unlock,
  Package, CreditCard, Tag, Layers, FileText, User, Clock,
} from "lucide-react";

const S = "'Cairo', sans-serif";

/* ─── Types ─── */
type OrderItem = {
  id: number; name: string; subject: string; type: string;
  doctor: string; doctorPrice: number; centerPrice: number; status: string;
};

type Installment = {
  id: number; date: string; amount: number; status: "مدفوع" | "غير مدفوع";
  notes: string; receiptName: string;
};

/* ─── Mock multi-item orders ─── */
const ITEM_SETS: Record<string, OrderItem[]> = {
  default: [
    { id: 1, name: "كورس الفيزياء العامة — محاضرات", subject: "فيزياء عامة 1", type: "كورس", doctor: "د. محمد سالم",   doctorPrice: 200, centerPrice: 250, status: "نشط" },
    { id: 2, name: "كورس الفيزياء العامة — تمارين",   subject: "فيزياء عامة 1", type: "كورس", doctor: "د. محمد سالم",   doctorPrice: 100, centerPrice: 150, status: "نشط" },
    { id: 3, name: "ملزمة الفيزياء — الترم الأول",    subject: "فيزياء عامة 1", type: "ملزمة", doctor: "د. محمد سالم",  doctorPrice:  60, centerPrice:  90, status: "نشط" },
  ],
  "ORD-10233": [
    { id: 1, name: "كورس الكيمياء العضوية — نظري",    subject: "كيمياء عضوية",  type: "كورس", doctor: "د. سارة أحمد",   doctorPrice: 220, centerPrice: 260, status: "نشط" },
    { id: 2, name: "باكدج الكيمياء الشامل",           subject: "كيمياء عضوية",  type: "باكدج", doctor: "د. سارة أحمد",  doctorPrice: 380, centerPrice: 340, status: "نشط" },
  ],
  "ORD-10234": [
    { id: 1, name: "كورس الفيزياء العامة — محاضرات",  subject: "فيزياء عامة 1", type: "كورس", doctor: "د. محمد سالم",   doctorPrice: 200, centerPrice: 250, status: "نشط" },
    { id: 2, name: "كورس الفيزياء العامة — تمارين",   subject: "فيزياء عامة 1", type: "كورس", doctor: "د. محمد سالم",   doctorPrice: 100, centerPrice: 150, status: "نشط" },
    { id: 3, name: "ملزمة الفيزياء — الترم الأول",    subject: "فيزياء عامة 1", type: "ملزمة", doctor: "د. محمد سالم",  doctorPrice:  60, centerPrice:  90, status: "نشط" },
  ],
  "ORD-10230": [
    { id: 1, name: "بنك أسئلة الفيزياء — كامل",      subject: "فيزياء عامة 1", type: "بنك أسئلة", doctor: "د. محمد سالم", doctorPrice: 100, centerPrice: 200, status: "نشط" },
  ],
};

const VOL_DISCOUNTS = [
  { id: "v1", minItems: 2, percent: 5,  desc: "خصم 5% عند شراء مادتين أو أكثر" },
  { id: "v2", minItems: 3, percent: 10, desc: "خصم 10% عند شراء 3 مواد أو أكثر" },
  { id: "v3", minItems: 5, percent: 15, desc: "خصم 15% عند شراء 5 مواد أو أكثر" },
];

const PACKAGES = [
  { id: "p1", name: "باكدج الفيزياء الشامل",   items: ["محاضرات", "تمارين", "ملزمة"],   percent: 15 },
  { id: "p2", name: "باكدج الكيمياء والأحياء", items: ["كيمياء عضوية", "أحياء جزيئية"], percent: 20 },
  { id: "p3", name: "باكدج الرياضيات الكاملة", items: ["رياضيات 1", "رياضيات 2"],        percent: 12 },
];

const PAYMENT_METHODS = ["فودافون كاش", "تحويل بنكي", "كاش"];

/* ─── Helpers ─── */
function statusColors(s: string) {
  const m: Record<string, { bg: string; c: string }> = {
    "مكتملة":        { bg: "#f0fdf4", c: "#22c55e" },
    "تحت المراجعة": { bg: "#fffbeb", c: "#f59e0b" },
    "معلقة":         { bg: "#fff7ed", c: "#f97316" },
    "ملغية":         { bg: "#fef2f2", c: "#ef4444" },
    "قسط جارٍ":      { bg: "#eff6ff", c: "#3b82f6" },
  };
  return m[s] || { bg: "#f4f5fa", c: "#7a7a9a" };
}

function StatusBadge({ status, large }: { status: string; large?: boolean }) {
  const { bg, c } = statusColors(status);
  return (
    <span style={{ padding: large ? "6px 16px" : "3px 10px", borderRadius: "20px", fontSize: large ? "14px" : "12px", fontWeight: 700, fontFamily: S, backgroundColor: bg, color: c }}>
      {status}
    </span>
  );
}

function SectionCard({ title, icon: Icon, accent = "#713dad", locked, children }: { title: string; icon: ElementType; accent?: string; locked?: boolean; children: React.ReactNode }) {
  return (
    <div style={{ backgroundColor: "#fff", borderRadius: "18px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", overflow: "hidden" }}>
      <div style={{ padding: "15px 20px", borderBottom: "1.5px solid #f4f4f8", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          {locked && <Lock size={13} color="#c0c0d0" strokeWidth={1.8} />}
          {!locked && <Unlock size={13} color="#c0c0d0" strokeWidth={1.8} />}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "15px", fontWeight: 700, color: "#1a1a2e", fontFamily: S }}>{title}</span>
          <div style={{ width: "34px", height: "34px", borderRadius: "10px", backgroundColor: `${accent}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon size={17} strokeWidth={1.6} color={accent} />
          </div>
        </div>
      </div>
      <div style={{ padding: "16px 20px" }}>{children}</div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string | React.ReactNode }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #f4f5fa" }}>
      <span style={{ fontSize: "14px", color: "#1a1a2e", fontFamily: S, fontWeight: 500 }}>{value}</span>
      <span style={{ fontSize: "13px", color: "#9090b0", fontFamily: S }}>{label}</span>
    </div>
  );
}

function NumInput({ value, onChange, locked }: { value: number; onChange: (v: number) => void; locked: boolean }) {
  if (locked) return <span style={{ fontFamily: S, fontSize: "14px", fontWeight: 600, color: "#1a1a2e" }}>{value.toLocaleString()} ر.س</span>;
  return (
    <input
      type="number" value={value} onChange={e => onChange(Number(e.target.value))}
      style={{ width: "90px", height: "34px", border: "1.5px solid #e0d5f5", borderRadius: "8px", padding: "0 8px", fontFamily: S, fontSize: "13px", color: "#1a1a2e", outline: "none", textAlign: "right", backgroundColor: "#faf8ff", direction: "rtl" }}
    />
  );
}

/* ─── Main Component ─── */
export function OrderDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const order = ordersData.find(o => o.id === id) || ordersData[0];

  const isReview = order.status === "تحت المراجعة";
  const isCompleted = order.status === "مكتملة";
  const isPending = order.status === "معلقة";
  const isEditable = !isCompleted;

  /* ─── State ─── */
  const [items, setItems] = useState<OrderItem[]>(
    ITEM_SETS[order.id] || ITEM_SETS.default
  );
  const [paymentMethod, setPaymentMethod] = useState(
    order.payment === "تحويل بنكي" || order.payment === "كاش" || order.payment === "فودافون كاش"
      ? order.payment : "فودافون كاش"
  );
  const [paymentType, setPaymentType] = useState<"كاش" | "قسط">(
    order.orderType === "أقساط" ? "قسط" : "كاش"
  );
  const [discountType, setDiscountType] = useState<"none" | "manual" | "volume" | "package">("none");
  const [manualPct, setManualPct] = useState(0);
  const [selectedPackage, setSelectedPackage] = useState("");
  const [installments, setInstallments] = useState<Installment[]>([
    { id: 1, date: "2026-04-20", amount: Math.round(Number(order.amount.replace(/,/g, "")) * 0.5), status: "مدفوع",     notes: "دفع مقدم", receiptName: "receipt_1.jpg" },
    { id: 2, date: "2026-05-20", amount: Math.round(Number(order.amount.replace(/,/g, "")) * 0.5), status: "غير مدفوع", notes: "",          receiptName: "" },
  ]);
  const [editPrices, setEditPrices] = useState(false);
  const receiptRef = useRef<HTMLInputElement>(null);
  const [showRejectPanel, setShowRejectPanel] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [rejected, setRejected] = useState(false);

  /* ─── Calculations ─── */
  const itemsTotal = items.reduce((s, it) => s + it.doctorPrice + it.centerPrice, 0);

  const getVolumeDiscount = () => {
    const matching = VOL_DISCOUNTS.filter(v => items.length >= v.minItems);
    if (!matching.length) return 0;
    return matching[matching.length - 1].percent;
  };

  const getPackageDiscount = () => {
    const pkg = PACKAGES.find(p => p.id === selectedPackage);
    return pkg ? pkg.percent : 0;
  };

  const discountPct =
    discountType === "manual"  ? manualPct :
    discountType === "volume"  ? getVolumeDiscount() :
    discountType === "package" ? getPackageDiscount() : 0;

  const discountAmt = Math.round(itemsTotal * discountPct / 100);
  const finalTotal = itemsTotal - discountAmt;
  const paidAmt = paymentType === "كاش"
    ? finalTotal
    : installments.filter(i => i.status === "مدفوع").reduce((s, i) => s + i.amount, 0);
  const remaining = finalTotal - paidAmt;

  /* ─── Item handlers ─── */
  const updateItem = (id: number, field: keyof OrderItem, val: number) => {
    setItems(prev => prev.map(it => it.id === id ? { ...it, [field]: val } : it));
  };
  const removeItem = (id: number) => setItems(prev => prev.filter(it => it.id !== id));

  /* ─── Installment handlers ─── */
  const addInstallment = () => {
    const newId = Math.max(0, ...installments.map(i => i.id)) + 1;
    setInstallments(prev => [...prev, { id: newId, date: "", amount: 0, status: "غير مدفوع", notes: "", receiptName: "" }]);
  };
  const updateInst = <K extends keyof Installment>(id: number, field: K, val: Installment[K]) => {
    setInstallments(prev => prev.map(i => i.id === id ? { ...i, [field]: val } : i));
  };
  const removeInst = (id: number) => setInstallments(prev => prev.filter(i => i.id !== id));
  const toggleInstStatus = (id: number) => {
    setInstallments(prev => prev.map(i => i.id === id ? { ...i, status: i.status === "مدفوع" ? "غير مدفوع" : "مدفوع" } : i));
  };

  /* ─── Action buttons per status ─── */
  const renderActions = () => {
    const btn = (label: string, Icon: ElementType, bg: string, c: string, solid?: boolean, onClick?: () => void) => (
      <button key={label} onClick={onClick}
        style={{ display: "flex", alignItems: "center", gap: "6px", padding: "9px 16px", backgroundColor: solid ? c : bg, color: solid ? "#fff" : c, border: `1.5px solid ${c}28`, borderRadius: "11px", fontFamily: S, fontSize: "13px", fontWeight: 600, cursor: "pointer", transition: "all 0.15s" }}
        onMouseEnter={e => { e.currentTarget.style.backgroundColor = c; e.currentTarget.style.color = "#fff"; }}
        onMouseLeave={e => { e.currentTarget.style.backgroundColor = solid ? c : bg; e.currentTarget.style.color = solid ? "#fff" : c; }}
      >
        <Icon size={14} strokeWidth={2} />{label}
      </button>
    );

    if (isReview) return (
      <>
        {btn("قبول", CheckCircle, "#f0fdf4", "#22c55e", true)}
        {btn("رفض", XCircle, "#fef2f2", "#ef4444", showRejectPanel, () => setShowRejectPanel(!showRejectPanel))}
        {btn("تعديل", Edit3, "#f0e8f7", "#713dad")}
        {btn("حفظ", Save, "#f0e8f7", "#713dad")}
        {btn("تحويل لقسط", ArrowRightLeft, "#eff6ff", "#3b82f6")}
        {btn("رفع الوصل", Upload, "#f5f3ff", "#8b5cf6")}
      </>
    );

    if (isCompleted) return (
      <>
        {btn("طباعة", Printer, "#f4f5fa", "#6a6a8a")}
        {btn("تحميل الفاتورة", Download, "#f0e8f7", "#713dad")}
        {btn("عرض الوصل", FileText, "#eff6ff", "#3b82f6")}
      </>
    );

    if (isPending) return (
      <>
        {btn("استكمال", CheckCircle, "#f0fdf4", "#22c55e", true)}
        {btn("تعديل", Edit3, "#f0e8f7", "#713dad")}
        {btn("حفظ", Save, "#f0e8f7", "#713dad")}
        {btn("تحويل لقسط", ArrowRightLeft, "#eff6ff", "#3b82f6")}
      </>
    );

    return null;
  };

  /* ─── Payment method icons ─── */
  const pmIcon = (m: string) => m === "فودافون كاش" ? "📱" : m === "تحويل بنكي" ? "🏦" : "💵";

  /* ─── Summary row ─── */
  const SumRow = ({ label, value, highlight, color }: { label: string; value: string; highlight?: boolean; color?: string }) => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: "1px solid #f4f5fa" }}>
      <span style={{ fontSize: highlight ? "16px" : "14px", fontWeight: highlight ? 800 : 600, color: color || (highlight ? "#1a1a2e" : "#1a1a2e"), fontFamily: S }}>{value}</span>
      <span style={{ fontSize: "13px", color: "#9090b0", fontFamily: S }}>{label}</span>
    </div>
  );

  /* ─── Type badge ─── */
  const typeBadge = (t: string) => {
    const m: Record<string, { bg: string; c: string }> = {
      "كورس": { bg: "#eff6ff", c: "#3b82f6" }, "ملزمة": { bg: "#fffbeb", c: "#f59e0b" },
      "باكدج": { bg: "#f5f3ff", c: "#8b5cf6" }, "بنك أسئلة": { bg: "#f0fdf4", c: "#22c55e" },
    };
    const s = m[t] || { bg: "#f4f5fa", c: "#7a7a9a" };
    return <span style={{ padding: "2px 8px", borderRadius: "12px", fontSize: "11px", fontWeight: 700, fontFamily: S, backgroundColor: s.bg, color: s.c }}>{t}</span>;
  };

  return (
    <div style={{ padding: "24px 28px 40px", display: "flex", flexDirection: "column", gap: "18px" }}>

      {/* ── Header bar ── */}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
          {/* Actions */}
          <div style={{ display: "flex", gap: "7px", flexWrap: "wrap" }}>
            {renderActions()}
          </div>
          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ fontSize: "15px", fontWeight: 700, color: "#1a1a2e", fontFamily: S }}>{order.id}</span>
            <ChevronRight size={13} color="#c0c0d0" />
            <button onClick={() => navigate("/orders")} style={{ fontSize: "14px", color: "#713dad", fontFamily: S, fontWeight: 600, background: "none", border: "none", cursor: "pointer", padding: 0 }}>الطلبات</button>
          </div>
        </div>

        {/* ── Reject Reason Panel ── */}
        {showRejectPanel && !rejected && (
          <div style={{ backgroundColor: "#fef2f2", borderRadius: "14px", padding: "16px 20px", border: "1.5px solid #fecaca", display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", justifyContent: "flex-end" }}>
              <span style={{ fontFamily: S, fontSize: "14px", fontWeight: 700, color: "#ef4444" }}>سبب الرفض</span>
              <XCircle size={16} color="#ef4444" strokeWidth={1.8} />
            </div>
            <textarea
              value={rejectReason}
              onChange={e => setRejectReason(e.target.value)}
              placeholder="أدخل سبب رفض الطلب بوضوح..."
              style={{ width: "100%", minHeight: "80px", border: "1.5px solid #fca5a5", borderRadius: "10px", padding: "10px 14px", fontFamily: S, fontSize: "13px", color: "#1a1a2e", outline: "none", textAlign: "right", direction: "rtl", backgroundColor: "#fff", resize: "vertical", boxSizing: "border-box" }}
            />
            <div style={{ display: "flex", gap: "8px", justifyContent: "flex-start" }}>
              <button onClick={() => { setShowRejectPanel(false); setRejectReason(""); }}
                style={{ padding: "8px 18px", borderRadius: "10px", border: "1.5px solid #ebebf0", backgroundColor: "#fff", fontFamily: S, fontSize: "13px", fontWeight: 600, color: "#7a7a9a", cursor: "pointer" }}>
                إلغاء
              </button>
              <button
                onClick={() => { if (rejectReason.trim()) { setRejected(true); setShowRejectPanel(false); } }}
                disabled={!rejectReason.trim()}
                style={{ padding: "8px 20px", borderRadius: "10px", border: "none", backgroundColor: rejectReason.trim() ? "#ef4444" : "#fca5a5", fontFamily: S, fontSize: "13px", fontWeight: 700, color: "#fff", cursor: rejectReason.trim() ? "pointer" : "default", transition: "background-color 0.15s" }}
                onMouseEnter={e => { if (rejectReason.trim()) e.currentTarget.style.backgroundColor = "#dc2626"; }}
                onMouseLeave={e => { if (rejectReason.trim()) e.currentTarget.style.backgroundColor = "#ef4444"; }}>
                تأكيد الرفض
              </button>
            </div>
          </div>
        )}

        {/* ── Rejection confirmation ── */}
        {rejected && (
          <div style={{ backgroundColor: "#fef2f2", borderRadius: "14px", padding: "14px 20px", border: "1.5px solid #fecaca", display: "flex", alignItems: "center", gap: "12px", justifyContent: "flex-end" }}>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: S, fontSize: "14px", fontWeight: 700, color: "#ef4444" }}>تم رفض الطلب</div>
              <div style={{ fontFamily: S, fontSize: "13px", color: "#6a6a8a", marginTop: "3px" }}>السبب: {rejectReason}</div>
            </div>
            <XCircle size={20} color="#ef4444" strokeWidth={1.8} style={{ flexShrink: 0 }} />
          </div>
        )}
      </div>

      {/* ── Status bar ── */}
      <div style={{ backgroundColor: "#fff", borderRadius: "14px", padding: "14px 20px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 6px rgba(0,0,0,0.04)", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
        <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ fontSize: "13px", color: "#9090b0", fontFamily: S }}>{order.date}</span>
          <span style={{ color: "#e0e0ee" }}>|</span>
          <span style={{ fontSize: "13px", color: "#6a6a8a", fontFamily: S }}>{order.university}</span>
          <span style={{ color: "#e0e0ee" }}>|</span>
          <span style={{ fontSize: "13px", color: "#6a6a8a", fontFamily: S }}>{order.faculty}</span>
          {order.spec && <><span style={{ color: "#e0e0ee" }}>|</span><span style={{ fontSize: "13px", color: "#6a6a8a", fontFamily: S }}>{order.spec}</span></>}
          {order.year && <><span style={{ color: "#e0e0ee" }}>|</span><span style={{ fontSize: "12px", backgroundColor: "#f0e8f7", color: "#713dad", padding: "2px 8px", borderRadius: "10px", fontFamily: S, fontWeight: 600 }}>{order.year}</span></>}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <StatusBadge status={order.status} large />
          <span style={{ fontSize: "14px", fontWeight: 700, color: "#713dad", fontFamily: S }}>#{order.id}</span>
        </div>
      </div>

      {/* ── Two-column layout (RTL: 2fr RIGHT + 1fr LEFT) ── */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "18px", alignItems: "start" }}>

        {/* ── RIGHT COLUMN: main editing ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

          {/* Order Items */}
          <SectionCard title="عناصر الطلب" icon={Layers} accent="#713dad" locked={isCompleted}>
            {/* Edit toggle */}
            {!isCompleted && (
              <div style={{ display: "flex", justifyContent: "flex-start", marginBottom: "14px" }}>
                <button onClick={() => setEditPrices(!editPrices)}
                  style={{ display: "flex", alignItems: "center", gap: "6px", padding: "7px 14px", borderRadius: "10px", border: `1.5px solid ${editPrices ? "#713dad" : "#ebebf0"}`, backgroundColor: editPrices ? "#f0e8f7" : "#fff", color: editPrices ? "#713dad" : "#7a7a9a", fontFamily: S, fontSize: "13px", fontWeight: 600, cursor: "pointer" }}>
                  <Edit3 size={13} strokeWidth={2} />
                  {editPrices ? "إيقاف التعديل" : "تعديل الأسعار"}
                </button>
              </div>
            )}

            {/* Items table */}
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", direction: "rtl" }}>
                <thead>
                  <tr style={{ backgroundColor: "#f8f9fc" }}>
                    {["المنتج", "النوع", "الدكتور", "سعر الدكتور", "سعر السنتر", "الإجمالي", "الحالة", ...(editPrices ? [""] : [])].map(c => (
                      <th key={c} style={{ padding: "11px 14px", textAlign: "right", fontSize: "12px", fontWeight: 600, color: "#8a8aa8", borderBottom: "1.5px solid #f0f0f6", whiteSpace: "nowrap", fontFamily: S }}>{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {items.map((it, i) => (
                    <tr key={it.id} style={{ borderBottom: i < items.length - 1 ? "1px solid #f4f4f8" : "none" }}
                      onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#f8f9fc")}
                      onMouseLeave={e => (e.currentTarget.style.backgroundColor = "transparent")}>
                      <td style={{ padding: "13px 14px", textAlign: "right" }}>
                        <div style={{ fontSize: "14px", fontWeight: 600, color: "#1a1a2e", fontFamily: S }}>{it.name}</div>
                        <div style={{ fontSize: "12px", color: "#b0b0c8", fontFamily: S, marginTop: "2px" }}>{it.subject}</div>
                      </td>
                      <td style={{ padding: "13px 14px", textAlign: "right" }}>{typeBadge(it.type)}</td>
                      <td style={{ padding: "13px 14px", textAlign: "right", fontSize: "13px", color: "#6a6a8a", fontFamily: S, whiteSpace: "nowrap" }}>{it.doctor}</td>
                      <td style={{ padding: "13px 14px", textAlign: "right" }}>
                        <NumInput value={it.doctorPrice} onChange={v => updateItem(it.id, "doctorPrice", v)} locked={!editPrices || isCompleted} />
                      </td>
                      <td style={{ padding: "13px 14px", textAlign: "right" }}>
                        <NumInput value={it.centerPrice} onChange={v => updateItem(it.id, "centerPrice", v)} locked={!editPrices || isCompleted} />
                      </td>
                      <td style={{ padding: "13px 14px", textAlign: "right", fontWeight: 700, color: "#1a1a2e", fontFamily: S, fontSize: "14px" }}>
                        {(it.doctorPrice + it.centerPrice).toLocaleString()} ر.س
                      </td>
                      <td style={{ padding: "13px 14px", textAlign: "right" }}>
                        <span style={{ padding: "3px 9px", borderRadius: "12px", fontSize: "11px", fontWeight: 700, fontFamily: S, backgroundColor: "#f0fdf4", color: "#22c55e" }}>{it.status}</span>
                      </td>
                      {editPrices && (
                        <td style={{ padding: "13px 14px", textAlign: "right" }}>
                          <button onClick={() => removeItem(it.id)}
                            style={{ width: "28px", height: "28px", borderRadius: "8px", border: "none", backgroundColor: "#fef2f2", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#ef4444" }}>
                            <Trash2 size={13} strokeWidth={1.8} />
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
                {/* Totals row */}
                <tfoot>
                  <tr style={{ backgroundColor: "#f8f9fc", borderTop: "1.5px solid #f0f0f6" }}>
                    <td colSpan={3} style={{ padding: "11px 14px", textAlign: "right", fontSize: "13px", fontWeight: 700, color: "#6a6a8a", fontFamily: S }}>إجمالي العناصر ({items.length})</td>
                    <td style={{ padding: "11px 14px", textAlign: "right", fontSize: "13px", fontWeight: 700, color: "#713dad", fontFamily: S }}>
                      {items.reduce((s, i) => s + i.doctorPrice, 0).toLocaleString()} ر.س
                    </td>
                    <td style={{ padding: "11px 14px", textAlign: "right", fontSize: "13px", fontWeight: 700, color: "#3b82f6", fontFamily: S }}>
                      {items.reduce((s, i) => s + i.centerPrice, 0).toLocaleString()} ر.س
                    </td>
                    <td style={{ padding: "11px 14px", textAlign: "right", fontSize: "15px", fontWeight: 800, color: "#1a1a2e", fontFamily: S }}>
                      {itemsTotal.toLocaleString()} ر.س
                    </td>
                    <td colSpan={editPrices ? 2 : 1} />
                  </tr>
                </tfoot>
              </table>
            </div>
          </SectionCard>

          {/* Payment Method */}
          <SectionCard title="طريقة الدفع" icon={CreditCard} accent="#3b82f6" locked={isCompleted}>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {PAYMENT_METHODS.map(m => {
                const isSelected = paymentMethod === m;
                return (
                  <button key={m}
                    onClick={() => isEditable && setPaymentMethod(m)}
                    style={{
                      flex: "1 1 140px", padding: "14px 16px", borderRadius: "14px",
                      border: `2px solid ${isSelected ? "#3b82f6" : "#e8e8f0"}`,
                      backgroundColor: isSelected ? "#eff6ff" : "#fafafa",
                      cursor: isEditable ? "pointer" : "default",
                      display: "flex", alignItems: "center", gap: "10px",
                      transition: "all 0.15s", justifyContent: "flex-end",
                    }}
                    onMouseEnter={e => { if (isEditable && !isSelected) e.currentTarget.style.borderColor = "#3b82f6"; }}
                    onMouseLeave={e => { if (!isSelected) e.currentTarget.style.borderColor = "#e8e8f0"; }}>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontFamily: S, fontSize: "14px", fontWeight: 600, color: isSelected ? "#3b82f6" : "#3a3a5c" }}>{m}</div>
                      {isSelected && <div style={{ fontFamily: S, fontSize: "11px", color: "#3b82f6", marginTop: "2px" }}>✓ محدد</div>}
                    </div>
                    <span style={{ fontSize: "22px" }}>{pmIcon(m)}</span>
                  </button>
                );
              })}
            </div>

            {/* Cash / Installment toggle */}
            <div style={{ marginTop: "16px" }}>
              <div style={{ fontSize: "13px", color: "#9090b0", fontFamily: S, marginBottom: "8px", textAlign: "right" }}>نوع الدفع</div>
              <div style={{ display: "flex", backgroundColor: "#f4f5fa", borderRadius: "12px", padding: "4px", width: "fit-content", marginRight: "auto" }}>
                {(["كاش", "قسط"] as const).map(t => (
                  <button key={t} onClick={() => isEditable && setPaymentType(t)}
                    style={{ padding: "8px 24px", borderRadius: "9px", border: "none", cursor: isEditable ? "pointer" : "default", fontFamily: S, fontSize: "14px", fontWeight: paymentType === t ? 700 : 400, color: paymentType === t ? "#713dad" : "#7a7a9a", backgroundColor: paymentType === t ? "#fff" : "transparent", boxShadow: paymentType === t ? "0 1px 4px rgba(0,0,0,0.08)" : "none", transition: "all 0.15s" }}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </SectionCard>

          {/* Discount */}
          <SectionCard title="الخصومات" icon={Tag} accent="#f97316" locked={isCompleted}>
            {/* Discount type selector */}
            <div style={{ display: "flex", gap: "8px", marginBottom: "16px", flexWrap: "wrap" }}>
              {[
                { key: "none",    label: "بدون خصم",    icon: "—" },
                { key: "manual",  label: "خصم يدوي",     icon: "%" },
                { key: "volume",  label: "خصم حجمي",     icon: "📦" },
                { key: "package", label: "باكدج",         icon: "🎁" },
              ].map(d => {
                const isA = discountType === d.key;
                return (
                  <button key={d.key} onClick={() => isEditable && setDiscountType(d.key as typeof discountType)}
                    style={{ display: "flex", alignItems: "center", gap: "6px", padding: "9px 16px", borderRadius: "11px", border: `1.5px solid ${isA ? "#f97316" : "#e8e8f0"}`, backgroundColor: isA ? "#fff7ed" : "#fafafa", color: isA ? "#f97316" : "#7a7a9a", fontFamily: S, fontSize: "13px", fontWeight: isA ? 700 : 400, cursor: isEditable ? "pointer" : "default", transition: "all 0.15s" }}>
                    <span>{d.icon}</span>{d.label}
                  </button>
                );
              })}
            </div>

            {/* Manual discount */}
            {discountType === "manual" && (
              <div style={{ backgroundColor: "#fff7ed", borderRadius: "12px", padding: "14px 16px", border: "1px solid #fed7aa" }}>
                <div style={{ fontSize: "13px", color: "#9090b0", fontFamily: S, marginBottom: "8px", textAlign: "right" }}>نسبة الخصم اليدوي</div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", justifyContent: "flex-end" }}>
                  <span style={{ fontSize: "15px", fontWeight: 700, color: "#f97316", fontFamily: S }}>{manualPct}% = {discountAmt.toLocaleString()} ر.س</span>
                  <input type="range" min={0} max={50} value={manualPct} onChange={e => setManualPct(Number(e.target.value))}
                    style={{ width: "180px", accentColor: "#f97316", direction: "ltr" }} disabled={!isEditable} />
                  <input type="number" value={manualPct} onChange={e => setManualPct(Math.min(50, Math.max(0, Number(e.target.value))))}
                    style={{ width: "64px", height: "36px", border: "1.5px solid #fed7aa", borderRadius: "8px", padding: "0 8px", fontFamily: S, fontSize: "14px", fontWeight: 700, color: "#f97316", outline: "none", textAlign: "center", backgroundColor: "#fff" }}
                    disabled={!isEditable} />
                  <span style={{ fontFamily: S, fontSize: "13px", color: "#9090b0" }}>%</span>
                </div>
              </div>
            )}

            {/* Volume discount */}
            {discountType === "volume" && (
              <div style={{ backgroundColor: "#fff7ed", borderRadius: "12px", padding: "14px 16px", border: "1px solid #fed7aa" }}>
                <div style={{ fontSize: "13px", fontWeight: 600, color: "#6a6a8a", fontFamily: S, marginBottom: "10px", textAlign: "right" }}>الخصومات الحجمية المتاحة</div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {VOL_DISCOUNTS.map(v => {
                    const eligible = items.length >= v.minItems;
                    const active = eligible && items.length < (VOL_DISCOUNTS.find(vv => vv.minItems > v.minItems)?.minItems || 99);
                    const isCurrent = discountPct === v.percent && eligible;
                    return (
                      <div key={v.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", borderRadius: "10px", backgroundColor: isCurrent ? "#f0fdf4" : eligible ? "#fafafa" : "#f4f5fa", border: `1.5px solid ${isCurrent ? "#22c55e" : eligible ? "#e8e8f0" : "#f0f0f0"}` }}>
                        <span style={{ fontFamily: S, fontSize: "13px", fontWeight: 700, color: isCurrent ? "#22c55e" : eligible ? "#f97316" : "#b0b0c8" }}>
                          {v.percent}% خصم {isCurrent ? "✓ مطبق" : eligible ? "(مؤهل)" : `(يحتاج ${v.minItems} عناصر)`}
                        </span>
                        <span style={{ fontFamily: S, fontSize: "13px", color: eligible ? "#3a3a5c" : "#b0b0c8" }}>{v.desc}</span>
                      </div>
                    );
                  })}
                </div>
                {discountPct > 0 && (
                  <div style={{ marginTop: "10px", textAlign: "left", fontFamily: S, fontSize: "14px", fontWeight: 700, color: "#f97316" }}>
                    الخصم المطبق: {discountPct}% = {discountAmt.toLocaleString()} ر.س
                  </div>
                )}
              </div>
            )}

            {/* Package */}
            {discountType === "package" && (
              <div style={{ backgroundColor: "#fff7ed", borderRadius: "12px", padding: "14px 16px", border: "1px solid #fed7aa" }}>
                <div style={{ fontSize: "13px", fontWeight: 600, color: "#6a6a8a", fontFamily: S, marginBottom: "10px", textAlign: "right" }}>اختر الباكدج</div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {PACKAGES.map(pkg => {
                    const isA = selectedPackage === pkg.id;
                    return (
                      <button key={pkg.id} onClick={() => isEditable && setSelectedPackage(isA ? "" : pkg.id)}
                        style={{ padding: "12px 16px", borderRadius: "12px", border: `1.5px solid ${isA ? "#f97316" : "#e8e8f0"}`, backgroundColor: isA ? "#fff7ed" : "#fff", cursor: isEditable ? "pointer" : "default", textAlign: "right", transition: "all 0.15s" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span style={{ fontFamily: S, fontSize: "13px", fontWeight: 700, color: isA ? "#f97316" : "#3a3a5c" }}>
                            {pkg.percent}% خصم {isA ? "✓" : ""}
                          </span>
                          <span style={{ fontFamily: S, fontSize: "14px", fontWeight: 600, color: "#1a1a2e" }}>{pkg.name}</span>
                        </div>
                        <div style={{ marginTop: "5px", fontFamily: S, fontSize: "12px", color: "#9090b0", textAlign: "right" }}>
                          {pkg.items.join(" · ")}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </SectionCard>

          {/* Installment Table — shown when paymentType = قسط */}
          {paymentType === "قسط" && (
            <SectionCard title="جدول الأقساط" icon={Package} accent="#0ea5e9" locked={isCompleted}>
              <div style={{ overflowX: "auto", marginBottom: "12px" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", direction: "rtl" }}>
                  <thead>
                    <tr style={{ backgroundColor: "#f8f9fc" }}>
                      {["تاريخ الدفع", "المبلغ", "الحالة", "ملاحظات", "الوصل", ""].map(c => (
                        <th key={c} style={{ padding: "11px 14px", textAlign: "right", fontSize: "12px", fontWeight: 600, color: "#8a8aa8", borderBottom: "1.5px solid #f0f0f6", whiteSpace: "nowrap", fontFamily: S }}>{c}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {installments.map((inst, i) => (
                      <tr key={inst.id} style={{ borderBottom: i < installments.length - 1 ? "1px solid #f4f4f8" : "none" }}>
                        {/* Date */}
                        <td style={{ padding: "10px 14px", textAlign: "right" }}>
                          {isCompleted ? (
                            <span style={{ fontFamily: S, fontSize: "13px", color: "#3a3a5c" }}>{inst.date}</span>
                          ) : (
                            <input type="date" value={inst.date} onChange={e => updateInst(inst.id, "date", e.target.value)}
                              style={{ height: "34px", border: "1.5px solid #e0e8f5", borderRadius: "8px", padding: "0 8px", fontFamily: S, fontSize: "13px", color: "#1a1a2e", outline: "none", backgroundColor: "#f8f9ff" }} />
                          )}
                        </td>
                        {/* Amount */}
                        <td style={{ padding: "10px 14px", textAlign: "right" }}>
                          {isCompleted ? (
                            <span style={{ fontFamily: S, fontSize: "13px", fontWeight: 700, color: "#1a1a2e" }}>{inst.amount.toLocaleString()} ر.س</span>
                          ) : (
                            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                              <span style={{ fontFamily: S, fontSize: "12px", color: "#9090b0" }}>ر.س</span>
                              <input type="number" value={inst.amount} onChange={e => updateInst(inst.id, "amount", Number(e.target.value))}
                                style={{ width: "90px", height: "34px", border: "1.5px solid #e0e8f5", borderRadius: "8px", padding: "0 8px", fontFamily: S, fontSize: "13px", color: "#1a1a2e", outline: "none", textAlign: "right", backgroundColor: "#f8f9ff", direction: "rtl" }} />
                            </div>
                          )}
                        </td>
                        {/* Status */}
                        <td style={{ padding: "10px 14px", textAlign: "right" }}>
                          <button onClick={() => !isCompleted && toggleInstStatus(inst.id)}
                            style={{ padding: "4px 12px", borderRadius: "14px", border: "none", cursor: isCompleted ? "default" : "pointer", fontFamily: S, fontSize: "12px", fontWeight: 700, backgroundColor: inst.status === "مدفوع" ? "#f0fdf4" : "#fef2f2", color: inst.status === "مدفوع" ? "#22c55e" : "#ef4444" }}>
                            {inst.status}
                          </button>
                        </td>
                        {/* Notes */}
                        <td style={{ padding: "10px 14px", textAlign: "right" }}>
                          {isCompleted ? (
                            <span style={{ fontFamily: S, fontSize: "13px", color: "#9090b0" }}>{inst.notes || "—"}</span>
                          ) : (
                            <input value={inst.notes} onChange={e => updateInst(inst.id, "notes", e.target.value)}
                              placeholder="ملاحظة..."
                              style={{ width: "130px", height: "34px", border: "1.5px solid #e8e8f0", borderRadius: "8px", padding: "0 8px", fontFamily: S, fontSize: "13px", color: "#1a1a2e", outline: "none", direction: "rtl", textAlign: "right", backgroundColor: "#f8f9ff" }} />
                          )}
                        </td>
                        {/* Receipt */}
                        <td style={{ padding: "10px 14px", textAlign: "right" }}>
                          {isCompleted ? (
                            <button style={{ display: "flex", alignItems: "center", gap: "4px", padding: "5px 10px", borderRadius: "8px", border: "none", backgroundColor: inst.receiptName ? "#eff6ff" : "#f4f5fa", cursor: inst.receiptName ? "pointer" : "default", color: inst.receiptName ? "#3b82f6" : "#c0c0d0", fontFamily: S, fontSize: "12px", fontWeight: 600 }}>
                              <FileText size={12} />
                              {inst.receiptName ? "عرض الوصل" : "لا يوجد"}
                            </button>
                          ) : (
                            <label style={{ display: "flex", alignItems: "center", gap: "4px", padding: "5px 10px", borderRadius: "8px", border: `1.5px solid ${inst.receiptName ? "#3b82f6" : "#e8e8f0"}`, backgroundColor: inst.receiptName ? "#eff6ff" : "#fff", cursor: "pointer", color: inst.receiptName ? "#3b82f6" : "#7a7a9a", fontFamily: S, fontSize: "12px", fontWeight: 600, whiteSpace: "nowrap" }}>
                              <Upload size={12} />
                              {inst.receiptName ? inst.receiptName.substring(0, 12) + "…" : "رفع الوصل"}
                              <input type="file" accept="image/*,.pdf" style={{ display: "none" }}
                                onChange={e => { if (e.target.files?.[0]) updateInst(inst.id, "receiptName", e.target.files[0].name); }} />
                            </label>
                          )}
                        </td>
                        {/* Delete */}
                        <td style={{ padding: "10px 14px", textAlign: "right" }}>
                          {!isCompleted && (
                            <button onClick={() => removeInst(inst.id)}
                              style={{ width: "28px", height: "28px", borderRadius: "8px", border: "none", backgroundColor: "#fef2f2", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#ef4444" }}>
                              <Trash2 size={13} strokeWidth={1.8} />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {!isCompleted && (
                <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
                  <button onClick={addInstallment}
                    style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 16px", borderRadius: "10px", border: "1.5px solid #0ea5e9", backgroundColor: "#f0f9ff", color: "#0ea5e9", fontFamily: S, fontSize: "13px", fontWeight: 600, cursor: "pointer" }}
                    onMouseEnter={e => { e.currentTarget.style.backgroundColor = "#0ea5e9"; e.currentTarget.style.color = "#fff"; }}
                    onMouseLeave={e => { e.currentTarget.style.backgroundColor = "#f0f9ff"; e.currentTarget.style.color = "#0ea5e9"; }}>
                    <Plus size={13} strokeWidth={2.5} />إضافة قسط
                  </button>
                  <button style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 16px", borderRadius: "10px", border: "none", backgroundColor: "#713dad", color: "#fff", fontFamily: S, fontSize: "13px", fontWeight: 700, cursor: "pointer" }}
                    onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#5e2d95")}
                    onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#713dad")}>
                    <Save size={13} strokeWidth={2} />حفظ الأقساط
                  </button>
                </div>
              )}
            </SectionCard>
          )}
        </div>

        {/* ── LEFT COLUMN: student info + summary ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", position: "sticky", top: "24px" }}>

          {/* Student info */}
          <SectionCard title="بيانات الطالب" icon={User} accent="#f59e0b">
            <InfoRow label="الاسم الكامل"  value={<span style={{ fontWeight: 700, color: "#1a1a2e", fontFamily: S }}>{order.student}</span>} />
            <InfoRow label="الجامعة"       value={order.university} />
            <InfoRow label="الكلية"        value={order.faculty} />
            {order.spec && <InfoRow label="التخصص" value={order.spec} />}
            {order.year && <InfoRow label="السنة" value={order.year} />}
            <InfoRow label="الهاتف" value={
              <span style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "13px", color: "#1a1a2e", fontFamily: S }}>
                <Phone size={12} color="#9090b0" />{order.phone}
              </span>
            } />
            <InfoRow label="البريد" value={
              <span style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "12px", color: "#1a1a2e", fontFamily: S }}>
                <Mail size={12} color="#9090b0" />student@sigma.edu
              </span>
            } />
          </SectionCard>

          {/* Order timeline */}
          <SectionCard title="مسار الطلب" icon={Clock} accent="#8b5cf6">
            {[
              { label: "إنشاء الطلب",      done: true,      time: `${order.date} - 09:15` },
              { label: "قيد المراجعة",      done: true,      time: `${order.date} - 09:20` },
              { label: "موافقة وتفعيل",     done: isCompleted || isReview, time: isCompleted ? `${order.date} - 10:05` : "—" },
              { label: "مكتمل",            done: isCompleted, time: isCompleted ? `${order.date} - 10:10` : "—" },
            ].map((step, i, arr) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "12px", marginBottom: i < arr.length - 1 ? "14px" : 0, position: "relative" }}>
                {i < arr.length - 1 && (
                  <div style={{ position: "absolute", right: "15px", top: "26px", width: "2px", height: "calc(100% + 2px)", backgroundColor: step.done ? "#f0e8f7" : "#f4f5fa", zIndex: 0 }} />
                )}
                <div style={{ flex: 1, textAlign: "right", paddingRight: "34px" }}>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: step.done ? "#1a1a2e" : "#c0c0d0", fontFamily: S }}>{step.label}</div>
                  <div style={{ fontSize: "11px", color: "#b0b0c8", fontFamily: S, marginTop: "1px" }}>{step.time}</div>
                </div>
                <div style={{ width: "30px", height: "30px", borderRadius: "50%", backgroundColor: step.done ? "#f0e8f7" : "#f4f5fa", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, border: `2px solid ${step.done ? "#713dad" : "#e8e8f0"}`, position: "relative", zIndex: 1 }}>
                  {step.done ? <CheckCircle size={13} color="#713dad" strokeWidth={2.2} /> : <Clock size={13} color="#d0d0e0" strokeWidth={1.8} />}
                </div>
              </div>
            ))}
          </SectionCard>

          {/* Summary card */}
          <div style={{ backgroundColor: "#fff", borderRadius: "18px", border: "1.5px solid #f0f0f6", boxShadow: "0 4px 16px rgba(113,61,173,0.08)", overflow: "hidden" }}>
            <div style={{ padding: "14px 20px", borderBottom: "1.5px solid #f4f4f8", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "10px", backgroundColor: "#faf8ff" }}>
              <span style={{ fontSize: "15px", fontWeight: 800, color: "#1a1a2e", fontFamily: S }}>ملخص الطلب</span>
              <div style={{ width: "34px", height: "34px", borderRadius: "10px", backgroundColor: "#f0e8f7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <FileText size={17} strokeWidth={1.6} color="#713dad" />
              </div>
            </div>
            <div style={{ padding: "14px 20px" }}>
              <SumRow label="إجمالي العناصر"  value={`${itemsTotal.toLocaleString()} ر.س`} />
              <SumRow label={`خصم (${discountPct}%)`} value={discountAmt > 0 ? `- ${discountAmt.toLocaleString()} ر.س` : "—"} color={discountAmt > 0 ? "#f97316" : "#c0c0d0"} />
              <SumRow label="الإجمالي النهائي" value={`${finalTotal.toLocaleString()} ر.س`} highlight />
              <SumRow label="المدفوع"          value={`${paidAmt.toLocaleString()} ر.س`}    color="#22c55e" />
              <SumRow label="المتبقي"          value={remaining > 0 ? `${remaining.toLocaleString()} ر.س` : "مسوّى ✓"} color={remaining > 0 ? "#ef4444" : "#22c55e"} />

              {/* Big total */}
              <div style={{ marginTop: "14px", backgroundColor: "#f0e8f7", borderRadius: "12px", padding: "14px 16px", textAlign: "right" }}>
                <div style={{ fontFamily: S, fontSize: "12px", color: "#9090b0", marginBottom: "3px" }}>الإجمالي النهائي</div>
                <div style={{ fontFamily: S, fontSize: "24px", fontWeight: 900, color: "#713dad", lineHeight: 1 }}>
                  {finalTotal.toLocaleString()}
                  <span style={{ fontSize: "14px", fontWeight: 600, marginRight: "4px" }}>ر.س</span>
                </div>
              </div>

              {/* Payment info */}
              <div style={{ marginTop: "10px", padding: "10px 14px", backgroundColor: "#f8f9fc", borderRadius: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: S, fontSize: "13px", color: "#6a6a8a", fontWeight: 600 }}>
                  {paymentType} — {paymentMethod}
                </span>
                <span style={{ fontSize: "18px" }}>{pmIcon(paymentMethod)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* hidden file ref */}
      <input ref={receiptRef} type="file" style={{ display: "none" }} />
    </div>
  );
}