import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

const USERS = [
  {
    id: 1,
    username: 'citizen',
    password: 'citizen123',
    role: 'citizen',
    name: 'Ramesh Kumar',
    designation: 'Citizen',
    ward: 'Ward 3 — Ahraura',
    avatar: '👤',
  },
  {
    id: 2,
    username: 'admin',
    password: 'admin123',
    role: 'admin',
    name: 'Priya Sharma',
    designation: 'Ward Administrator',
    dept: 'Mirzapur Nagar Palika',
    avatar: '👩‍💼',
  },
  {
    id: 3,
    username: 'leader',
    password: 'leader123',
    role: 'leader',
    name: 'Shri Arun Mishra',
    designation: 'District Magistrate',
    dept: 'District Collectorate, Mirzapur',
    avatar: '🏛️',
  },
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')

  function login(username, password) {
    const found = USERS.find(u => u.username === username && u.password === password)
    if (found) {
      setUser(found)
      setError('')
      return { success: true, role: found.role }
    } else {
      setError('Invalid username or password')
      return { success: false }
    }
  }

  function logout() {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, error, setError }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}