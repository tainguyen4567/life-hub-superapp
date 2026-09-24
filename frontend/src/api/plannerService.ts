import axiosClient from './axiosClient';

export interface Goal {
  _id: string;
  userId: string;
  title: string;
  category: string;
  targetAmount: number;
  currentAmount: number;
  deadline?: string;
  status: 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  createdAt: string;
}

export interface BudgetCategory {
  name: string;
  allocated: number;
  spent: number;
}

export interface Budget {
  _id: string;
  userId: string;
  period: string;
  totalAllocated: number;
  totalSpent: number;
  categories: BudgetCategory[];
}

export interface Task {
  _id: string;
  userId: string;
  taskName: string;
  isCompleted: boolean;
  dueDate?: string;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

/**
 * Service to interact with Planner endpoints routed through API Gateway.
 */
export const plannerService = {
  /**
   * Retrieves goals for a specific user.
   */
  getUserGoals: (userId: string): Promise<ApiResponse<Goal[]>> => {
    return axiosClient.get(`/api/planner/goals/user/${userId}`);
  },

  /**
   * Retrieves monthly budget for a specific user.
   */
  getUserBudget: (userId: string, month?: string): Promise<ApiResponse<Budget | null>> => {
    return axiosClient.get(`/api/planner/budget/user/${userId}`, {
      params: month ? { month } : undefined,
    });
  },

  /**
   * Retrieves tasks for a specific user.
   */
  getUserTasks: (userId: string): Promise<ApiResponse<Task[]>> => {
    return axiosClient.get(`/api/planner/tasks/user/${userId}`);
  },
};

export default plannerService;
