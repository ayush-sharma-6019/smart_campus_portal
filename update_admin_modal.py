import os

DIR = "C:/Users/ayush/.gemini/antigravity/scratch/smart-campus-portal"
app_path = os.path.join(DIR, "app.js")

with open(app_path, "r", encoding="utf-8") as f:
    code = f.read()

# 1. Add adminNoticeModalOpen state
s_target1 = "  const [settingsModalOpen, setSettingsModalOpen] = useState(false);\n  const [toasts, setToasts] = useState([]);"
s_replace1 = """  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [adminNoticeModalOpen, setAdminNoticeModalOpen] = useState(false);
  const [toasts, setToasts] = useState([]);"""

# 2. Pass setAdminNoticeModalOpen to TopNavbar
s_target2 = "        setSettingsModalOpen={setSettingsModalOpen}\n        unreadNotificationsCount={data.notifications.filter(n => !n.read).length}\n      />"
s_replace2 = """        setSettingsModalOpen={setSettingsModalOpen}
        setAdminNoticeModalOpen={setAdminNoticeModalOpen}
        unreadNotificationsCount={data.notifications.filter(n => !n.read).length}
      />"""

# 3. Pass setAdminNoticeModalOpen to AnnouncementsModule
s_target3 = """          {activeModule === "announcements" && (
            <AnnouncementsModule
              data={data}
              setData={setData}
              addToast={addToast}
            />
          )}"""

s_replace3 = """          {activeModule === "announcements" && (
            <AnnouncementsModule
              data={data}
              setData={setData}
              setAdminNoticeModalOpen={setAdminNoticeModalOpen}
              addToast={addToast}
            />
          )}"""

# 4. Render AdminNoticeModal in SmartCampusApp
s_target4 = """      {/* Global Settings & Demo Controls Modal */}
      {settingsModalOpen && ("""

s_replace4 = """      {/* Admin Notice & Broadcast Dispatcher Modal */}
      {adminNoticeModalOpen && (
        <AdminNoticeModal
          onClose={() => setAdminNoticeModalOpen(false)}
          onPublish={(newNotice, pushNotification) => {
            const newId = "ann-" + Date.now();
            const todayStr = new Date().toISOString().split("T")[0];

            const noticeRecord = {
              id: newId,
              title: newNotice.title,
              category: newNotice.category,
              date: todayStr,
              urgency: newNotice.urgency,
              pinned: newNotice.pinned,
              author: newNotice.author,
              read: false,
              summary: newNotice.summary,
              content: newNotice.content || newNotice.summary
            };

            let updatedNotifs = [...data.notifications];
            if (pushNotification) {
              const notifRecord = {
                id: "notif-" + Date.now(),
                title: `📢 ${newNotice.author}`,
                message: `${newNotice.title}: ${newNotice.summary}`,
                time: "Just now",
                type: "notice",
                read: false
              };
              updatedNotifs = [notifRecord, ...updatedNotifs];
            }

            setData(prev => ({
              ...prev,
              announcements: [noticeRecord, ...prev.announcements],
              notifications: updatedNotifs
            }));

            addToast("Notice broadcasted to campus & notification bell updated!");
            setAdminNoticeModalOpen(false);
          }}
        />
      )}

      {/* Global Settings & Demo Controls Modal */}
      {settingsModalOpen && ("""

# 5. Add button in TopNavbar
s_target5 = """        {/* Quick Settings Icon */}
        <button
          onClick={() => setSettingsModalOpen(true)}
          className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition hidden sm:flex"
          title="Portal Configuration & Demo Settings"
        >
          <Icons.Settings />
        </button>"""

s_replace5 = """        {/* Admin Broadcast Button */}
        <button
          onClick={() => setAdminNoticeModalOpen(true)}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-indigo-50 to-violet-50 hover:from-indigo-100 hover:to-violet-100 text-indigo-700 text-xs font-bold rounded-xl transition border border-indigo-200"
          title="Post new announcement as College Admin"
        >
          <span>📢</span>
          <span>Admin Dispatcher</span>
        </button>

        {/* Quick Settings Icon */}
        <button
          onClick={() => setSettingsModalOpen(true)}
          className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition hidden sm:flex"
          title="Portal Configuration & Demo Settings"
        >
          <Icons.Settings />
        </button>"""

# 6. Update AnnouncementsModule header to receive setAdminNoticeModalOpen & add button
s_target6 = """function AnnouncementsModule({ data, setData, addToast }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedNotice, setSelectedNotice] = useState(null);

  const categories = ["All", "Academic", "Examination", "Events", "General"];

  const filteredAnnouncements = useMemo(() => {
    return data.announcements.filter(item => {
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.author.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [data.announcements, selectedCategory, searchQuery]);

  const toggleReadStatus = (id) => {
    setData(prev => ({
      ...prev,
      announcements: prev.announcements.map(a =>
        a.id === id ? { ...a, read: !a.read } : a
      )
    }));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Module Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
            <Icons.Bell /> College Notices & Circulars
          </h1>
          <p className="text-sm text-slate-500">Official circulars, academic notices, and university news</p>
        </div>
        <div className="text-xs font-semibold text-slate-500">
          Showing {filteredAnnouncements.length} of {data.announcements.length} notices
        </div>
      </div>"""

