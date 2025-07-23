import type { AxiosInstance } from 'axios'
import axios from 'axios'

const baseURL = import.meta.env.VITE_PUBLIC_API_URL || 'https://teste-frontend-214086466912.us-central1.run.app'

const apiClient: AxiosInstance = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token') || sessionStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status

    if (status === 401 || status === 403) {
      localStorage.removeItem('token')
      sessionStorage.removeItem('token')

      window.location.href = '/login'
    }

    return Promise.reject(error)
  }
)

export default apiClient