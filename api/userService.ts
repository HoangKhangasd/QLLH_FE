import { User } from "@/model/userModel";
import axiosClient from "./api";

export const userService = {
  // Lấy danh sách user
  getAllUsers: (): Promise<User[]> => {
    return axiosClient.get('/users');
  },

  // Lấy chi tiết 1 user theo ID
  getUserById: (id: string): Promise<User> => {
    return axiosClient.get(`/users/${id}`);
  },

  // Tạo user mới
  createUser: (data: Partial<User>): Promise<User> => {
    return axiosClient.post('/users', data);
  }
};