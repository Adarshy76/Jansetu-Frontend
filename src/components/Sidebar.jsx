import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const AVATAR_MAP = {
  citizen: '👤', admin: '👩‍💼', leader: '🏛️'
}

export default function Sidebar({ dark }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useAuth()

  const navItems = [
    { icon: '🏠', label: 'Home', path: '/', roles: ['citizen', 'admin', 'leader'] },
    { icon: '📊', label: 'Dashboard', path: '/dashboard', roles: ['admin', 'leader'], badge: null },
    { icon: '📋', label: 'Complaints', path: '/submit', roles: ['citizen', 'admin', 'leader'] },
    { icon: '⚡', label: 'Escalations', path: '/escalations', roles: ['admin', 'leader'] },
    { icon: '🤖', label: 'AI Classifier', path: '/classifier', roles: ['citizen', 'admin', 'leader'] },
    { icon: '📄', label: 'Exec Brief', path: '/brief', roles: ['leader'] },
  ].filter(item => !user || item.roles.includes(user.role))

  return (
    <aside style={{ width: 230, minHeight: '100vh', background: '#1e3a5f', display: 'flex', flexDirection: 'column', position: 'fixed', top: 0, left: 0, zIndex: 50 }}>
      <div style={{ height: 4, background: 'linear-gradient(90deg, #FF9933 33%, #ffffff 33%, #ffffff 66%, #138808 66%)' }} />

      <div onClick={() => navigate('/')} style={{ padding: 16, borderBottom: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, background: '#fff', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14, color: '#1e3a5f' }}>JS</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 15, color: '#fff' }}>JanSetu AI</div>
            <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', fontFamily: 'Space Mono', letterSpacing: 1 }}>GOV INTELLIGENCE</div>
          </div>
        </div>
      </div>

      <nav style={{ padding: '16px 10px', flex: 1 }}>
        <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: 2, fontFamily: 'Space Mono', padding: '0 8px', marginBottom: 8 }}>Navigation</div>
        {navItems.map((item, i) => {
          const active = location.pathname === item.path
          return (
            <div key={i} onClick={() => navigate(item.path)}
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 600, marginBottom: 2, color: active ? '#fff' : 'rgba(255,255,255,0.6)', background: active ? 'rgba(255,255,255,0.15)' : 'transparent', border: active ? '1px solid rgba(255,255,255,0.2)' : '1px solid transparent', transition: 'all 0.2s' }}>
              <span>{item.icon}</span>
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && <span style={{ background: '#dc2626', color: '#fff', fontSize: 9, padding: '2px 6px', borderRadius: 8 }}>{item.badge}</span>}
            </div>
          )
        })}

        {user && (
          <div style={{ margin: '16px 8px 0', padding: '10px 12px', background: 'rgba(255,255,255,0.06)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', fontFamily: 'Space Mono', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>Logged in as</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 20 }}>{AVATAR_MAP[user.avatar] || AVATAR_MAP[user.role] || '👤'}</span>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>{user.name}</div>
                <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', fontFamily: 'Space Mono' }}>{user.designation}</div>
              </div>
            </div>
          </div>
        )}
      </nav>

      <div style={{ padding: '14px 16px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ height: 3, background: 'linear-gradient(90deg, #FF9933 33%, #fff 33%, #fff 66%, #138808 66%)', borderRadius: 2, marginBottom: 10 }} />
        {user && (
          <button onClick={() => { logout(); navigate('/login') }}
            style={{ width: '100%', background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', color: '#fca5a5', padding: 7, borderRadius: 6, fontSize: 11, cursor: 'pointer', fontWeight: 600, marginBottom: 8 }}>
            Sign Out
          </button>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 7, height: 7, background: '#4ade80', borderRadius: '50%', display: 'inline-block', boxShadow: '0 0 6px #4ade80' }} />
          <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', fontFamily: 'Space Mono' }}>🇮🇳 SYSTEM LIVE</span>
        </div>
      </div>
    </aside>
  )
}