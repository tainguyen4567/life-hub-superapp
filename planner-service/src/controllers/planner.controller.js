const plannerService = require("../services/planner.service");

exports.getUserGoals = async (req, res) => {
  try {
    const { userId } = req.params;
    const goals = await plannerService.getUserGoals(userId);

    res.json({
      success: true,
      message: "Fetched user goals successfully",
      data: goals,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch user goals",
      error: error.message,
    });
  }
};

exports.getUserBudget = async (req, res) => {
  try {
    const { userId } = req.params;
    const { month } = req.query;
    const budget = await plannerService.getUserBudget(userId, month);

    res.json({
      success: true,
      message: "Fetched monthly budget successfully",
      data: budget || null,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch monthly budget",
      error: error.message,
    });
  }
};

exports.getUserTasks = async (req, res) => {
  try {
    const { userId } = req.params;
    const tasks = await plannerService.getUserTasks(userId);

    res.json({
      success: true,
      message: "Fetched planner tasks successfully",
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch planner tasks",
      error: error.message,
    });
  }
};