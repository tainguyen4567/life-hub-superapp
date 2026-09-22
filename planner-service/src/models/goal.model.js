const mongoose = require("mongoose");

const goalSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    title: { type: String, required: true },
    category: { type: String, default: "SAVINGS" },
    targetAmount: { type: Number, required: true },
    currentAmount: { type: Number, default: 0 },
    deadline: { type: Date },
    status: {
      type: String,
      enum: ["IN_PROGRESS", "COMPLETED", "CANCELLED"],
      default: "IN_PROGRESS",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Goal", goalSchema);
