const Goal = require("../models/goal.model");
const Budget = require("../models/budget.model");
const Task = require("../models/task.model");

class PlannerService {
  async getUserGoals(userId) {
    return await Goal.find({ userId });
  }

  async getUserBudget(userId, period) {
    const month = period || new Date().toISOString().slice(0, 7);
    return await Budget.findOne({ userId, period: month });
  }

  async getUserTasks(userId) {
    return await Task.find({ userId });
  }
}

module.exports = new PlannerService();