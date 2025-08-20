import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

// 🟢 Register
router.post("/register", async (req, res) => {
    try {
        const { name, phone, password } = req.body;

        // check if phone exists
        const existingUser = await User.findOne({ phone });
        if (existingUser) {
            return res.status(400).json({ message: "رقم الموبايل مسجل بالفعل" });
        }

        // hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            phone,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({ message: "تم التسجيل بنجاح" });
    } catch (err) {
        res.status(500).json({ message: "خطأ في السيرفر", error: err.message });
    }
});

// 🟢 Login
router.post("/login", async (req, res) => {
    try {
        const { phone, password } = req.body;

        const user = await User.findOne({ phone });
        if (!user) {
            return res.status(400).json({ message: "المستخدم غير موجود" });
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            return res.status(400).json({ message: "كلمة المرور غير صحيحة" });
        }

        // create JWT token
        const token = jwt.sign(
            { id: user._id, phone: user.phone },
            process.env.JWT_SECRET || "secret",
            { expiresIn: "1d" }
        );

        res.json({ message: "تم تسجيل الدخول بنجاح", token, user: { name: user.name, phone: user.phone } });
    } catch (err) {
        res.status(500).json({ message: "خطأ في السيرفر", error: err.message });
    }
});

export default router;