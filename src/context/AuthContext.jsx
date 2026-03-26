import { createContext, useContext, useState, useEffect } from 'react'
import { authAPI } from '../services/api'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const stored = localStorage.getItem('jansetu_user')
    const token = localStorage.getItem('jansetu_token')
    if (stored && token) {
      try { setUser(JSON.parse(stored)) } catch { }
    }
    setLoading(false)
  }, [])

  async function login(username, password) {
    try {
      setError('')
      const res = await authAPI.login({ username, password })
      const { token, user: u } = res.data
      localStorage.setItem('jansetu_token', token)
      localStorage.setItem('jansetu_user', JSON.stringify(u))
      setUser(u)
      return { success: true, role: u.role }
    } catch (err) {
      const msg = err.response?.data?.error || 'Login failed'
      setError(msg)
      return { success: false }
    }
  }

  function logout() {
    localStorage.removeItem('jansetu_token')
    localStorage.removeItem('jansetu_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, error, setError, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}