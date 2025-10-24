import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

mongoose.connect(process.env.MONGODB_URL).catch((err) => {
  console.log("MongoDB Initial connection failed.", err.message);
});

const db = mongoose.connection;

db.on("connected", () => {
  console.log("✅ Database connected successfully.");
});

db.on("error", (err) => {
  console.error("❌ Database err during runtime.");
});

db.on("disconnected", () => {
  console.log("⚠ Database disconnected.");
});

export {db};