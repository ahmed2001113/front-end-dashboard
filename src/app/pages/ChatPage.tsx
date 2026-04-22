import { useState, useRef, useEffect } from "react";
import { Send, Search, MoreVertical, Phone, Video, Image, Smile, BookOpen, MessageSquare, Briefcase } from "lucide-react";

const S = "'Cairo', sans-serif";

type Message = { id: number; sender: string; role: string; text: string; time: string; isMe: boolean; avatar: string; };
type Conversation = { id: string; name: string; lastMessage: string; time: string; unread: number; online: boolean; avatar: string; role: string; messages: Message[]; };

/* ─── Mock Data ─── */
const courseChats: Conversation[] = [
  {
    id: "CC-001", name: "شات كورس الفيزياء العامة", lastMessage: "موعد الحصة القادمة؟", time: "09:42", unread: 5, online: true, avatar: "ف", role: "course",
    messages: [
      { id: 1, sender: "د. محمد سالم", role: "doctor",  text: "أهلاً بالجميع في شات كورس الفيزياء العامة 🎓", time: "09:00", isMe: false, avatar: "م" },
      { id: 2, sender: "أحمد محمد",   role: "student", text: "شكراً دكتور، متحمسين للكورس!", time: "09:05", isMe: false, avatar: "أ" },
      { id: 3, sender: "أنت",          role: "admin",   text: "مرحباً بالجميع، الكورس يبدأ هذا الأسبوع. حظاً موفقاً!", time: "09:10", isMe: true, avatar: "أ" },
      { id: 4, sender: "مريم السيد",   role: "student", text: "هل سيتم رفع التسجيلات بعد كل حصة؟", time: "09:15", isMe: false, avatar: "م" },
      { id: 5, sender: "د. محمد سالم", role: "doctor",  text: "نعم، سيتم رفع التسجيلات خلال 24 ساعة من كل حصة 👍", time: "09:18", isMe: false, avatar: "م" },
      { id: 6, sender: "خالد إبراهيم", role: "student", text: "موعد الحصة القادمة؟", time: "09:42", isMe: false, avatar: "خ" },
    ],
  },
  {
    id: "CC-002", name: "شات كورس الرياضيات المتقدمة", lastMessage: "تم رفع الملازم", time: "أمس", unread: 2, online: false, avatar: "ر", role: "course",
    messages: [
      { id: 1, sender: "د. عمر حسين",  role: "doctor",  text: "مرحباً بالجميع في كورس الرياضيات", time: "10:00", isMe: false, avatar: "ع" },
      { id: 2, sender: "أنت",          role: "admin",   text: "الكورس جاهز والمحتوى محمّل بالكامل", time: "10:05", isMe: true, avatar: "أ" },
      { id: 3, sender: "نور أحمد",     role: "student", text: "تم رفع الملازم", time: "11:30", isMe: false, avatar: "ن" },
    ],
  },
  {
    id: "CC-003", name: "شات باكدج الكيمياء الشامل", lastMessage: "شكراً على الشرح", time: "الاثنين", unread: 0, online: true, avatar: "ك", role: "course",
    messages: [
      { id: 1, sender: "د. سارة أحمد", role: "doctor",  text: "أهلاً بطلاب الباكدج الشامل 🌟", time: "08:00", isMe: false, avatar: "س" },
      { id: 2, sender: "فاطمة حسن",    role: "student", text: "شكراً على الشرح", time: "08:45", isMe: false, avatar: "ف" },
    ],
  },
];

