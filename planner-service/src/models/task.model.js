const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    taskName: { type: String, required: true },
    isCompleted: { type: Boolean, default: false },
    dueDate: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);