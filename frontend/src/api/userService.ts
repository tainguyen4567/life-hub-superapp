import axiosClient from './axiosClient';

export interface UserResponse {
  id: number;
  username: string;
  email: string;
  phoneNumber: string;
  fullName: string;
  avatarUrl?: string;
  isKycVerified: boolean;
  status: string;
  roles: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateUserPayload {
  username: string;
  password?: string;
  email: string;
  phoneNumber: string;
  fullName: string;
}

/**
 * Service to interact with User & Financial endpoints routed through API Gateway.
 */
export const userService = {
  /**
   * Retrieves all registered users.
   */
  getAllUsers: (): Promise<UserResponse[]> => {
    return axiosClient.get('/api/users');
  },

  /**
   * Retrieves a specific user by ID.
   */
  getUserById: (id: number): Promise<UserResponse> => {
    return axiosClient.get(`/api/users/${id}`);
  },

  /**
   * Registers a new user.
   */
  createUser: (payload: CreateUserPayload): Promise<UserResponse> => {
    return axiosClient.post('/api/users', payload);
  },
};

export default userService;
