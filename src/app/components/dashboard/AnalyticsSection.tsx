import { useState } from "react";

const monthlyData = [
  { month: "نوف",     revenue: 28000,  orders: 78,  installments: 12000 },
  { month: "ديس",     revenue: 35000,  orders: 95,  installments: 18000 },
  { month: "يناير",   revenue: 32000,  orders: 88,  installments: 15500 },
  { month: "فبراير",  revenue: 38000,  orders: 112, installments: 21000 },
  { month: "مارس",    revenue: 42000,  orders: 130, installments: 24000 },
  { month: "أبريل",   revenue: 48500,  orders: 148, installments: 28500 },
];

const S = "'Cairo', sans-serif";

/* ── Shared wrapper card ─────────────────────────────── */
function ChartCard({
  title,
  value,
  growth,
  growthColor,
  children,
}: {
  title: string;
  value: string;
  growth: string;
  growthColor: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: "#fff",
        borderRadius: "20px",
        padding: "20px 20px 16px",
        border: "1.5px solid #f0f0f6",
        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
        display: "flex",
        flexDirection: "column",
        gap: "14px",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: "13px", color: "#8a8aa8", fontFamily: S, fontWeight: 500, marginBottom: "4px" }}>
            {title}
          </div>
          <div style={{ fontSize: "22px", fontWeight: 800, color: "#1a1a2e", fontFamily: S, lineHeight: 1.1 }}>
            {value}
          </div>
        </div>
        <span
          style={{
            backgroundColor: growthColor + "18",
            color: growthColor,
            fontSize: "12px",
            fontWeight: 700,
            fontFamily: S,
            padding: "4px 10px",
            borderRadius: "20px",
          }}
        >
          {growth}
        </span>
      </div>
      <div style={{ flex: 1, height: "128px" }}>{children}</div>
    </div>
  );
}

/* ── 1. Revenue Area Chart ───────────────────────────── */
function RevenueChart() {
  const W = 340; const H = 128;
  const PL = 6; const PR = 6; const PT = 6; const PB = 24;
  const iW = W - PL - PR; const iH = H - PT - PB;
  const vals = monthlyData.map((d) => d.revenue);
  const maxV = Math.max(...vals);
  const xStep = iW / (vals.length - 1);
  const toX = (i: number) => PL + i * xStep;
  const toY = (v: number) => PT + iH - (v / maxV) * iH;
  const line = vals.map((v, i) => `${i === 0 ? "M" : "L"}${toX(i)},${toY(v)}`).join(" ");
  const area = `${line} L${toX(vals.length - 1)},${PT + iH} L${toX(0)},${PT + iH} Z`;
  const [tip, setTip] = useState<number | null>(null);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        style={{ width: "100%", height: "100%", overflow: "visible" }}
        onMouseLeave={() => setTip(null)}
      >
        <defs>
          <linearGradient id="revGrad2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#713dad" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#713dad" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#revGrad2)" />
        <path d={line} fill="none" stroke="#713dad" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        {monthlyData.map((d, i) => (
          <text key={i} x={toX(i)} y={H - 5} textAnchor="middle" fill="#c0c0d8" style={{ fontSize: "9px", fontFamily: S }}>
            {d.month}
          </text>
        ))}
        {monthlyData.map((d, i) => (
          <g key={i}>
            <rect x={toX(i) - xStep / 2} y={PT} width={xStep} height={iH} fill="transparent" style={{ cursor: "pointer" }} onMouseEnter={() => setTip(i)} />
            {tip === i && (
              <>
                <line x1={toX(i)} y1={PT} x2={toX(i)} y2={PT + iH} stroke="#713dad" strokeWidth="1" strokeDasharray="2 2" opacity="0.3" />
                <circle cx={toX(i)} cy={toY(d.revenue)} r="4.5" fill="#713dad" stroke="#fff" strokeWidth="2" />
              </>
            )}
          </g>
        ))}
      </svg>
      {tip !== null && (
        <div style={{ position: "absolute", top: `${(toY(monthlyData[tip].revenue) / H) * 100}%`, left: `${(toX(tip) / W) * 100}%`, transform: "translate(-50%, -140%)", backgroundColor: "#1a1a2e", color: "#fff", borderRadius: "9px", padding: "6px 12px", fontFamily: S, fontSize: "12px", fontWeight: 700, pointerEvents: "none", zIndex: 10, whiteSpace: "nowrap" }}>
          {monthlyData[tip].revenue.toLocaleString("ar-SA")} ر.س
        </div>
      )}
    </div>
  );
}

