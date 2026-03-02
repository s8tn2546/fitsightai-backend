import mongoose from "mongoose";

let connected = false;

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    return;
  }
  if (connected) return;
  const maxAttempts = Number(process.env.MONGO_CONNECT_ATTEMPTS || 3);
  const delayMs = Number(process.env.MONGO_CONNECT_DELAY_MS || 1000);
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      await mongoose.connect(uri, { dbName: "finsightai" });
      connected = true;
      console.log("mongodb connected");
      return;
    } catch (e) {
      console.error("mongodb connection error", e?.message || e);
      if (attempt < maxAttempts) {
        await new Promise((r) => setTimeout(r, delayMs));
      }
    }
  }
  console.error("mongodb connection failed, using in-memory store");
}

export function mongoAvailable() {
  return connected;
}
