import { useState } from "react";
import type { MouseEvent } from "react";
import React from "react";
import {
  Download,
  TrendingUp,
  TrendingDown,
  Wallet,
  CreditCard,
  Users,
  Star,
  Edit2,
  Check,
  X,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const S = "'Cairo', sans-serif";

const TABS = [
  "الإيرادات",
  "المدفوعات",
  "الأقساط",
  "التحصيلات اليومية",
  "تحصيلات الموظفين",
  "مستحقات المحاضرين",
  "نقاط الطلاب",
];

/* ── REVENUE: Code/OrderID, Student, University, Amount, CollectionTime, CollectionDate, PaymentMethod, Notes ── */
const revenueTransactions = [
  {
    code: "REV-001",
    orderId: "ORD-10234",
    student: "أحمد محمد علي",
    university: "جامعة القاهرة",
    amount: "700",
    time: "10:30",
    date: "20/04/2026",
    method: "فودافون كاش",
    notes: "دفع كامل",
  },
  {
    code: "REV-002",
    orderId: "ORD-10233",
    student: "مريم السيد حسن",
    university: "جامعة الأزهر",
    amount: "1,200",
    time: "11:15",
    date: "19/04/2026",
    method: "فودافون كاش",
    notes: "",
  },
  {
    code: "REV-003",
    orderId: "ORD-10232",
    student: "خالد إبراهيم نور",
    university: "الجامعة الأمريكية",
    amount: "150",
    time: "09:45",
    date: "19/04/2026",
    method: "تحويل بنكي",
    notes: "حوالة بنكية",
  },
  {
    code: "REV-004",
    orderId: "ORD-10231",
    student: "نور أحمد محمود",
    university: "جامعة عين شمس",
    amount: "600",
    time: "14:20",
    date: "18/04/2026",
    method: "كاش",
    notes: "",
  },
  {
    code: "REV-005",
    orderId: "ORD-10227",
    student: "سارة عادل منصور",
    university: "جامعة القاهرة",
    amount: "2,400",
    time: "16:00",
    date: "16/04/2026",
    method: "تحويل بنكي",
    notes: "باكدج كامل",
  },
  {
    code: "REV-006",
    orderId: "ORD-10225",
    student: "رنا وليد إبراهيم",
    university: "جامعة الأزهر",
    amount: "200",
    time: "12:30",
    date: "15/04/2026",
    method: "كاش",
    notes: "",
  },
  {
    code: "REV-007",
    orderId: "ORD-10224",
    student: "حسين طارق محمد",
    university: "جامعة المنصورة",
    amount: "350",
    time: "10:00",
    date: "15/04/2026",
    method: "فودافون كاش",
    notes: "قسط أول",
  },
];

/* ── PAYMENTS TO TEACHERS: PaymentID, TeacherName, Amount, Date, Action(edit ID only) ── */
type PaymentRow = {
  id: string;
  teacherName: string;
  amount: string;
  date: string;
};
const paymentsToTeachersInit: PaymentRow[] = [
  {
    id: "PAY-5501",
    teacherName: "د. محمد سالم",
    amount: "3,000",
    date: "20/04/2026",
  },
  {
    id: "PAY-5500",
    teacherName: "د. سارة أحمد",
    amount: "1,710",
    date: "18/04/2026",
  },
  {
    id: "PAY-5499",
    teacherName: "د. عمر حسين",
    amount: "5,000",
    date: "17/04/2026",
  },
  {
    id: "PAY-5498",
    teacherName: "م. نور الدين",
    amount: "4,500",
    date: "15/04/2026",
  },
  {
    id: "PAY-5497",
    teacherName: "د. فاطمة منصور",
    amount: "1,200",
    date: "12/04/2026",
  },
];

/* ── INSTALLMENTS: OrderCode, OrderDate, Student, Phone, WhatsApp, University, Amount, CollectionDate, Notes ── */
const installmentsData = [
  {
    orderId: "ORD-10230",
    orderDate: "18/04/2026",
    student: "محمد الشريف",
    phone: "0100000005",
    whatsapp: "0100000005",
    university: "جامعة القاهرة",
    amount: "150",
    collectionDate: "18/05/2026",
    notes: "قسط أول من 2",
  },
  {
    orderId: "ORD-10224",
    orderDate: "15/04/2026",
    student: "حسين طارق محمد",
    phone: "0100000011",
    whatsapp: "0100000011",
    university: "جامعة المنصورة",
    amount: "350",
    collectionDate: "15/05/2026",
    notes: "قسط أول من 2",
  },
  {
    orderId: "ORD-10223",
    orderDate: "14/04/2026",
    student: "دينا سامي حسن",
    phone: "0100000012",
    whatsapp: "0100000012",
    university: "جامعة الأزهر",
    amount: "160",
    collectionDate: "14/05/2026",
    notes: "قسط أول من 3",
  },
  {
    orderId: "ORD-10219",
    orderDate: "10/04/2026",
    student: "عمر حسام الدين",
    phone: "0100000007",
    whatsapp: "0100000007",
    university: "جامعة الإسكندرية",
    amount: "260",
    collectionDate: "10/05/2026",
    notes: "",
  },
];

/* ── DAILY COLLECTION: Code, OrderID, Student, University, Amount, CollectionTime, CollectionDate, Notes ── */
const dailyTransactions = [
  {
    code: "TXN-001",
    orderId: "ORD-10234",
    student: "أحمد محمد علي",
    university: "جامعة القاهرة",
    amount: "700",
    time: "10:30",
    date: "21/04/2026",
    notes: "",
  },
  {
    code: "TXN-002",
    orderId: "ORD-10233",
    student: "مريم السيد حسن",
    university: "جامعة الأزهر",
    amount: "600",
    time: "11:00",
    date: "21/04/2026",
    notes: "دفع جزئي",
  },
  {
    code: "TXN-003",
    orderId: "ORD-10231",
    student: "نور أحمد محمود",
    university: "جامعة عين شمس",
    amount: "600",
    time: "11:45",
    date: "21/04/2026",
    notes: "",
  },
  {
    code: "TXN-004",
    orderId: "ORD-10229",
    student: "فاطمة حسن علي",
    university: "جامعة المنصورة",
    amount: "380",
    time: "13:20",
    date: "21/04/2026",
    notes: "",
  },
  {
    code: "TXN-005",
    orderId: "ORD-10226",
    student: "يوسف كمال رضا",
    university: "جامعة القاهرة",
    amount: "350",
    time: "14:00",
    date: "21/04/2026",
    notes: "",
  },
  {
    code: "TXN-006",
    orderId: "ORD-10225",
    student: "رنا وليد إبراهيم",
    university: "جامعة الأزهر",
    amount: "200",
    time: "15:10",
    date: "21/04/2026",
    notes: "كاش",
  },
  {
    code: "TXN-007",
    orderId: "ORD-10224",
    student: "حسين طارق محمد",
    university: "جامعة المنصورة",
    amount: "350",
    time: "15:45",
    date: "21/04/2026",
    notes: "قسط",
  },
  {
    code: "TXN-008",
    orderId: "ORD-10223",
    student: "دينا سامي حسن",
    university: "جامعة الأزهر",
    amount: "480",
    time: "16:30",
    date: "21/04/2026",
    notes: "",
  },
];

/* ── ALL EMPLOYEES COLLECTION: Main table + expandable sub-table (NOT modal, NOT page) ── */
type EmpDetail = {
  orderId: string;
  student: string;
  university: string;
  amount: string;
  collector: string;
  time: string;
  notes: string;
};
type EmpRow = {
  id: string;
  name: string;
  operationsCount: number;
  total: string;
  details: EmpDetail[];
};

const employeeCollectionsData: EmpRow[] = [
  {
    id: "EMP-001",
    name: "سارة منصور",
    operationsCount: 48,
    total: "52,400",
    details: [
      {
        orderId: "ORD-10227",
        student: "سارة عادل منصور",
        university: "جامعة القاهرة",
        amount: "2,400",
        collector: "سارة منصور",
        time: "16:00",
        notes: "باكدج",
      },
      {
        orderId: "ORD-10225",
        student: "رنا وليد إبراهيم",
        university: "جامعة الأزهر",
        amount: "200",
        collector: "سارة منصور",
        time: "12:30",
        notes: "",
      },
      {
        orderId: "ORD-10232",
        student: "خالد إبراهيم نور",
        university: "الجامعة الأمريكية",
        amount: "150",
        collector: "سارة منصور",
        time: "09:45",
        notes: "",
      },
    ],
  },
  {
    id: "EMP-002",
    name: "محمد العسيلي",
    operationsCount: 36,
    total: "38,200",
    details: [
      {
        orderId: "ORD-10234",
        student: "أحمد محمد علي",
        university: "جامعة القاهرة",
        amount: "700",
        collector: "محمد العسيلي",
        time: "10:30",
        notes: "",
      },
      {
        orderId: "ORD-10231",
        student: "نور أحمد محمود",
        university: "جامعة عين شمس",
        amount: "600",
        collector: "محمد العسيلي",
        time: "14:20",
        notes: "",
      },
    ],
  },
  {
    id: "EMP-003",
    name: "نهى أحمد",
    operationsCount: 22,
    total: "24,600",
    details: [
      {
        orderId: "ORD-10229",
        student: "فاطمة حسن علي",
        university: "جامعة المنصورة",
        amount: "380",
        collector: "نهى أحمد",
        time: "13:00",
        notes: "",
      },
      {
        orderId: "ORD-10226",
        student: "يوسف كمال رضا",
        university: "جامعة القاهرة",
        amount: "350",
        collector: "نهى أحمد",
        time: "14:00",
        notes: "",
      },
    ],
  },
  {
    id: "EMP-004",
    name: "كريم الشرقاوي",
    operationsCount: 31,
    total: "33,800",
    details: [
      {
        orderId: "ORD-10233",
        student: "مريم السيد حسن",
        university: "جامعة الأزهر",
        amount: "1,200",
        collector: "كريم الشرقاوي",
        time: "11:00",
        notes: "",
      },
      {
        orderId: "ORD-10224",
        student: "حسين طارق محمد",
        university: "جامعة المنصورة",
        amount: "350",
        collector: "كريم الشرقاوي",
        time: "15:30",
        notes: "قسط",
      },
    ],
  },
  {
    id: "EMP-005",
    name: "رانيا حسن",
    operationsCount: 19,
    total: "20,100",
    details: [
      {
        orderId: "ORD-10223",
        student: "دينا سامي حسن",
        university: "جامعة الأزهر",
        amount: "480",
        collector: "رانيا حسن",
        time: "16:30",
        notes: "",
      },
    ],
  },
];

const lecturerDues = [
  {
    name: "د. محمد سالم",
    course: "الفيزياء العامة",
    students: 120,
    totalRevenue: "54,000",
    duePercent: "60%",
    due: "32,400",
    paid: "30,000",
    remaining: "2,400",
  },
  {
    name: "د. سارة أحمد",
    course: "الكيمياء العضوية",
    students: 75,
    totalRevenue: "28,500",
    duePercent: "60%",
    due: "17,100",
    paid: "17,100",
    remaining: "0",
  },
  {
    name: "د. عمر حسين",
    course: "الرياضيات المتقدمة",
    students: 210,
    totalRevenue: "126,000",
    duePercent: "55%",
    due: "69,300",
    paid: "60,000",
    remaining: "9,300",
  },
  {
    name: "م. نور الدين",
    course: "برمجة بايثون",
    students: 180,
    totalRevenue: "99,000",
    duePercent: "60%",
    due: "59,400",
    paid: "59,400",
    remaining: "0",
  },
  {
    name: "د. فاطمة منصور",
    course: "الإحصاء التطبيقي",
    students: 62,
    totalRevenue: "26,040",
    duePercent: "60%",
    due: "15,624",
    paid: "10,000",
    remaining: "5,624",
  },
];

const studentPoints = [
  {
    name: "أحمد محمد علي",
    id: "STU-001",
    points: 1250,
    used: 300,
    available: 950,
    level: "ذهبي",
    orders: 8,
  },
  {
    name: "سارة عادل منصور",
    id: "STU-008",
    points: 2100,
    used: 800,
    available: 1300,
    level: "بلاتيني",
    orders: 15,
  },
  {
    name: "مريم السيد حسن",
    id: "STU-002",
    points: 680,
    used: 200,
    available: 480,
    level: "فضي",
    orders: 5,
  },
  {
    name: "خالد إبراهيم نور",
    id: "STU-003",
    points: 420,
    used: 120,
    available: 300,
    level: "برونزي",
    orders: 3,
  },
  {
    name: "يوسف كمال رضا",
    id: "STU-009",
    points: 1890,
    used: 600,
    available: 1290,
    level: "ذهبي",
    orders: 12,
  },
];

/* ── Badge helpers ── */
function PaymentBadge({ method }: { method: string }) {
  const m: Record<string, string> = {
    فيزا: "#3b82f6",
    "فودافون كاش": "#ef4444",
    إنستاباي: "#8b5cf6",
    كاش: "#22c55e",
    قسط: "#0ea5e9",
    "تحويل بنكي": "#f59e0b",
  };
  return (
    <span
      style={{
        fontSize: "13px",
        color: m[method] || "#7a7a9a",
        fontFamily: S,
        fontWeight: 600,
      }}
    >
      {method}
    </span>
  );
}
function StatusBadge({ status }: { status: string }) {
  const m: Record<string, { bg: string; c: string }> = {
    مكتمل: { bg: "#f0fdf4", c: "#22c55e" },
    "قيد المراجعة": { bg: "#fffbeb", c: "#f59e0b" },
    معلق: { bg: "#fff7ed", c: "#f97316" },
    مسوّى: { bg: "#f0fdf4", c: "#22c55e" },
    جارٍ: { bg: "#eff6ff", c: "#3b82f6" },
    جزئي: { bg: "#fff7ed", c: "#f97316" },
    نشط: { bg: "#f0fdf4", c: "#22c55e" },
    إجازة: { bg: "#fffbeb", c: "#f59e0b" },
  };
  const s = m[status] || { bg: "#f4f5fa", c: "#7a7a9a" };
  return (
    <span
      style={{
        padding: "3px 10px",
        borderRadius: "20px",
        fontSize: "12px",
        fontWeight: 700,
        fontFamily: S,
        backgroundColor: s.bg,
        color: s.c,
        whiteSpace: "nowrap",
      }}
    >
      {status}
    </span>
  );
}
function LevelBadge({ level }: { level: string }) {
  const m: Record<string, { bg: string; c: string }> = {
    بلاتيني: { bg: "#f0f9ff", c: "#0ea5e9" },
    ذهبي: { bg: "#fffbeb", c: "#f59e0b" },
    فضي: { bg: "#f4f5fa", c: "#7a7a9a" },
    برونزي: { bg: "#fff7ed", c: "#f97316" },
  };
  const s = m[level] || { bg: "#f4f5fa", c: "#7a7a9a" };
  return (
    <span
      style={{
        padding: "3px 10px",
        borderRadius: "20px",
        fontSize: "12px",
        fontWeight: 700,
        fontFamily: S,
        backgroundColor: s.bg,
        color: s.c,
        display: "inline-flex",
        alignItems: "center",
        gap: "4px",
      }}
    >
      <Star size={10} fill="currentColor" />
      {level}
    </span>
  );
}

const thSt: React.CSSProperties = {
  padding: "13px 16px",
  textAlign: "right",
  fontSize: "13px",
  fontWeight: 600,
  color: "#8a8aa8",
  borderBottom: "1.5px solid #f0f0f6",
  whiteSpace: "nowrap",
  fontFamily: S,
};
const tdSt: React.CSSProperties = {
  padding: "13px 16px",
  textAlign: "right",
  fontSize: "14px",
  color: "#1a1a2e",
  fontFamily: S,
};

function TableCard({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: "#fff",
        borderRadius: "20px",
        border: "1.5px solid #f0f0f6",
        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
        overflow: "hidden",
      }}
    >
      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontFamily: S,
            direction: "rtl",
          }}
        >
          {children}
        </table>
      </div>
    </div>
  );
}

