import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

const roleInfo = [
  { role: 'citizen', username: 'citizen', password: 'citizen123', label: 'Citizen', icon: '👤', desc: 'File complaints, track status, use AI Classifier', color: '#16a34a', bg: '#f0fdf4', border: '#bbf7d0' },
  { role: 'admin', username: 'admin', password: 'admin123', label: 'Ward Administrator', icon: '👩‍💼', desc: 'Manage complaints, view dashboard, handle escalations', color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe' },
  { role: 'leader', username: 'leader', password: 'leader123', label: 'District Magistrate', icon: '🏛️', desc: 'Full access — Executive Brief, all reports, district overview', color: '#7c3aed', bg: '#f5f3ff', border: '#ddd6fe' },
]

export default function Login() {
  const navigate = useNavigate()
  const { login, error, setError } = useAuth()
  const { dark, toggle } = useTheme()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  const t = {
    bg: dark ? '#0a0d14' : '#f0f4f8',
    surface: dark ? '#111520' : '#ffffff',
    surface2: dark ? '#161c2d' : '#f8fafc',
    border: dark ? 'rgba(255,255,255,0.07)' : '#e2e8f0',
    text: dark ? '#e8eaf0' : '#1e293b',
    muted: dark ? '#6b7490' : '#64748b',
  }

  async function handleLogin(e) {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    const result = login(username, password)
    setLoading(false)
    if (result.success) {
      if (result.role === 'citizen') navigate('/submit')
      else if (result.role === 'admin') navigate('/dashboard')
      else if (result.role === 'leader') navigate('/dashboard')
    }
  }

  function quickLogin(u, p) {
    setUsername(u)
    setPassword(p)
    setError('')
  }

  return (
    <div style={{ minHeight: '100vh', background: t.bg, fontFamily: 'Inter, sans-serif', color: t.text, transition: 'all 0.3s' }}>

      <style>{`
        input:focus { border-color: #2563eb !important; outline: none; }
        * { transition: background 0.3s, color 0.2s; }
      `}</style>

      {/* FLAG STRIP */}
      <div style={{ height: 5, background: 'linear-gradient(90deg, #FF9933 33%, #ffffff 33%, #ffffff 66%, #138808 66%)' }} />

      {/* GOV TOPBAR */}
      <div style={{ background: '#1e3a5f', padding: '7px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)', fontFamily: 'Space Mono', letterSpacing: 1 }}>
          🇮🇳 &nbsp;GOVERNMENT OF INDIA · JANSETU AI · SECURE LOGIN
        </div>
        <button onClick={toggle} style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', padding: '3px 10px', borderRadius: 6, fontSize: 10, cursor: 'pointer' }}>
          {dark ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>

      <div style={{ display: 'flex', minHeight: 'calc(100vh - 37px)' }}>

        {/* LEFT PANEL */}
        <div style={{ flex: 1, background: 'linear-gradient(135deg, #1e3a5f, #1e40af)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 48, color: '#fff' }}>
          <div style={{ maxWidth: 400 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 32, cursor: 'pointer' }} onClick={() => navigate('/')}>
              <div style={{ width: 52, height: 52, background: '#fff', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 20, color: '#1e3a5f' }}>JS</div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 22 }}>JanSetu AI</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', fontFamily: 'Space Mono', letterSpacing: 1 }}>GOVERNANCE INTELLIGENCE PLATFORM</div>
              </div>
            </div>

            <h1 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 16 }}>
              Secure Access for<br />
              <span style={{ color: '#93c5fd' }}>Every Role.</span>
            </h1>
            <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.7)', lineHeight: 1.7, marginBottom: 36 }}>
              JanSetu AI provides tailored access based on your role — from citizens filing complaints to district leaders making decisions.
            </p>

            {/* ROLE CARDS */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {roleInfo.map((r, i) => (
                <div key={i} style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ fontSize: 24 }}>{r.icon}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 3 }}>{r.label}</div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', lineHeight: 1.4 }}>{r.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL — LOGIN FORM */}
        <div style={{ width: 480, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 48, background: t.surface }}>
          <div style={{ width: '100%', maxWidth: 380 }}>

            <div style={{ textAlign: 'center', marginBottom: 32 }}>
              <div style={{ fontSize: 10, fontFamily: 'Space Mono', color: '#2563eb', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 10 }}>Secure Login</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: t.text, marginBottom: 6 }}>Welcome to JanSetu AI</div>
              <div style={{ fontSize: 13, color: t.muted }}>Sign in with your credentials to continue</div>
            </div>

            {/* QUICK LOGIN BUTTONS */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 10, fontFamily: 'Space Mono', color: t.muted, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>Quick Login (Demo)</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {roleInfo.map((r, i) => (
                  <button key={i} onClick={() => quickLogin(r.username, r.password)}
                    style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: 10, border: `1px solid ${dark ? t.border : r.border}`, background: dark ? t.surface2 : r.bg, cursor: 'pointer', textAlign: 'left', color: t.text }}>
                    <span style={{ fontSize: 18 }}>{r.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: r.color }}>{r.label}</div>
                      <div style={{ fontSize: 10, color: t.muted, fontFamily: 'Space Mono' }}>{r.username} / {r.password}</div>
                    </div>
                    <span style={{ fontSize: 11, color: t.muted }}>→</span>
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <div style={{ flex: 1, height: 1, background: t.border }} />
              <span style={{ fontSize: 11, color: t.muted, fontFamily: 'Space Mono' }}>OR ENTER MANUALLY</span>
              <div style={{ flex: 1, height: 1, background: t.border }} />
            </div>

            {/* FORM */}
            <form onSubmit={handleLogin}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: t.muted, display: 'block', marginBottom: 8 }}>Username</label>
                  <input value={username} onChange={e => { setUsername(e.target.value); setError('') }}
                    placeholder="Enter username"
                    style={{ width: '100%', background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 10, padding: '12px 16px', color: t.text, fontSize: 14, boxSizing: 'border-box' }} />
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: t.muted, display: 'block', marginBottom: 8 }}>Password</label>
                  <div style={{ position: 'relative' }}>
                    <input value={password} onChange={e => { setPassword(e.target.value); setError('') }}
                      type={showPass ? 'text' : 'password'}
                      placeholder="Enter password"
                      style={{ width: '100%', background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 10, padding: '12px 48px 12px 16px', color: t.text, fontSize: 14, boxSizing: 'border-box' }} />
                    <button type="button" onClick={() => setShowPass(!showPass)}
                      style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, color: t.muted }}>
                      {showPass ? '🙈' : '👁️'}
                    </button>
                  </div>
                </div>

                {error && (
                  <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, padding: '10px 14px', fontSize: 12, color: '#dc2626', fontWeight: 600 }}>
                    ❌ {error}
                  </div>
                )}

                <button type="submit" disabled={!username || !password || loading}
                  style={{ background: username && password ? '#1e3a5f' : (dark ? 'rgba(255,255,255,0.05)' : '#e2e8f0'), border: 'none', color: username && password ? '#fff' : t.muted, padding: '14px', borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: username && password ? 'pointer' : 'not-allowed', width: '100%' }}>
                  {loading ? '🔐 Authenticating...' : '🔐 Sign In →'}
                </button>
              </div>
            </form>

            <div style={{ textAlign: 'center', marginTop: 24 }}>
              <span style={{ fontSize: 12, color: t.muted }}>Not an admin? &nbsp;</span>
              <span onClick={() => navigate('/')} style={{ fontSize: 12, color: '#2563eb', fontWeight: 600, cursor: 'pointer' }}>Go to Home →</span>
            </div>

            <div style={{ marginTop: 24, padding: '12px 14px', background: dark ? 'rgba(37,99,235,0.06)' : '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, fontSize: 11, color: '#2563eb', textAlign: 'center', lineHeight: 1.6 }}>
              🔒 This is a secure government portal. All access is logged and monitored.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}