s_replace6 = """function AnnouncementsModule({ data, setData, setAdminNoticeModalOpen, addToast }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedNotice, setSelectedNotice] = useState(null);

  const categories = ["All", "Academic", "Examination", "Events", "General"];

  const filteredAnnouncements = useMemo(() => {
    return data.announcements.filter(item => {
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.author.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [data.announcements, selectedCategory, searchQuery]);

  const toggleReadStatus = (id) => {
    setData(prev => ({
      ...prev,
      announcements: prev.announcements.map(a =>
        a.id === id ? { ...a, read: !a.read } : a
      )
    }));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Module Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
            <Icons.Bell /> College Notices & Circulars
          </h1>
          <p className="text-sm text-slate-500">Official circulars, academic notices, and university news</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setAdminNoticeModalOpen(true)}
            className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold text-xs rounded-xl transition flex items-center gap-2 shadow-xs shadow-indigo-200"
          >
            <span>📢</span>
            <span>Post Notice as Admin / College</span>
          </button>
        </div>
      </div>"""

# 7. Add AdminNoticeModal definition right before SettingsModal
admin_modal_code = """function AdminNoticeModal({ onClose, onPublish }) {
  const [department, setDepartment] = useState("Office of the Dean");
  const [category, setCategory] = useState("Academic");
  const [urgency, setUrgency] = useState("Normal");
  const [pinned, setPinned] = useState(false);
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [pushNotification, setPushNotification] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) {
      alert("Please provide at least a title and summary for the announcement.");
      return;
    }

    onPublish({
      title: title.trim(),
      category,
      urgency,
      pinned,
      author: department,
      summary: summary.trim(),
      content: content.trim() || summary.trim()
    }, pushNotification);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 md:p-8 shadow-2xl border border-slate-200 space-y-5 animate-slide-down max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-sm font-bold">
              📢
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900 leading-tight">Admin & College Notice Dispatcher</h2>
              <p className="text-xs text-slate-500">Publish circulars & broadcast live alerts to student portals</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-full text-slate-400 hover:bg-slate-100">
            <Icons.X />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Issuing Authority / Department *</label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none"
              >
                <option value="Office of the Dean">Office of the Dean (Academic Affairs)</option>
                <option value="Controller of Examinations">Controller of Examinations</option>
                <option value="Office of the Registrar">Office of the Registrar</option>
                <option value="Dept. of Computer Science & Eng.">Dept. of Computer Science & Eng.</option>
                <option value="Training & Placement Cell">Training & Placement Cell</option>
                <option value="Finance & Accounts Section">Finance & Accounts Section</option>
                <option value="Student Welfare & Sports Council">Student Welfare & Sports Council</option>
                <option value="Chief Warden / Hostel Admin">Chief Warden / Hostel Admin</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Notice Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none"
              >
                <option value="Academic">Academic</option>
                <option value="Examination">Examination</option>
                <option value="Events">Events</option>
                <option value="General">General</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Priority / Urgency</label>
              <select
                value={urgency}
                onChange={(e) => setUrgency(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none"
              >
                <option value="Normal">Normal Announcement</option>
                <option value="Important">Important (Action Required)</option>
              </select>
            </div>

            <div className="flex items-center gap-4 pt-5">
              <label className="flex items-center gap-2 cursor-pointer font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={pinned}
                  onChange={(e) => setPinned(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                />
                <span>📌 Pin to Dashboard</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Notice Headline / Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Schedule for Mid-Term Make-Up Examinations Announced"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none text-xs font-semibold"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Short Summary (Shown in card & notification) *</label>
            <input
              type="text"
              required
              placeholder="Brief 1-2 sentence preview for student notification cards"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none text-xs"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Full Circular Body / Detailed Instructions</label>
            <textarea
              rows="4"
              placeholder="Full text of the circular, dates, rules, guidelines, or contacts..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none text-xs leading-relaxed"
            />
          </div>

          <div className="p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="font-bold text-indigo-900 block">Push Live Notification Alert</span>
              <span className="text-[11px] text-indigo-700">Triggers an instant unread alert on student notification bell</span>
            </div>
            <input
              type="checkbox"
              checked={pushNotification}
              onChange={(e) => setPushNotification(e.target.checked)}
              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold rounded-xl transition shadow-xs flex items-center gap-1.5"
            >
              <span>🚀 Broadcast Notice to Campus</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

"""

s_target7 = "function SettingsModal({ settings, student, onSaveSettings, onResetData, onClose }) {"
s_replace7 = admin_modal_code + s_target7

for idx, (t, r) in enumerate([
    (s_target1, s_replace1),
    (s_target2, s_replace2),
    (s_target3, s_replace3),
    (s_target4, s_replace4),
    (s_target5, s_replace5),
    (s_target6, s_replace6),
    (s_target7, s_replace7)
]):
    if t not in code:
        print(f"ERROR: Target {idx+1} not found in code!")
        exit(1)
    code = code.replace(t, r, 1)

with open(app_path, "w", encoding="utf-8") as f:
    f.write(code)

print("Successfully updated app.js with Admin Notice Dispatcher!")
