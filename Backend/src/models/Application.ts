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

export default model("Application", ApplicationSchema);