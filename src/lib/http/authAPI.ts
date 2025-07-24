import apiClient from "./apiClient";

export type LoginRequest = {
  username: string
  password: string
}

export type LoginResponse = {
  success: boolean
  token: string
  message: string
}

const authAPI = {
  login: async (payload: LoginRequest): Promise<LoginResponse> => {
    const res = await apiClient.post<LoginResponse>('/api/login', payload)
    
    return res.data
  }
}

export default authAPI;
