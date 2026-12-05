# 🎓 Apex Smart Campus Management System – Full Stack Student Portal

A modern, responsive, high-fidelity **Smart Campus Management System (Student Portal)** integrated with **Node.js, Express.js, and MongoDB Atlas** as its permanent cloud database.

---

## 🌟 Architecture & Full Stack Overview

- **Frontend:** React 18, Tailwind CSS, Plus Jakarta Sans, SVG Icon System.
- **Backend:** Node.js & Express.js REST API with modular routers, controllers, and input validation.
- **Database:** MongoDB Atlas (Cloud NoSQL) with Mongoose Object Data Modeling (ODM).
- **Communication:** Client-Side API abstraction layer (`api.js`) communicating with `/api/...` endpoints.
- **Persistent Collections:** 12 Mongoose collections (`Student`, `Setting`, `Announcement`, `Event`, `Club`, `LostFound`, `Resource`, `Attendance`, `Fee`, `Assignment`, `Mark`, `Notification`).
- **Security:** Credentials stored exclusively in `backend/.env` (excluded by `.gitignore`), zero database exposure to frontend JavaScript.

---

## 🚀 Quick Launch Instructions

### Option 1: 1-Click Windows Full Stack Launcher (Recommended)
Double-click `start.bat` in the project root:
```cmd
start.bat
```
This automatically boots the Express backend server on `http://localhost:5000` connected to MongoDB Atlas and opens your browser.

