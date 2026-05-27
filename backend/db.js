const mongoose = require('mongoose');
const dns = require('dns');

// Force DNS resolution to prefer IPv4 (resolves Node 18/20 connection issues on Vercel)
if (dns.setDefaultResultOrder) {
  dns.setDefaultResultOrder('ipv4first');
}

let cachedConnection = null;

async function connectDB() {
  if (cachedConnection && mongoose.connection.readyState === 1) {
    return cachedConnection;
  }
  
  // Use MONGODB_URI or MONGO_URI (since the Vercel dashboard and local config is set to MONGO_URI)
  const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
  if (!uri) {
    throw new Error("Database URI is not defined in environment variables");
  }

  const opts = {
    bufferCommands: false,
    maxPoolSize: 1, // Minimize connection pool in serverless
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
  };

  cachedConnection = await mongoose.connect(uri, opts);
  console.log("MongoDB connection established");
  return cachedConnection;
}

module.exports = { connectDB };