/* ── 2. Orders Bar Chart ─────────────────────────────── */
function OrdersChart() {
  const W = 340; const H = 128;
  const PL = 6; const PR = 6; const PT = 6; const PB = 24;
  const iW = W - PL - PR; const iH = H - PT - PB;
  const vals = monthlyData.map((d) => d.orders);
  const maxV = Math.ceil(Math.max(...vals) / 20) * 20;
  const slotW = iW / vals.length;
  const barW = Math.min(24, slotW * 0.55);
  const toX = (i: number) => PL + i * slotW + slotW / 2;
  const toY = (v: number) => PT + iH - (v / maxV) * iH;
  const toH = (v: number) => (v / maxV) * iH;
  const [tip, setTip] = useState<number | null>(null);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ width: "100%", height: "100%", overflow: "visible" }} onMouseLeave={() => setTip(null)}>
        {monthlyData.map((d, i) => {
          const isH = tip === i;
          return (
            <g key={i}>
              <rect x={toX(i) - slotW / 2} y={PT} width={slotW} height={iH} fill="transparent" style={{ cursor: "pointer" }} onMouseEnter={() => setTip(i)} />
              <rect x={toX(i) - barW / 2} y={toY(d.orders)} width={barW} height={toH(d.orders)} fill={isH ? "#2563eb" : "#3b82f6"} opacity={isH ? 1 : 0.78} rx="5" ry="5" style={{ transition: "fill 0.15s" }} />
              <text x={toX(i)} y={H - 5} textAnchor="middle" fill="#c0c0d8" style={{ fontSize: "9px", fontFamily: S }}>{d.month}</text>
            </g>
          );
        })}
      </svg>
      {tip !== null && (
        <div style={{ position: "absolute", top: `${(toY(monthlyData[tip].orders) / H) * 100}%`, left: `${(toX(tip) / W) * 100}%`, transform: "translate(-50%, -140%)", backgroundColor: "#1a1a2e", color: "#fff", borderRadius: "9px", padding: "6px 12px", fontFamily: S, fontSize: "12px", fontWeight: 700, pointerEvents: "none", zIndex: 10, whiteSpace: "nowrap" }}>
          {monthlyData[tip].orders} طلب
        </div>
      )}
    </div>
  );
}

/* ── 3. Installments Line + Dot Chart ────────────────── */
function InstallmentsChart() {
  const W = 340; const H = 128;
  const PL = 6; const PR = 6; const PT = 6; const PB = 24;
  const iW = W - PL - PR; const iH = H - PT - PB;
  const vals = monthlyData.map((d) => d.installments);
  const maxV = Math.max(...vals);
  const xStep = iW / (vals.length - 1);
  const toX = (i: number) => PL + i * xStep;
  const toY = (v: number) => PT + iH - (v / maxV) * iH;
  const line = vals.map((v, i) => `${i === 0 ? "M" : "L"}${toX(i)},${toY(v)}`).join(" ");
  const area = `${line} L${toX(vals.length - 1)},${PT + iH} L${toX(0)},${PT + iH} Z`;
  const [tip, setTip] = useState<number | null>(null);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ width: "100%", height: "100%", overflow: "visible" }} onMouseLeave={() => setTip(null)}>
        <defs>
          <linearGradient id="instGrad2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22c55e" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#instGrad2)" />
        <path d={line} fill="none" stroke="#22c55e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        {monthlyData.map((d, i) => (
          <circle key={i} cx={toX(i)} cy={toY(d.installments)} r={tip === i ? 5 : 3.5} fill={tip === i ? "#22c55e" : "#fff"} stroke="#22c55e" strokeWidth="2" style={{ transition: "r 0.15s", cursor: "pointer" }} onMouseEnter={() => setTip(i)} />
        ))}
        {monthlyData.map((d, i) => (
          <text key={i} x={toX(i)} y={H - 5} textAnchor="middle" fill="#c0c0d8" style={{ fontSize: "9px", fontFamily: S }}>{d.month}</text>
        ))}
        {monthlyData.map((_, i) => (
          <rect key={`h${i}`} x={toX(i) - xStep / 2} y={PT} width={xStep} height={iH} fill="transparent" style={{ cursor: "pointer" }} onMouseEnter={() => setTip(i)} />
        ))}
      </svg>
      {tip !== null && (
        <div style={{ position: "absolute", top: `${(toY(monthlyData[tip].installments) / H) * 100}%`, left: `${(toX(tip) / W) * 100}%`, transform: "translate(-50%, -140%)", backgroundColor: "#1a1a2e", color: "#fff", borderRadius: "9px", padding: "6px 12px", fontFamily: S, fontSize: "12px", fontWeight: 700, pointerEvents: "none", zIndex: 10, whiteSpace: "nowrap" }}>
          {monthlyData[tip].installments.toLocaleString("ar-SA")} ر.س
        </div>
      )}
    </div>
  );
}

/* ── Main AnalyticsSection ───────────────────────────── */
export function AnalyticsSection() {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
        <span style={{ fontSize: "13px", color: "#8a8aa8", fontFamily: S, fontWeight: 500 }}>
          آخر 6 أشهر
        </span>
        <h2 style={{ fontSize: "17px", fontWeight: 700, color: "#1a1a2e", fontFamily: S, margin: 0 }}>
          التحليلات
        </h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
        <ChartCard title="الإيرادات"         value="487,250 ر.س"  growth="+15%" growthColor="#713dad"><RevenueChart /></ChartCard>
        <ChartCard title="الطلبات"            value="341 طلب"       growth="+8%"  growthColor="#3b82f6"><OrdersChart /></ChartCard>
        <ChartCard title="الأقساط المحصّلة"  value="124,500 ر.س"  growth="+19%" growthColor="#22c55e"><InstallmentsChart /></ChartCard>
      </div>
    </div>
  );
}
