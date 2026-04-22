import { useState } from "react";
import {
  Bell, ShoppingBag, Wallet, Users, Settings, CheckCheck,
  Check, Trash2, Filter, Search,
} from "lucide-react";

const S = "'Cairo', sans-serif";

type Notif = {
  id: number; category: "طلبات" | "مالية" | "مستخدمون" | "نظام";
  title: string; body: string; time: string; isRead: boolean;
  icon: "orders" | "finance" | "users" | "system";
};

const initialNotifs: Notif[] = [
  { id: 1,  category: "طلبات",      title: "طلب جديد يحتاج مراجعة",          body: "الطالب أحمد محمد علي أرسل طلباً جديداً #ORD-10234 ويحتاج مراجعتك الآن.",                    time: "الآن",          isRead: false, icon: "orders" },
  { id: 2,  category: "مالية",       title: "تم استلام دفعة قسط",              body: "تم استلام دفعة بقيمة 350 ج.م من الطالب محمد الشريف للطلب #ORD-10230.",                       time: "منذ 5 دقائق",   isRead: false, icon: "finance" },
  { id: 3,  category: "مستخدمون",   title: "مستخدم جديد مسجّل",               body: "سارة عادل منصور سجّلت حساباً جديداً كطالبة في جامعة القاهرة – كلية الصيدلة.",             time: "منذ 12 دقيقة",  isRead: false, icon: "users" },
  { id: 4,  category: "طلبات",      title: "طلب تعديل يحتاج موافقة",           body: "الطالب عمر حسام الدين طلب تعديل الطلب #ORD-10228 لإضافة مادة فيزياء حديثة.",            time: "منذ 30 دقيقة",  isRead: false, icon: "orders" },
  { id: 5,  category: "مالية",       title: "قسط متأخر – تنبيه",              body: "الطلب #ORD-10224 للطالب حسين طارق محمد لديه قسط متأخر بقيمة 350 ج.م منذ أمس.",          time: "منذ ساعة",       isRead: true,  icon: "finance" },
  { id: 6,  category: "نظام",        title: "نسخة احتياطية مكتملة",            body: "تمت النسخة الاحتياطية اليومية للنظام بنجاح في 21/04/2026 الساعة 03:00 صباحاً.",           time: "منذ 3 ساعات",   isRead: true,  icon: "system" },
  { id: 7,  category: "طلبات",      title: "3 طلبات مكتملة اليوم",             body: "تم إتمام الطلبات #ORD-10232, #ORD-10234, #ORD-10225 بنجاح خلال اليوم.",                  time: "منذ 4 ساعات",   isRead: true,  icon: "orders" },
  { id: 8,  category: "مستخدمون",   title: "دكتور جديد انضم للمنصة",           body: "د. فاطمة منصور انضمت كمحاضرة في تخصص الإحصاء التطبيقي – جامعة المنصورة.",             time: "منذ 5 ساعات",   isRead: true,  icon: "users" },
  { id: 9,  category: "نظام",        title: "تحديث النظام المجدول",             body: "سيكون النظام في وضع الصيانة يوم الجمعة 25/04/2026 من 02:00 إلى 04:00 صباحاً.",          time: "منذ 6 ساعات",   isRead: true,  icon: "system" },
  { id: 10, category: "مالية",       title: "إجمالي إيرادات اليوم",            body: "بلغت إيرادات اليوم 8,420 ج.م من 12 طلبًا مكتملاً. ارتفاع 18% عن المتوسط الأسبوعي.",      time: "منذ 8 ساعات",   isRead: true,  icon: "finance" },
  { id: 11, category: "طلبات",      title: "طلب سيلز بقيمة عالية",            body: "الطالبة سارة عادل منصور أتمّت طلب باكدج الطب الشامل بقيمة 2,400 ج.م عبر السيلز.",       time: "أمس",           isRead: true,  icon: "orders" },
  { id: 12, category: "مستخدمون",   title: "حساب موقوف تلقائياً",              body: "تم إيقاف حساب الطالبة نور أحمد محمود تلقائياً بعد 3 محاولات دخول فاشلة متتالية.",        time: "أمس",           isRead: true,  icon: "users" },
];

const CAT_TABS = [
  { key: "الكل",       label: "الكل",       color: "#713dad" },
  { key: "طلبات",      label: "الطلبات",    color: "#f59e0b" },
  { key: "مالية",      label: "المالية",    color: "#22c55e" },
  { key: "مستخدمون",  label: "المستخدمون", color: "#3b82f6" },
  { key: "نظام",       label: "النظام",     color: "#8b5cf6" },
];

