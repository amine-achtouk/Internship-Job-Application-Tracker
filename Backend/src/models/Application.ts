import { Schema, model } from "mongoose";

const ApplicationSchema = new Schema(
    {
        company: { type: String, required: true, trim: true },
        role: { type: String, required: true, trim: true },
        status: { type: String, enum: ["Applied","Interview","Offer","Rejected",], default: "Applied"},
        dateApplied: { type: Date, default: Date.now,},
        notes: { type: String, default: "",},
        jobLink: { type: String, default: "", },
        followUp: { type: Boolean, default: false },
        user: { type: Schema.Types.ObjectId, ref: "User", required: true },

    },{timestamps: true,});

ApplicationSchema.index({ user: 1, company: 1, role: 1 });
ApplicationSchema.index({ user: 1, status: 1 });

export default model("Application", ApplicationSchema);