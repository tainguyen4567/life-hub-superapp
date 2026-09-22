const mongoose = require("mongoose");

const budgetCategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  allocated: { type: Number, required: true },
  spent: { type: Number, default: 0 },
});

const budgetSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    period: { type: String, required: true },
    totalAllocated: { type: Number, required: true },
    totalSpent: { type: Number, default: 0 },
    categories: [budgetCategorySchema],
  },
  { timestamps: true },
);

module.exports = mongoose.model("Budget", budgetSchema);
