import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js";
import patientRoutes from "./routes/patients.js";

// استيراد الراوتس

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// ميدل وير
app.use(cors());
app.use(express.json());

// اتصال بقاعدة البيانات
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected"))
    .catch((err) => console.log("❌ DB Error:", err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/patients", patientRoutes);

// تشغيل السيرفر
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});