import { useState } from "react";
import {
  GraduationCap,
  ClipboardList,
  TrendingUp,
  Clock,
  Wallet,
  Calculator,
  ArrowUpRight,
  X,
  Trash2,
  Plus,
  ChevronLeft,
} from "lucide-react";

const S = "'Cairo', sans-serif";

/* ─── Types ─────────────────────────────────────────── */
interface Expense {
  id: number;
  name: string;
  amount: string;
  university: string;
  date: string;
}

/* ─── Static data ────────────────────────────────────── */
const sparkData = [28000, 35000, 32000, 38000, 42000, 48500];

const summaryItems = [
  { label: "إجمالي المدفوع",       value: "487,250 ر.س", color: "#713dad" },
  { label: "إجمالي حق السنتر",     value: "195,000 ر.س", color: "#3b82f6" },
  { label: "السنتر استلم",          value: "180,000 ر.س", color: "#22c55e" },
  { label: "إجمالي حق الدكتور",    value: "292,250 ر.س", color: "#f59e0b" },
  { label: "الدكتور استلم",         value: "265,000 ر.س", color: "#22c55e" },
  { label: "إجمالي المصروفات",     value: "24,500 ر.س",  color: "#ef4444" },
];

const initialExpenses: Expense[] = [
  { id: 1, name: "إيجار قاعة",         amount: "2,500", university: "جامعة القاهرة",     date: "15/04/2026" },
  { id: 2, name: "معدات تقنية",         amount: "4,200", university: "جامعة الأزهر",      date: "10/04/2026" },
  { id: 3, name: "مستلزمات مكتبية",    amount: "850",   university: "جامعة القاهرة",     date: "08/04/2026" },
  { id: 4, name: "صيانة أجهزة",        amount: "1,100", university: "الجامعة الأمريكية", date: "05/04/2026" },
];

const universities = [
  "جامعة القاهرة",
  "جامعة الأزهر",
  "الجامعة الأمريكية",
  "جامعة عين شمس",
  "جامعة المنصورة",
];