function notifIcon(icon: Notif["icon"]) {
  const map = {
    orders:  { Icon: ShoppingBag, bg: "#fffbeb", c: "#f59e0b" },
    finance: { Icon: Wallet,      bg: "#f0fdf4", c: "#22c55e" },
    users:   { Icon: Users,       bg: "#eff6ff", c: "#3b82f6" },
    system:  { Icon: Settings,    bg: "#f5f3ff", c: "#8b5cf6" },
  };
  const { Icon, bg, c } = map[icon];
  return (
    <div style={{ width: "44px", height: "44px", borderRadius: "13px", backgroundColor: bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <Icon size={20} color={c} strokeWidth={1.6} />
    </div>
  );
}

export function NotificationsPage() {
  const [notifs, setNotifs]   = useState<Notif[]>(initialNotifs);
  const [activeTab, setActiveTab] = useState("الكل");
  const [search, setSearch]   = useState("");

  const filtered = notifs.filter(n => {
    if (activeTab !== "الكل" && n.category !== activeTab) return false;
    if (search && !n.title.includes(search) && !n.body.includes(search)) return false;
    return true;
  });

  const unreadCount = notifs.filter(n => !n.isRead).length;

  const markRead    = (id: number) => setNotifs(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  const markAll     = ()           => setNotifs(prev => prev.map(n => ({ ...n, isRead: true })));
  const deleteNotif = (id: number) => setNotifs(prev => prev.filter(n => n.id !== id));

  return (
    <div style={{ padding: "28px 28px 40px", display: "flex", flexDirection: "column", gap: "20px" }}>

      {/* ── Header ── */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <div style={{ display: "flex", gap: "10px" }}>
          {unreadCount > 0 && (
            <button onClick={markAll}
              style={{ display: "flex", alignItems: "center", gap: "7px", padding: "10px 18px", backgroundColor: "#f0e8f7", color: "#713dad", border: "1.5px solid #e8d5f5", borderRadius: "12px", fontFamily: S, fontSize: "13px", fontWeight: 600, cursor: "pointer" }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = "#e8d5f5"; }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = "#f0e8f7"; }}>
              <CheckCheck size={15} strokeWidth={2} />تحديد الكل كمقروء
            </button>
          )}
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", justifyContent: "flex-end" }}>
            <h1 style={{ fontSize: "26px", fontWeight: 800, color: "#1a1a2e", fontFamily: S, margin: 0 }}>الإشعارات</h1>
            {unreadCount > 0 && (
              <span style={{ backgroundColor: "#ef4444", color: "#fff", fontSize: "12px", fontWeight: 800, fontFamily: S, padding: "3px 10px", borderRadius: "20px" }}>
                {unreadCount} جديد
              </span>
            )}
          </div>
          <p style={{ fontSize: "14px", color: "#9090b0", fontFamily: S, margin: "4px 0 0 0" }}>جميع إشعارات المنصة</p>
        </div>
      </div>

      {/* ── Stats row ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "12px" }}>
        {[
          { label: "الكل",        v: notifs.length,                                        c: "#713dad", bg: "#f0e8f7" },
          { label: "غير مقروءة",  v: notifs.filter(n => !n.isRead).length,                 c: "#ef4444", bg: "#fef2f2" },
          { label: "الطلبات",     v: notifs.filter(n => n.category === "طلبات").length,     c: "#f59e0b", bg: "#fffbeb" },
          { label: "المالية",     v: notifs.filter(n => n.category === "مالية").length,     c: "#22c55e", bg: "#f0fdf4" },
        ].map(k => (
          <div key={k.label} style={{ backgroundColor: "#fff", borderRadius: "14px", padding: "14px 16px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 6px rgba(0,0,0,0.04)", display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "38px", height: "38px", borderRadius: "10px", backgroundColor: k.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <span style={{ fontFamily: S, fontSize: "17px", fontWeight: 800, color: k.c }}>{k.v}</span>
            </div>
            <span style={{ fontFamily: S, fontSize: "13px", color: "#6a6a8a", fontWeight: 500 }}>{k.label}</span>
          </div>
        ))}
      </div>

      {/* ── Search + Filter ── */}
      <div style={{ backgroundColor: "#fff", borderRadius: "16px", padding: "14px 18px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 6px rgba(0,0,0,0.04)", display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ position: "relative", flex: "1 1 220px" }}>
          <div style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", color: "#c0c0d0", pointerEvents: "none" }}>
            <Search size={15} strokeWidth={1.6} />
          </div>
          <input type="text" placeholder="البحث في الإشعارات..." value={search} onChange={e => setSearch(e.target.value)}
            style={{ width: "100%", height: "40px", backgroundColor: "#f4f5fa", border: "1.5px solid transparent", borderRadius: "10px", padding: "0 36px 0 12px", fontFamily: S, fontSize: "13px", color: "#1a1a2e", outline: "none", direction: "rtl", textAlign: "right", boxSizing: "border-box" }} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <Filter size={14} color="#b0b0c8" strokeWidth={1.6} />
          <span style={{ fontSize: "12px", color: "#b0b0c8", fontFamily: S, fontWeight: 600 }}>تصفية:</span>
        </div>
        {CAT_TABS.map(tab => {
          const isA = activeTab === tab.key;
          const cnt  = tab.key === "الكل" ? notifs.length : notifs.filter(n => n.category === tab.key).length;
          return (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              style={{ padding: "8px 14px", borderRadius: "9px", border: "none", cursor: "pointer", fontFamily: S, fontSize: "13px", fontWeight: isA ? 700 : 400, color: isA ? tab.color : "#7a7a9a", backgroundColor: isA ? `${tab.color}18` : "transparent", transition: "all 0.15s", display: "flex", alignItems: "center", gap: "5px" }}
              onMouseEnter={e => { if (!isA) e.currentTarget.style.backgroundColor = "#f4f5fa"; }}
              onMouseLeave={e => { if (!isA) e.currentTarget.style.backgroundColor = "transparent"; }}>
              {tab.label}
              <span style={{ fontSize: "11px", backgroundColor: isA ? tab.color : "#ebebf0", color: isA ? "#fff" : "#9090b0", borderRadius: "10px", padding: "1px 6px", fontWeight: 700 }}>{cnt}</span>
            </button>
          );
        })}
      </div>

      {/* ── Notifications List ── */}
      <div style={{ backgroundColor: "#fff", borderRadius: "20px", border: "1.5px solid #f0f0f6", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", overflow: "hidden" }}>
        {filtered.length === 0 ? (
          <div style={{ padding: "60px", textAlign: "center" }}>
            <Bell size={40} color="#e0e0ee" strokeWidth={1.2} style={{ margin: "0 auto 12px" }} />
            <p style={{ fontFamily: S, fontSize: "15px", color: "#c0c0d0", fontWeight: 600 }}>لا توجد إشعارات</p>
          </div>
        ) : (
          filtered.map((n, i) => (
            <div key={n.id}
              style={{ padding: "16px 20px", borderBottom: i < filtered.length - 1 ? "1px solid #f4f4f8" : "none", display: "flex", alignItems: "flex-start", gap: "14px", transition: "background-color 0.12s", backgroundColor: n.isRead ? "transparent" : "#fdfbff", cursor: "pointer" }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#f8f9fc")}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = n.isRead ? "transparent" : "#fdfbff")}
              onClick={() => markRead(n.id)}>

              {/* Actions — left side */}
              <div style={{ display: "flex", flexDirection: "column", gap: "4px", flexShrink: 0, marginTop: "2px" }}>
                {!n.isRead && (
                  <button title="تحديد كمقروء"
                    onClick={ev => { ev.stopPropagation(); markRead(n.id); }}
                    style={{ width: "28px", height: "28px", borderRadius: "8px", border: "none", backgroundColor: "#f0fdf4", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#22c55e" }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = "#dcfce7"}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = "#f0fdf4"}>
                    <Check size={13} strokeWidth={2.2} />
                  </button>
                )}
                <button title="حذف"
                  onClick={ev => { ev.stopPropagation(); deleteNotif(n.id); }}
                  style={{ width: "28px", height: "28px", borderRadius: "8px", border: "none", backgroundColor: "#fef2f2", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#ef4444" }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = "#fee2e2"}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = "#fef2f2"}>
                  <Trash2 size={12} strokeWidth={1.8} />
                </button>
              </div>

              {/* Time — left */}
              <div style={{ textAlign: "left", flexShrink: 0, minWidth: "90px" }}>
                <span style={{ fontSize: "12px", color: "#b0b0c8", fontFamily: S }}>{n.time}</span>
              </div>

              {/* Content — middle-right */}
              <div style={{ flex: 1, textAlign: "right", minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", justifyContent: "flex-end", marginBottom: "4px" }}>
                  <span style={{ fontSize: "14px", fontWeight: n.isRead ? 500 : 700, color: "#1a1a2e", fontFamily: S }}>{n.title}</span>
                  {!n.isRead && <div style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#713dad", flexShrink: 0 }} />}
                </div>
                <p style={{ fontSize: "13px", color: "#6a6a8a", fontFamily: S, margin: 0, lineHeight: 1.6 }}>{n.body}</p>
                <span style={{
                  display: "inline-block", marginTop: "6px", padding: "2px 9px", borderRadius: "8px", fontSize: "11px", fontWeight: 700, fontFamily: S,
                  backgroundColor: n.category === "طلبات" ? "#fffbeb" : n.category === "مالية" ? "#f0fdf4" : n.category === "مستخدمون" ? "#eff6ff" : "#f5f3ff",
                  color: n.category === "طلبات" ? "#f59e0b" : n.category === "مالية" ? "#22c55e" : n.category === "مستخدمون" ? "#3b82f6" : "#8b5cf6",
                }}>
                  {n.category}
                </span>
              </div>

              {/* Icon — rightmost */}
              {notifIcon(n.icon)}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
