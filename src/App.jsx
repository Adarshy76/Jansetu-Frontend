import { Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import CitizenPortal from './pages/CitizenPortal'
import AIClassifier from './pages/AIClassifier'
import Escalations from './pages/Escalations'
import ExecutiveBrief from './pages/ExecutiveBrief'
import Landing from './pages/Landing'

function ProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth()
  if (loading) return (
    <div style={{ minHeight: '100vh', background: '#f0f4f8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Inter, sans-serif' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 32, marginBottom: 12 }}>⏳</div>
        <div style={{ color: '#64748b' }}>Loading...</div>
      </div>
    </div>
  )
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" replace />
  return children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/submit" element={<CitizenPortal />} />
      <Route path="/classifier" element={<AIClassifier />} />
      <Route path="/dashboard" element={
        <ProtectedRoute roles={['admin', 'leader']}>
          <Dashboard />
        </ProtectedRoute>
      } />
      <Route path="/escalations" element={
        <ProtectedRoute roles={['admin', 'leader']}>
          <Escalations />
        </ProtectedRoute>
      } />
      <Route path="/brief" element={
        <ProtectedRoute roles={['leader']}>
          <ExecutiveBrief />
        </ProtectedRoute>
      } />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </ThemeProvider>
  )
}