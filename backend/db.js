const mongoose = require('mongoose');

let cachedConnection = null;

async function connectDB() {
  if (cachedConnection && mongoose.connection.readyState === 1) {
    console.log("Using cached database connection");
    return cachedConnection;
  }
  
  if (!process.env.MONGO_URI) {
    throw new Error('Please define the MONGO_URI environment variable');
  }

  console.log("Creating new database connection");
  cachedConnection = await mongoose.connect(process.env.MONGO_URI);
  return cachedConnection;
}

module.exports = { connectDB };
