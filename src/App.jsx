import { Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import CitizenPortal from './pages/CitizenPortal'
import AIClassifier from './pages/AIClassifier'
import ExecutiveBrief from './pages/ExecutiveBrief'
import Escalations from './pages/Escalations'

function ProtectedRoute({ children, roles }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" />
  if (roles && !roles.includes(user.role)) return <Navigate to="/unauthorized" />
  return children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />

      {/* Citizen access */}
      <Route path="/submit" element={
        <ProtectedRoute roles={['citizen', 'admin', 'leader']}>
          <CitizenPortal />
        </ProtectedRoute>
      } />
      <Route path="/classifier" element={
        <ProtectedRoute roles={['citizen', 'admin', 'leader']}>
          <AIClassifier />
        </ProtectedRoute>
      } />

      {/* Admin + Leader access */}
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

      {/* Leader only */}
      <Route path="/brief" element={
        <ProtectedRoute roles={['leader']}>
          <ExecutiveBrief />
        </ProtectedRoute>
      } />

      <Route path="/unauthorized" element={
        <div style={{ minHeight: '100vh', background: '#f0f4f8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Inter, sans-serif' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>🚫</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#1e293b', marginBottom: 8 }}>Access Denied</div>
            <div style={{ fontSize: 14, color: '#64748b', marginBottom: 24 }}>You don't have permission to view this page.</div>
            <a href="/" style={{ background: '#1e3a5f', color: '#fff', padding: '10px 24px', borderRadius: 8, textDecoration: 'none', fontWeight: 700, fontSize: 14 }}>Go Home</a>
          </div>
        </div>
      } />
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