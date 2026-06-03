// lib/db.js

import mongoose from "mongoose";

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/NextJstudentDB";

const globalForMongoose = globalThis;

if (!globalForMongoose._mongoose) {
  globalForMongoose._mongoose = { conn: null, promise: null };
}

export async function connectDB() {
  try {
    if (mongoose.connection.readyState === 1) {
      return mongoose.connection;
    }

    if (!globalForMongoose._mongoose.promise) {
      globalForMongoose._mongoose.promise = mongoose.connect(MONGODB_URI);
    }

    globalForMongoose._mongoose.conn =
      await globalForMongoose._mongoose.promise;

    return globalForMongoose._mongoose.conn;
  } catch (error) {
    console.error("MongoDB connection error:", error);
    throw error;
  }
}
