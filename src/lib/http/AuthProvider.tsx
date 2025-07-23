import type { ReactNode } from 'react'
import { createContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { type LoginRequest } from './authAPI'
import { authLogin } from '../../services/auth'

interface AuthContextType {
  isAuthenticated: boolean
  token: string | null
  login: (payload: LoginRequest) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const localToken = localStorage.getItem('token')
  const [token, setToken] = useState<string | null>(localToken)
  const [isAuthenticated, setIsAuthenticated] = useState(!!localToken)
  const navigate = useNavigate()

  const login = async (payload: LoginRequest) => {
    try {
      const response = await authLogin(payload)

      console.log('Resposta da API:', response)

      if (!response.success || !response.token) {
        throw new Error('Login falhou')
      }

      console.log('Salvando token no localStorage:', response.token)
      localStorage.setItem('token', response.token)

      setIsAuthenticated(true)
      setToken(response.token)
      navigate('/hotels')
    } catch (err) {
      console.error('Erro no login:', err)
      throw new Error('Usuário ou senha inválidos.')
    }
  }

  const logout = () => {
    setToken(null)
    setIsAuthenticated(false)
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <AuthContext.Provider value={{ token, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext
