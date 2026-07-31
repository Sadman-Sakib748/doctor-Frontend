import api from './api'
import { ApiResponse, AuthResponse, User } from '@/types'

export const authService = {
  async register(username: string, email: string, password: string, role?: string) {
    const response = await api.post<ApiResponse<AuthResponse>>('/auth/register', {
      username,
      email,
      password,
      role: role || 'user',
    })
    return response.data
  },

  async login(email: string, password: string) {
    const response = await api.post<ApiResponse<AuthResponse>>('/auth/login', {
      email,
      password,
    })
    return response.data
  },

  async getMe() {
    const response = await api.get<ApiResponse<User>>('/auth/me')
    return response.data.data
  },
}