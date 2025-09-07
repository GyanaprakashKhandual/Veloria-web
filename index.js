import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { clerkMiddleware } from '@clerk/express'
import { connectDB } from "./configs/db.config.js";
import { inngest, functions } from "./configs/inngest.config.js";  // ✅ FIX
import { serve } from "inngest/express";

dotenv.config();

const app = express();

app.use(clerkMiddleware());

// Middleware
app.use(cors());
app.use(express.json());

// Connect DB
connectDB();
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use("/api/inngest", serve({ client: inngest, functions }));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
