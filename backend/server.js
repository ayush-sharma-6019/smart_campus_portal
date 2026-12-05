const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const { connectDB, getDBStatus } = require('./config/db');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB Atlas
const dbReady = connectDB();
app.dbReady = dbReady;

// Middleware
app.use(cors({
  origin: '*', // Allow all client origins in development
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Enable JSON parser with support for base64 images from Lost & Found
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

// Request logging in development
app.use((req, res, next) => {
  if (process.env.NODE_ENV !== 'test') {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  }
  next();
});

// Mount REST API Routes
app.use('/api/bootstrap', require('./routes/bootstrap'));
app.use('/api/announcements', require('./routes/announcements'));
app.use('/api/events', require('./routes/events'));
app.use('/api/clubs', require('./routes/clubs'));
app.use('/api/lostfound', require('./routes/lostFound'));
app.use('/api/resources', require('./routes/resources'));
app.use('/api/attendance', require('./routes/attendance'));
app.use('/api/fees', require('./routes/fees'));
app.use('/api/assignments', require('./routes/assignments'));
app.use('/api/marks', require('./routes/marks'));
app.use('/api/student', require('./routes/student'));
app.use('/api/settings', require('./routes/settings'));
app.use('/api/notifications', require('./routes/notifications'));

// System Health & Database Diagnostics Endpoint
app.get('/api/health', (req, res) => {
  const dbStatus = getDBStatus();
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    database: {
      provider: 'MongoDB Atlas',
      connected: dbStatus.connected,
      state: dbStatus.stateLabel,
      host: dbStatus.host,
      databaseName: dbStatus.name,
      error: dbStatus.error
    },
    version: '2.0.0'
  });
});

// Serve frontend static files from parent directory
const frontendPath = path.resolve(__dirname, '..');
app.use(express.static(frontendPath));

// Fallback to index.html for SPA routes
app.get('*', (req, res, next) => {
  if (req.url.startsWith('/api/')) {
    return res.status(404).json({ success: false, message: 'API route not found' });
  }
  res.sendFile(path.join(frontendPath, 'index.html'));
});

// Centralized Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start Server
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log('='.repeat(65));
    console.log(`🚀 Smart Campus Express Backend running at: http://localhost:${PORT}`);
    console.log(`📡 REST API Base URL: http://localhost:${PORT}/api`);
    console.log(`🩺 Health & DB Status: http://localhost:${PORT}/api/health`);
    console.log(`💻 Student Portal UI:  http://localhost:${PORT}/`);
    console.log('='.repeat(65));
  });
}

module.exports = app;
