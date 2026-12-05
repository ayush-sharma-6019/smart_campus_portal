const mongoose = require('mongoose');

let isConnected = false;
let connectionError = null;

// Prevent Mongoose from hanging indefinitely on unfulfilled queries when disconnected
mongoose.set('bufferCommands', false);
mongoose.set('bufferTimeoutMS', 3000);

const sanitizeMessage = (msg) => {
  if (!msg || typeof msg !== 'string') return msg;
  return msg.replace(/(mongodb(?:\+srv)?:\/\/)([^@\s]+)@/gi, '$1***:***@');
};

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri || uri.includes('<username>') || uri.includes('<password>') || uri.includes('<db_username>') || uri.includes('<db_password>')) {
    const msg = 'MongoDB Atlas URI is not configured yet. Please update MONGODB_URI in backend/.env with your MongoDB Atlas connection string.';
    console.warn('\n⚠️  ' + msg + '\n');
    connectionError = msg;
    isConnected = false;
    return false;
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });

    isConnected = true;
    connectionError = null;
    console.log(`\n✅ MongoDB Atlas Connected: ${conn.connection.host}`);
    console.log(`📦 Database Name: ${conn.connection.name}\n`);
    return true;
  } catch (error) {
    const safeErr = sanitizeMessage(error.message);
    isConnected = false;
    connectionError = safeErr;
    console.error(`\n❌ MongoDB Atlas Connection Error: ${safeErr}`);
    console.warn(`👉 Check: 1) IP Access List (Whitelist 0.0.0.0/0 in Atlas)`);
    console.warn(`👉 Check: 2) Database User credentials in backend/.env\n`);
    return false;
  }
};

const getDBStatus = () => {
  return {
    connected: isConnected,
    state: mongoose.connection.readyState,
    stateLabel: ['Disconnected', 'Connected', 'Connecting', 'Disconnecting'][mongoose.connection.readyState] || 'Unknown',
    host: mongoose.connection.host || null,
    name: mongoose.connection.name || null,
    error: connectionError
  };
};

mongoose.connection.on('connected', () => {
  isConnected = true;
  connectionError = null;
});

mongoose.connection.on('disconnected', () => {
  isConnected = false;
  console.log('ℹ️  MongoDB connection disconnected');
});

mongoose.connection.on('reconnected', () => {
  isConnected = true;
  connectionError = null;
  console.log('🔄 MongoDB connection re-established');
});

module.exports = { connectDB, getDBStatus };
