import mongoose from "mongoose";

const articleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    imageUrl: { type: String, default: "" },
    sourceUrl: { type: String, default: "" },
    tags: [{ type: String }],
    author: { type: String, default: "Staff" },
    publishedAt: { type: Date, default: Date.now },

    // 👇 make it optional — no default
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: false },
  },
  { timestamps: true }
);

articleSchema.index({ title: "text", summary: "text", content: "text", tags: 1 });

export default mongoose.model("Article", articleSchema);