const rowHov = {
  onMouseEnter: (e: MouseEvent<HTMLTableRowElement>) =>
    (e.currentTarget.style.backgroundColor = "#f8f9fc"),
  onMouseLeave: (e: MouseEvent<HTMLTableRowElement>) =>
    (e.currentTarget.style.backgroundColor = "transparent"),
};
const bdr = (last: boolean) =>
  last ? "none" : "1px solid #f4f4f8";

/* ── Edit PaymentID inline ── */
function EditPaymentIdModal({
  payment,
  onClose,
  onSave,
}: {
  payment: PaymentRow;
  onClose: () => void;
  onSave: (id: string) => void;
}) {
  const [val, setVal] = useState(payment.id);
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          backgroundColor: "#fff",
          borderRadius: "18px",
          padding: "28px",
          width: "420px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.16)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "20px",
          }}
        >
          <button
            onClick={onClose}
            style={{
              width: "30px",
              height: "30px",
              borderRadius: "8px",
              border: "1px solid #ebebf0",
              backgroundColor: "#f8f8fc",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#7a7a9a",
            }}
          >
            <X size={14} />
          </button>
          <span
            style={{
              fontFamily: S,
              fontSize: "16px",
              fontWeight: 800,
              color: "#1a1a2e",
            }}
          >
            تعديل رقم الدفع
          </span>
        </div>
        <div style={{ marginBottom: "16px" }}>
          <label
            style={{
              display: "block",
              fontSize: "13px",
              fontWeight: 600,
              color: "#3a3a5c",
              fontFamily: S,
              marginBottom: "8px",
              textAlign: "right",
            }}
          >
            رقم الدفع
          </label>
          <input
            value={val}
            onChange={(e) => setVal(e.target.value)}
            style={{
              width: "100%",
              height: "44px",
              border: "1.5px solid #e0d5f5",
              borderRadius: "11px",
              padding: "0 14px",
              fontFamily: S,
              fontSize: "14px",
              fontWeight: 600,
              color: "#713dad",
              outline: "none",
              textAlign: "right",
              direction: "rtl",
              backgroundColor: "#faf8ff",
              boxSizing: "border-box",
            }}
          />
          <div
            style={{
              fontSize: "12px",
              color: "#9090b0",
              fontFamily: S,
              marginTop: "6px",
              textAlign: "right",
            }}
          >
            للمحاضر: {payment.teacherName} · المبلغ:{" "}
            {payment.amount} ج.م
          </div>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button
            onClick={onClose}
            style={{
              flex: 1,
              height: "42px",
              border: "1.5px solid #ebebf0",
              borderRadius: "11px",
              backgroundColor: "#fff",
              fontFamily: S,
              fontSize: "14px",
              fontWeight: 600,
              color: "#7a7a9a",
              cursor: "pointer",
            }}
          >
            إلغاء
          </button>
          <button
            onClick={() => {
              onSave(val);
              onClose();
            }}
            style={{
              flex: 2,
              height: "42px",
              border: "none",
              borderRadius: "11px",
              backgroundColor: "#713dad",
              fontFamily: S,
              fontSize: "14px",
              fontWeight: 700,
              color: "#fff",
              cursor: "pointer",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor =
                "#5e2d95")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor =
                "#713dad")
            }
          >
            حفظ التعديل
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Main ── */
export function FinancePage() {
  const [activeTab, setActiveTab] = useState("الإيرادات");
  const [payments, setPayments] = useState<PaymentRow[]>(
    paymentsToTeachersInit,
  );
  const [editingPayment, setEditingPayment] =
    useState<PaymentRow | null>(null);
  const [expandedEmp, setExpandedEmp] = useState<string | null>(
    null,
  );

  const kpiData: Record<
    string,
    {
      label: string;
      value: string;
      icon: React.ElementType;
      color: string;
      bg: string;
      change?: string;
    }[]
  > = {
    الإيرادات: [
      {
        label: "إجمالي الإيرادات",
        value: "487,250 ج.م",
        icon: TrendingUp,
        color: "#713dad",
        bg: "#f0e8f7",
        change: "+15%",
      },
      {
        label: "المحصّل فعلياً",
        value: "423,260 ج.م",
        icon: Wallet,
        color: "#22c55e",
        bg: "#f0fdf4",
        change: "+12%",
      },
      {
        label: "قيد التحصيل",
        value: "63,990 ج.م",
        icon: TrendingDown,
        color: "#f59e0b",
        bg: "#fffbeb",
      },
    ],
    المدفوعات: [
      {
        label: "إجمالي المدفوعات للمحاضرين",
        value: "11,410 ج.م",
        icon: CreditCard,
        color: "#3b82f6",
        bg: "#eff6ff",
      },
      {
        label: "آخر دفعة",
        value: "3,000 ج.م",
        icon: Wallet,
        color: "#22c55e",
        bg: "#f0fdf4",
      },
      {
        label: "عدد المدفوعات",
        value: String(payments.length),
        icon: Users,
        color: "#8b5cf6",
        bg: "#f5f3ff",
      },
    ],
    الأقساط: [
      {
        label: "إجمالي الأقساط",
        value: "43,120 ج.م",
        icon: CreditCard,
        color: "#0ea5e9",
        bg: "#f0f9ff",
      },
      {
        label: "المحصّل",
        value: "29,600 ج.م",
        icon: TrendingUp,
        color: "#22c55e",
        bg: "#f0fdf4",
      },
      {
        label: "المتبقي",
        value: "13,520 ج.م",
        icon: TrendingDown,
        color: "#ef4444",
        bg: "#fef2f2",
      },
    ],
    "التحصيلات اليومية": [
      {
        label: "تحصيل اليوم",
        value: "3,660 ج.م",
        icon: TrendingUp,
        color: "#713dad",
        bg: "#f0e8f7",
        change: "+8%",
      },
      {
        label: "عدد العمليات",
        value: String(dailyTransactions.length),
        icon: Wallet,
        color: "#3b82f6",
        bg: "#eff6ff",
      },
      {
        label: "متوسط الطلب",
        value: "457 ج.م",
        icon: CreditCard,
        color: "#f59e0b",
        bg: "#fffbeb",
      },
    ],
    "تحصيلات الموظفين": [
      {
        label: "إجمالي التحصيلات",
        value: "169,100 ج.م",
        icon: Users,
        color: "#713dad",
        bg: "#f0e8f7",
      },
      {
        label: "إجمالي العمولات",
        value: "16,910 ج.م",
        icon: Wallet,
        color: "#22c55e",
        bg: "#f0fdf4",
      },
      {
        label: "الموظفون النشطون",
        value: "4",
        icon: Users,
        color: "#3b82f6",
        bg: "#eff6ff",
      },
    ],
    "مستحقات المحاضرين": [
      {
        label: "إجمالي المستحقات",
        value: "193,824 ج.م",
        icon: Wallet,
        color: "#713dad",
        bg: "#f0e8f7",
      },
      {
        label: "المدفوع",
        value: "176,500 ج.م",
        icon: TrendingUp,
        color: "#22c55e",
        bg: "#f0fdf4",
      },
      {
        label: "المتبقي",
        value: "17,324 ج.م",
        icon: TrendingDown,
        color: "#ef4444",
        bg: "#fef2f2",
      },
    ],
    "نقاط الطلاب": [
      {
        label: "إجمالي النقاط",
        value: "6,650",
        icon: Star,
        color: "#f59e0b",
        bg: "#fffbeb",
      },
      {
        label: "المستخدمة",
        value: "2,120",
        icon: TrendingDown,
        color: "#ef4444",
        bg: "#fef2f2",
      },
      {
        label: "المتاحة",
        value: "4,530",
        icon: TrendingUp,
        color: "#22c55e",
        bg: "#f0fdf4",
      },
    ],
  };

  const renderTable = () => {
    /* ── REVENUE ── */
    if (activeTab === "الإيرادات") {
      const totalAmt = revenueTransactions.reduce(
        (s, r) => s + parseInt(r.amount.replace(/,/g, "")),
        0,
      );
      return (
        <TableCard>
          <thead>
            <tr style={{ backgroundColor: "#f8f9fc" }}>
              {[
                "الكود",
                "رقم الطلب",
                "اسم الطالب",
                "الجامعة",
                "المبلغ",
                "وقت التحصيل",
                "تاريخ التحصيل",
                "طريقة الدفع",
                "ملاحظات",
              ].map((c) => (
                <th key={c} style={thSt}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {revenueTransactions.map((r, i) => (
              <tr
                key={r.code}
                style={{
                  cursor: "pointer",
                  borderBottom: bdr(
                    i === revenueTransactions.length - 1,
                  ),
                }}
                {...rowHov}
              >
                <td
                  style={{
                    ...tdSt,
                    color: "#713dad",
                    fontWeight: 700,
                    fontSize: "13px",
                  }}
                >
                  {r.code}
                </td>
                <td
                  style={{
                    ...tdSt,
                    color: "#8b5cf6",
                    fontWeight: 600,
                    fontSize: "13px",
                  }}
                >
                  {r.orderId}
                </td>
                <td style={{ ...tdSt, fontWeight: 600 }}>
                  {r.student}
                </td>
                <td
                  style={{
                    ...tdSt,
                    fontSize: "13px",
                    color: "#6a6a8a",
                  }}
                >
                  {r.university}
                </td>
                <td
                  style={{
                    ...tdSt,
                    fontWeight: 800,
                    color: "#22c55e",
                  }}
                >
                  {r.amount} ج.م
                </td>
                <td
                  style={{
                    ...tdSt,
                    fontSize: "13px",
                    color: "#9090b0",
                  }}
                >
                  {r.time}
                </td>
                <td
                  style={{
                    ...tdSt,
                    fontSize: "13px",
                    color: "#9090b0",
                  }}
                >
                  {r.date}
                </td>
                <td style={tdSt}>
                  <PaymentBadge method={r.method} />
                </td>
                <td
                  style={{
                    ...tdSt,
                    fontSize: "13px",
                    color: "#6a6a8a",
                  }}
                >
                  {r.notes || "—"}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr
              style={{
                backgroundColor: "#f0e8f7",
                borderTop: "2px solid #e8d5f5",
              }}
            >
              <td
                colSpan={4}
                style={{
                  ...thSt,
                  color: "#713dad",
                  fontWeight: 800,
                  fontSize: "15px",
                }}
              >
                الإجمالي
              </td>
              <td
                style={{
                  ...thSt,
                  color: "#713dad",
                  fontWeight: 900,
                  fontSize: "16px",
                }}
              >
                {totalAmt.toLocaleString()} ج.م
              </td>
              <td colSpan={4} style={thSt} />
            </tr>
          </tfoot>
        </TableCard>
      );
    }

    /* ── PAYMENTS TO TEACHERS ── */
    if (activeTab === "المدفوعات")
      return (
        <TableCard>
          <thead>
            <tr style={{ backgroundColor: "#f8f9fc" }}>
              {[
                "رقم الدفع",
                "اسم المحاضر",
                "المبلغ",
                "التاريخ",
                "العملية",
              ].map((c) => (
                <th key={c} style={thSt}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {payments.map((r, i) => (
              <tr
                key={r.id}
                style={{
                  borderBottom: bdr(i === payments.length - 1),
                }}
                {...rowHov}
              >
                <td
                  style={{
                    ...tdSt,
                    color: "#713dad",
                    fontWeight: 700,
                    fontSize: "13px",
                    fontFamily: "monospace",
                  }}
                >
                  {r.id}
                </td>
                <td style={{ ...tdSt, fontWeight: 600 }}>
                  {r.teacherName}
                </td>
                <td
                  style={{
                    ...tdSt,
                    fontWeight: 800,
                    color: "#22c55e",
                  }}
                >
                  {r.amount} ج.م
                </td>
                <td
                  style={{
                    ...tdSt,
                    fontSize: "13px",
                    color: "#9090b0",
                  }}
                >
                  {r.date}
                </td>
                <td
                  style={tdSt}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => setEditingPayment(r)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                      padding: "6px 12px",
                      borderRadius: "8px",
                      border: "1.5px solid #e0d5f5",
                      backgroundColor: "#f0e8f7",
                      color: "#713dad",
                      fontFamily: S,
                      fontSize: "12px",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.backgroundColor =
                        "#e8d5f5")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor =
                        "#f0e8f7")
                    }
                  >
                    <Edit2 size={12} strokeWidth={2} />
                    تعديل الرقم
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </TableCard>
      );

    /* ── INSTALLMENTS ── */
    if (activeTab === "الأقساط")
      return (
        <TableCard>
          <thead>
            <tr style={{ backgroundColor: "#f8f9fc" }}>
              {[
                "كود الطلب",
                "تاريخ الطلب",
                "اسم الطالب",
                "رقم الهاتف",
                "رقم الواتساب",
                "الجامعة",
                "المبلغ",
                "تاريخ التحصيل",
                "ملاحظات",
              ].map((c) => (
                <th key={c} style={thSt}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {installmentsData.map((r, i) => (
              <tr
                key={r.orderId}
                style={{
                  borderBottom: bdr(
                    i === installmentsData.length - 1,
                  ),
                  cursor: "pointer",
                }}
                {...rowHov}
              >
                <td
                  style={{
                    ...tdSt,
                    color: "#713dad",
                    fontWeight: 700,
                    fontSize: "13px",
                  }}
                >
                  {r.orderId}
                </td>
                <td
                  style={{
                    ...tdSt,
                    fontSize: "13px",
                    color: "#9090b0",
                  }}
                >
                  {r.orderDate}
                </td>
                <td style={{ ...tdSt, fontWeight: 600 }}>
                  {r.student}
                </td>
                <td
                  style={{
                    ...tdSt,
                    fontSize: "13px",
                    color: "#6a6a8a",
                  }}
                >
                  {r.phone}
                </td>
                <td
                  style={{
                    ...tdSt,
                    fontSize: "13px",
                    color: "#22c55e",
                  }}
                >
                  {r.whatsapp}
                </td>
                <td
                  style={{
                    ...tdSt,
                    fontSize: "13px",
                    color: "#6a6a8a",
                  }}
                >
                  {r.university}
                </td>
                <td
                  style={{
                    ...tdSt,
                    fontWeight: 800,
                    color: "#0ea5e9",
                  }}
                >
                  {r.amount} ج.م
                </td>
                <td
                  style={{
                    ...tdSt,
                    fontSize: "13px",
                    color: "#9090b0",
                  }}
                >
                  {r.collectionDate}
                </td>
                <td
                  style={{
                    ...tdSt,
                    fontSize: "13px",
                    color: "#6a6a8a",
                  }}
                >
                  {r.notes || "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </TableCard>
      );

    /* ── DAILY COLLECTION ── */
    if (activeTab === "التحصيلات اليومية") {
      const totalAmt = dailyTransactions.reduce(
        (s, r) => s + parseInt(r.amount.replace(/,/g, "")),
        0,
      );
      return (
        <TableCard>
          <thead>
            <tr style={{ backgroundColor: "#f8f9fc" }}>
              {[
                "الكود",
                "رقم الطلب",
                "اسم الطالب",
                "الجامعة",
                "المبلغ",
                "وقت التحصيل",
                "تاريخ التحصيل",
                "ملاحظات",
              ].map((c) => (
                <th key={c} style={thSt}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dailyTransactions.map((r, i) => (
              <tr
                key={r.code}
                style={{
                  borderBottom: bdr(
                    i === dailyTransactions.length - 1,
                  ),
                  cursor: "pointer",
                }}
                {...rowHov}
              >
                <td
                  style={{
                    ...tdSt,
                    color: "#713dad",
                    fontWeight: 700,
                    fontSize: "13px",
                  }}
                >
                  {r.code}
                </td>
                <td
                  style={{
                    ...tdSt,
                    color: "#8b5cf6",
                    fontWeight: 600,
                    fontSize: "13px",
                  }}
                >
                  {r.orderId}
                </td>
                <td style={{ ...tdSt, fontWeight: 600 }}>
                  {r.student}
                </td>
                <td
                  style={{
                    ...tdSt,
                    fontSize: "13px",
                    color: "#6a6a8a",
                  }}
                >
                  {r.university}
                </td>
                <td
                  style={{
                    ...tdSt,
                    fontWeight: 800,
                    color: "#22c55e",
                  }}
                >
                  {r.amount} ج.م
                </td>
                <td
                  style={{
                    ...tdSt,
                    fontSize: "13px",
                    color: "#9090b0",
                  }}
                >
                  {r.time}
                </td>
                <td
                  style={{
                    ...tdSt,
                    fontSize: "13px",
                    color: "#9090b0",
                  }}
                >
                  {r.date}
                </td>
                <td
                  style={{
                    ...tdSt,
                    fontSize: "13px",
                    color: "#6a6a8a",
                  }}
                >
                  {r.notes || "—"}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr
              style={{
                backgroundColor: "#f0e8f7",
                borderTop: "2px solid #e8d5f5",
              }}
            >
              <td
                colSpan={3}
                style={{
                  ...thSt,
                  color: "#713dad",
                  fontWeight: 800,
                }}
              >
                عدد العمليات:{" "}
                <strong>{dailyTransactions.length}</strong>
              </td>
              <td style={{ ...thSt, color: "#713dad" }}>
                الإجمالي المحصّل
              </td>
              <td
                style={{
                  ...thSt,
                  color: "#713dad",
                  fontWeight: 900,
                  fontSize: "16px",
                }}
              >
                {totalAmt.toLocaleString()} ج.م
              </td>
              <td colSpan={3} style={thSt} />
            </tr>
          </tfoot>
        </TableCard>
      );
    }

    /* ── ALL EMPLOYEES COLLECTION (expandable) ── */
    if (activeTab === "تحصيلات الموظفين")
      return (
        <TableCard>
          <thead>
            <tr style={{ backgroundColor: "#f8f9fc" }}>
              {[
                "الكود",
                "اسم الموظف",
                "عدد العمليات",
                "إجمالي التحصيل",
                "",
              ].map((c) => (
                <th key={c} style={thSt}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {employeeCollectionsData.map((emp, i) => {
              const isExpanded = expandedEmp === emp.id;
              const last =
                i === employeeCollectionsData.length - 1;

              return (
                <React.Fragment key={emp.id}>
                  {/* Main Row */}
                  <tr
                    style={{
                      cursor: "pointer",
                      borderBottom:
                        !isExpanded && last
                          ? "none"
                          : "1px solid #f4f4f8",
                      backgroundColor: isExpanded
                        ? "#fdfbff"
                        : "transparent",
                    }}
                    onClick={() =>
                      setExpandedEmp(isExpanded ? null : emp.id)
                    }
                    onMouseEnter={(e) => {
                      if (!isExpanded)
                        e.currentTarget.style.backgroundColor =
                          "#f8f9fc";
                    }}
                    onMouseLeave={(e) => {
                      if (!isExpanded)
                        e.currentTarget.style.backgroundColor =
                          "transparent";
                    }}
                  >
                    <td
                      style={{
                        ...tdSt,
                        color: "#8b5cf6",
                        fontWeight: 700,
                        fontSize: "13px",
                      }}
                    >
                      {emp.id}
                    </td>

                    <td style={{ ...tdSt, fontWeight: 700 }}>
                      {emp.name}
                    </td>

                    <td style={tdSt}>
                      <span
                        style={{
                          backgroundColor: "#eff6ff",
                          color: "#3b82f6",
                          padding: "3px 12px",
                          borderRadius: "20px",
                          fontSize: "12px",
                          fontWeight: 700,
                          fontFamily: S,
                        }}
                      >
                        {emp.operationsCount} عملية
                      </span>
                    </td>

                    <td
                      style={{
                        ...tdSt,
                        fontWeight: 800,
                        color: "#713dad",
                        fontSize: "15px",
                      }}
                    >
                      {emp.total} ج.م
                    </td>

                    <td style={tdSt}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "5px",
                          color: "#713dad",
                        }}
                      >
                        {isExpanded ? (
                          <ChevronUp size={16} />
                        ) : (
                          <ChevronDown size={16} />
                        )}
                        <span
                          style={{
                            fontSize: "12px",
                            fontFamily: S,
                            fontWeight: 600,
                          }}
                        >
                          {isExpanded
                            ? "إخفاء"
                            : "عرض التفاصيل"}
                        </span>
                      </div>
                    </td>
                  </tr>

                  {/* Expanded Details */}
                  {isExpanded && (
                    <tr>
                      <td colSpan={5} style={{ padding: 0 }}>
                        <div
                          style={{
                            backgroundColor: "#f8f6ff",
                            borderBottom: last
                              ? "none"
                              : "1px solid #e8e0f5",
                            padding: "16px 20px",
                          }}
                        >
                          <div
                            style={{
                              fontSize: "13px",
                              fontWeight: 700,
                              color: "#713dad",
                              fontFamily: S,
                              marginBottom: "10px",
                              textAlign: "right",
                            }}
                          >
                            تفاصيل تحصيلات {emp.name}
                          </div>

                          <table
                            style={{
                              width: "100%",
                              borderCollapse: "collapse",
                              fontFamily: S,
                              direction: "rtl",
                            }}
                          >
                            <thead>
                              <tr
                                style={{
                                  backgroundColor: "#f0e8f7",
                                }}
                              >
                                {[
                                  "رقم الطلب",
                                  "اسم الطالب",
                                  "الجامعة",
                                  "المبلغ",
                                  "المحصِّل",
                                  "وقت التحصيل",
                                  "ملاحظات",
                                ].map((c) => (
                                  <th
                                    key={c}
                                    style={{
                                      ...thSt,
                                      backgroundColor:
                                        "transparent",
                                      borderBottom:
                                        "1px solid #e8d5f5",
                                      fontSize: "12px",
                                    }}
                                  >
                                    {c}
                                  </th>
                                ))}
                              </tr>
                            </thead>

                            <tbody>
                              {emp.details.map((d, di) => (
                                <tr
                                  key={di}
                                  style={{
                                    borderBottom:
                                      di <
                                      emp.details.length - 1
                                        ? "1px solid #ede5ff"
                                        : "none",
                                  }}
                                  onMouseEnter={(e) =>
                                    (e.currentTarget.style.backgroundColor =
                                      "#f0e8f7")
                                  }
                                  onMouseLeave={(e) =>
                                    (e.currentTarget.style.backgroundColor =
                                      "transparent")
                                  }
                                >
                                  <td
                                    style={{
                                      ...tdSt,
                                      color: "#713dad",
                                      fontWeight: 700,
                                      fontSize: "13px",
                                    }}
                                  >
                                    {d.orderId}
                                  </td>

                                  <td
                                    style={{
                                      ...tdSt,
                                      fontWeight: 600,
                                    }}
                                  >
                                    {d.student}
                                  </td>

                                  <td
                                    style={{
                                      ...tdSt,
                                      fontSize: "13px",
                                      color: "#6a6a8a",
                                    }}
                                  >
                                    {d.university}
                                  </td>

                                  <td
                                    style={{
                                      ...tdSt,
                                      fontWeight: 800,
                                      color: "#22c55e",
                                    }}
                                  >
                                    {d.amount} ج.م
                                  </td>

                                  <td
                                    style={{
                                      ...tdSt,
                                      fontSize: "13px",
                                    }}
                                  >
                                    {d.collector}
                                  </td>

                                  <td
                                    style={{
                                      ...tdSt,
                                      fontSize: "13px",
                                      color: "#9090b0",
                                    }}
                                  >
                                    {d.time}
                                  </td>

                                  <td
                                    style={{
                                      ...tdSt,
                                      fontSize: "13px",
                                      color: "#6a6a8a",
                                    }}
                                  >
                                    {d.notes || "—"}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </TableCard>
      );

    /* ── LECTURER DUES ── */
    if (activeTab === "مستحقات المحاضرين")
      return (
        <TableCard>
          <thead>
            <tr style={{ backgroundColor: "#f8f9fc" }}>
              {[
                "المحاضر",
                "الكورس",
                "الطلاب",
                "إجمالي الإيراد",
                "النسبة",
                "المستحق",
                "المدفوع",
                "المتبقي",
              ].map((c) => (
                <th key={c} style={thSt}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {lecturerDues.map((r, i) => (
              <tr
                key={r.name}
                style={{
                  borderBottom: bdr(
                    i === lecturerDues.length - 1,
                  ),
                  cursor: "pointer",
                }}
                {...rowHov}
              >
                <td style={{ ...tdSt, fontWeight: 700 }}>
                  {r.name}
                </td>
                <td
                  style={{
                    ...tdSt,
                    fontSize: "13px",
                    color: "#6a6a8a",
                  }}
                >
                  {r.course}
                </td>
                <td style={tdSt}>{r.students}</td>
                <td style={tdSt}>{r.totalRevenue} ج.م</td>
                <td style={tdSt}>
                  <span
                    style={{
                      backgroundColor: "#f0e8f7",
                      color: "#713dad",
                      padding: "3px 9px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      fontWeight: 700,
                      fontFamily: S,
                    }}
                  >
                    {r.duePercent}
                  </span>
                </td>
                <td style={{ ...tdSt, fontWeight: 700 }}>
                  {r.due} ج.م
                </td>
                <td
                  style={{
                    ...tdSt,
                    fontWeight: 700,
                    color: "#22c55e",
                  }}
                >
                  {r.paid} ج.م
                </td>
                <td
                  style={{
                    ...tdSt,
                    fontWeight: 700,
                    color:
                      r.remaining === "0"
                        ? "#22c55e"
                        : "#ef4444",
                  }}
                >
                  {r.remaining === "0"
                    ? "مسوّى ✓"
                    : `${r.remaining} ج.م`}
                </td>
              </tr>
            ))}
          </tbody>
        </TableCard>
      );

    /* ── STUDENT POINTS ── */
    if (activeTab === "نقاط الطلاب")
      return (
        <TableCard>
          <thead>
            <tr style={{ backgroundColor: "#f8f9fc" }}>
              {[
                "المعرّف",
                "الطالب",
                "إجمالي النقاط",
                "المستخدمة",
                "المتاحة",
                "المستوى",
                "الطلبات",
              ].map((c) => (
                <th key={c} style={thSt}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {studentPoints.map((r, i) => (
              <tr
                key={r.id}
                style={{
                  borderBottom: bdr(
                    i === studentPoints.length - 1,
                  ),
                  cursor: "pointer",
                }}
                {...rowHov}
              >
                <td
                  style={{
                    ...tdSt,
                    color: "#713dad",
                    fontWeight: 700,
                    fontSize: "13px",
                  }}
                >
                  {r.id}
                </td>
                <td style={{ ...tdSt, fontWeight: 600 }}>
                  {r.name}
                </td>
                <td style={{ ...tdSt, fontWeight: 700 }}>
                  {r.points.toLocaleString()}
                </td>
                <td style={{ ...tdSt, color: "#ef4444" }}>
                  {r.used.toLocaleString()}
                </td>
                <td
                  style={{
                    ...tdSt,
                    color: "#22c55e",
                    fontWeight: 700,
                  }}
                >
                  {r.available.toLocaleString()}
                </td>
                <td style={tdSt}>
                  <LevelBadge level={r.level} />
                </td>
                <td style={tdSt}>{r.orders}</td>
              </tr>
            ))}
          </tbody>
        </TableCard>
      );

    return null;
  };

  const currentKPIs =
    kpiData[activeTab] || kpiData["الإيرادات"];

  return (
    <div
      style={{
        padding: "28px 28px 40px",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
        }}
      >
        <button
          style={{
            display: "flex",
            alignItems: "center",
            gap: "7px",
            padding: "10px 18px",
            border: "1.5px solid #ebebf0",
            borderRadius: "12px",
            fontFamily: S,
            fontSize: "14px",
            color: "#7a7a9a",
            backgroundColor: "#fff",
            cursor: "pointer",
          }}
        >
          <Download size={15} strokeWidth={1.6} />
          تصدير التقرير
        </button>
        <div style={{ textAlign: "right" }}>
          <h1
            style={{
              fontSize: "26px",
              fontWeight: 800,
              color: "#1a1a2e",
              fontFamily: S,
              margin: 0,
            }}
          >
            المالية
          </h1>
          <p
            style={{
              fontSize: "14px",
              color: "#9090b0",
              fontFamily: S,
              margin: "4px 0 0 0",
            }}
          >
            إدارة الإيرادات والمدفوعات والحسابات
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "14px",
        }}
      >
        {currentKPIs.map((kpi) => (
          <div
            key={kpi.label}
            style={{
              backgroundColor: "#fff",
              borderRadius: "18px",
              padding: "18px 20px",
              border: "1.5px solid #f0f0f6",
              boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div style={{ flex: 1, textAlign: "right" }}>
              <div
                style={{
                  fontSize: "22px",
                  fontWeight: 800,
                  color: kpi.color,
                  fontFamily: S,
                  lineHeight: 1,
                }}
              >
                {kpi.value}
                {kpi.change && (
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      color: "#22c55e",
                      marginRight: "6px",
                      backgroundColor: "#f0fdf4",
                      padding: "2px 7px",
                      borderRadius: "10px",
                    }}
                  >
                    {kpi.change}
                  </span>
                )}
              </div>
              <div
                style={{
                  fontSize: "13px",
                  color: "#8a8aa8",
                  fontFamily: S,
                  marginTop: "5px",
                }}
              >
                {kpi.label}
              </div>
            </div>
            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "13px",
                backgroundColor: kpi.bg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <kpi.icon
                size={21}
                color={kpi.color}
                strokeWidth={1.6}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div
        style={{
          backgroundColor: "#fff",
          borderRadius: "16px",
          padding: "6px",
          border: "1.5px solid #f0f0f6",
          boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
          display: "flex",
          gap: "2px",
          overflowX: "auto",
          scrollbarWidth: "none",
        }}
      >
        {TABS.map((tab) => {
          const isA = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: "9px 15px",
                borderRadius: "10px",
                border: "none",
                cursor: "pointer",
                fontFamily: S,
                fontSize: "13px",
                fontWeight: isA ? 600 : 400,
                color: isA ? "#713dad" : "#7a7a9a",
                backgroundColor: isA
                  ? "#f0e8f7"
                  : "transparent",
                transition: "all 0.18s",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                if (!isA)
                  e.currentTarget.style.backgroundColor =
                    "#f8f8fc";
              }}
              onMouseLeave={(e) => {
                if (!isA)
                  e.currentTarget.style.backgroundColor =
                    "transparent";
              }}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Table */}
      {renderTable()}

      {/* Edit Payment ID Modal */}
      {editingPayment && (
        <EditPaymentIdModal
          payment={editingPayment}
          onClose={() => setEditingPayment(null)}
          onSave={(newId) =>
            setPayments((prev) =>
              prev.map((p) =>
                p.id === editingPayment.id
                  ? { ...p, id: newId }
                  : p,
              ),
            )
          }
        />
      )}
    </div>
  );
}