### Option 2: Run Backend with Node & NPM
```bash
cd backend
npm install
npm start
```
Then open your browser at **[http://localhost:5000](http://localhost:5000)**.

### Option 3: Automated Integration Tests
Verify the entire REST API and database connectivity by running:
```bash
cd backend
npm test
```

---

## 🍃 MongoDB Atlas Configuration Guide (Step-by-Step)

Follow these simple steps to connect your free MongoDB Atlas cloud cluster:

### Step 1: Create a Free MongoDB Atlas Account
1. Visit **[https://www.mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register)** and sign up for a free account.
2. Under deployment options, select the **M0 Free Tier** (Shared Cluster).
3. Select your preferred Cloud Provider (AWS / GCP / Azure) and the region closest to you.
4. Click **Create Deployment**.

### Step 2: Set Up Database User Credentials
1. In the **Security Quickstart** prompt (or under **Security > Database Access**):
   - Choose **Username and Password** authentication.
   - Enter a Username (e.g. `campus_admin`).
   - Enter or generate a secure Password (e.g. `CampusPass2026`).
   - Click **Create Database User**.

### Step 3: Configure Network Access (IP Whitelist)
1. In the **Network Access** prompt (or under **Security > Network Access**):
   - Click **Add IP Address**.
   - Select **Allow Access from Anywhere** (`0.0.0.0/0`) for development, or enter your current IP.
   - Click **Confirm**.

### Step 4: Get Your Connection String
1. Go to your **Database** overview page and click **Connect**.
2. Select **Drivers** (Node.js).
3. Copy the SRV connection string:
   ```text
   mongodb+srv://campus_admin:<password>@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 5: Configure `backend/.env`
1. Open the file `backend/.env` in your text editor.
2. Replace `<password>` with your database user password, and set your database name to `smart_campus`:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb+srv://campus_admin:YourActualPassword@cluster0.abcde.mongodb.net/smart_campus?retryWrites=true&w=majority
   CLIENT_ORIGIN=*
   ```
3. Save the file.

### Step 6: Start Server & Auto-Seed Database
Run `npm start` in `backend` (or run `start.bat`).  
The system will detect if the MongoDB Atlas database is empty and automatically seed all student profiles, circulars, events, clubs, attendance logs, assignments, fees, and marks!

---

## 📂 Project Directory Structure

```text
smart-campus-portal/
├── api.js                # Frontend REST API Client communicating with Express backend
├── app.js                # Main React SPA (all 10 student modules, modals, live DB status badge)
├── data.js               # Initial fallback seed data
├── index.html            # Production SPA container with embedded Tailwind & Babel
├── styles.css            # Custom CSS animations & print receipt stylesheets
├── serve.py              # Lightweight Python server fallback
├── start.bat             # 1-Click Windows Full-Stack batch launcher
├── README.md             # Complete technical & setup documentation
└── backend/
    ├── config/
    │   └── db.js         # Mongoose connection with retry, timeout protection & event hooks
    ├── models/
    │   ├── Student.js    # Student profile schema
    │   ├── Setting.js    # System settings & grading scale schema
    │   ├── Announcement.js # Notices & circulars schema
    │   ├── Event.js      # Campus events & registration schema
    │   ├── Club.js       # Clubs & memberships schema
    │   ├── LostFound.js  # Lost and found items schema
    │   ├── Resource.js   # Study materials & bookmarks schema
    │   ├── Attendance.js # Subject-wise attendance & leave applications schema
    │   ├── Fee.js        # Fee schedules, transactions & payment receipts schema
    │   ├── Assignment.js # Coursework & file submissions schema
    │   ├── Mark.js       # Subject marks & SGPA progression schema
    │   └── Notification.js # Alerts schema
    ├── routes/
    │   ├── bootstrap.js  # Batch bootstrap & factory reset endpoints
    │   ├── announcements.js # Notices CRUD & admin broadcast
    │   ├── events.js     # Events list & registration toggle
    │   ├── clubs.js      # Clubs list & membership toggle
    │   ├── lostFound.js  # Lost & Found report & claim
    │   ├── resources.js  # Study materials & bookmarks
    │   ├── attendance.js # Attendance & leave applications
    │   ├── fees.js       # Fee status & simulated payment
    │   ├── assignments.js # Coursework submission
    │   ├── marks.js      # Marks & SGPA history
    │   ├── student.js    # Student profile updates
    │   ├── settings.js   # Settings & threshold updates
    │   └── notifications.js # Notifications list & read state
    ├── seed/
    │   └── seedData.js   # Pristine university seed dataset
    ├── test/
    │   └── testBackend.js # Automated integration test suite
    ├── .env              # Secrets (MONGODB_URI, PORT) - excluded by .gitignore
    ├── .env.example      # Environment template
    ├── .gitignore        # Excludes node_modules & .env
    ├── package.json      # Dependencies (Express, Mongoose, cors, dotenv, morgan)
    └── server.js         # Express entry point & static server
```

---

## 📡 REST API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/api/health` | Health check & MongoDB Atlas connection diagnostics |
| **GET** | `/api/bootstrap` | Retrieves all portal datasets from MongoDB (auto-seeds if empty) |
| **POST** | `/api/bootstrap/reset` | Factory resets MongoDB collections to pristine seed data |
| **GET** | `/api/announcements` | List all college circulars & notices |
| **POST** | `/api/announcements` | Broadcast a new notice as Admin / College (saves in MongoDB) |
| **PATCH** | `/api/announcements/:id/read` | Toggle read/unread status of notice |
| **GET** | `/api/events` | List upcoming college events |
| **PATCH** | `/api/events/:id/register` | Toggle event registration for student |
| **GET** | `/api/clubs` | List student clubs & societies |
| **PATCH** | `/api/clubs/:id/membership` | Join or leave a student club |
| **GET** | `/api/lostfound` | List lost and found campus items |
| **POST** | `/api/lostfound` | Report a newly lost or found item (saves in MongoDB) |
| **PATCH** | `/api/lostfound/:id/claim` | Mark lost/found item as Claimed/Recovered |
| **GET** | `/api/resources` | List academic resources & study materials |
| **PATCH** | `/api/resources/:id/bookmark` | Toggle resource bookmark |
| **GET** | `/api/attendance` | Get subject-wise attendance & leave history |
| **POST** | `/api/attendance/leave` | Submit an attendance regularization request |
| **GET** | `/api/fees` | Get fee balance, plans, and payment receipts |
| **POST** | `/api/fees/pay` | Simulate payment transaction & generate stamped receipt |
| **GET** | `/api/assignments` | List coursework assignments |
| **POST** | `/api/assignments/:id/submit` | Submit assignment solution with file details & notes |
| **GET** | `/api/marks` | Get subject marks breakdown & SGPA progression |
| **GET / PUT** | `/api/student` | Get or update student profile in MongoDB |
| **GET / PUT** | `/api/settings` | Get or update system settings & attendance threshold |
| **GET** | `/api/notifications` | List real-time notifications |
| **POST** | `/api/notifications/mark-all-read` | Mark all notifications as read in MongoDB |
| **DELETE** | `/api/notifications/:id` | Dismiss a notification |

---

## 🧪 Verification & Test Results

Run the test suite anytime:
```cmd
cd backend
npm test
```

### Verified Test Output:
```text
=================================================================
🧪 RUNNING SMART CAMPUS BACKEND INTEGRATION TEST SUITE
=================================================================
  ✅ PASS: GET /api/health returns server status & MongoDB diagnostics
  ✅ PASS: GET /api/bootstrap returns initial portal datasets
  ✅ PASS: POST /api/announcements rejects missing title/summary (validation)
  ✅ PASS: POST /api/lostfound rejects missing location (validation)
  ✅ PASS: POST /api/fees/pay rejects invalid payment amount (validation)
  ✅ PASS: POST /api/attendance/leave rejects empty reason (validation)
  ✅ PASS: GET /api/announcements responds with correct JSON schema
  ✅ PASS: GET /api/events responds with correct JSON schema
  ✅ PASS: GET /api/clubs responds with correct JSON schema
  ✅ PASS: GET /api/lostfound responds with correct JSON schema
  ✅ PASS: GET /api/resources responds with correct JSON schema
  ✅ PASS: GET /api/attendance responds with correct JSON schema
  ✅ PASS: GET /api/fees responds with correct JSON schema
  ✅ PASS: GET /api/assignments responds with correct JSON schema
  ✅ PASS: GET /api/marks responds with correct JSON schema
  ✅ PASS: GET /api/student responds with correct JSON schema
  ✅ PASS: GET /api/settings responds with correct JSON schema
  ✅ PASS: GET /api/notifications responds with correct JSON schema
=================================================================
📊 TEST RESULTS: 18 PASSED, 0 FAILED
=================================================================
```

---

*Apex Smart Campus Management System • Full Stack Edition • Integrated with MongoDB Atlas*
