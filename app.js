// Smart Campus Management System - Complete React Application
// Level 1 Prototype - React 18, Tailwind CSS, LocalStorage Persistence

const { useState, useEffect, useMemo, useRef } = React;

// Storage key
const STORAGE_KEY = "smart_campus_portal_data_v1";

// Helper: load persisted data or fallback to window.CAMPUS_INITIAL_DATA
function getSavedData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (err) {
    console.error("Failed to load saved campus data:", err);
  }
  return window.CAMPUS_INITIAL_DATA;
}

// Helper: save data
function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error("Failed to persist campus data:", err);
  }
}

// High-fidelity inline SVG Icons for zero-dependency reliability
const Icons = {
  Dashboard: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
  ),
  Bell: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
  ),
  Calendar: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  Users: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  Search: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  ),
  BookOpen: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  ),
  Clock: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  CreditCard: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
    </svg>
  ),
  ClipboardCheck: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
  ),
  Award: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
    </svg>
  ),
  SearchFound: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
    </svg>
  ),
  Check: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
    </svg>
  ),
  AlertTriangle: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
  CheckCircle: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Download: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
  ),
  Upload: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
  ),
  Bookmark: ({ filled }) => (
    <svg className="w-5 h-5" fill={filled ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
    </svg>
  ),
  Settings: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  ExternalLink: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  ),
  Printer: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
    </svg>
  ),
  X: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  Filter: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
    </svg>
  ),
  Menu: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  ),
  ChevronRight: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
    </svg>
  ),
  RefreshCw: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
  ),
  Sparkles: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  )
};

// Module navigation definitions
const MODULES = [
  { id: "dashboard", label: "Dashboard", icon: Icons.Dashboard, badge: null },
  { id: "announcements", label: "Announcements", icon: Icons.Bell, badge: "notices" },
  { id: "events", label: "Campus Events", icon: Icons.Calendar, badge: "events" },
  { id: "community", label: "Student Clubs", icon: Icons.Users, badge: "clubs" },
  { id: "lostfound", label: "Lost & Found", icon: Icons.SearchFound, badge: null },
  { id: "resources", label: "Academic Resources", icon: Icons.BookOpen, badge: null },
  { id: "attendance", label: "Attendance", icon: Icons.Clock, badge: "attendance" },
  { id: "fees", label: "Fees & Savings", icon: Icons.CreditCard, badge: "fees" },
  { id: "assignments", label: "Assignments", icon: Icons.ClipboardCheck, badge: "assignments" },
  { id: "marks", label: "Marks & Grades", icon: Icons.Award, badge: null }
];

