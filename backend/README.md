# Twilio WhatsApp Notification Setup

## 1️⃣ Add your real credentials
Create a **`.env`** file in `backend/` (it is already ignored via `.gitignore`).  Copy the placeholders from `.env.example` and fill them in:
```dotenv
MONGODB_URI=mongodb://localhost:27017/smart_campus   # or your Atlas URI

TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886   # sandbox number provided by Twilio
TWILIO_WHATSAPP_TO=whatsapp:+YOUR_NUMBER      # your personal WhatsApp number

# (optional) thresholds – you can change them if needed
ATTENDANCE_THRESHOLD=75
ASSIGNMENT_DEADLINE_DAYS=3
```
Never commit this file.

## 2️⃣ Install backend dependencies (once)
```bash
cd backend
npm install   # installs express, mongoose, twilio, node-cron, etc.
```
If you need a portable Node binary, place it in `../nodejs` and add it to your PATH.

## 3️⃣ Start the server
```bash
npm start   # runs node server.js
```
The server will connect to MongoDB using `MONGODB_URI` and expose the health endpoint at `http://localhost:5000/api/health`.

## 4️⃣ Test the WhatsApp notice manually
```bash
curl -X POST http://localhost:5000/api/notifications/run
```
You should receive a WhatsApp message on the number you set in `TWILIO_WHATSAPP_TO`.

## 5️⃣ Enable the daily automatic job
The backend registers a daily cron (08:00) that calls the same endpoint.  It is created via Antigravity’s `schedule` tool, so you only need to run it once:
```bash
# schedule a daily run at 08:00 (server local time)
schedule --cron "0 8 * * *" --prompt "Run daily WhatsApp notice" --command "curl -X POST http://localhost:5000/api/notifications/run"
```
The system will invoke the command every day and notify you if it is still running.

## 6️⃣ Verify everything works
- Open `http://localhost:5000/api/health` – `database.connected` should be `true`.
- Check the console for `✅ Notice job completed – messages sent` after the manual test or after 08:00.
- Ensure no secret values appear in logs or API responses.

## 7️⃣ Security checklist (already applied)
- `.env.example` holds placeholders only.  Real secrets live only in `.env`.
- `.env` is listed in `.gitignore` (see top of the file). 
- All Twilio/MongoDB usage is confined to the backend (`twilioClient.js`, `noticeJob.js`).
- No credentials are sent to the front‑end or exposed in API responses.

---
*If you need to change thresholds later, just edit the values in `.env` and restart the server.*