import { useState } from "react";
import { Search, Bell, ChevronDown, Settings } from "lucide-react";

const S = "'Cairo', sans-serif";

const notifications = [
  { id: 1, text: "طلب جديد يحتاج مراجعة",    time: "الآن"      },
  { id: 2, text: "تم إتمام 3 عمليات دفع",     time: "منذ 5 د"   },
  { id: 3, text: "مستخدم جديد مسجّل",         time: "منذ 12 د"  },
];

export function Header() {
  const [searchFocused, setSearchFocused] = useState(false);
  const [showNotifs, setShowNotifs]       = useState(false);
  const [showProfile, setShowProfile]     = useState(false);

  return (
    <header
      style={{
        height: "72px",
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #ebebf0",
        display: "flex",
        alignItems: "center",
        padding: "0 28px",
        gap: "16px",
        flexShrink: 0,
        position: "relative",
        zIndex: 20,
      }}
    >
      {/* Right side — Search */}
      <div style={{ flex: 1 }}>
        <div style={{ position: "relative", maxWidth: "380px" }}>
          <div
            style={{
              position: "absolute",
              right: "15px",
              top: "50%",
              transform: "translateY(-50%)",
              color: searchFocused ? "#713dad" : "#c0c0d0",
              transition: "color 0.2s",
              pointerEvents: "none",
            }}
          >
            <Search size={17} strokeWidth={1.6} />
          </div>
          <input
            type="text"
            placeholder="بحث في لوحة التحكم..."
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            style={{
              width: "100%",
              height: "44px",
              backgroundColor: "#f4f5fa",
              border: `1.5px solid ${searchFocused ? "#713dad" : "transparent"}`,
              borderRadius: "13px",
              padding: "0 46px 0 16px",
              fontFamily: S,
              fontSize: "14px",
              color: "#1a1a2e",
              outline: "none",
              transition: "all 0.2s",
              textAlign: "right",
              direction: "rtl",
              boxSizing: "border-box",
            }}
          />
        </div>
      </div>

      {/* Left side — Actions */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        {/* Settings */}
        <button
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "13px",
            backgroundColor: "#f4f5fa",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#7a7a9a",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#f0e8f7";
            e.currentTarget.style.color = "#713dad";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#f4f5fa";
            e.currentTarget.style.color = "#7a7a9a";
          }}
        >
          <Settings size={18} strokeWidth={1.6} />
        </button>

        {/* Notifications */}
        <div style={{ position: "relative" }}>
          <button
            onClick={() => { setShowNotifs(!showNotifs); setShowProfile(false); }}
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "13px",
              backgroundColor: showNotifs ? "#f0e8f7" : "#f4f5fa",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: showNotifs ? "#713dad" : "#7a7a9a",
              transition: "all 0.2s",
              position: "relative",
            }}
            onMouseEnter={(e) => {
              if (!showNotifs) { e.currentTarget.style.backgroundColor = "#f0e8f7"; e.currentTarget.style.color = "#713dad"; }
            }}
            onMouseLeave={(e) => {
              if (!showNotifs) { e.currentTarget.style.backgroundColor = "#f4f5fa"; e.currentTarget.style.color = "#7a7a9a"; }
            }}
          >
            <Bell size={18} strokeWidth={1.6} />
            <span
              style={{
                position: "absolute",
                top: "9px",
                left: "9px",
                width: "8px",
                height: "8px",
                backgroundColor: "#ef4444",
                borderRadius: "50%",
                border: "2px solid #fff",
              }}
            />
          </button>

          {/* Dropdown */}
          {showNotifs && (
            <div
              style={{
                position: "absolute",
                top: "52px",
                left: "0",
                width: "320px",
                backgroundColor: "#fff",
                borderRadius: "18px",
                border: "1px solid #ebebf0",
                boxShadow: "0 10px 36px rgba(0,0,0,0.11)",
                zIndex: 100,
                overflow: "hidden",
              }}
            >
              <div style={{ padding: "17px 18px 13px", borderBottom: "1px solid #f0f0f6", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: "13px", color: "#713dad", fontFamily: S, fontWeight: 600, cursor: "pointer" }}>عرض الكل</span>
                <span style={{ fontSize: "15px", fontWeight: 700, color: "#1a1a2e", fontFamily: S }}>الإشعارات</span>
              </div>
              {notifications.map((n, i) => (
                <div
                  key={n.id}
                  style={{ padding: "13px 18px", borderBottom: i < notifications.length - 1 ? "1px solid #f8f8fc" : "none", display: "flex", alignItems: "center", gap: "11px", cursor: "pointer", transition: "background-color 0.15s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f8f8fc")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                >
                  <div style={{ flex: 1, textAlign: "right" }}>
                    <div style={{ fontSize: "14px", color: "#1a1a2e", fontFamily: S, fontWeight: 500 }}>{n.text}</div>
                    <div style={{ fontSize: "12px", color: "#a0a0ba", fontFamily: S, marginTop: "3px" }}>{n.time}</div>
                  </div>
                  <div style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#713dad", flexShrink: 0 }} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Divider */}
        <div style={{ width: "1px", height: "30px", backgroundColor: "#ebebf0", margin: "0 4px" }} />

        {/* Profile */}
        <div style={{ position: "relative" }}>
          <button
            onClick={() => { setShowProfile(!showProfile); setShowNotifs(false); }}
            style={{ display: "flex", alignItems: "center", gap: "11px", background: "none", border: "none", cursor: "pointer", padding: "5px 10px", borderRadius: "13px", transition: "background-color 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f4f5fa")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
          >
            <ChevronDown
              size={15}
              color="#a0a0ba"
              style={{ transform: showProfile ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }}
            />
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: "14px", fontWeight: 700, color: "#1a1a2e", fontFamily: S, whiteSpace: "nowrap" }}>
                أحمد العدواني
              </div>
              <div style={{ fontSize: "12px", color: "#a0a0ba", fontFamily: S }}>مشرف النظام</div>
            </div>
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #713dad, #9b59d3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "15px",
                fontWeight: 700,
                color: "#fff",
                fontFamily: S,
                flexShrink: 0,
              }}
            >
              أ
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
