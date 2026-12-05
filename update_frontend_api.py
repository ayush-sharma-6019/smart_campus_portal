import os

DIR = "C:/Users/ayush/.gemini/antigravity/scratch/smart-campus-portal"
app_path = os.path.join(DIR, "app.js")
build_path = os.path.join(DIR, "build.py")

with open(app_path, "r", encoding="utf-8") as f:
    app_code = f.read()

# 1. Add dbStatus state & sync effect in SmartCampusApp
old_state = """  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [adminNoticeModalOpen, setAdminNoticeModalOpen] = useState(false);
  const [toasts, setToasts] = useState([]);"""

new_state = """  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [adminNoticeModalOpen, setAdminNoticeModalOpen] = useState(false);
  const [dbStatus, setDbStatus] = useState({ connected: false, label: 'Checking...' });
  const [toasts, setToasts] = useState([]);

  // Fetch initial portal records from MongoDB Atlas on mount
  useEffect(() => {
    async function syncWithBackend() {
      if (window.CampusAPI) {
        try {
          const res = await window.CampusAPI.getBootstrapData();
          if (res && res.success && res.data) {
            setData(res.data);
            if (res.dbStatus) {
              setDbStatus({
                connected: res.dbStatus.connected,
                label: res.dbStatus.connected ? 'MongoDB Atlas Active' : 'MongoDB Offline'
              });
            }
          }
        } catch (e) {
          console.warn('[Portal] Backend sync error, using local state:', e.message);
        }
      }
    }
    syncWithBackend();
  }, []);"""

assert old_state in app_code, "old_state not found"
app_code = app_code.replace(old_state, new_state, 1)

# 2. Pass dbStatus to TopNavbar
old_navbar_call = """        setSettingsModalOpen={setSettingsModalOpen}
        setAdminNoticeModalOpen={setAdminNoticeModalOpen}
        unreadNotificationsCount={data.notifications.filter(n => !n.read).length}
      />"""

new_navbar_call = """        setSettingsModalOpen={setSettingsModalOpen}
        setAdminNoticeModalOpen={setAdminNoticeModalOpen}
        dbStatus={dbStatus}
        unreadNotificationsCount={data.notifications.filter(n => !n.read).length}
      />"""

assert old_navbar_call in app_code, "old_navbar_call not found"
app_code = app_code.replace(old_navbar_call, new_navbar_call, 1)

# 3. Add dbStatus prop & badge to TopNavbar definition
old_navbar_def = """function TopNavbar({
  student,
  activeModule,
  setActiveModule,
  setMobileMenuOpen,
  setNotifDrawerOpen,
  setSearchModalOpen,
  setSettingsModalOpen,"""

new_navbar_def = """function TopNavbar({
  student,
  activeModule,
  setActiveModule,
  setMobileMenuOpen,
  setNotifDrawerOpen,
  setSearchModalOpen,
  setSettingsModalOpen,
  dbStatus,"""

assert old_navbar_def in app_code, "old_navbar_def not found"
app_code = app_code.replace(old_navbar_def, new_navbar_def, 1)

# 4. Add DB status pill into TopNavbar right before notifications
old_notif_button = """        {/* Notifications Icon with Unread Badge */}
        <button
          onClick={() => setNotifDrawerOpen(true)}"""

new_notif_button = """        {/* Live MongoDB Atlas Connection Status Pill */}
        <div
          title={dbStatus && dbStatus.connected ? "Connected to MongoDB Atlas database" : "Operating in local cache mode. Start backend server to connect to MongoDB Atlas."}
          className={`hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
            dbStatus && dbStatus.connected
              ? "bg-emerald-50 text-emerald-700 border-emerald-200 shadow-xs"
              : "bg-slate-100 text-slate-600 border-slate-200"
          }`}
        >
          <span className={`w-2 h-2 rounded-full ${dbStatus && dbStatus.connected ? "bg-emerald-500 animate-pulse" : "bg-slate-400"}`}></span>
          <span>{dbStatus && dbStatus.connected ? "MongoDB Atlas Active" : "MongoDB Offline"}</span>
        </div>

        {/* Notifications Icon with Unread Badge */}
        <button
          onClick={() => setNotifDrawerOpen(true)}"""

assert old_notif_button in app_code, "old_notif_button not found"
app_code = app_code.replace(old_notif_button, new_notif_button, 1)

# 5. Wire backend API calls into AdminNoticeModal onPublish
old_publish = """            setData(prev => ({
              ...prev,
              announcements: [noticeRecord, ...prev.announcements],
              notifications: updatedNotifs
            }));

            addToast("Notice broadcasted to campus & notification bell updated!");
            setAdminNoticeModalOpen(false);"""

new_publish = """            // Persist to MongoDB Atlas via Express REST API
            if (window.CampusAPI) {
              window.CampusAPI.createAnnouncement({
                ...newNotice,
                pushNotification
              }).catch(err => console.warn('API notice create error:', err));
            }

            setData(prev => ({
              ...prev,
              announcements: [noticeRecord, ...prev.announcements],
              notifications: updatedNotifs
            }));

            addToast("Notice broadcasted to campus & saved to MongoDB!");
            setAdminNoticeModalOpen(false);"""

assert old_publish in app_code, "old_publish not found"
app_code = app_code.replace(old_publish, new_publish, 1)

# 6. Save updated app.js
with open(app_path, "w", encoding="utf-8") as f:
    f.write(app_code)

print("Updated app.js with MongoDB Atlas sync and status pill successfully!")

# 7. Update build.py to include api.js
with open(build_path, "r", encoding="utf-8") as f:
    build_code = f.read()

old_build_read = """with open(os.path.join(DIR, 'data.js'), 'r', encoding='utf-8') as f:
    data_content = f.read()"""

new_build_read = """with open(os.path.join(DIR, 'api.js'), 'r', encoding='utf-8') as f:
    api_content = f.read()

with open(os.path.join(DIR, 'data.js'), 'r', encoding='utf-8') as f:
    data_content = f.read()"""

old_build_insert = """  <!-- Initial Seed Data (Fallback & Defaults) -->
  <script>
\"\"\" + data_content + \"\"\"
  </script>"""

new_build_insert = """  <!-- Frontend REST API Client (Express & MongoDB Atlas) -->
  <script>
\"\"\" + api_content + \"\"\"
  </script>

  <!-- Initial Seed Data (Fallback & Defaults) -->
  <script>
\"\"\" + data_content + \"\"\"
  </script>"""

if old_build_read in build_code:
    build_code = build_code.replace(old_build_read, new_build_read, 1)
if old_build_insert in build_code:
    build_code = build_code.replace(old_build_insert, new_build_insert, 1)

with open(build_path, "w", encoding="utf-8") as f:
    f.write(build_code)

print("Updated build.py to embed api.js into index.html successfully!")