/* ─── Mini sparkline (used inside hero card) ─────────── */
function HeroSparkline() {
  const W = 200;
  const H = 56;
  const max = Math.max(...sparkData);
  const xStep = W / (sparkData.length - 1);
  const toX = (i: number) => i * xStep;
  const toY = (v: number) => H - (v / max) * H * 0.85;
  const line = sparkData
    .map((v, i) => `${i === 0 ? "M" : "L"}${toX(i)},${toY(v)}`)
    .join(" ");
  const area = `${line} L${toX(sparkData.length - 1)},${H} L0,${H} Z`;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      style={{ width: "100%", height: `${H}px` }}
    >
      <defs>
        <linearGradient id="heroSparkGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#713dad" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#713dad" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#heroSparkGrad)" />
      <path
        d={line}
        fill="none"
        stroke="#713dad"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ─── Add Expense Modal ─────────────────────────────── */
function AddExpenseModal({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: (e: Expense) => void;
}) {
  const [form, setForm] = useState({ name: "", amount: "", university: "" });

  const fieldStyle: React.CSSProperties = {
    width: "100%",
    height: "46px",
    border: "1.5px solid #ebebf0",
    borderRadius: "12px",
    padding: "0 14px",
    fontFamily: S,
    fontSize: "14px",
    color: "#1a1a2e",
    outline: "none",
    textAlign: "right",
    direction: "rtl",
    backgroundColor: "#f8f9fc",
    boxSizing: "border-box",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "13px",
    fontWeight: 600,
    color: "#3a3a5c",
    fontFamily: S,
    marginBottom: "7px",
    textAlign: "right",
  };

  const handleSave = () => {
    if (!form.name || !form.amount || !form.university) return;
    onSave({
      id: Date.now(),
      name: form.name,
      amount: Number(form.amount).toLocaleString("ar-EG"),
      university: form.university,
      date: new Date().toLocaleDateString("ar-EG"),
    });
    onClose();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.55)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1100,
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          borderRadius: "22px",
          padding: "32px",
          width: "440px",
          maxWidth: "90vw",
          boxShadow: "0 24px 64px rgba(0,0,0,0.18)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "28px",
          }}
        >
          <button
            onClick={onClose}
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "10px",
              border: "1px solid #ebebf0",
              backgroundColor: "#f8f8fc",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#7a7a9a",
            }}
          >
            <X size={15} />
          </button>
          <h3
            style={{
              fontFamily: S,
              fontSize: "18px",
              fontWeight: 800,
              color: "#1a1a2e",
              margin: 0,
            }}
          >
            إضافة مصروف جديد
          </h3>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div>
            <label style={labelStyle}>اسم المصروف</label>
            <input
              type="text"
              placeholder="مثال: إيجار قاعة"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              style={fieldStyle}
            />
          </div>
          <div>
            <label style={labelStyle}>المبلغ (ر.س)</label>
            <input
              type="number"
              placeholder="0.00"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              style={fieldStyle}
            />
          </div>
          <div>
            <label style={labelStyle}>الجامعة</label>
            <select
              value={form.university}
              onChange={(e) => setForm({ ...form, university: e.target.value })}
              style={{ ...fieldStyle, cursor: "pointer", appearance: "none" }}
            >
              <option value="" disabled>
                اختر الجامعة
              </option>
              {universities.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={handleSave}
            style={{
              width: "100%",
              height: "48px",
              backgroundColor: "#713dad",
              color: "#fff",
              border: "none",
              borderRadius: "13px",
              fontFamily: S,
              fontSize: "15px",
              fontWeight: 700,
              cursor: "pointer",
              marginTop: "4px",
              transition: "background-color 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#5e2d95")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#713dad")
            }
          >
            حفظ المصروف
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Total Modal ────────────────────────────────────── */
function TotalModal({ onClose }: { onClose: () => void }) {
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);
  const [showAdd, setShowAdd] = useState(false);

  return (
    <>
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(10,5,25,0.48)",
          backdropFilter: "blur(4px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
          padding: "24px",
        }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <div
          style={{
            backgroundColor: "#fff",
            borderRadius: "24px",
            width: "100%",
            maxWidth: "780px",
            maxHeight: "88vh",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            boxShadow: "0 28px 80px rgba(0,0,0,0.18)",
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: "22px 28px",
              borderBottom: "1px solid #f0f0f6",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexShrink: 0,
            }}
          >
            <button
              onClick={onClose}
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                border: "1px solid #ebebf0",
                backgroundColor: "#f8f8fc",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#7a7a9a",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#fef2f2";
                e.currentTarget.style.color = "#ef4444";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#f8f8fc";
                e.currentTarget.style.color = "#7a7a9a";
              }}
            >
              <X size={16} />
            </button>
            <div style={{ textAlign: "right" }}>
              <h2
                style={{
                  fontFamily: S,
                  fontSize: "20px",
                  fontWeight: 800,
                  color: "#1a1a2e",
                  margin: 0,
                }}
              >
                الإجمالي
              </h2>
              <p
                style={{
                  fontFamily: S,
                  fontSize: "13px",
                  color: "#a0a0ba",
                  margin: "4px 0 0 0",
                }}
              >
                الملخص المالي الشامل للترم الحالي
              </p>
            </div>
          </div>

          {/* Body */}
          <div style={{ flex: 1, overflowY: "auto", padding: "28px" }}>
            {/* Section A */}
            <div style={{ marginBottom: "32px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  justifyContent: "flex-end",
                  marginBottom: "18px",
                }}
              >
                <h3
                  style={{
                    fontFamily: S,
                    fontSize: "17px",
                    fontWeight: 700,
                    color: "#1a1a2e",
                    margin: 0,
                  }}
                >
                  الملخص
                </h3>
                <span
                  style={{
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    backgroundColor: "#713dad",
                    display: "inline-block",
                  }}
                />
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "14px",
                }}
              >
                {summaryItems.map((item, i) => (
                  <div
                    key={i}
                    style={{
                      backgroundColor: "#f8f9fc",
                      borderRadius: "16px",
                      padding: "18px 16px",
                      borderRight: `4px solid ${item.color}`,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: S,
                        fontSize: "12px",
                        color: "#8a8aa8",
                        marginBottom: "8px",
                        fontWeight: 500,
                        textAlign: "right",
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{
                        fontFamily: S,
                        fontSize: "19px",
                        fontWeight: 800,
                        color: item.color,
                        textAlign: "right",
                      }}
                    >
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section B */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "18px",
                }}
              >
                <button
                  onClick={() => setShowAdd(true)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "10px 18px",
                    backgroundColor: "#713dad",
                    color: "#fff",
                    border: "none",
                    borderRadius: "12px",
                    cursor: "pointer",
                    fontFamily: S,
                    fontSize: "14px",
                    fontWeight: 600,
                    transition: "background-color 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#5e2d95")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "#713dad")
                  }
                >
                  <Plus size={14} strokeWidth={2.5} />
                  إضافة مصروف جديد
                </button>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <h3
                    style={{
                      fontFamily: S,
                      fontSize: "17px",
                      fontWeight: 700,
                      color: "#1a1a2e",
                      margin: 0,
                    }}
                  >
                    المصروفات
                  </h3>
                  <span
                    style={{
                      width: "7px",
                      height: "7px",
                      borderRadius: "50%",
                      backgroundColor: "#ef4444",
                      display: "inline-block",
                    }}
                  />
                </div>
              </div>

              <div
                style={{
                  border: "1px solid #f0f0f6",
                  borderRadius: "16px",
                  overflow: "hidden",
                }}
              >
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    fontFamily: S,
                  }}
                >
                  <thead>
                    <tr style={{ backgroundColor: "#f8f9fc" }}>
                      {[
                        "حذف",
                        "التاريخ",
                        "الجامعة",
                        "المبلغ",
                        "اسم المصروف",
                      ].map((col) => (
                        <th
                          key={col}
                          style={{
                            padding: "13px 18px",
                            textAlign: "right",
                            fontSize: "13px",
                            fontWeight: 600,
                            color: "#8a8aa8",
                            borderBottom: "1px solid #f0f0f6",
                          }}
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {expenses.length === 0 ? (
                      <tr>
                        <td
                          colSpan={5}
                          style={{
                            padding: "36px",
                            textAlign: "center",
                            color: "#b0b0c8",
                            fontFamily: S,
                            fontSize: "14px",
                          }}
                        >
                          لا توجد مصروفات مضافة
                        </td>
                      </tr>
                    ) : (
                      expenses.map((exp, i) => (
                        <tr
                          key={exp.id}
                          style={{
                            borderBottom:
                              i < expenses.length - 1
                                ? "1px solid #f8f8fc"
                                : "none",
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.backgroundColor = "#f8f9fc")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.backgroundColor =
                              "transparent")
                          }
                        >
                          <td style={{ padding: "13px 18px" }}>
                            <button
                              onClick={() =>
                                setExpenses((p) =>
                                  p.filter((e) => e.id !== exp.id)
                                )
                              }
                              style={{
                                background: "none",
                                border: "none",
                                cursor: "pointer",
                                color: "#ef4444",
                                padding: "5px",
                                borderRadius: "7px",
                                display: "flex",
                                alignItems: "center",
                              }}
                              onMouseEnter={(e) =>
                                (e.currentTarget.style.backgroundColor =
                                  "#fef2f2")
                              }
                              onMouseLeave={(e) =>
                                (e.currentTarget.style.backgroundColor =
                                  "transparent")
                              }
                            >
                              <Trash2 size={15} strokeWidth={1.6} />
                            </button>
                          </td>
                          <td
                            style={{
                              padding: "13px 18px",
                              textAlign: "right",
                              fontSize: "13px",
                              color: "#9090b0",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {exp.date}
                          </td>
                          <td
                            style={{
                              padding: "13px 18px",
                              textAlign: "right",
                              fontSize: "14px",
                              color: "#4a4a6a",
                            }}
                          >
                            {exp.university}
                          </td>
                          <td
                            style={{
                              padding: "13px 18px",
                              textAlign: "right",
                              fontSize: "14px",
                              fontWeight: 700,
                              color: "#1a1a2e",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {exp.amount} ر.س
                          </td>
                          <td
                            style={{
                              padding: "13px 18px",
                              textAlign: "right",
                              fontSize: "14px",
                              color: "#1a1a2e",
                              fontWeight: 500,
                            }}
                          >
                            {exp.name}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showAdd && (
        <AddExpenseModal
          onClose={() => setShowAdd(false)}
          onSave={(exp) => {
            setExpenses((p) => [...p, exp]);
            setShowAdd(false);
          }}
        />
      )}
    </>
  );
}

/* ─── Main KPISection ────────────────────────────────── */
export function KPISection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [totalOpen, setTotalOpen] = useState(false);

  const card = (id: string) => ({
    onMouseEnter: () => setHoveredId(id),
    onMouseLeave: () => setHoveredId(null),
    isHov: hoveredId === id,
  });

  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        {/* ── Row 1: 3 equal cards ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
          }}
        >
          {/* الإيرادات */}
          {(() => {
            const { onMouseEnter, onMouseLeave, isHov } = card("rev");
            return (
              <div
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "20px",
                  padding: "22px 20px",
                  border: `1.5px solid ${isHov ? "#713dad28" : "#f0f0f6"}`,
                  boxShadow: isHov ? "0 10px 32px rgba(113,61,173,0.10)" : "0 2px 8px rgba(0,0,0,0.04)",
                  transition: "all 0.25s cubic-bezier(0.4,0,0.2,1)",
                  transform: isHov ? "translateY(-2px)" : "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <span style={{ backgroundColor: "#f0fdf4", color: "#22c55e", fontSize: "12px", fontWeight: 700, fontFamily: S, padding: "4px 10px", borderRadius: "20px", display: "flex", alignItems: "center", gap: "3px" }}>
                    <ArrowUpRight size={11} strokeWidth={2.5} />+15%
                  </span>
                  <div style={{ width: "48px", height: "48px", borderRadius: "14px", backgroundColor: "#f0e8f7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <TrendingUp size={22} color="#713dad" strokeWidth={1.6} />
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "32px", fontWeight: 800, color: "#1a1a2e", fontFamily: S, lineHeight: 1 }}>
                    487,250 <span style={{ fontSize: "15px", fontWeight: 500, color: "#8a8aa8" }}>ر.س</span>
                  </div>
                  <div style={{ fontSize: "14px", color: "#6a6a8a", fontFamily: S, marginTop: "6px", fontWeight: 500 }}>الإيرادات</div>
                  <div style={{ fontSize: "12px", color: "#b8b8d0", fontFamily: S, marginTop: "3px" }}>هذا الشهر</div>
                </div>
              </div>
            );
          })()}

          {/* إجمالي الطلاب */}
          {(() => {
            const { onMouseEnter, onMouseLeave, isHov } = card("stu");
            return (
              <div
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "20px",
                  padding: "22px 20px",
                  border: `1.5px solid ${isHov ? "#3b82f628" : "#f0f0f6"}`,
                  boxShadow: isHov ? "0 8px 24px rgba(59,130,246,0.10)" : "0 2px 6px rgba(0,0,0,0.04)",
                  transition: "all 0.25s",
                  transform: isHov ? "translateY(-2px)" : "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <span style={{ backgroundColor: "#f0fdf4", color: "#22c55e", fontSize: "12px", fontWeight: 700, fontFamily: S, padding: "4px 10px", borderRadius: "20px" }}>+12%</span>
                  <div style={{ width: "48px", height: "48px", borderRadius: "14px", backgroundColor: "#eff6ff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <GraduationCap size={22} color="#3b82f6" strokeWidth={1.6} />
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "32px", fontWeight: 800, color: "#1a1a2e", fontFamily: S, lineHeight: 1 }}>2,847</div>
                  <div style={{ fontSize: "14px", color: "#6a6a8a", fontFamily: S, marginTop: "6px", fontWeight: 500 }}>إجمالي الطلاب</div>
                  <div style={{ fontSize: "12px", color: "#b8b8d0", fontFamily: S, marginTop: "3px" }}>عن الترم السابق</div>
                </div>
              </div>
            );
          })()}

          {/* طلبات الترم */}
          {(() => {
            const { onMouseEnter, onMouseLeave, isHov } = card("req");
            return (
              <div
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "20px",
                  padding: "22px 20px",
                  border: `1.5px solid ${isHov ? "#f59e0b28" : "#f0f0f6"}`,
                  boxShadow: isHov ? "0 8px 24px rgba(245,158,11,0.10)" : "0 2px 6px rgba(0,0,0,0.04)",
                  transition: "all 0.25s",
                  transform: isHov ? "translateY(-2px)" : "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <span style={{ backgroundColor: "#f0fdf4", color: "#22c55e", fontSize: "12px", fontWeight: 700, fontFamily: S, padding: "4px 10px", borderRadius: "20px" }}>+8%</span>
                  <div style={{ width: "48px", height: "48px", borderRadius: "14px", backgroundColor: "#fffbeb", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <ClipboardList size={22} color="#f59e0b" strokeWidth={1.6} />
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "32px", fontWeight: 800, color: "#1a1a2e", fontFamily: S, lineHeight: 1 }}>341</div>
                  <div style={{ fontSize: "14px", color: "#6a6a8a", fontFamily: S, marginTop: "6px", fontWeight: 500 }}>طلبات الترم الحالي</div>
                  <div style={{ fontSize: "12px", color: "#b8b8d0", fontFamily: S, marginTop: "3px" }}>عن الترم السابق</div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* ── Row 2: 3 equal cards ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
          }}
        >
          {/* الإجمالي — clickable */}
          {(() => {
            const { onMouseEnter, onMouseLeave, isHov } = card("total");
            return (
              <div
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
                onClick={() => setTotalOpen(true)}
                style={{
                  backgroundColor: isHov ? "#f8f3fd" : "#fff",
                  borderRadius: "20px",
                  padding: "22px 20px",
                  border: `1.5px solid ${isHov ? "#713dad45" : "#e8ddf5"}`,
                  boxShadow: isHov ? "0 8px 28px rgba(113,61,173,0.12)" : "0 2px 6px rgba(0,0,0,0.03)",
                  transition: "all 0.2s",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <span style={{ fontSize: "12px", color: "#713dad", fontFamily: S, fontWeight: 600, display: "flex", alignItems: "center", gap: "3px" }}>
                    <ChevronLeft size={12} strokeWidth={2} />انقر للتفاصيل
                  </span>
                  <div style={{ width: "48px", height: "48px", borderRadius: "14px", backgroundColor: isHov ? "#713dad" : "#f0e8f7", display: "flex", alignItems: "center", justifyContent: "center", transition: "background-color 0.2s" }}>
                    <Calculator size={22} color={isHov ? "#fff" : "#713dad"} strokeWidth={1.6} />
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "32px", fontWeight: 800, color: isHov ? "#713dad" : "#1a1a2e", fontFamily: S, lineHeight: 1, transition: "color 0.2s" }}>
                    611,750 <span style={{ fontSize: "15px", fontWeight: 500, color: "#9090b0" }}>ر.س</span>
                  </div>
                  <div style={{ fontSize: "14px", color: "#6a6a8a", fontFamily: S, marginTop: "6px", fontWeight: 500 }}>الإجمالي</div>
                  <div style={{ fontSize: "12px", color: "#b8b8d0", fontFamily: S, marginTop: "3px" }}>الترم الحالي</div>
                </div>
              </div>
            );
          })()}

          {/* طلبات قيد الاعتماد */}
          {(() => {
            const { onMouseEnter, onMouseLeave, isHov } = card("pend");
            return (
              <div
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "20px",
                  padding: "22px 20px",
                  border: `1.5px solid ${isHov ? "#ef444428" : "#f0f0f6"}`,
                  boxShadow: isHov ? "0 6px 20px rgba(239,68,68,0.08)" : "0 2px 6px rgba(0,0,0,0.04)",
                  transition: "all 0.2s",
                  transform: isHov ? "translateY(-2px)" : "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <span style={{ backgroundColor: "#fef2f2", color: "#ef4444", fontSize: "12px", fontWeight: 700, fontFamily: S, padding: "4px 10px", borderRadius: "20px" }}>تحتاج مراجعة</span>
                  <div style={{ width: "48px", height: "48px", borderRadius: "14px", backgroundColor: "#fef2f2", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Clock size={22} color="#ef4444" strokeWidth={1.6} />
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "32px", fontWeight: 800, color: "#1a1a2e", fontFamily: S, lineHeight: 1 }}>28</div>
                  <div style={{ fontSize: "14px", color: "#6a6a8a", fontFamily: S, marginTop: "6px", fontWeight: 500 }}>طلبات قيد الاعتماد</div>
                  <div style={{ fontSize: "12px", color: "#b8b8d0", fontFamily: S, marginTop: "3px" }}>بانتظار الاعتماد</div>
                </div>
              </div>
            );
          })()}

          {/* إجمالي التحصيل */}
          {(() => {
            const { onMouseEnter, onMouseLeave, isHov } = card("inst");
            return (
              <div
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "20px",
                  padding: "22px 20px",
                  border: `1.5px solid ${isHov ? "#22c55e28" : "#f0f0f6"}`,
                  boxShadow: isHov ? "0 6px 20px rgba(34,197,94,0.08)" : "0 2px 6px rgba(0,0,0,0.04)",
                  transition: "all 0.2s",
                  transform: isHov ? "translateY(-2px)" : "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <span style={{ backgroundColor: "#f0fdf4", color: "#22c55e", fontSize: "12px", fontWeight: 700, fontFamily: S, padding: "4px 10px", borderRadius: "20px" }}>+19%</span>
                  <div style={{ width: "48px", height: "48px", borderRadius: "14px", backgroundColor: "#f0fdf4", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Wallet size={22} color="#22c55e" strokeWidth={1.6} />
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "32px", fontWeight: 800, color: "#1a1a2e", fontFamily: S, lineHeight: 1 }}>
                    124,500 <span style={{ fontSize: "15px", fontWeight: 500, color: "#8a8aa8" }}>ر.س</span>
                  </div>
                  <div style={{ fontSize: "14px", color: "#6a6a8a", fontFamily: S, marginTop: "6px", fontWeight: 500 }}>إجمالي التحصيل من الأقساط</div>
                  <div style={{ fontSize: "12px", color: "#b8b8d0", fontFamily: S, marginTop: "3px" }}>محصّل هذا الترم</div>
                </div>
              </div>
            );
          })()}
        </div>
      </div>

      {totalOpen && <TotalModal onClose={() => setTotalOpen(false)} />}
    </>
  );
}