// App Component
function SmartCampusApp() {
  // Master application state loaded from localStorage or default
  const [data, setData] = useState(() => getSavedData());
  const [activeModule, setActiveModule] = useState("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifDrawerOpen, setNotifDrawerOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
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
  }, []);

  // Auto-sync state changes to localStorage
  useEffect(() => {
    saveData(data);
  }, [data]);

  // Global Toast notification trigger
  const addToast = (message, type = "success") => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Keyboard shortcut Ctrl+K / Cmd+K for search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchModalOpen(prev => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Dynamic calculated badges
  const badges = useMemo(() => {
    const unreadNotices = data.announcements.filter(a => !a.read).length;
    const pendingAssignments = data.assignments.filter(a => a.status === "Pending").length;
    const registeredEvents = data.events.filter(e => e.isRegistered).length;
    const joinedClubs = data.clubs.filter(c => c.isMember).length;
    const feePending = data.fees.pendingAmount > 0;
    const minAttendance = data.settings.minAttendancePercent || 75;
    const hasAttendanceWarning = data.attendance.subjects.some(s => s.percentage < minAttendance);

    return {
      notices: unreadNotices > 0 ? `${unreadNotices}` : null,
      assignments: pendingAssignments > 0 ? `${pendingAssignments}` : null,
      events: registeredEvents > 0 ? `${registeredEvents}` : null,
      clubs: joinedClubs > 0 ? `${joinedClubs}` : null,
      fees: feePending ? "Due" : null,
      attendance: hasAttendanceWarning ? "!" : null
    };
  }, [data]);

  // Reset demo data to factory defaults
  const handleResetData = () => {
    if (confirm("Reset all portal data to initial sample defaults? Any test changes will be refreshed.")) {
      localStorage.removeItem(STORAGE_KEY);
      setData(window.CAMPUS_INITIAL_DATA);
      addToast("Portal data restored to initial demo defaults", "info");
      setSettingsModalOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Navbar */}
      <TopNavbar
        student={data.student}
        activeModule={activeModule}
        setActiveModule={setActiveModule}
        setMobileMenuOpen={setMobileMenuOpen}
        setNotifDrawerOpen={setNotifDrawerOpen}
        setSearchModalOpen={setSearchModalOpen}
        setSettingsModalOpen={setSettingsModalOpen}
        setAdminNoticeModalOpen={setAdminNoticeModalOpen}
        dbStatus={dbStatus}
        unreadNotificationsCount={data.notifications.filter(n => !n.read).length}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar Navigation */}
        <Sidebar
          activeModule={activeModule}
          setActiveModule={setActiveModule}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          badges={badges}
          setSettingsModalOpen={setSettingsModalOpen}
          student={data.student}
        />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto px-4 py-6 md:px-8 md:py-8 max-w-7xl mx-auto w-full">
          {/* Active Module Renderer */}
          {activeModule === "dashboard" && (
            <DashboardModule
              data={data}
              setData={setData}
              setActiveModule={setActiveModule}
              addToast={addToast}
            />
          )}

          {activeModule === "announcements" && (
            <AnnouncementsModule
              data={data}
              setData={setData}
              setAdminNoticeModalOpen={setAdminNoticeModalOpen}
              addToast={addToast}
            />
          )}

          {activeModule === "events" && (
            <EventsModule
              data={data}
              setData={setData}
              addToast={addToast}
            />
          )}

          {activeModule === "community" && (
            <CommunityModule
              data={data}
              setData={setData}
              addToast={addToast}
            />
          )}

          {activeModule === "lostfound" && (
            <LostFoundModule
              data={data}
              setData={setData}
              student={data.student}
              addToast={addToast}
            />
          )}

          {activeModule === "resources" && (
            <AcademicResourcesModule
              data={data}
              setData={setData}
              addToast={addToast}
            />
          )}

          {activeModule === "attendance" && (
            <AttendanceModule
              data={data}
              setData={setData}
              addToast={addToast}
            />
          )}

          {activeModule === "fees" && (
            <FeeManagementModule
              data={data}
              setData={setData}
              student={data.student}
              addToast={addToast}
            />
          )}

          {activeModule === "assignments" && (
            <AssignmentsModule
              data={data}
              setData={setData}
              addToast={addToast}
            />
          )}

          {activeModule === "marks" && (
            <MarksPerformanceModule
              data={data}
              setData={setData}
              student={data.student}
              addToast={addToast}
            />
          )}
        </main>
      </div>

      {/* Slide-over Notifications Drawer */}
      {notifDrawerOpen && (
        <NotificationDrawer
          notifications={data.notifications}
          onClose={() => setNotifDrawerOpen(false)}
          onMarkAllRead={() => {
            setData(prev => ({
              ...prev,
              notifications: prev.notifications.map(n => ({ ...n, read: true }))
            }));
            addToast("All notifications marked as read");
          }}
          onClearNotification={(id) => {
            setData(prev => ({
              ...prev,
              notifications: prev.notifications.filter(n => n.id !== id)
            }));
          }}
          setActiveModule={(mod) => {
            setActiveModule(mod);
            setNotifDrawerOpen(false);
          }}
        />
      )}

      {/* Global Quick Search Modal (Ctrl+K) */}
      {searchModalOpen && (
        <GlobalSearchModal
          data={data}
          onClose={() => setSearchModalOpen(false)}
          onNavigate={(module) => {
            setActiveModule(module);
            setSearchModalOpen(false);
          }}
        />
      )}

      {/* Admin Notice & Broadcast Dispatcher Modal */}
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

            // Persist to MongoDB Atlas via Express REST API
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
            setAdminNoticeModalOpen(false);
          }}
        />
      )}

      {/* Global Settings & Demo Controls Modal */}
      {settingsModalOpen && (
        <SettingsModal
          settings={data.settings}
          student={data.student}
          onSaveSettings={(newSettings, newStudent) => {
            setData(prev => ({
              ...prev,
              settings: { ...prev.settings, ...newSettings },
              student: { ...prev.student, ...newStudent }
            }));
            addToast("Portal settings updated successfully");
            setSettingsModalOpen(false);
          }}
          onResetData={handleResetData}
          onClose={() => setSettingsModalOpen(false)}
        />
      )}

      {/* Toast Notifications System */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium animate-slide-down transition-all ${
              toast.type === "success"
                ? "bg-white border-emerald-200 text-emerald-800"
                : toast.type === "info"
                ? "bg-white border-blue-200 text-blue-800"
                : "bg-white border-amber-200 text-amber-800"
            }`}
          >
            {toast.type === "success" && <span className="text-emerald-500"><Icons.CheckCircle /></span>}
            {toast.type === "info" && <span className="text-blue-500"><Icons.Sparkles /></span>}
            {toast.type === "warning" && <span className="text-amber-500"><Icons.AlertTriangle /></span>}
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// NAVIGATION & HEADER COMPONENTS
// ----------------------------------------------------------------------

function TopNavbar({
  student,
  activeModule,
  setActiveModule,
  setMobileMenuOpen,
  setNotifDrawerOpen,
  setSearchModalOpen,
  setSettingsModalOpen,
  dbStatus,
  unreadNotificationsCount
}) {
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 px-4 md:px-6 py-2.5 flex items-center justify-between">
      {/* Brand & Mobile Hamburger */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileMenuOpen(prev => !prev)}
          className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-none"
          aria-label="Toggle menu"
        >
          <Icons.Menu />
        </button>
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setActiveModule("dashboard")}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white font-bold text-lg shadow-sm shadow-indigo-200">
            A
          </div>
          <div>
            <div className="font-extrabold text-slate-900 text-base leading-tight tracking-tight flex items-center gap-1.5">
              Apex Smart Campus
              <span className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] uppercase font-bold tracking-wider bg-indigo-50 text-indigo-700 rounded border border-indigo-200">
                Student Portal
              </span>
            </div>
            <p className="text-xs text-slate-500 hidden sm:block">Apex Institute of Technology • Spring 2026</p>
          </div>
        </div>
      </div>

      {/* Global Search Bar (Trigger) */}
      <div className="flex-1 max-w-md mx-4 hidden lg:block">
        <button
          onClick={() => setSearchModalOpen(true)}
          className="w-full flex items-center justify-between px-3.5 py-2 text-sm text-slate-400 bg-slate-100 hover:bg-slate-200/80 rounded-xl transition border border-transparent hover:border-slate-300"
        >
          <div className="flex items-center gap-2.5">
            <Icons.Search />
            <span className="text-slate-500">Search notices, events, assignments, clubs...</span>
          </div>
          <kbd className="px-2 py-0.5 text-[11px] font-semibold text-slate-500 bg-white border border-slate-200 rounded-md shadow-xs">
            Ctrl K
          </kbd>
        </button>
      </div>

      {/* Right Controls: Notifications, Settings, Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={() => setSearchModalOpen(true)}
          className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
          title="Search"
        >
          <Icons.Search />
        </button>

        {/* Live MongoDB Atlas Connection Status Pill */}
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
          onClick={() => setNotifDrawerOpen(true)}
          className="relative p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition"
          title="Notifications"
        >
          <Icons.Bell />
          {unreadNotificationsCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white animate-pulse" />
          )}
        </button>

        {/* Admin Broadcast Button */}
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
        </button>

        {/* Profile Pill Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setProfileDropdownOpen(prev => !prev)}
            className="flex items-center gap-2.5 pl-2 pr-3 py-1 rounded-xl hover:bg-slate-100 transition border border-slate-200/60"
          >
            <img
              src={student.avatar}
              alt={student.name}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-indigo-500/20"
            />
            <div className="text-left hidden md:block">
              <p className="text-xs font-bold text-slate-800 leading-none">{student.name}</p>
              <p className="text-[11px] text-slate-500 font-medium mt-0.5">{student.rollNumber}</p>
            </div>
            <Icons.ChevronRight />
          </button>

          {/* Profile Dropdown Menu */}
          {profileDropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-slide-down">
              <div className="px-4 py-3 border-b border-slate-100">
                <p className="text-sm font-bold text-slate-800">{student.name}</p>
                <p className="text-xs text-slate-500 font-mono mt-0.5">{student.email}</p>
                <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  {student.academicStatus}
                </div>
              </div>

              <div className="p-2 text-xs text-slate-600 space-y-1">
                <div className="px-3 py-1.5 flex justify-between">
                  <span className="text-slate-400">Course:</span>
                  <span className="font-semibold text-slate-700">{student.course.split(' ')[0]} {student.semester}</span>
                </div>
                <div className="px-3 py-1.5 flex justify-between">
                  <span className="text-slate-400">Mentor:</span>
                  <span className="font-semibold text-slate-700">{student.mentor.split('(')[0]}</span>
                </div>
              </div>

              <div className="border-t border-slate-100 p-1.5">
                <button
                  onClick={() => {
                    setProfileDropdownOpen(false);
                    setSettingsModalOpen(true);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 rounded-lg transition"
                >
                  <Icons.Settings /> Edit Profile & Thresholds
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function Sidebar({ activeModule, setActiveModule, mobileMenuOpen, setMobileMenuOpen, badges, setSettingsModalOpen, student }) {
  return (
    <>
      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-40 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar navigation container */}
      <aside
        className={`fixed md:sticky top-0 md:top-[57px] left-0 z-50 md:z-10 h-full md:h-[calc(100vh-57px)] w-64 bg-white border-r border-slate-200 flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Mobile Header */}
        <div className="p-4 flex md:hidden items-center justify-between border-b border-slate-100">
          <div className="font-bold text-slate-900 flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-sm font-black">A</span>
            Apex Campus
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
          >
            <Icons.X />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          <div className="px-3 pb-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Student Workspace
          </div>

          {MODULES.map(item => {
            const Icon = item.icon;
            const isActive = activeModule === item.id;
            const badgeValue = item.badge ? badges[item.badge] : null;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveModule(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition group ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-sm shadow-indigo-200"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`${isActive ? "text-white" : "text-slate-400 group-hover:text-slate-600"}`}>
                    <Icon />
                  </span>
                  <span>{item.label}</span>
                </div>

                {badgeValue && (
                  <span
                    className={`px-2 py-0.5 text-xs font-bold rounded-full ${
                      isActive
                        ? "bg-white/20 text-white"
                        : badgeValue === "!"
                        ? "bg-rose-100 text-rose-700 animate-pulse"
                        : badgeValue === "Due"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {badgeValue}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom Student Mini Card & Settings */}
        <div className="p-3 border-t border-slate-100 bg-slate-50/50">
          <div className="bg-white p-3 rounded-xl border border-slate-200/80 shadow-xs mb-2">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-slate-500 font-medium">Academic Status</span>
              <span className="text-emerald-600 font-bold">Good Standing</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
              <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: "84%" }}></div>
            </div>
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>{student.semester}</span>
              <span>CGPA: {student.currentCGPA}</span>
            </div>
          </div>

          <button
            onClick={() => setSettingsModalOpen(true)}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold text-slate-600 hover:text-indigo-600 hover:bg-white rounded-lg border border-transparent hover:border-slate-200 transition"
          >
            <Icons.Settings /> Portal Configurations
          </button>
        </div>
      </aside>
    </>
  );
}

// ----------------------------------------------------------------------
// MODULE 1: STUDENT DASHBOARD
// ----------------------------------------------------------------------

function DashboardModule({ data, setData, setActiveModule, addToast }) {
  const { student, settings, attendance, fees, assignments, announcements, events, marks } = data;

  // Calculate live dynamic metrics
  const pendingAssignments = assignments.filter(a => a.status === "Pending");
  const urgentAssignments = pendingAssignments.slice(0, 3);
  const recentNotices = announcements.slice(0, 3);
  const featuredEvents = events.slice(0, 3);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Banner Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-violet-700 text-white p-6 md:p-8 shadow-lg shadow-indigo-100">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-white/15 backdrop-blur-sm text-indigo-100 border border-white/20">
              <Icons.Sparkles />
              <span>Spring Semester 2026 • Week 12 of 16</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Welcome back, {student.name.split(' ')[0]}! 👋
            </h1>
            <p className="text-indigo-100 text-sm max-w-xl leading-relaxed">
              {student.course} • {student.semester} ({student.section}) • Roll No: <span className="font-mono font-semibold">{student.rollNumber}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActiveModule("attendance")}
              className="px-4 py-2.5 bg-white text-indigo-700 hover:bg-indigo-50 font-bold text-sm rounded-xl transition shadow-sm"
            >
              Check Attendance ({attendance.overallPercentage}%)
            </button>
            <button
              onClick={() => setActiveModule("fees")}
              className="px-4 py-2.5 bg-indigo-800/60 hover:bg-indigo-800/90 text-white border border-white/20 font-semibold text-sm rounded-xl transition"
            >
              Fee Balance (₹{fees.pendingAmount.toLocaleString()})
            </button>
          </div>
        </div>

        {/* Decorative background circles */}
        <div className="absolute -right-12 -bottom-16 w-64 h-64 rounded-full bg-white/5 pointer-events-none" />
        <div className="absolute right-32 -top-12 w-48 h-48 rounded-full bg-violet-400/10 pointer-events-none" />
      </div>

      {/* Quick Statistics Overview Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Attendance Stat Card */}
        <div
          onClick={() => setActiveModule("attendance")}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:border-indigo-300 hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Attendance</span>
            <div className={`p-2 rounded-xl ${attendance.overallPercentage >= settings.minAttendancePercent ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"}`}>
              <Icons.Clock />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl md:text-3xl font-black text-slate-900">{attendance.overallPercentage}%</span>
            <span className={`text-xs font-bold ${attendance.overallPercentage >= settings.minAttendancePercent ? "text-emerald-600" : "text-rose-600"}`}>
              {attendance.overallPercentage >= settings.minAttendancePercent ? "✓ Safe (>75%)" : "⚠ Shortage"}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">{attendance.totalClassesAttended} of {attendance.totalClassesConducted} lectures attended</p>
        </div>

        {/* Pending Assignments Stat Card */}
        <div
          onClick={() => setActiveModule("assignments")}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:border-indigo-300 hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Assignments</span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
              <Icons.ClipboardCheck />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl md:text-3xl font-black text-slate-900">{pendingAssignments.length}</span>
            <span className="text-xs font-bold text-amber-600">Pending</span>
          </div>
          <p className="text-xs text-slate-500 mt-1">Next due in 3 days (CS603 Prototype)</p>
        </div>

        {/* Upcoming Fee Dues Stat Card */}
        <div
          onClick={() => setActiveModule("fees")}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:border-indigo-300 hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pending Dues</span>
            <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
              <Icons.CreditCard />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl md:text-3xl font-black text-slate-900">₹{fees.pendingAmount.toLocaleString()}</span>
            <span className="text-xs font-bold text-slate-400">Due Dec 15</span>
          </div>
          <p className="text-xs text-indigo-600 font-semibold mt-1">Save up to 12% on multi-term plan</p>
        </div>

        {/* Academic CGPA Stat Card */}
        <div
          onClick={() => setActiveModule("marks")}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:border-indigo-300 hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Academic CGPA</span>
            <div className="p-2 rounded-xl bg-violet-50 text-violet-600">
              <Icons.Award />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl md:text-3xl font-black text-slate-900">{marks.cgpa}</span>
            <span className="text-xs font-bold text-violet-600">SGPA {marks.sgpa}</span>
          </div>
          <p className="text-xs text-slate-500 mt-1">Rank #{marks.rankInClass} in Department of CSE</p>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Actionable Lists */}
        <div className="lg:col-span-2 space-y-6">
          {/* Urgent Assignments Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <Icons.ClipboardCheck /> Pending Assignments
                </h2>
                <p className="text-xs text-slate-500">Upcoming coursework deadlines to submit</p>
              </div>
              <button
                onClick={() => setActiveModule("assignments")}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
              >
                View All ({assignments.length}) <Icons.ChevronRight />
              </button>
            </div>

            <div className="space-y-3">
              {urgentAssignments.map(asg => (
                <div
                  key={asg.id}
                  className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/60 hover:bg-white hover:border-indigo-200 transition flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800">
                        {asg.subjectCode}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">Max: {asg.maxMarks} marks</span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-800 truncate">{asg.title}</h3>
                    <p className="text-xs text-amber-600 font-medium mt-0.5 flex items-center gap-1">
                      <Icons.Clock /> Due: {new Date(asg.deadline).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveModule("assignments")}
                    className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition whitespace-nowrap shadow-xs"
                  >
                    Submit
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* College Announcements Preview */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <Icons.Bell /> Recent Announcements
                </h2>
                <p className="text-xs text-slate-500">Important notices from university administration</p>
              </div>
              <button
                onClick={() => setActiveModule("announcements")}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
              >
                View All <Icons.ChevronRight />
              </button>
            </div>

            <div className="space-y-3">
              {recentNotices.map(notice => (
                <div
                  key={notice.id}
                  onClick={() => setActiveModule("announcements")}
                  className="p-3.5 rounded-xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50/80 transition cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                        notice.category === "Examination" ? "bg-rose-50 text-rose-700 border border-rose-200" :
                        notice.category === "Academic" ? "bg-blue-50 text-blue-700 border border-blue-200" :
                        notice.category === "Events" ? "bg-purple-50 text-purple-700 border border-purple-200" :
                        "bg-slate-100 text-slate-700"
                      }`}>
                        {notice.category}
                      </span>
                      {notice.pinned && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                          📌 Pinned
                        </span>
                      )}
                      <span className="text-xs text-slate-400">{notice.date}</span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-800 hover:text-indigo-600 transition">
                      {notice.title}
                    </h3>
                  </div>
                  <span className="text-xs text-indigo-600 font-semibold whitespace-nowrap hidden sm:block">
                    Read Notice →
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 1 Column: Attendance Quick Glance & Upcoming Events */}
        <div className="space-y-6">
          {/* Attendance Overview Gauge Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
            <h2 className="text-base font-extrabold text-slate-900 mb-1 flex items-center justify-between">
              <span>Attendance Health</span>
              <button
                onClick={() => setActiveModule("attendance")}
                className="text-xs font-semibold text-indigo-600 hover:underline"
              >
                Details
              </button>
            </h2>
            <p className="text-xs text-slate-500 mb-4">Minimum mandatory threshold: {settings.minAttendancePercent}%</p>

            {/* Attendance Progress Ring & Numbers */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-5">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="w-16 h-16 transform -rotate-90">
                  <circle cx="32" cy="32" r="26" stroke="#e2e8f0" strokeWidth="6" fill="transparent" />
                  <circle
                    cx="32"
                    cy="32"
                    r="26"
                    stroke={attendance.overallPercentage >= settings.minAttendancePercent ? "#10b981" : "#f43f5e"}
                    strokeWidth="6"
                    fill="transparent"
                    strokeDasharray={163.36}
                    strokeDashoffset={163.36 - (163.36 * attendance.overallPercentage) / 100}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute text-xs font-black text-slate-800">
                  {Math.round(attendance.overallPercentage)}%
                </span>
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span className="text-slate-600">Present: <b>{attendance.totalClassesAttended}</b> classes</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                  <span className="text-slate-600">Absent: <b>{attendance.totalClassesAbsent}</b> classes</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
                  <span className="text-slate-600">Duty Leave: <b>{attendance.totalLeavesApproved}</b></span>
                </div>
              </div>
            </div>

            {/* Warning if any subject < 75% */}
            {attendance.subjects.some(s => s.percentage < settings.minAttendancePercent) && (
              <div className="mt-3 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5">
                <span className="text-rose-600 mt-0.5"><Icons.AlertTriangle /></span>
                <div>
                  <p className="font-bold">Attendance Shortage Alert!</p>
                  <p className="text-[11px] text-rose-700 mt-0.5">
                    CS604 Information Security is currently at 70.0%. Attend next 6 classes to become eligible for exams.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Upcoming Events Mini Widget */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <Icons.Calendar /> Upcoming Events
              </h2>
              <button
                onClick={() => setActiveModule("events")}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800"
              >
                Explore
              </button>
            </div>

            <div className="space-y-3">
              {featuredEvents.map(evt => (
                <div
                  key={evt.id}
                  className="p-3 rounded-xl border border-slate-100 hover:border-indigo-100 bg-slate-50/50 hover:bg-white transition space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-xs font-bold text-indigo-600">{evt.category}</span>
                    <span className="text-slate-400 font-medium">{evt.date}</span>
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 leading-snug">{evt.title}</h3>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-slate-500 truncate max-w-[150px]">{evt.venue}</span>
                    <button
                      onClick={() => {
                        const newEvents = data.events.map(e => {
                          if (e.id === evt.id) {
                            const isRegistered = !e.isRegistered;
                            return {
                              ...e,
                              isRegistered,
                              registeredCount: isRegistered ? e.registeredCount + 1 : e.registeredCount - 1
                            };
                          }
                          return e;
                        });
                        setData(prev => ({ ...prev, events: newEvents }));
                        addToast(evt.isRegistered ? `Unregistered from ${evt.title}` : `Registered for ${evt.title}!`);
                      }}
                      className={`px-2.5 py-1 text-xs font-bold rounded-lg transition ${
                        evt.isRegistered
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-slate-900 hover:bg-slate-800 text-white"
                      }`}
                    >
                      {evt.isRegistered ? "Registered ✓" : "Register"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// MODULE 2: COLLEGE ANNOUNCEMENTS
// ----------------------------------------------------------------------

function AnnouncementsModule({ data, setData, setAdminNoticeModalOpen, addToast }) {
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
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                selectedCategory === cat
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-72">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Icons.Search />
          </div>
          <input
            type="text"
            placeholder="Search circulars..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
            >
              <Icons.X />
            </button>
          )}
        </div>
      </div>

      {/* Announcements List */}
      <div className="space-y-3">
        {filteredAnnouncements.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-12 text-center">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
              <Icons.Search />
            </div>
            <h3 className="text-base font-bold text-slate-800">No notices found</h3>
            <p className="text-xs text-slate-500 mt-1">Try modifying your search query or switching categories.</p>
          </div>
        ) : (
          filteredAnnouncements.map(notice => (
            <div
              key={notice.id}
              className={`bg-white rounded-2xl border transition p-5 shadow-xs hover:shadow-md flex flex-col sm:flex-row sm:items-start justify-between gap-4 ${
                notice.pinned ? "border-amber-200 bg-amber-50/20" : "border-slate-200/80"
              }`}
            >
              <div className="space-y-2 flex-1 cursor-pointer" onClick={() => setSelectedNotice(notice)}>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                    notice.category === "Examination" ? "bg-rose-100 text-rose-800" :
                    notice.category === "Academic" ? "bg-blue-100 text-blue-800" :
                    notice.category === "Events" ? "bg-purple-100 text-purple-800" :
                    "bg-slate-100 text-slate-800"
                  }`}>
                    {notice.category}
                  </span>

                  {notice.pinned && (
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800">
                      📌 Pinned Notice
                    </span>
                  )}

                  {notice.urgency === "Important" && (
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-50 text-rose-600 border border-rose-200">
                      ⚡ Action Required
                    </span>
                  )}

                  <span className="text-xs text-slate-400 font-medium">
                    Published: {notice.date}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 hover:text-indigo-600 transition leading-snug">
                  {notice.title}
                </h3>

                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {notice.summary}
                </p>

                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                  <span>Issued by: <b>{notice.author}</b></span>
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
                <button
                  onClick={() => setSelectedNotice(notice)}
                  className="px-3.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs rounded-xl transition"
                >
                  View Details
                </button>
                <button
                  onClick={() => toggleReadStatus(notice.id)}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition"
                >
                  {notice.read ? "Mark as Unread" : "Mark as Read"}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Notice Detail Modal */}
      {selectedNotice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 md:p-8 shadow-2xl border border-slate-200 space-y-5 animate-slide-down">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800">
                {selectedNotice.category} Notice
              </span>
              <button
                onClick={() => setSelectedNotice(null)}
                className="p-1.5 rounded-full text-slate-400 hover:bg-slate-100"
              >
                <Icons.X />
              </button>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-extrabold text-slate-900">{selectedNotice.title}</h2>
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <span>Date: {selectedNotice.date}</span>
                <span>•</span>
                <span>From: {selectedNotice.author}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {selectedNotice.content}
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => {
                  toggleReadStatus(selectedNotice.id);
                  setSelectedNotice(null);
                  addToast("Notice status updated");
                }}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition"
              >
                {selectedNotice.read ? "Mark Unread & Close" : "Mark Read & Close"}
              </button>
              <button
                onClick={() => setSelectedNotice(null)}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------------------------
// MODULE 3: CAMPUS EVENTS MANAGEMENT
// ----------------------------------------------------------------------

function EventsModule({ data, setData, addToast }) {
  const [selectedFilter, setSelectedFilter] = useState("all"); // 'all' | 'registered'
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [ticketModalEvent, setTicketModalEvent] = useState(null);

  const categories = ["All", "Technical", "Workshop", "Cultural", "Sports"];

  const filteredEvents = useMemo(() => {
    return data.events.filter(event => {
      const matchesReg = selectedFilter === "all" || (selectedFilter === "registered" && event.isRegistered);
      const matchesCat = selectedCategory === "All" || event.category === selectedCategory;
      const matchesSearch =
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.venue.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesReg && matchesCat && matchesSearch;
    });
  }, [data.events, selectedFilter, selectedCategory, searchQuery]);

  const toggleEventRegistration = (eventId) => {
    let registeredNow = false;
    let eventTitle = "";

    const updated = data.events.map(ev => {
      if (ev.id === eventId) {
        registeredNow = !ev.isRegistered;
        eventTitle = ev.title;
        return {
          ...ev,
          isRegistered: registeredNow,
          registeredCount: registeredNow ? ev.registeredCount + 1 : Math.max(0, ev.registeredCount - 1)
        };
      }
      return ev;
    });

    setData(prev => ({ ...prev, events: updated }));
    if (registeredNow) {
      addToast(`Successfully registered for "${eventTitle}"!`);
    } else {
      addToast(`Cancelled registration for "${eventTitle}".`, "warning");
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Module Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
            <Icons.Calendar /> Campus Events Management
          </h1>
          <p className="text-sm text-slate-500">Discover hackathons, guest seminars, cultural nights, and athletic tournaments</p>
        </div>

        {/* Tab switcher: All vs My Registered */}
        <div className="inline-flex p-1 bg-slate-200/80 rounded-xl">
          <button
            onClick={() => setSelectedFilter("all")}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition ${
              selectedFilter === "all" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            All Campus Events
          </button>
          <button
            onClick={() => setSelectedFilter("registered")}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition ${
              selectedFilter === "registered" ? "bg-white text-indigo-700 shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            My Registered Events ({data.events.filter(e => e.isRegistered).length})
          </button>
        </div>
      </div>

      {/* Filter and Search controls */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                selectedCategory === cat
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Icons.Search />
          </div>
          <input
            type="text"
            placeholder="Search events by title or venue..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition"
          />
        </div>
      </div>

      {/* Event Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.length === 0 ? (
          <div className="col-span-full bg-white rounded-2xl border border-dashed border-slate-200 p-12 text-center">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
              <Icons.Calendar />
            </div>
            <h3 className="text-base font-bold text-slate-800">No events found</h3>
            <p className="text-xs text-slate-500 mt-1">
              {selectedFilter === "registered"
                ? "You haven't registered for any events yet. Check out the 'All Campus Events' tab!"
                : "No matching events found for your search criteria."}
            </p>
          </div>
        ) : (
          filteredEvents.map(event => {
            const spotsRemaining = Math.max(0, event.capacity - event.registeredCount);
            return (
              <div
                key={event.id}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-lg transition flex flex-col group"
              >
                {/* Event Image */}
                <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-slate-900/80 backdrop-blur text-white">
                      {event.category}
                    </span>
                    {event.isRegistered && (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-emerald-500 text-white shadow-xs">
                        Registered ✓
                      </span>
                    )}
                  </div>
                </div>

                {/* Event Info */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-semibold text-indigo-600 flex items-center gap-1">
                        <Icons.Calendar /> {event.date}
                      </span>
                      <span>{event.time}</span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 leading-snug group-hover:text-indigo-600 transition">
                      {event.title}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {event.description}
                    </p>

                    <div className="pt-2 text-xs text-slate-500 space-y-1">
                      <p className="truncate">📍 <b>Venue:</b> {event.venue}</p>
                      <p className="truncate">🏛 <b>By:</b> {event.organizer}</p>
                    </div>
                  </div>

                  {/* Bottom Action & Capacity Bar */}
                  <div className="space-y-3 pt-3 border-t border-slate-100">
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span>{spotsRemaining} seats remaining</span>
                      <span className="font-mono">{event.registeredCount}/{event.capacity} registered</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-indigo-600 h-1.5 rounded-full"
                        style={{ width: `${Math.min(100, (event.registeredCount / event.capacity) * 100)}%` }}
                      />
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => toggleEventRegistration(event.id)}
                        className={`flex-1 py-2 text-xs font-bold rounded-xl transition ${
                          event.isRegistered
                            ? "bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200"
                            : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs shadow-indigo-200"
                        }`}
                      >
                        {event.isRegistered ? "Cancel Registration" : "Register Now"}
                      </button>

                      {event.isRegistered && (
                        <button
                          onClick={() => setTicketModalEvent(event)}
                          className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition"
                          title="View Digital Pass"
                        >
                          Pass 🎟
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Digital Ticket Pass Modal */}
      {ticketModalEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-slide-down text-center">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                Confirmed Entry Pass
              </span>
              <button
                onClick={() => setTicketModalEvent(null)}
                className="p-1 rounded-full text-slate-400 hover:bg-slate-100"
              >
                <Icons.X />
              </button>
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-black text-slate-900">{ticketModalEvent.title}</h3>
              <p className="text-xs text-slate-500">{ticketModalEvent.venue}</p>
            </div>

            {/* Simulated QR Code */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 inline-block mx-auto">
              <div className="w-40 h-40 bg-slate-900 rounded-xl p-2 flex items-center justify-center text-white">
                <div className="text-[10px] font-mono leading-tight text-center break-all">
                  [DIGITAL TICKET QR]<br />
                  PASS-{ticketModalEvent.id.toUpperCase()}-2026<br />
                  STUDENT: {data.student.rollNumber}
                </div>
              </div>
              <p className="text-[10px] text-slate-400 font-mono mt-2">SCAN AT VENUE GATE</p>
            </div>

            <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1 text-left">
              <p><b>Date:</b> {ticketModalEvent.date} ({ticketModalEvent.time})</p>
              <p><b>Attendee:</b> {data.student.name} ({data.student.rollNumber})</p>
            </div>

            <button
              onClick={() => {
                setTicketModalEvent(null);
                addToast("Event added to student calendar");
              }}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition"
            >
              Add to Campus Calendar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------------------------
// MODULE 4: STUDENT COMMUNITY (CLUBS)
// ----------------------------------------------------------------------

function CommunityModule({ data, setData, addToast }) {
  const [selectedFilter, setSelectedFilter] = useState("all"); // 'all' | 'joined'
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Technical", "Engineering", "Business", "Literary", "Arts", "Media"];

  const filteredClubs = useMemo(() => {
    return data.clubs.filter(club => {
      const matchesFilter = selectedFilter === "all" || (selectedFilter === "joined" && club.isMember);
      const matchesCategory = selectedCategory === "All" || club.category === selectedCategory;
      return matchesFilter && matchesCategory;
    });
  }, [data.clubs, selectedFilter, selectedCategory]);

  const toggleClubMembership = (clubId) => {
    let nowJoined = false;
    let clubName = "";

    const updated = data.clubs.map(c => {
      if (c.id === clubId) {
        nowJoined = !c.isMember;
        clubName = c.name;
        return {
          ...c,
          isMember: nowJoined,
          membersCount: nowJoined ? c.membersCount + 1 : Math.max(0, c.membersCount - 1)
        };
      }
      return c;
    });

    setData(prev => ({ ...prev, clubs: updated }));
    if (nowJoined) {
      addToast(`Joined ${clubName}! Welcome aboard.`);
    } else {
      addToast(`Left ${clubName}.`, "info");
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
            <Icons.Users /> Student Clubs & Communities
          </h1>
          <p className="text-sm text-slate-500">Participate in co-curricular student-led organizations, technical chapters, and arts</p>
        </div>

        <div className="inline-flex p-1 bg-slate-200/80 rounded-xl">
          <button
            onClick={() => setSelectedFilter("all")}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition ${
              selectedFilter === "all" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            All Student Clubs
          </button>
          <button
            onClick={() => setSelectedFilter("joined")}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition ${
              selectedFilter === "joined" ? "bg-white text-indigo-700 shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            My Clubs ({data.clubs.filter(c => c.isMember).length})
          </button>
        </div>
      </div>

      {/* Category Pills */}
      <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap gap-1.5">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              selectedCategory === cat
                ? "bg-indigo-600 text-white shadow-xs"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Club Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClubs.length === 0 ? (
          <div className="col-span-full bg-white rounded-2xl border border-dashed border-slate-200 p-12 text-center">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
              <Icons.Users />
            </div>
            <h3 className="text-base font-bold text-slate-800">No clubs found</h3>
            <p className="text-xs text-slate-500 mt-1">
              {selectedFilter === "joined"
                ? "You haven't joined any clubs yet! Explore available clubs and join now."
                : "No clubs match this category filter."}
            </p>
          </div>
        ) : (
          filteredClubs.map(club => (
            <div
              key={club.id}
              className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-lg transition flex flex-col justify-between"
            >
              <div>
                {/* Banner image with avatar overlay */}
                <div className="relative h-32 w-full bg-slate-100 overflow-hidden">
                  <img src={club.image} alt={club.name} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-slate-900/80 backdrop-blur text-white">
                      {club.category}
                    </span>
                  </div>
                  {club.isMember && (
                    <div className="absolute top-3 right-3">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-emerald-500 text-white shadow-xs">
                        Member ✓
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-5 space-y-3">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 leading-snug">{club.name}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      <b>Lead:</b> {club.studentLead} • <b>Mentor:</b> {club.leadMentor}
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {club.description}
                  </p>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1.5 text-xs">
                    <p className="font-bold text-slate-700">Key Activities:</p>
                    <ul className="list-disc list-inside text-slate-600 text-[11px] space-y-0.5">
                      {club.activities.map((act, i) => (
                        <li key={i}>{act}</li>
                      ))}
                    </ul>
                    <p className="text-[11px] text-indigo-600 font-semibold pt-1">
                      🗓 {club.meetingSchedule}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Join/Leave control */}
              <div className="p-5 pt-0 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-medium">
                  👥 <b>{club.membersCount}</b> members
                </span>
                <button
                  onClick={() => toggleClubMembership(club.id)}
                  className={`px-4 py-2 text-xs font-bold rounded-xl transition ${
                    club.isMember
                      ? "bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200"
                      : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs"
                  }`}
                >
                  {club.isMember ? "Leave Club" : "Join Club"}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// MODULE 5: LOST & FOUND
// ----------------------------------------------------------------------

function LostFoundModule({ data, setData, student, addToast }) {
  const [selectedType, setSelectedType] = useState("All"); // All | Lost | Found | Claimed
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [reportModalOpen, setReportModalOpen] = useState(false);

  // New report form state
  const [newReport, setNewReport] = useState({
    title: "",
    type: "Lost",
    category: "Electronics",
    location: "",
    date: new Date().toISOString().split("T")[0],
    time: "12:00 PM",
    description: "",
    contactName: student.name,
    contactInfo: `${student.email} / ${student.phone}`,
    imageData: ""
  });

  const categories = ["All", "Electronics", "ID Cards", "Books", "Accessories", "Other"];

  const filteredItems = useMemo(() => {
    return data.lostAndFound.filter(item => {
      const matchesType =
        selectedType === "All" ||
        (selectedType === "Claimed" ? item.status === "Claimed" : item.type === selectedType && item.status !== "Claimed");
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesType && matchesCategory && matchesSearch;
    });
  }, [data.lostAndFound, selectedType, selectedCategory, searchQuery]);

  // Handle local image file upload demo
  const handleImageFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewReport(prev => ({ ...prev, imageData: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Preset sample photo selector for quick demo testing
  const presetPhotos = [
    { label: "Pencil", url: "https://images.unsplash.com/photo-1585336261026-7f415dcba957?auto=format&fit=crop&q=80&w=400" },
    { label: "Calculator", url: "https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&q=80&w=400" },
    { label: "Student Card", url: "https://images.unsplash.com/photo-1589330694653-dad6bc01cf0f?auto=format&fit=crop&q=80&w=400" },
    { label: "Book", url: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400" }
  ];

  const handleSubmitReport = (e) => {
    e.preventDefault();
    if (!newReport.title || !newReport.location) {
      alert("Please fill in the item title and location.");
      return;
    }

    const createdItem = {
      id: "lf-" + Date.now(),
      title: newReport.title,
      type: newReport.type,
      category: newReport.category,
      location: newReport.location,
      date: newReport.date,
      time: newReport.time,
      status: "Open",
      description: newReport.description || "Reported via Student Portal.",
      contactName: newReport.contactName,
      contactInfo: newReport.contactInfo,
      image: newReport.imageData || presetPhotos[0].url
    };

    setData(prev => ({
      ...prev,
      lostAndFound: [createdItem, ...prev.lostAndFound]
    }));

    addToast(`New ${newReport.type} item reported successfully!`);
    setReportModalOpen(false);
    setNewReport({
      title: "",
      type: "Lost",
      category: "Electronics",
      location: "",
      date: new Date().toISOString().split("T")[0],
      time: "12:00 PM",
      description: "",
      contactName: student.name,
      contactInfo: `${student.email} / ${student.phone}`,
      imageData: ""
    });
  };

  const markItemClaimed = (id) => {
    setData(prev => ({
      ...prev,
      lostAndFound: prev.lostAndFound.map(item =>
        item.id === id ? { ...item, status: "Claimed" } : item
      )
    }));
    addToast("Item marked as Claimed / Resolved");
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Module Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
            <Icons.SearchFound /> Campus Lost & Found
          </h1>
          <p className="text-sm text-slate-500">Report missing campus belongings or browse recovered items found across campus</p>
        </div>

        <button
          onClick={() => setReportModalOpen(true)}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition flex items-center gap-2 shadow-xs shadow-indigo-200"
        >
          <Icons.Upload /> Report Lost or Found Item
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Type selector */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {["All", "Lost", "Found", "Claimed"].map(type => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                selectedType === type
                  ? "bg-slate-900 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {type} Items
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Icons.Search />
          </div>
          <input
            type="text"
            placeholder="Search items, locations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition"
          />
        </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.length === 0 ? (
          <div className="col-span-full bg-white rounded-2xl border border-dashed border-slate-200 p-12 text-center">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
              <Icons.SearchFound />
            </div>
            <h3 className="text-base font-bold text-slate-800">No items found</h3>
            <p className="text-xs text-slate-500 mt-1">Try relaxing filters or search terms.</p>
          </div>
        ) : (
          filteredItems.map(item => (
            <div
              key={item.id}
              className={`bg-white rounded-2xl border overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between ${
                item.status === "Claimed" ? "border-slate-200 opacity-75" : "border-slate-200/80"
              }`}
            >
              <div>
                <div className="relative h-40 w-full bg-slate-100 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                      item.type === "Lost" ? "bg-rose-500 text-white" : "bg-emerald-600 text-white"
                    }`}>
                      {item.type}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-900/70 backdrop-blur text-white">
                      {item.category}
                    </span>
                  </div>

                  {item.status === "Claimed" && (
                    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center">
                      <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-500 text-white tracking-wider uppercase">
                        Claimed / Resolved ✓
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{item.date}</span>
                    <span>{item.time}</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 leading-snug">{item.title}</h3>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-xs text-slate-600 space-y-1">
                    <p className="truncate">📍 <b>Location:</b> {item.location}</p>
                    <p className="truncate">📞 <b>Contact:</b> {item.contactInfo}</p>
                  </div>
                </div>
              </div>

              {item.status !== "Claimed" && (
                <div className="p-4 pt-0">
                  <button
                    onClick={() => markItemClaimed(item.id)}
                    className="w-full py-2 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 border border-transparent text-slate-600 font-bold text-xs rounded-xl transition"
                  >
                    Mark as Claimed / Recovered
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Report Lost or Found Item Modal */}
      {reportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl border border-slate-200 space-y-4 animate-slide-down max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-black text-slate-900">Report Campus Item</h2>
              <button
                onClick={() => setReportModalOpen(false)}
                className="p-1.5 rounded-full text-slate-400 hover:bg-slate-100"
              >
                <Icons.X />
              </button>
            </div>

            <form onSubmit={handleSubmitReport} className="space-y-4 text-xs">
              {/* Type Switcher */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setNewReport(prev => ({ ...prev, type: "Lost" }))}
                  className={`flex-1 py-2 rounded-xl font-bold transition ${
                    newReport.type === "Lost" ? "bg-rose-500 text-white" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  I Lost Something
                </button>
                <button
                  type="button"
                  onClick={() => setNewReport(prev => ({ ...prev, type: "Found" }))}
                  className={`flex-1 py-2 rounded-xl font-bold transition ${
                    newReport.type === "Found" ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  I Found Something
                </button>
              </div>

              {/* Title */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Item Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Blue Titan Wristwatch, Casio Scientific Calculator"
                  value={newReport.title}
                  onChange={(e) => setNewReport(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              {/* Category & Location */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={newReport.category}
                    onChange={(e) => setNewReport(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none"
                  >
                    <option value="Electronics">Electronics</option>
                    <option value="ID Cards">ID Cards & Wallets</option>
                    <option value="Books">Books & Stationery</option>
                    <option value="Accessories">Keys & Accessories</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Location *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Central Library 2nd floor"
                    value={newReport.location}
                    onChange={(e) => setNewReport(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Description & Distinct Markings</label>
                <textarea
                  rows="3"
                  placeholder="Include identifying marks, stickers, case colors, where to claim..."
                  value={newReport.description}
                  onChange={(e) => setNewReport(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none"
                />
              </div>

              {/* Contact instructions */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Contact / Drop Location Instructions</label>
                <input
                  type="text"
                  value={newReport.contactInfo}
                  onChange={(e) => setNewReport(prev => ({ ...prev, contactInfo: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none"
                />
              </div>

              {/* Image upload / Preset demo */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Item Photo (Upload or Pick Preset)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageFileChange}
                  className="w-full text-xs text-slate-500 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                />

                {/* Quick preset thumbnail selection */}
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-[11px] text-slate-400">Or use preset:</span>
                  {presetPhotos.map((preset, i) => (
                    <button
                      type="button"
                      key={i}
                      onClick={() => setNewReport(prev => ({ ...prev, imageData: preset.url }))}
                      className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                {newReport.imageData && (
                  <div className="mt-2 h-20 w-28 rounded-lg overflow-hidden border border-slate-200">
                    <img src={newReport.imageData} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>

              {/* Form buttons */}
              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setReportModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition"
                >
                  Publish Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------------------------
// MODULE 6: ACADEMIC RESOURCES (STUDY MATERIALS)
// ----------------------------------------------------------------------

function AcademicResourcesModule({ data, setData, addToast }) {
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [downloadSimulation, setDownloadSimulation] = useState(null);

  const subjects = [
    { code: "All", name: "All Subjects" },
    { code: "CS601", name: "CS601 - Distributed Systems" },
    { code: "CS602", name: "CS602 - Machine Learning" },
    { code: "CS603", name: "CS603 - Web Technologies" },
    { code: "CS604", name: "CS604 - Information Security" },
    { code: "CS605", name: "CS605 - Software Project Mgmt" }
  ];

  const categories = ["All", "Lecture Notes", "Lab Manual", "Question Bank", "Reference Book", "External Link"];

  const filteredResources = useMemo(() => {
    return data.resources.filter(res => {
      const matchesSub = selectedSubject === "All" || res.subjectCode === selectedSubject;
      const matchesCat = selectedCategory === "All" || res.category === selectedCategory;
      const matchesSearch =
        res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        res.subjectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        res.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSub && matchesCat && matchesSearch;
    });
  }, [data.resources, selectedSubject, selectedCategory, searchQuery]);

  const toggleBookmark = (resId) => {
    setData(prev => ({
      ...prev,
      resources: prev.resources.map(r =>
        r.id === resId ? { ...r, bookmarked: !r.bookmarked } : r
      )
    }));
  };

  const simulateDownload = (resource) => {
    setDownloadSimulation(resource.title);
    setTimeout(() => {
      setDownloadSimulation(null);
      addToast(`Downloaded "${resource.title}" (${resource.fileSize})`);
    }, 1200);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
            <Icons.BookOpen /> Academic Resources & Study Materials
          </h1>
          <p className="text-sm text-slate-500">Official syllabi, lecture slides, lab manuals, and previous year question papers</p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Subject Dropdown & Category Pills */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-3 py-1.5 text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
          >
            {subjects.map(s => (
              <option key={s.code} value={s.code}>{s.name}</option>
            ))}
          </select>

          <div className="flex flex-wrap gap-1">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition ${
                  selectedCategory === cat
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Icons.Search />
          </div>
          <input
            type="text"
            placeholder="Search notes, PYQs, topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
      </div>

      {/* Resources Table / Card List */}
      <div className="space-y-3">
        {filteredResources.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-12 text-center">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
              <Icons.BookOpen />
            </div>
            <h3 className="text-base font-bold text-slate-800">No resources found</h3>
            <p className="text-xs text-slate-500 mt-1">Try switching subject or category filter.</p>
          </div>
        ) : (
          filteredResources.map(res => (
            <div
              key={res.id}
              className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4 flex-1">
                <div className={`p-3 rounded-xl flex items-center justify-center text-sm font-black ${
                  res.fileType === "PDF" ? "bg-rose-50 text-rose-600" :
                  res.fileType === "ZIP" ? "bg-amber-50 text-amber-600" :
                  "bg-blue-50 text-blue-600"
                }`}>
                  {res.fileType}
                </div>

                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-50 text-indigo-700">
                      {res.subjectCode}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-600">
                      {res.category}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      Uploaded by {res.author} • {res.uploadDate}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 hover:text-indigo-600 transition">
                    {res.title}
                  </h3>

                  <p className="text-xs text-slate-500 line-clamp-1">
                    {res.description}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between md:justify-end gap-3 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
                <span className="text-xs font-mono text-slate-400">{res.fileSize}</span>

                <button
                  onClick={() => toggleBookmark(res.id)}
                  className={`p-2 rounded-xl transition ${
                    res.bookmarked ? "text-amber-500 hover:bg-amber-50" : "text-slate-400 hover:bg-slate-100"
                  }`}
                  title={res.bookmarked ? "Remove Bookmark" : "Bookmark Material"}
                >
                  <Icons.Bookmark filled={res.bookmarked} />
                </button>

                {res.category === "External Link" ? (
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs rounded-xl transition flex items-center gap-1.5"
                  >
                    Open Link <Icons.ExternalLink />
                  </a>
                ) : (
                  <button
                    onClick={() => simulateDownload(res)}
                    disabled={downloadSimulation === res.title}
                    className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition flex items-center gap-1.5 shadow-xs"
                  >
                    <Icons.Download />
                    <span>{downloadSimulation === res.title ? "Downloading..." : "Download"}</span>
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// MODULE 7: STUDENT ATTENDANCE MANAGEMENT
// ----------------------------------------------------------------------

function AttendanceModule({ data, setData, addToast }) {
  const { attendance, settings } = data;
  const minRequired = settings.minAttendancePercent || 75;

  const [activeTab, setActiveTab] = useState("overview"); // 'overview' | 'calendar' | 'leave'
  const [selectedDay, setSelectedDay] = useState(null);

  // Leave application form state
  const [leaveForm, setLeaveForm] = useState({
    subject: "All Subjects",
    type: "Duty Leave",
    date: new Date().toISOString().split("T")[0],
    days: 1,
    reason: ""
  });

  // Calculate live dynamic totals
  const totalConducted = attendance.subjects.reduce((sum, s) => sum + s.conducted, 0);
  const totalAttended = attendance.subjects.reduce((sum, s) => sum + s.attended, 0);
  const calculatedOverall = Math.round((totalAttended / (totalConducted || 1)) * 1000) / 10;

  // Real-time shortage / margin math calculator
  const calculateAttendanceAdvice = (attended, conducted, minPercent) => {
    const currentPercent = (attended / conducted) * 100;
    const target = minPercent / 100;

    if (currentPercent < minPercent) {
      // Must attend x consecutive upcoming classes to hit target
      // (attended + x) / (conducted + x) >= target
      // attended + x >= target*conducted + target*x
      // x*(1 - target) >= target*conducted - attended
      // x >= (target*conducted - attended) / (1 - target)
      const needed = Math.ceil((target * conducted - attended) / (1 - target));
      return {
        isShortage: true,
        needed: Math.max(1, needed),
        message: `Shortage Warning! Attend next ${Math.max(1, needed)} consecutive lectures to reach ${minPercent}%.`
      };
    } else {
      // Can afford to safely miss y upcoming classes
      // attended / (conducted + y) >= target
      // attended >= target*(conducted + y)
      // attended / target >= conducted + y
      // y <= (attended / target) - conducted
      const margin = Math.floor(attended / target - conducted);
      return {
        isShortage: false,
        margin: Math.max(0, margin),
        message: `Good standing! You can safely miss up to ${Math.max(0, margin)} upcoming lectures.`
      };
    }
  };

  const handleApplyLeave = (e) => {
    e.preventDefault();
    if (!leaveForm.reason) {
      alert("Please provide a reason for the leave application.");
      return;
    }

    const newLeave = {
      id: "lvr-" + Date.now(),
      date: leaveForm.date,
      type: leaveForm.type,
      reason: leaveForm.reason,
      status: "Submitted (Pending Review)",
      approvedBy: "Head of Department (CSE)",
      days: Number(leaveForm.days) || 1
    };

    setData(prev => ({
      ...prev,
      attendance: {
        ...prev.attendance,
        leaveRequests: [newLeave, ...prev.attendance.leaveRequests]
      }
    }));

    addToast(`Leave application submitted for approval (${leaveForm.type})`);
    setLeaveForm({
      subject: "All Subjects",
      type: "Duty Leave",
      date: new Date().toISOString().split("T")[0],
      days: 1,
      reason: ""
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
            <Icons.Clock /> Student Attendance Management
          </h1>
          <p className="text-sm text-slate-500">Track subject-wise metrics, recovery targets, and monthly calendar logs</p>
        </div>

        {/* Tab switcher */}
        <div className="inline-flex p-1 bg-slate-200/80 rounded-xl">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition ${
              activeTab === "overview" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Subject Breakdown
          </button>
          <button
            onClick={() => setActiveTab("calendar")}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition ${
              activeTab === "calendar" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Monthly Calendar
          </button>
          <button
            onClick={() => setActiveTab("leave")}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition ${
              activeTab === "leave" ? "bg-white text-indigo-700 shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Apply for Leave
          </button>
        </div>
      </div>

      {/* Global Attendance Health Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
        <div className="flex items-center gap-4 md:border-r border-slate-100 pr-4">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-2xl">
            {calculatedOverall}%
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase">Overall Attendance</p>
            <p className="text-sm font-extrabold text-slate-900">
              {calculatedOverall >= minRequired ? "Eligible for Examinations" : "Subject Shortage Detected"}
            </p>
            <p className="text-xs text-slate-500">Threshold: {minRequired}%</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 col-span-2 text-center">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-xs text-slate-400 font-medium">Conducted</p>
            <p className="text-lg font-black text-slate-800">{totalConducted}</p>
          </div>
          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100">
            <p className="text-xs text-emerald-600 font-medium">Attended</p>
            <p className="text-lg font-black text-emerald-700">{totalAttended}</p>
          </div>
          <div className="p-3 bg-rose-50 rounded-xl border border-rose-100">
            <p className="text-xs text-rose-600 font-medium">Absent</p>
            <p className="text-lg font-black text-rose-700">{attendance.totalClassesAbsent}</p>
          </div>
        </div>

        <div className="text-xs text-slate-500 bg-indigo-50/50 p-3.5 rounded-xl border border-indigo-100">
          <p className="font-bold text-indigo-900 mb-1">Configurable Demo Rule:</p>
          <p>Minimum attendance criterion is set to <b>{minRequired}%</b> in settings. Any subject dropping below this triggers automatic examination warnings.</p>
        </div>
      </div>

      {/* TAB 1: SUBJECT BREAKDOWN & RECOVERY CALCULATOR */}
      {activeTab === "overview" && (
        <div className="space-y-4">
          <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200/80 shadow-xs">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 uppercase font-bold text-[11px]">
                  <th className="py-3.5 px-4">Subject & Faculty</th>
                  <th className="py-3.5 px-3 text-center">Conducted</th>
                  <th className="py-3.5 px-3 text-center">Attended</th>
                  <th className="py-3.5 px-3 text-center">Absent</th>
                  <th className="py-3.5 px-3 text-center">Duty Leaves</th>
                  <th className="py-3.5 px-4 text-center">Percentage</th>
                  <th className="py-3.5 px-4">Dynamic Recovery Target</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {attendance.subjects.map(sub => {
                  const advice = calculateAttendanceAdvice(sub.attended, sub.conducted, minRequired);
                  const isWarning = sub.percentage < minRequired;

                  return (
                    <tr key={sub.code} className="hover:bg-slate-50/70 transition">
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900">{sub.name}</div>
                        <div className="text-[11px] text-slate-400 font-mono">{sub.code} • {sub.faculty}</div>
                      </td>
                      <td className="py-3.5 px-3 text-center font-semibold">{sub.conducted}</td>
                      <td className="py-3.5 px-3 text-center font-bold text-emerald-600">{sub.attended}</td>
                      <td className="py-3.5 px-3 text-center font-bold text-rose-600">{sub.absent}</td>
                      <td className="py-3.5 px-3 text-center font-medium text-blue-600">{sub.leaves}</td>
                      <td className="py-3.5 px-4 text-center">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-black ${
                          isWarning ? "bg-rose-100 text-rose-700 border border-rose-200" : "bg-emerald-100 text-emerald-700"
                        }`}>
                          {sub.percentage}%
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className={`text-xs font-medium ${isWarning ? "text-rose-600 font-bold" : "text-emerald-700"}`}>
                          {advice.message}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: MONTHLY ATTENDANCE CALENDAR */}
      {activeTab === "calendar" && (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 md:p-6 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">November 2026 Academic Calendar</h2>
              <p className="text-xs text-slate-500">Click any date to view period timetable and attendance record</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Present</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Absent</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Duty Leave</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-slate-300" /> Holiday</span>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(d => (
              <div key={d} className="text-center font-bold text-xs text-slate-400 py-1">
                {d}
              </div>
            ))}

            {attendance.calendar.map(dayItem => (
              <div
                key={dayItem.day}
                onClick={() => setSelectedDay(dayItem)}
                className={`p-2.5 rounded-xl border text-center transition cursor-pointer min-h-[64px] flex flex-col justify-between ${
                  dayItem.status === "Present" ? "bg-emerald-50/40 border-emerald-200 hover:bg-emerald-50" :
                  dayItem.status === "Absent" ? "bg-rose-50/50 border-rose-200 hover:bg-rose-50" :
                  dayItem.status === "Leave" ? "bg-blue-50/50 border-blue-200 hover:bg-blue-50" :
                  "bg-slate-50/70 border-slate-200/60 hover:bg-slate-100"
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800">{dayItem.day}</span>
                  {dayItem.status === "Present" && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                  {dayItem.status === "Absent" && <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />}
                  {dayItem.status === "Leave" && <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />}
                </div>
                <div className="text-[10px] text-slate-500 truncate mt-1">
                  {dayItem.status}
                </div>
              </div>
            ))}
          </div>

          {/* Day Detail View Drawer */}
          {selectedDay && (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 animate-fade-in">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">
                  Daily Record: {selectedDay.date} ({selectedDay.dayName})
                </h3>
                <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                  selectedDay.status === "Present" ? "bg-emerald-100 text-emerald-800" :
                  selectedDay.status === "Absent" ? "bg-rose-100 text-rose-800" :
                  selectedDay.status === "Leave" ? "bg-blue-100 text-blue-800" :
                  "bg-slate-200 text-slate-700"
                }`}>
                  Status: {selectedDay.status}
                </span>
              </div>

              {selectedDay.desc && (
                <p className="text-xs text-slate-600 font-medium">Note: {selectedDay.desc}</p>
              )}

              {selectedDay.periods && selectedDay.periods.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
                  {selectedDay.periods.map((p, idx) => (
                    <div key={idx} className="p-2.5 bg-white rounded-xl border border-slate-200 text-xs flex justify-between items-center">
                      <span className="font-semibold text-slate-800">{p.subject}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        p.status === "P" ? "bg-emerald-100 text-emerald-800" :
                        p.status === "A" ? "bg-rose-100 text-rose-800" :
                        p.status === "L" ? "bg-blue-100 text-blue-800" :
                        "bg-slate-100 text-slate-600"
                      }`}>
                        {p.status === "P" ? "Present" : p.status === "A" ? "Absent" : p.status === "L" ? "Leave" : "Upcoming"}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400">No scheduled academic class periods recorded for this date.</p>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: APPLY FOR LEAVE / ATTENDANCE REGULARIZATION */}
      {activeTab === "leave" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Leave Submission Form */}
          <div className="bg-white p-5 md:p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
            <h2 className="text-base font-extrabold text-slate-900">Attendance Regularization Application</h2>
            <p className="text-xs text-slate-500">Submit official duty leaves for hackathons, sports, or medical certificates</p>

            <form onSubmit={handleApplyLeave} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Leave Type</label>
                <select
                  value={leaveForm.type}
                  onChange={(e) => setLeaveForm(prev => ({ ...prev, type: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none"
                >
                  <option value="Duty Leave">Academic / Hackathon Duty Leave</option>
                  <option value="Medical Leave">Medical Leave (Doctor Certificate)</option>
                  <option value="Sports Leave">University Sports Representation</option>
                  <option value="Personal Emergency">Emergency Family Leave</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Leave Date</label>
                  <input
                    type="date"
                    value={leaveForm.date}
                    onChange={(e) => setLeaveForm(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Duration (Days)</label>
                  <input
                    type="number"
                    min="1"
                    max="14"
                    value={leaveForm.days}
                    onChange={(e) => setLeaveForm(prev => ({ ...prev, days: e.target.value }))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Detailed Reason & Description *</label>
                <textarea
                  rows="3"
                  required
                  placeholder="Specify event name, team credentials, medical ailment..."
                  value={leaveForm.reason}
                  onChange={(e) => setLeaveForm(prev => ({ ...prev, reason: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Upload Supporting Proof / Certificate (Demo)</label>
                <input
                  type="file"
                  className="w-full text-xs text-slate-500 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-indigo-50 file:text-indigo-700"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition shadow-xs"
              >
                Submit Application for Mentor Signoff
              </button>
            </form>
          </div>

          {/* Leave History List */}
          <div className="bg-white p-5 md:p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
            <h2 className="text-base font-extrabold text-slate-900">Application History</h2>
            <div className="space-y-3">
              {attendance.leaveRequests.map(lvr => (
                <div key={lvr.id} className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">{lvr.type} ({lvr.days} days)</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {lvr.status}
                    </span>
                  </div>
                  <p className="text-slate-600">{lvr.reason}</p>
                  <p className="text-[11px] text-slate-400">Date: {lvr.date} • Signoff: {lvr.approvedBy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------------------------
// MODULE 8: FEE MANAGEMENT & PAYMENT SAVINGS BENEFIT
// ----------------------------------------------------------------------

function FeeManagementModule({ data, setData, student, addToast }) {
  const { fees, settings } = data;
  const [selectedPlanId, setSelectedPlanId] = useState("plan-annual");
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [receiptModalOpen, setReceiptModalOpen] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState(null);

  // Payment form state
  const [paymentAmount, setPaymentAmount] = useState(fees.pendingAmount);
  const [paymentMode, setPaymentMode] = useState("UPI (Google Pay)");
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  // Discount rules from settings
  const earlyDiscount = settings.earlyPaymentDiscountPercent || 5;
  const twoSemDiscount = settings.twoSemesterDiscountPercent || 8;
  const fourSemDiscount = settings.fourSemesterDiscountPercent || 12;

  // Process demo fee payment
  const handleSimulatePayment = (e) => {
    e.preventDefault();
    setIsProcessingPayment(true);

    setTimeout(() => {
      const amt = Number(paymentAmount) || 0;
      const newPending = Math.max(0, fees.pendingAmount - amt);
      const newPaid = fees.paidAmount + amt;

      const newReceipt = {
        id: "REC-2026-S6-" + Math.floor(1000 + Math.random() * 9000),
        date: new Date().toISOString().split("T")[0],
        semester: "Semester 6 Dues Clearance",
        amount: amt,
        paymentMode: paymentMode,
        transactionRef: "TXN_" + Math.random().toString(36).substring(2, 13).toUpperCase(),
        status: "Success",
        receiptUrl: "#receipt-new"
      };

      setData(prev => ({
        ...prev,
        fees: {
          ...prev.fees,
          pendingAmount: newPending,
          paidAmount: newPaid,
          paymentHistory: [newReceipt, ...prev.fees.paymentHistory]
        }
      }));

      setIsProcessingPayment(false);
      setPaymentModalOpen(false);
      addToast(`Payment of ₹${amt.toLocaleString()} successful! Receipt generated.`);
      setSelectedReceipt(newReceipt);
      setReceiptModalOpen(true);
    }, 1200);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Title & Disclaimer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
            <Icons.CreditCard /> Fee Management & Advance Settlement Savings
          </h1>
          <p className="text-sm text-slate-500">Track semester dues, explore advance deposit discount benefits, and print receipts</p>
        </div>
      </div>

      {/* Mandatory Regulatory Disclaimer */}
      <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-4 text-xs text-amber-900 flex items-start gap-3">
        <span className="text-amber-600 mt-0.5"><Icons.AlertTriangle /></span>
        <div>
          <p className="font-bold">Prototype Demonstration Disclaimer</p>
          <p className="text-[11px] text-amber-800 mt-0.5 leading-relaxed">
            All fee figures, installment schedules, early-bird incentives, and multi-semester discounts presented in this portal are realistic fictional configurations for prototype evaluation. This portal does not process real monetary transactions or integrate actual bank payment gateways.
          </p>
        </div>
      </div>

      {/* Primary Financial Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <p className="text-xs font-bold text-slate-400 uppercase">Total Semester Fee</p>
          <p className="text-2xl font-black text-slate-900 mt-1">₹{fees.totalSemesterFee.toLocaleString()}</p>
          <p className="text-xs text-slate-500 mt-1">Semester 6 (Academic Year 2025-26)</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <p className="text-xs font-bold text-emerald-600 uppercase">Amount Paid to Date</p>
          <p className="text-2xl font-black text-emerald-700 mt-1">₹{fees.paidAmount.toLocaleString()}</p>
          <p className="text-xs text-emerald-600 font-semibold mt-1">✓ 2 verified installments</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <p className="text-xs font-bold text-rose-500 uppercase">Remaining Pending Dues</p>
          <p className="text-2xl font-black text-rose-600 mt-1">₹{fees.pendingAmount.toLocaleString()}</p>
          <p className="text-xs text-rose-500 font-semibold mt-1">Due by {fees.paymentDeadline}</p>
        </div>

        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 text-white p-5 rounded-2xl shadow-sm flex flex-col justify-between">
          <div>
            <p className="text-xs font-bold text-indigo-100 uppercase">Clear Pending Balance</p>
            <p className="text-xs text-indigo-100/90 mt-1">Simulate instant fee clearance & download formal receipt</p>
          </div>
          <button
            onClick={() => {
              setPaymentAmount(fees.pendingAmount);
              setPaymentModalOpen(true);
            }}
            disabled={fees.pendingAmount <= 0}
            className="w-full mt-3 py-2 bg-white text-indigo-700 font-bold text-xs rounded-xl transition hover:bg-indigo-50 disabled:opacity-50"
          >
            {fees.pendingAmount > 0 ? `Pay ₹${fees.pendingAmount.toLocaleString()}` : "Dues Cleared ✓"}
          </button>
        </div>
      </div>

      {/* INTERACTIVE COMPARISON: EARLY DEPOSIT & MULTI-SEMESTER PACKAGES */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 mb-2">
            <Icons.Sparkles /> Multi-Semester Fee Savings Comparison Calculator
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Advance Payment Benefit Plans & Potential Savings
          </h2>
          <p className="text-xs text-slate-500">
            Compare paying standard per-semester rates vs advance multi-term settlement to maximize educational tuition savings
          </p>
        </div>

        {/* Plan Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {fees.paymentPlans.map(plan => {
            const isSelected = selectedPlanId === plan.id;
            return (
              <div
                key={plan.id}
                onClick={() => setSelectedPlanId(plan.id)}
                className={`p-5 rounded-2xl border-2 transition cursor-pointer flex flex-col justify-between space-y-4 ${
                  isSelected
                    ? "border-indigo-600 bg-indigo-50/20 shadow-md ring-2 ring-indigo-500/20"
                    : "border-slate-200 hover:border-slate-300 bg-white"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-slate-900 text-white">
                      {plan.badge}
                    </span>
                    <span className="text-xs font-bold text-slate-500">{plan.semestersCovered} Sem</span>
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900">{plan.title}</h3>
                  <p className="text-xs text-slate-500 leading-snug">{plan.subtitle}</p>

                  <div className="pt-2 border-t border-slate-100">
                    <div className="text-xs text-slate-400 line-through">
                      Nominal: ₹{plan.totalNominalFee.toLocaleString()}
                    </div>
                    <div className="text-xl font-black text-slate-900">
                      ₹{plan.finalPayable.toLocaleString()}
                    </div>
                    {plan.discountSavings > 0 && (
                      <div className="text-xs font-bold text-emerald-600">
                        🎉 Total Savings: ₹{plan.discountSavings.toLocaleString()} ({plan.discountPercentage}% off)
                      </div>
                    )}
                  </div>

                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 space-y-1 text-xs">
                    <p className="font-bold text-slate-700">Included Perks:</p>
                    <ul className="text-[11px] text-slate-600 space-y-0.5 list-disc list-inside">
                      {plan.perks.map((perk, i) => (
                        <li key={i}>{perk}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button
                  type="button"
                  className={`w-full py-2 text-xs font-bold rounded-xl transition ${
                    isSelected ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {isSelected ? "Selected Plan ✓" : "View Comparison"}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Semester Fee Head Breakup & Payment History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fee Heads Breakdown */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-slate-900">Semester 6 Detailed Fee Schedule</h3>
          <div className="space-y-2 text-xs">
            {fees.feeBreakup.map((head, idx) => (
              <div key={idx} className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-slate-600 font-medium">{head.head}</span>
                <span className="font-bold text-slate-900 font-mono">₹{head.amount.toLocaleString()}</span>
              </div>
            ))}
            <div className="flex justify-between items-center pt-2 text-sm font-extrabold text-slate-900">
              <span>Gross Semester Fee</span>
              <span>₹{fees.totalSemesterFee.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Payment History Table & Receipt Modal Trigger */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-slate-900">Official Payment History & Receipts</h3>
          <div className="space-y-3">
            {fees.paymentHistory.map(item => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/60 hover:bg-white hover:border-slate-200 transition flex items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-slate-900">{item.id}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-slate-500 text-[11px] mt-0.5">
                    {item.date} • {item.paymentMode} • Ref: {item.transactionRef}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-black text-slate-900 font-mono">₹{item.amount.toLocaleString()}</span>
                  <button
                    onClick={() => {
                      setSelectedReceipt(item);
                      setReceiptModalOpen(true);
                    }}
                    className="p-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 transition"
                    title="View & Print Official Stamped Receipt"
                  >
                    <Icons.Printer />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Payment Simulation Modal */}
      {paymentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-slide-down">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-black text-slate-900">Simulate Fee Clearance</h3>
              <button
                onClick={() => setPaymentModalOpen(false)}
                className="p-1.5 rounded-full text-slate-400 hover:bg-slate-100"
              >
                <Icons.X />
              </button>
            </div>

            <form onSubmit={handleSimulatePayment} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Payment Amount (₹)</label>
                <input
                  type="number"
                  min="500"
                  max={fees.pendingAmount}
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-base font-bold focus:bg-white focus:outline-none"
                />
                <p className="text-[11px] text-slate-400 mt-1">Pending balance: ₹{fees.pendingAmount.toLocaleString()}</p>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Select Demo Payment Channel</label>
                <select
                  value={paymentMode}
                  onChange={(e) => setPaymentMode(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none"
                >
                  <option value="UPI (Google Pay / PhonePe)">UPI (Google Pay / PhonePe)</option>
                  <option value="Net Banking (HDFC / ICICI)">Net Banking (HDFC / ICICI)</option>
                  <option value="Debit Card (RuPay / Visa)">Debit Card (RuPay / Visa)</option>
                  <option value="Education Loan ECS Portal">Education Loan ECS Portal</option>
                </select>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-[11px] text-slate-500">
                🔒 Simulated sandbox payment flow. Generates verifiable e-receipt stamped by University Comptroller.
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setPaymentModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isProcessingPayment}
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition shadow-xs"
                >
                  {isProcessingPayment ? "Simulating Bank Gateway..." : `Confirm Payment (₹${Number(paymentAmount).toLocaleString()})`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Official Stamped Printable Receipt Modal */}
      {receiptModalOpen && selectedReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl border border-slate-200 space-y-6 animate-slide-down max-h-[90vh] overflow-y-auto printable-receipt">
            {/* College Formal Header */}
            <div className="flex items-center justify-between border-b-2 border-indigo-600 pb-4">
              <div className="space-y-0.5">
                <div className="text-lg font-black text-slate-900 uppercase tracking-tight">Apex University</div>
                <p className="text-[11px] text-slate-500">Office of the Comptroller & Finance Accounts</p>
                <p className="text-[10px] text-slate-400 font-mono">Tax Exemption / Student Fee Payment Slip</p>
              </div>
              <div className="text-right">
                <span className="px-2.5 py-1 rounded bg-emerald-100 text-emerald-800 text-xs font-black uppercase">
                  PAID ✓
                </span>
                <p className="text-xs font-mono font-bold text-slate-800 mt-1">{selectedReceipt.id}</p>
              </div>
            </div>

            {/* Student & Transaction Meta */}
            <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div>
                <p className="text-slate-400">Student Name:</p>
                <p className="font-bold text-slate-800">{student.name}</p>
              </div>
              <div>
                <p className="text-slate-400">Roll Number:</p>
                <p className="font-mono font-bold text-slate-800">{student.rollNumber}</p>
              </div>
              <div>
                <p className="text-slate-400">Course & Sem:</p>
                <p className="font-bold text-slate-800">{student.course} ({student.semester})</p>
              </div>
              <div>
                <p className="text-slate-400">Transaction Ref:</p>
                <p className="font-mono font-bold text-slate-800">{selectedReceipt.transactionRef}</p>
              </div>
            </div>

            {/* Receipt Table */}
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 uppercase font-bold text-[10px]">
                  <th className="py-2">Description</th>
                  <th className="py-2 text-right">Amount (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="py-2.5 font-medium">{selectedReceipt.semester}</td>
                  <td className="py-2.5 text-right font-mono font-bold">₹{selectedReceipt.amount.toLocaleString()}</td>
                </tr>
                <tr className="font-extrabold text-slate-900 text-sm">
                  <td className="py-2.5">Net Amount Settled</td>
                  <td className="py-2.5 text-right font-mono text-emerald-700">₹{selectedReceipt.amount.toLocaleString()}</td>
                </tr>
              </tbody>
            </table>

            {/* Stamp & Verification */}
            <div className="flex items-center justify-between text-xs pt-2">
              <div className="w-24 h-24 border-2 border-indigo-500/40 rounded-full flex items-center justify-center text-[10px] text-indigo-700 font-bold uppercase text-center p-2 transform -rotate-12">
                Apex Univ<br />Accounts<br />VERIFIED
              </div>
              <div className="text-right text-[11px] text-slate-400">
                <p>Payment Date: {selectedReceipt.date}</p>
                <p>Mode: {selectedReceipt.paymentMode}</p>
                <p className="font-semibold text-slate-600 mt-1">Authorized Electronic Receipt</p>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex justify-end gap-3 pt-3 border-t border-slate-100 no-print">
              <button
                onClick={() => setReceiptModalOpen(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition"
              >
                Close
              </button>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition flex items-center gap-1.5 shadow-xs"
              >
                <Icons.Printer /> Print / Save PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------------------------
// MODULE 9: ASSIGNMENT MANAGEMENT
// ----------------------------------------------------------------------

function AssignmentsModule({ data, setData, addToast }) {
  const [selectedFilter, setSelectedFilter] = useState("All"); // All | Pending | Submitted
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [submitModalAsg, setSubmitModalAsg] = useState(null);
  const [submissionHistoryModalAsg, setSubmissionHistoryModalAsg] = useState(null);

  // Submission Form State
  const [submittedFile, setSubmittedFile] = useState(null);
  const [submissionNotes, setSubmissionNotes] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  const subjects = ["All", "CS601", "CS602", "CS603", "CS604", "CS605"];

  const filteredAssignments = useMemo(() => {
    return data.assignments.filter(asg => {
      const matchesStatus =
        selectedFilter === "All" ||
        (selectedFilter === "Pending" && asg.status === "Pending") ||
        (selectedFilter === "Submitted" && asg.status === "Submitted");
      const matchesSub = selectedSubject === "All" || asg.subjectCode === selectedSubject;
      return matchesStatus && matchesSub;
    });
  }, [data.assignments, selectedFilter, selectedSubject]);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSubmittedFile(file);
    }
  };

  const handleSimulateSubmit = (e) => {
    e.preventDefault();
    if (!submittedFile && !confirm("No local file selected. Submit demo simulated zip archive?")) {
      return;
    }

    setIsUploading(true);
    setUploadProgress(20);

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 25;
      });
    }, 200);

    setTimeout(() => {
      const fileName = submittedFile ? submittedFile.name : `${submitModalAsg.subjectCode}_Assignment_Solution.zip`;
      const fileSize = submittedFile ? `${(submittedFile.size / 1024).toFixed(1)} KB` : "1.8 MB";

      const updated = data.assignments.map(asg => {
        if (asg.id === submitModalAsg.id) {
          return {
            ...asg,
            status: "Submitted",
            submission: {
              fileName,
              fileSize,
              submittedAt: new Date().toISOString(),
              notes: submissionNotes || "Submitted on time via Student Portal."
            }
          };
        }
        return asg;
      });

      setData(prev => ({ ...prev, assignments: updated }));
      setIsUploading(false);
      setUploadProgress(0);
      setSubmitModalAsg(null);
      setSubmittedFile(null);
      setSubmissionNotes("");
      addToast(`Assignment "${submitModalAsg.title}" submitted successfully!`);
    }, 1200);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
            <Icons.ClipboardCheck /> Assignment Management & Submission
          </h1>
          <p className="text-sm text-slate-500">Track deadlines, upload project solutions, and review faculty feedback</p>
        </div>

        {/* Status filter */}
        <div className="inline-flex p-1 bg-slate-200/80 rounded-xl">
          {["All", "Pending", "Submitted"].map(tab => (
            <button
              key={tab}
              onClick={() => setSelectedFilter(tab)}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition ${
                selectedFilter === tab ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Subject Filter Pills */}
      <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap gap-1.5">
        {subjects.map(s => (
          <button
            key={s}
            onClick={() => setSelectedSubject(s)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              selectedSubject === s
                ? "bg-indigo-600 text-white shadow-xs"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Assignments Cards Grid */}
      <div className="space-y-4">
        {filteredAssignments.map(asg => {
          const isPending = asg.status === "Pending";
          const deadlineDate = new Date(asg.deadline);
          const isPast = deadlineDate < new Date();

          return (
            <div
              key={asg.id}
              className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition flex flex-col md:flex-row md:items-start justify-between gap-5"
            >
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-indigo-50 text-indigo-700">
                    {asg.subjectCode} - {asg.subjectName}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                    isPending ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"
                  }`}>
                    {asg.status}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">
                    Faculty: {asg.faculty}
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-slate-900">{asg.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{asg.instructions}</p>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-2">
                  <span>⏱ <b>Deadline:</b> {deadlineDate.toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</span>
                  <span>🏆 <b>Max Score:</b> {asg.maxMarks} marks ({asg.weightage})</span>
                  {asg.score !== undefined && (
                    <span className="font-bold text-indigo-600">Graded: {asg.score}/{asg.maxMarks}</span>
                  )}
                </div>

                {asg.feedback && (
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs text-slate-700">
                    💬 <b>Faculty Evaluation:</b> "{asg.feedback}"
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex md:flex-col items-center md:items-end justify-between gap-2 border-t md:border-t-0 pt-3 md:pt-0 border-slate-100">
                {isPending ? (
                  <button
                    onClick={() => setSubmitModalAsg(asg)}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition shadow-xs shadow-indigo-200"
                  >
                    Submit Assignment
                  </button>
                ) : (
                  <button
                    onClick={() => setSubmissionHistoryModalAsg(asg)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition"
                  >
                    View Submission
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Assignment Submit Modal */}
      {submitModalAsg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl border border-slate-200 space-y-4 animate-slide-down">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-black text-slate-900">Submit Coursework Solution</h3>
                <p className="text-xs text-slate-500">{submitModalAsg.subjectCode}: {submitModalAsg.title}</p>
              </div>
              <button
                onClick={() => setSubmitModalAsg(null)}
                className="p-1.5 rounded-full text-slate-400 hover:bg-slate-100"
              >
                <Icons.X />
              </button>
            </div>

            <form onSubmit={handleSimulateSubmit} className="space-y-4 text-xs">
              {/* File Dropzone */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Select File (.zip, .pdf, .py, .docx) *</label>
                <div className="p-6 border-2 border-dashed border-indigo-200 hover:border-indigo-400 rounded-2xl bg-indigo-50/20 text-center space-y-2 cursor-pointer transition">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto">
                    <Icons.Upload />
                  </div>
                  <div>
                    <input
                      type="file"
                      id="asg-file-input"
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                    <label htmlFor="asg-file-input" className="cursor-pointer text-indigo-600 font-bold hover:underline">
                      Click to choose local file
                    </label>
                    <p className="text-slate-400 text-[11px] mt-0.5">Max size 25MB. PDF or ZIP archive preferred.</p>
                  </div>
                </div>

                {submittedFile && (
                  <div className="mt-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <span className="font-bold text-slate-800">{submittedFile.name}</span>
                    <span className="text-slate-400 font-mono">{(submittedFile.size / 1024).toFixed(1)} KB</span>
                  </div>
                )}
              </div>

              {/* Submission Notes */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Comments / Run Instructions for Faculty</label>
                <textarea
                  rows="3"
                  placeholder="e.g. Code executed with Python 3.12, unit tests all passed..."
                  value={submissionNotes}
                  onChange={(e) => setSubmissionNotes(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none"
                />
              </div>

              {/* Progress bar simulation */}
              {isUploading && (
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] text-slate-500 font-medium">
                    <span>Uploading submission...</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div className="bg-indigo-600 h-2 rounded-full transition-all duration-200" style={{ width: `${uploadProgress}%` }} />
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSubmitModalAsg(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUploading}
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition shadow-xs"
                >
                  {isUploading ? "Uploading..." : "Confirm & Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Submission History Viewer Modal */}
      {submissionHistoryModalAsg && submissionHistoryModalAsg.submission && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-slide-down">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-black text-slate-900">Submission Details</h3>
                <p className="text-xs text-slate-500">{submissionHistoryModalAsg.title}</p>
              </div>
              <button
                onClick={() => setSubmissionHistoryModalAsg(null)}
                className="p-1.5 rounded-full text-slate-400 hover:bg-slate-100"
              >
                <Icons.X />
              </button>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">File Name:</span>
                <span className="font-mono font-bold text-slate-800">{submissionHistoryModalAsg.submission.fileName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">File Size:</span>
                <span className="font-mono text-slate-800">{submissionHistoryModalAsg.submission.fileSize}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Submitted At:</span>
                <span className="font-bold text-slate-800">
                  {new Date(submissionHistoryModalAsg.submission.submittedAt).toLocaleString()}
                </span>
              </div>
              <div className="pt-2 border-t border-slate-200">
                <span className="text-slate-400 block mb-1">Student Notes:</span>
                <p className="text-slate-700 italic">"{submissionHistoryModalAsg.submission.notes}"</p>
              </div>
            </div>

            <button
              onClick={() => setSubmissionHistoryModalAsg(null)}
              className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------------------------
// MODULE 10: MARKS AND ACADEMIC PERFORMANCE
// ----------------------------------------------------------------------

function MarksPerformanceModule({ data, setData, student, addToast }) {
  const { marks, settings } = data;
  const [transcriptModalOpen, setTranscriptModalOpen] = useState(false);
  const [targetCgpaGoal, setTargetCgpaGoal] = useState(9.0);

  // Dynamic calculation for What-If CGPA simulator:
  // Aarav has completed Sem 1 to Sem 6 (Total credits: 134, CGPA: 8.74).
  // Total degree credits: 160. Remaining credits in Sem 7 & 8: 26 credits.
  // Formula: (Current_CGPA * 134 + Target_Future_SGPA * 26) / 160 >= Target_CGPA
  // Target_Future_SGPA >= (Target_CGPA * 160 - Current_CGPA * 134) / 26
  const requiredFutureSgpa = useMemo(() => {
    const currentPoints = marks.cgpa * 134;
    const requiredTotalPoints = targetCgpaGoal * 160;
    const needed = (requiredTotalPoints - currentPoints) / 26;
    return Math.max(0, Math.min(10, Math.round(needed * 100) / 100));
  }, [marks.cgpa, targetCgpaGoal]);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
            <Icons.Award /> Academic Performance & Marks Analytics
          </h1>
          <p className="text-sm text-slate-500">Subject-wise internal assessments, grading distribution, and semester CGPA progression</p>
        </div>

        <button
          onClick={() => setTranscriptModalOpen(true)}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition flex items-center gap-2 shadow-xs shadow-indigo-200"
        >
          <Icons.Printer /> Unofficial Transcript Preview
        </button>
      </div>

      {/* Primary Academic Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <p className="text-xs font-bold text-slate-400 uppercase">Current SGPA (Sem 6)</p>
          <p className="text-2xl font-black text-indigo-600 mt-1">{marks.sgpa} <span className="text-xs text-slate-400 font-normal">/ 10.0</span></p>
          <p className="text-xs text-emerald-600 font-semibold mt-1">Outstanding Grade</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <p className="text-xs font-bold text-slate-400 uppercase">Cumulative CGPA</p>
          <p className="text-2xl font-black text-slate-900 mt-1">{marks.cgpa} <span className="text-xs text-slate-400 font-normal">/ 10.0</span></p>
          <p className="text-xs text-slate-500 mt-1">Rank #{marks.rankInClass} of {marks.classSize} students</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <p className="text-xs font-bold text-slate-400 uppercase">Earned Credits</p>
          <p className="text-2xl font-black text-slate-900 mt-1">134 <span className="text-xs text-slate-400 font-normal">/ 160</span></p>
          <p className="text-xs text-slate-500 mt-1">83.7% of degree completed</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <p className="text-xs font-bold text-slate-400 uppercase">Academic Standing</p>
          <p className="text-base font-black text-emerald-700 mt-1">First Class with Distinction</p>
          <p className="text-xs text-slate-500 mt-1">Zero backlogs</p>
        </div>
      </div>

      {/* Subject-Wise Marks Breakdown Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">Semester 6 Subject Marks & Grade Sheet</h3>
            <p className="text-xs text-slate-500">Internal Assessments (IA1 & IA2), Assignment Scores, and End-Semester Marks</p>
          </div>
          <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
            Total Credits: {marks.subjects.reduce((a, b) => a + b.credits, 0)}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 uppercase font-bold text-[11px]">
                <th className="py-3 px-4">Subject</th>
                <th className="py-3 px-2 text-center">Credits</th>
                <th className="py-3 px-2 text-center">IA 1 (20)</th>
                <th className="py-3 px-2 text-center">IA 2 (20)</th>
                <th className="py-3 px-2 text-center">Assignment (10)</th>
                <th className="py-3 px-2 text-center">End-Sem (50)</th>
                <th className="py-3 px-3 text-center">Total (100)</th>
                <th className="py-3 px-3 text-center">Grade</th>
                <th className="py-3 px-3 text-center">Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {marks.subjects.map(sub => (
                <tr key={sub.code} className="hover:bg-slate-50/70 transition">
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-900">{sub.name}</div>
                    <div className="text-[11px] text-slate-400 font-mono">{sub.code}</div>
                  </td>
                  <td className="py-3.5 px-2 text-center font-bold text-slate-700">{sub.credits}</td>
                  <td className="py-3.5 px-2 text-center font-mono">{sub.ia1}</td>
                  <td className="py-3.5 px-2 text-center font-mono">{sub.ia2}</td>
                  <td className="py-3.5 px-2 text-center font-mono">{sub.assignment}</td>
                  <td className="py-3.5 px-2 text-center font-mono">{sub.endSem}</td>
                  <td className="py-3.5 px-3 text-center font-mono font-black text-slate-900 text-sm">
                    {sub.totalMarks}
                  </td>
                  <td className="py-3.5 px-3 text-center">
                    <span className={`px-2 py-0.5 rounded text-xs font-black ${
                      sub.grade === "O" ? "bg-purple-100 text-purple-800" :
                      sub.grade === "A+" ? "bg-indigo-100 text-indigo-800" :
                      "bg-blue-100 text-blue-800"
                    }`}>
                      {sub.grade}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-center font-bold font-mono text-slate-700">
                    {sub.gradePoint}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Visual Progression Chart & Target What-If Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Semester-wise SGPA Progression Bar Chart */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900">Historical SGPA Progression</h3>
            <span className="text-xs text-slate-400">Sem 1 to Sem 6</span>
          </div>

          <div className="h-48 flex items-end justify-between gap-3 pt-6 pb-2 px-2 border-b border-slate-100">
            {marks.semesterHistory.map((item, idx) => {
              const heightPercent = ((item.sgpa - 7.0) / 3.0) * 100; // normalize between 7.0 and 10.0
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                  <span className="text-[11px] font-mono font-bold text-slate-700 opacity-80 group-hover:opacity-100">
                    {item.sgpa}
                  </span>
                  <div className="w-full bg-slate-100 rounded-t-lg h-36 flex items-end overflow-hidden">
                    <div
                      className={`w-full rounded-t-lg transition-all duration-500 ${
                        idx === marks.semesterHistory.length - 1
                          ? "bg-indigo-600 shadow-sm"
                          : "bg-indigo-300 group-hover:bg-indigo-400"
                      }`}
                      style={{ height: `${heightPercent}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 truncate max-w-[45px]">
                    {item.semester.split(" ")[0]}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
            <span>Minimum SGPA: 8.20 (Sem 1)</span>
            <span>Peak SGPA: 9.00 (Current)</span>
          </div>
        </div>

        {/* What-If Target CGPA Predictor */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-1.5">
                <Icons.Sparkles /> Target CGPA Graduation Predictor
              </h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Predict the required SGPA across remaining final-year semesters (Sem 7 & 8) to reach your dream graduation honors.
            </p>

            <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-700">Target Degree CGPA:</span>
                <span className="font-mono text-base font-black text-indigo-600">{targetCgpaGoal.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="8.5"
                max="9.5"
                step="0.05"
                value={targetCgpaGoal}
                onChange={(e) => setTargetCgpaGoal(parseFloat(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>8.50</span>
                <span>9.00 (Honors)</span>
                <span>9.50 (Gold Medal)</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-900 space-y-1">
            <p className="font-bold">Required Final-Year Benchmark:</p>
            <p className="text-sm font-extrabold text-indigo-700">
              You must maintain an average SGPA of ≥ <b>{requiredFutureSgpa}</b> in Sem 7 & Sem 8.
            </p>
            <p className="text-[11px] text-indigo-800/80 mt-1">
              {requiredFutureSgpa <= 9.0 ? "Highly achievable based on your current 9.00 run rate!" : "Requires top-tier internal and exam scores."}
            </p>
          </div>
        </div>
      </div>

      {/* Unofficial Academic Transcript Modal */}
      {transcriptModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-2xl border border-slate-200 space-y-6 animate-slide-down max-h-[90vh] overflow-y-auto printable-receipt">
            <div className="flex items-center justify-between border-b-2 border-slate-900 pb-4">
              <div>
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Apex Institute of Technology</h2>
                <p className="text-xs text-slate-500">Autonomous Institute Affiliated with State Technological University</p>
                <p className="text-[11px] font-mono text-slate-400">Office of the Registrar • Provisional Cumulative Grade Card</p>
              </div>
              <div className="text-right">
                <span className="px-3 py-1 rounded bg-slate-900 text-white font-mono text-xs font-bold">
                  UNOFFICIAL TRANSCRIPT
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div>
                <p className="text-slate-400">Student Name: <b>{student.name}</b></p>
                <p className="text-slate-400">Roll Number: <b className="font-mono">{student.rollNumber}</b></p>
              </div>
              <div>
                <p className="text-slate-400">Program: <b>{student.course}</b></p>
                <p className="text-slate-400">Current Semester: <b>{student.semester}</b></p>
              </div>
            </div>

            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-300 text-slate-500 uppercase font-bold text-[10px]">
                  <th className="py-2">Course Code & Title</th>
                  <th className="py-2 text-center">Credits</th>
                  <th className="py-2 text-center">Total Marks</th>
                  <th className="py-2 text-center">Letter Grade</th>
                  <th className="py-2 text-right">Grade Point</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {marks.subjects.map(s => (
                  <tr key={s.code}>
                    <td className="py-2 font-semibold">{s.code} - {s.name}</td>
                    <td className="py-2 text-center">{s.credits}</td>
                    <td className="py-2 text-center font-mono">{s.totalMarks}</td>
                    <td className="py-2 text-center font-bold">{s.grade}</td>
                    <td className="py-2 text-right font-mono font-bold">{s.gradePoint}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex justify-between items-center text-xs font-bold pt-2 border-t border-slate-200">
              <span>Semester 6 SGPA: <b className="text-indigo-600 text-sm">{marks.sgpa}</b></span>
              <span>Cumulative CGPA: <b className="text-slate-900 text-sm">{marks.cgpa}</b></span>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 no-print">
              <button
                onClick={() => setTranscriptModalOpen(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition"
              >
                Close
              </button>
              <button
                onClick={() => window.print()}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition flex items-center gap-1.5 shadow-xs"
              >
                <Icons.Printer /> Print / Download PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------------------------
// GLOBAL OVERLAYS: NOTIFICATIONS DRAWER, SEARCH MODAL, SETTINGS MODAL
// ----------------------------------------------------------------------

function NotificationDrawer({ notifications, onClose, onMarkAllRead, onClearNotification, setActiveModule }) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs animate-fade-in">
      <div className="w-full max-w-sm bg-white h-full shadow-2xl border-l border-slate-200 p-5 flex flex-col justify-between animate-slide-down">
        <div>
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-extrabold text-slate-900">Notifications</h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-700">
                {notifications.filter(n => !n.read).length} new
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-full text-slate-400 hover:bg-slate-100"
            >
              <Icons.X />
            </button>
          </div>

          <div className="flex justify-between text-xs pb-3">
            <button
              onClick={onMarkAllRead}
              className="font-bold text-indigo-600 hover:text-indigo-800"
            >
              Mark all as read
            </button>
          </div>

          <div className="space-y-2.5 overflow-y-auto max-h-[calc(100vh-180px)]">
            {notifications.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-10">No active notifications</p>
            ) : (
              notifications.map(n => (
                <div
                  key={n.id}
                  className={`p-3 rounded-xl border text-xs transition space-y-1 relative group ${
                    n.read ? "bg-white border-slate-100" : "bg-indigo-50/40 border-indigo-200"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">{n.title}</span>
                    <span className="text-[10px] text-slate-400">{n.time}</span>
                  </div>
                  <p className="text-slate-600 text-[11px] leading-relaxed">{n.message}</p>

                  <div className="flex justify-between items-center pt-1 text-[11px]">
                    <button
                      onClick={() => {
                        if (n.type === "fee") setActiveModule("fees");
                        else if (n.type === "assignment") setActiveModule("assignments");
                        else if (n.type === "event") setActiveModule("events");
                        else if (n.type === "attendance") setActiveModule("attendance");
                      }}
                      className="font-bold text-indigo-600 hover:underline"
                    >
                      View →
                    </button>
                    <button
                      onClick={() => onClearNotification(n.id)}
                      className="text-slate-400 hover:text-rose-600 opacity-0 group-hover:opacity-100 transition"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition"
        >
          Close Drawer
        </button>
      </div>
    </div>
  );
}

function GlobalSearchModal({ data, onClose, onNavigate }) {
  const [query, setQuery] = useState("");

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();

    const results = [];

    // Search notices
    data.announcements.forEach(a => {
      if (a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q)) {
        results.push({ type: "Notice", title: a.title, module: "announcements", subtitle: a.category });
      }
    });

    // Search events
    data.events.forEach(e => {
      if (e.title.toLowerCase().includes(q) || e.venue.toLowerCase().includes(q)) {
        results.push({ type: "Event", title: e.title, module: "events", subtitle: `${e.date} • ${e.venue}` });
      }
    });

    // Search clubs
    data.clubs.forEach(c => {
      if (c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)) {
        results.push({ type: "Club", title: c.name, module: "community", subtitle: c.category });
      }
    });

    // Search assignments
    data.assignments.forEach(asg => {
      if (asg.title.toLowerCase().includes(q) || asg.subjectCode.toLowerCase().includes(q)) {
        results.push({ type: "Assignment", title: asg.title, module: "assignments", subtitle: `${asg.subjectCode} • Due ${asg.deadline.split('T')[0]}` });
      }
    });

    return results.slice(0, 8);
  }, [data, query]);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden animate-slide-down">
        <div className="p-4 border-b border-slate-100 flex items-center gap-3">
          <span className="text-slate-400"><Icons.Search /></span>
          <input
            type="text"
            autoFocus
            placeholder="Type to search announcements, assignments, events, clubs..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full text-sm font-medium bg-transparent focus:outline-none text-slate-800 placeholder-slate-400"
          />
          <button onClick={onClose} className="p-1 rounded-full text-slate-400 hover:bg-slate-100">
            <Icons.X />
          </button>
        </div>

        <div className="p-3 max-h-80 overflow-y-auto">
          {query.trim() === "" ? (
            <div className="py-6 text-center text-xs text-slate-400">
              Type keywords like "exam", "hackathon", "crypto", "attendance"...
            </div>
          ) : searchResults.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-400">
              No matching records found for "{query}"
            </div>
          ) : (
            <div className="space-y-1">
              {searchResults.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => onNavigate(item.module)}
                  className="p-3 rounded-xl hover:bg-indigo-50/70 transition cursor-pointer flex items-center justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700">
                        {item.type}
                      </span>
                      <span className="text-xs font-bold text-slate-800">{item.title}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">{item.subtitle}</p>
                  </div>
                  <span className="text-xs font-bold text-indigo-600">Jump →</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function AdminNoticeModal({ onClose, onPublish }) {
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

function SettingsModal({ settings, student, onSaveSettings, onResetData, onClose }) {
  const [minAtt, setMinAtt] = useState(settings.minAttendancePercent || 75);
  const [studentName, setStudentName] = useState(student.name);
  const [rollNum, setRollNum] = useState(student.rollNumber);
  const [courseName, setCourseName] = useState(student.course);
  const [semesterName, setSemesterName] = useState(student.semester);

  const handleSave = (e) => {
    e.preventDefault();
    onSaveSettings(
      { minAttendancePercent: Number(minAtt) },
      { name: studentName, rollNumber: rollNum, course: courseName, semester: semesterName }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-slide-down">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="text-indigo-600"><Icons.Settings /></span>
            <h3 className="text-base font-black text-slate-900">Portal & Student Configurator</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-full text-slate-400 hover:bg-slate-100">
            <Icons.X />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Student Profile Name</label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Roll Number</label>
              <input
                type="text"
                value={rollNum}
                onChange={(e) => setRollNum(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Semester</label>
              <input
                type="text"
                value={semesterName}
                onChange={(e) => setSemesterName(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Configurable Attendance Threshold Demo Slider */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-bold text-slate-700">Minimum Required Attendance Criterion:</span>
              <span className="font-mono text-sm font-black text-indigo-600">{minAtt}%</span>
            </div>
            <input
              type="range"
              min="65"
              max="85"
              step="5"
              value={minAtt}
              onChange={(e) => setMinAtt(e.target.value)}
              className="w-full accent-indigo-600 cursor-pointer"
            />
            <p className="text-[11px] text-slate-500">
              Used across the Attendance module to calculate warning alerts and recovery class targets.
            </p>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onResetData}
              className="px-3 py-2 text-rose-600 hover:bg-rose-50 rounded-xl font-bold transition"
            >
              Reset Demo Data
            </button>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition"
              >
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

// Render the application into #root container
const rootElement = document.getElementById("root");
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<SmartCampusApp />);
}
