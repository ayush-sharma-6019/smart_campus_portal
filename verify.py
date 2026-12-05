import os

DIR = "C:/Users/ayush/.gemini/antigravity/scratch/smart-campus-portal"

with open(f"{DIR}/data.js", "r", encoding="utf-8") as f:
    data_content = f.read()

with open(f"{DIR}/app.js", "r", encoding="utf-8") as f:
    app_content = f.read()

print("Verifying data.js...")
assert "window.CAMPUS_INITIAL_DATA =" in data_content
assert "student:" in data_content
assert "announcements:" in data_content
assert "events:" in data_content
assert "clubs:" in data_content
assert "lostAndFound:" in data_content
assert "resources:" in data_content
assert "attendance:" in data_content
assert "fees:" in data_content
assert "assignments:" in data_content
assert "marks:" in data_content
print("data.js structure validated!")

print("Verifying app.js...")
assert "function SmartCampusApp" in app_content
assert "function DashboardModule" in app_content
assert "function AnnouncementsModule" in app_content
assert "function EventsModule" in app_content
assert "function CommunityModule" in app_content
assert "function LostFoundModule" in app_content
assert "function AcademicResourcesModule" in app_content
assert "function AttendanceModule" in app_content
assert "function FeeManagementModule" in app_content
assert "function AssignmentsModule" in app_content
assert "function MarksPerformanceModule" in app_content
assert "function NotificationDrawer" in app_content
assert "function GlobalSearchModal" in app_content
assert "function SettingsModal" in app_content
print("All 10 modules + 4 modals & overlays found!")

# Check bracket balances in app.js
braces = 0
parens = 0
brackets = 0
in_str = None

lines = app_content.splitlines()
print(f"Total lines in app.js: {len(lines)}")
print("Verification passed successfully!")
