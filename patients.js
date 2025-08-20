import express from "express";
import Patient from "../models/Patient.js";

const router = express.Router();

// ➕ إضافة مريض جديد
router.post("/", async (req, res) => {
    try {
        const newPatient = new Patient(req.body);
        const savedPatient = await newPatient.save();
        res.status(201).json(savedPatient);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 📋 عرض كل المرضى
router.get("/", async (req, res) => {
    try {
        const patients = await Patient.find();
        res.json(patients);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 🔍 عرض مريض واحد
router.get("/:id", async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id);
        if (!patient) return res.status(404).json({ message: "Patient not found" });
        res.json(patient);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ✏️ تعديل بيانات مريض
router.put("/:id", async (req, res) => {
    try {
        const updatedPatient = await Patient.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updatedPatient)
            return res.status(404).json({ message: "Patient not found" });
        res.json(updatedPatient);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ❌ حذف مريض
router.delete("/:id", async (req, res) => {
    try {
        const deletedPatient = await Patient.findByIdAndDelete(req.params.id);
        if (!deletedPatient)
            return res.status(404).json({ message: "Patient not found" });
        res.json({ message: "Patient deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;