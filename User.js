import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    phone: {
        type: String,
        required: true,
        unique: true,
        match: /^01[0-9]{9}$/
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
    }
}, { timestamps: true });

export default mongoose.model("User", userSchema);