const privateChats: Conversation[] = [
  {
    id: "PC-001", name: "أحمد محمد علي", lastMessage: "متى يتم تفعيل اشتراكي؟", time: "10:23", unread: 1, online: true, avatar: "أ", role: "student",
    messages: [
      { id: 1, sender: "أحمد محمد",  role: "student", text: "السلام عليكم، عندي سؤال بخصوص الطلب", time: "10:10", isMe: false, avatar: "أ" },
      { id: 2, sender: "أنت",        role: "admin",   text: "أهلاً أحمد، تفضل", time: "10:15", isMe: true, avatar: "أ" },
      { id: 3, sender: "أحمد محمد",  role: "student", text: "متى يتم تفعيل اشتراكي؟", time: "10:23", isMe: false, avatar: "أ" },
    ],
  },
  {
    id: "PC-002", name: "مريم السيد حسن", lastMessage: "تمام، شكراً جزيلاً!", time: "09:14", unread: 0, online: false, avatar: "م", role: "student",
    messages: [
      { id: 1, sender: "مريم السيد", role: "student", text: "أريد الاستفسار عن الكورس", time: "09:00", isMe: false, avatar: "م" },
      { id: 2, sender: "أنت",        role: "admin",   text: "تفضلي يا مريم، يسعدنا خدمتك", time: "09:05", isMe: true, avatar: "أ" },
      { id: 3, sender: "مريم السيد", role: "student", text: "تمام، شكراً جزيلاً!", time: "09:14", isMe: false, avatar: "م" },
    ],
  },
  {
    id: "PC-003", name: "د. محمد سالم", lastMessage: "سأرفع المحتوى غداً", time: "أمس", unread: 0, online: true, avatar: "م", role: "doctor",
    messages: [
      { id: 1, sender: "أنت",          role: "admin",   text: "دكتور محمد، متى رفع محتوى الحصة؟", time: "14:00", isMe: true, avatar: "أ" },
      { id: 2, sender: "د. محمد سالم", role: "doctor",  text: "سأرفع المحتوى غداً", time: "14:30", isMe: false, avatar: "م" },
    ],
  },
  {
    id: "PC-004", name: "سارة عادل منصور", lastMessage: "حسناً موعد الغد مناسب", time: "الأحد", unread: 0, online: false, avatar: "س", role: "student",
    messages: [
      { id: 1, sender: "أنت",          role: "admin",   text: "سارة، هل يمكننا تحديد موعد لمراجعة الطلب؟", time: "11:00", isMe: true, avatar: "أ" },
      { id: 2, sender: "سارة عادل",   role: "student", text: "حسناً موعد الغد مناسب", time: "11:45", isMe: false, avatar: "س" },
    ],
  },
];

const salesChats: Conversation[] = [
  {
    id: "SC-001", name: "سارة منصور — السيلز", lastMessage: "تم إغلاق 3 صفقات اليوم", time: "11:00", unread: 3, online: true, avatar: "س", role: "sales",
    messages: [
      { id: 1, sender: "سارة منصور", role: "sales",  text: "صباح الخير، تم إغلاق 3 صفقات اليوم 🎉", time: "09:00", isMe: false, avatar: "س" },
      { id: 2, sender: "أنت",        role: "admin",  text: "ممتاز! أحسنت يا سارة", time: "09:10", isMe: true, avatar: "أ" },
      { id: 3, sender: "سارة منصور", role: "sales",  text: "تم إغلاق 3 صفقات اليوم", time: "11:00", isMe: false, avatar: "س" },
    ],
  },
  {
    id: "SC-002", name: "فريق السيلز", lastMessage: "اجتماع الساعة 3 عصراً", time: "08:30", unread: 0, online: false, avatar: "ف", role: "sales",
    messages: [
      { id: 1, sender: "أنت",           role: "admin", text: "تذكير: اجتماع السيلز الأسبوعي", time: "08:00", isMe: true, avatar: "أ" },
      { id: 2, sender: "محمد العسيلي", role: "sales", text: "اجتماع الساعة 3 عصراً", time: "08:30", isMe: false, avatar: "م" },
    ],
  },
];

const TAB_DATA: Record<string, { label: string; icon: React.ElementType; data: Conversation[]; color: string }> = {
  courses: { label: "شات الكورسات", icon: BookOpen,       data: courseChats,  color: "#713dad" },
  private: { label: "شات خاص",      icon: MessageSquare, data: privateChats, color: "#3b82f6" },
  sales:   { label: "شات السيلز",   icon: Briefcase,     data: salesChats,   color: "#22c55e" },
};

const ROLE_COLORS: Record<string, string> = {
  doctor: "#3b82f6", student: "#22c55e", admin: "#713dad", sales: "#f59e0b",
};

