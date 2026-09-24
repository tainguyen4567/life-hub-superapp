const redis = require("../config/redis");
const Goal = require("../models/goal.model");
const Budget = require("../models/budget.model");
const Task = require("../models/task.model");

const CACHE_TTL_SECONDS = 3600; // 1 hour

class PlannerService {
  /**
   * Fetches goals for a user using Redis cache-aside pattern.
   *
   * @param {string} userId
   * @returns {Promise<Array>}
   */
  async getUserGoals(userId) {
    const cacheKey = `planner:goals:${userId}`;

    try {
      const cached = await redis.get(cacheKey);
      if (cached) {
        console.log(`[Cache HIT] Retrieved user goals from Redis: ${userId}`);
        return JSON.parse(cached);
      }
    } catch (cacheErr) {
      console.error(
        `[Cache ERROR] Failed to read goals cache: ${cacheErr.message}`,
      );
    }

    console.log(`[Cache MISS] Fetching user goals from database: ${userId}`);
    const goals = await Goal.find({ userId });

    try {
      await redis.set(cacheKey, JSON.stringify(goals), "EX", CACHE_TTL_SECONDS);
    } catch (cacheErr) {
      console.error(
        `[Cache ERROR] Failed to write goals to cache: ${cacheErr.message}`,
      );
    }

    return goals;
  }

  /**
   * Fetches monthly budget for a user using Redis cache-aside pattern.
   *
   * @param {string} userId
   * @param {string} [period] Format: YYYY-MM
   * @returns {Promise<Object|null>}
   */
  async getUserBudget(userId, period) {
    const month = period || new Date().toISOString().slice(0, 7);
    const cacheKey = `planner:budget:${userId}:${month}`;

    try {
      const cached = await redis.get(cacheKey);
      if (cached) {
        console.log(
          `[Cache HIT] Retrieved user budget from Redis: ${userId}, period: ${month}`,
        );
        return JSON.parse(cached);
      }
    } catch (cacheErr) {
      console.error(
        `[Cache ERROR] Failed to read budget cache: ${cacheErr.message}`,
      );
    }

    console.log(
      `[Cache MISS] Fetching user budget from database: ${userId}, period: ${month}`,
    );
    const budget = await Budget.findOne({ userId, period: month });

    if (budget) {
      try {
        await redis.set(
          cacheKey,
          JSON.stringify(budget),
          "EX",
          CACHE_TTL_SECONDS,
        );
      } catch (cacheErr) {
        console.error(
          `[Cache ERROR] Failed to write budget to cache: ${cacheErr.message}`,
        );
      }
    }

    return budget;
  }

  /**
   * Fetches planner tasks for a user using Redis cache-aside pattern.
   *
   * @param {string} userId
   * @returns {Promise<Array>}
   */
  async getUserTasks(userId) {
    const cacheKey = `planner:tasks:${userId}`;

    try {
      const cached = await redis.get(cacheKey);
      if (cached) {
        console.log(`[Cache HIT] Retrieved user tasks from Redis: ${userId}`);
        return JSON.parse(cached);
      }
    } catch (cacheErr) {
      console.error(
        `[Cache ERROR] Failed to read tasks cache: ${cacheErr.message}`,
      );
    }

    console.log(`[Cache MISS] Fetching user tasks from database: ${userId}`);
    const tasks = await Task.find({ userId });

    try {
      await redis.set(cacheKey, JSON.stringify(tasks), "EX", CACHE_TTL_SECONDS);
    } catch (cacheErr) {
      console.error(
        `[Cache ERROR] Failed to write tasks to cache: ${cacheErr.message}`,
      );
    }

    return tasks;
  }
}

module.exports = new PlannerService();
