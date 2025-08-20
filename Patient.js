import mongoose from "mongoose";

const patientSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        age: {
            type: Number,
            required: true,
        },
        gender: {
            type: String,
            enum: ["Male", "Female"],
            required: true,
        },
        phone: {
            type: String,
            required: true,
            unique: true,
        },
        address: {
            type: String,
        },
        medicalHistory: {
            type: String,
        },
        diagnosis: {
            type: String,
        },
    },
    { timestamps: true }
);

const Patient = mongoose.model("Patient", patientSchema);
export default Patient;