export function ChatPage() {
  const [activeTab, setActiveTab] = useState("courses");
  const [selectedConv, setSelectedConv] = useState<Conversation>(courseChats[0]);
  const [messages, setMessages] = useState<Message[]>(courseChats[0].messages);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentList = TAB_DATA[activeTab].data.filter(c =>
    !search || c.name.includes(search) || c.lastMessage.includes(search)
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const selectConv = (conv: Conversation) => {
    setSelectedConv(conv);
    setMessages(conv.messages);
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    const first = TAB_DATA[tab].data[0];
    if (first) selectConv(first);
    setSearch("");
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMsg: Message = {
      id: messages.length + 1,
      sender: "أنت", role: "admin",
      text: input.trim(),
      time: new Date().toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" }),
      isMe: true, avatar: "أ",
    };
    setMessages(prev => [...prev, newMsg]);
    setInput("");
  };

  const tabColor = TAB_DATA[activeTab].color;

  return (
    <div style={{ height: "calc(100vh - 72px)", display: "flex", direction: "rtl", overflow: "hidden" }}>

      {/* ── Conversation list (RIGHT in RTL) ── */}
      <div style={{ width: "340px", flexShrink: 0, backgroundColor: "#fff", borderLeft: "1.5px solid #ebebf0", display: "flex", flexDirection: "column" }}>
        {/* Header */}
        <div style={{ padding: "16px 16px 12px", borderBottom: "1px solid #f0f0f6" }}>
          <h2 style={{ fontFamily: S, fontSize: "18px", fontWeight: 800, color: "#1a1a2e", margin: "0 0 12px 0", textAlign: "right" }}>الشات</h2>
          {/* Tab switcher */}
          <div style={{ display: "flex", backgroundColor: "#f4f5fa", borderRadius: "12px", padding: "3px", gap: "2px" }}>
            {Object.entries(TAB_DATA).map(([key, { label, icon: Icon }]) => {
              const isA = activeTab === key;
              return (
                <button key={key} onClick={() => handleTabChange(key)}
                  style={{ flex: 1, padding: "7px 8px", borderRadius: "9px", border: "none", cursor: "pointer", fontFamily: S, fontSize: "12px", fontWeight: isA ? 700 : 400, color: isA ? tabColor : "#7a7a9a", backgroundColor: isA ? "#fff" : "transparent", transition: "all 0.15s", display: "flex", alignItems: "center", justifyContent: "center", gap: "4px", boxShadow: isA ? "0 1px 4px rgba(0,0,0,0.08)" : "none" }}>
                  <Icon size={12} strokeWidth={2} />
                  {label.split(" ")[1]}
                </button>
              );
            })}
          </div>
          {/* Search */}
          <div style={{ position: "relative", marginTop: "10px" }}>
            <div style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", color: "#c0c0d0", pointerEvents: "none" }}>
              <Search size={13} strokeWidth={1.6} />
            </div>
            <input type="text" placeholder="بحث..." value={search} onChange={e => setSearch(e.target.value)}
              style={{ width: "100%", height: "36px", backgroundColor: "#f4f5fa", border: "none", borderRadius: "9px", padding: "0 30px 0 10px", fontFamily: S, fontSize: "13px", color: "#1a1a2e", outline: "none", direction: "rtl", textAlign: "right", boxSizing: "border-box" }} />
          </div>
        </div>

        {/* Conversations */}
        <div style={{ flex: 1, overflowY: "auto", padding: "8px" }}>
          {currentList.map(conv => {
            const isSelected = conv.id === selectedConv.id;
            return (
              <button key={conv.id} onClick={() => selectConv(conv)}
                style={{ width: "100%", display: "flex", alignItems: "center", gap: "11px", padding: "11px 12px", borderRadius: "13px", border: "none", cursor: "pointer", backgroundColor: isSelected ? `${tabColor}12` : "transparent", marginBottom: "2px", transition: "background-color 0.15s", textAlign: "right" }}
                onMouseEnter={e => { if (!isSelected) e.currentTarget.style.backgroundColor = "#f4f5fa"; }}
                onMouseLeave={e => { if (!isSelected) e.currentTarget.style.backgroundColor = "transparent"; }}>
                {/* Avatar */}
                <div style={{ position: "relative", flexShrink: 0 }}>
                  <div style={{ width: "42px", height: "42px", borderRadius: "50%", background: `linear-gradient(135deg, ${tabColor}, ${tabColor}80)`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: S, fontSize: "16px", fontWeight: 700, color: "#fff" }}>
                    {conv.avatar}
                  </div>
                  {conv.online && <div style={{ position: "absolute", bottom: "1px", left: "1px", width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#22c55e", border: "2px solid #fff" }} />}
                </div>
                {/* Info */}
                <div style={{ flex: 1, minWidth: 0, textAlign: "right" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontFamily: S, fontSize: "12px", color: "#b0b0c8" }}>{conv.time}</span>
                    <span style={{ fontFamily: S, fontSize: "14px", fontWeight: isSelected ? 700 : 600, color: isSelected ? tabColor : "#1a1a2e", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "160px" }}>{conv.name}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "2px" }}>
                    {conv.unread > 0 && (
                      <span style={{ minWidth: "18px", height: "18px", borderRadius: "9px", backgroundColor: tabColor, color: "#fff", fontFamily: S, fontSize: "11px", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 5px" }}>{conv.unread}</span>
                    )}
                    <span style={{ fontFamily: S, fontSize: "13px", color: "#9090b0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1, textAlign: "right" }}>{conv.lastMessage}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Chat area (LEFT in RTL) ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", backgroundColor: "#f4f5fa", overflow: "hidden" }}>
        {/* Chat header */}
        <div style={{ backgroundColor: "#fff", padding: "12px 20px", borderBottom: "1.5px solid #ebebf0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: "8px" }}>
            <button style={{ width: "36px", height: "36px", borderRadius: "10px", border: "none", backgroundColor: "#f4f5fa", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#7a7a9a" }}>
              <MoreVertical size={16} strokeWidth={1.6} />
            </button>
            <button style={{ width: "36px", height: "36px", borderRadius: "10px", border: "none", backgroundColor: "#f4f5fa", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#7a7a9a" }}>
              <Video size={16} strokeWidth={1.6} />
            </button>
            <button style={{ width: "36px", height: "36px", borderRadius: "10px", border: "none", backgroundColor: "#f4f5fa", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#7a7a9a" }}>
              <Phone size={16} strokeWidth={1.6} />
            </button>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: S, fontSize: "15px", fontWeight: 700, color: "#1a1a2e" }}>{selectedConv.name}</div>
              <div style={{ fontFamily: S, fontSize: "12px", color: selectedConv.online ? "#22c55e" : "#b0b0c8" }}>
                {selectedConv.online ? "● متصل الآن" : "غير متصل"}
              </div>
            </div>
            <div style={{ width: "42px", height: "42px", borderRadius: "50%", background: `linear-gradient(135deg, ${tabColor}, ${tabColor}80)`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: S, fontSize: "17px", fontWeight: 700, color: "#fff" }}>
              {selectedConv.avatar}
            </div>
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px", display: "flex", flexDirection: "column", gap: "4px" }}>
          {messages.map((msg, i) => {
            const showSender = !msg.isMe && (i === 0 || messages[i - 1].sender !== msg.sender);
            return (
              <div key={msg.id} style={{ display: "flex", flexDirection: msg.isMe ? "row-reverse" : "row", alignItems: "flex-end", gap: "8px", marginBottom: "6px" }}>
                {/* Avatar for others */}
                {!msg.isMe && (
                  <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: `linear-gradient(135deg, ${ROLE_COLORS[msg.role] || "#713dad"}, ${ROLE_COLORS[msg.role] || "#713dad"}80)`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: S, fontSize: "13px", fontWeight: 700, color: "#fff", flexShrink: 0, opacity: showSender ? 1 : 0 }}>
                    {msg.avatar}
                  </div>
                )}
                <div style={{ maxWidth: "64%", display: "flex", flexDirection: "column", alignItems: msg.isMe ? "flex-end" : "flex-start" }}>
                  {showSender && (
                    <span style={{ fontFamily: S, fontSize: "12px", fontWeight: 600, color: ROLE_COLORS[msg.role] || "#713dad", marginBottom: "4px" }}>{msg.sender}</span>
                  )}
                  <div style={{
                    padding: "10px 14px", borderRadius: msg.isMe ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                    backgroundColor: msg.isMe ? tabColor : "#fff",
                    color: msg.isMe ? "#fff" : "#1a1a2e",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
                    fontFamily: S, fontSize: "14px", lineHeight: 1.5, textAlign: msg.isMe ? "right" : "right",
                  }}>
                    {msg.text}
                  </div>
                  <span style={{ fontFamily: S, fontSize: "11px", color: "#b0b0c8", marginTop: "3px" }}>{msg.time}</span>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Input bar */}
        <div style={{ backgroundColor: "#fff", padding: "12px 20px", borderTop: "1.5px solid #ebebf0", display: "flex", gap: "10px", alignItems: "center" }}>
          <button onClick={sendMessage}
            style={{ width: "44px", height: "44px", borderRadius: "12px", border: "none", backgroundColor: tabColor, color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "background-color 0.15s" }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#5e2d95")}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = tabColor)}>
            <Send size={18} strokeWidth={2} style={{ transform: "scaleX(-1)" }} />
          </button>
          <div style={{ flex: 1, display: "flex", alignItems: "center", gap: "6px", backgroundColor: "#f4f5fa", borderRadius: "12px", padding: "0 12px" }}>
            <button style={{ background: "none", border: "none", cursor: "pointer", color: "#c0c0d0", display: "flex", padding: "4px" }}>
              <Image size={18} strokeWidth={1.6} />
            </button>
            <button style={{ background: "none", border: "none", cursor: "pointer", color: "#c0c0d0", display: "flex", padding: "4px" }}>
              <Smile size={18} strokeWidth={1.6} />
            </button>
            <input
              type="text" placeholder="اكتب رسالة..." value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && sendMessage()}
              style={{ flex: 1, height: "44px", background: "none", border: "none", fontFamily: S, fontSize: "14px", color: "#1a1a2e", outline: "none", direction: "rtl", textAlign: "right" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
