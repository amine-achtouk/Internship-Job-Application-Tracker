import { Schema, model } from "mongoose";

const userSchema = new Schema({
    username: { type: String, required: true, trim: true,},
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, },
    password: { type: String, required: true, select: false, },
}, { timestamps: true })

userSchema.index({ email: 1 });

export default model("User", userSchema);