import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

export default function Login() {
  const navigate = useNavigate()
  const { login, error, setError, user } = useAuth()
  const { dark, toggle } = useTheme()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  useEffect(() => {
    if (user) {
      if (user.role === 'citizen') navigate('/submit')
      else navigate('/dashboard')
    }
  }, [user])

  const t = {
    bg: dark ? '#0a0d14' : '#f0f4f8',
    surface: dark ? '#111520' : '#ffffff',
    border: dark ? 'rgba(255,255,255,0.07)' : '#e2e8f0',
    text: dark ? '#e8eaf0' : '#1e293b',
    muted: dark ? '#6b7490' : '#64748b',
    input: dark ? '#161c2d' : '#f8fafc',
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    const result = await login(username, password)
    setLoading(false)
    if (result.success) {
      if (result.role === 'citizen') navigate('/submit')
      else navigate('/dashboard')
    }
  }

  const DEMO = [
    { role: 'Citizen', username: 'citizen', password: 'citizen123', color: '#16a34a', desc: 'File complaints & track status' },
    { role: 'Admin', username: 'admin', password: 'admin123', color: '#2563eb', desc: 'Manage complaints & dashboard' },
    { role: 'Leader / DM', username: 'leader', password: 'leader123', color: '#7c3aed', desc: 'Full access & executive brief' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: t.bg, fontFamily: 'Inter, sans-serif', color: t.text }}>
      <div style={{ height: 5, background: 'linear-gradient(90deg, #FF9933 33%, #ffffff 33%, #ffffff 66%, #138808 66%)' }} />
      <div style={{ background: '#1e3a5f', padding: '7px 32px', display: 'flex', justifyContent: 'space-between' }}>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)', fontFamily: 'Space Mono' }}>🇮🇳 GOVERNMENT OF INDIA · JANSETU AI</div>
        <button onClick={toggle} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', padding: '3px 10px', borderRadius: 6, fontSize: 11, cursor: 'pointer' }}>{dark ? '☀️' : '🌙'}</button>
      </div>

      <div style={{ display: 'flex', minHeight: 'calc(100vh - 37px)' }}>

        {/* LEFT */}
        <div style={{ flex: 1, background: 'linear-gradient(135deg, #1e3a5f, #1e40af)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 48, color: '#fff' }}>
          <div style={{ maxWidth: 400 }}>
            <div onClick={() => navigate('/')} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32, cursor: 'pointer' }}>
              <div style={{ width: 48, height: 48, background: '#fff', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 18, color: '#1e3a5f' }}>JS</div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 20 }}>JanSetu AI</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', fontFamily: 'Space Mono' }}>GOVERNANCE INTELLIGENCE PLATFORM</div>
              </div>
            </div>
            <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 12 }}>Smart Grievance<br /><span style={{ color: '#93c5fd' }}>Intelligence.</span></h1>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', lineHeight: 1.7, marginBottom: 32 }}>577+ real complaints analyzed. Ward-level GIS scoring. AI-powered escalation detection.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {DEMO.map((d, i) => (
                <div key={i} style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 10, padding: '12px 16px' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#93c5fd', marginBottom: 2 }}>{d.role}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>{d.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div style={{ width: 460, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40, background: t.surface }}>
          <div style={{ width: '100%', maxWidth: 360 }}>
            <div style={{ textAlign: 'center', marginBottom: 28 }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: t.text, marginBottom: 6 }}>Welcome Back</div>
              <div style={{ fontSize: 13, color: t.muted }}>Sign in to continue</div>
            </div>

            {/* QUICK LOGIN */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 10, color: t.muted, fontFamily: 'Space Mono', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Quick Demo Login</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {DEMO.map((d, i) => (
                  <button key={i} onClick={() => { setUsername(d.username); setPassword(d.password); setError('') }}
                    style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', borderRadius: 8, border: `1px solid ${t.border}`, background: t.input, cursor: 'pointer', textAlign: 'left', color: t.text, width: '100%' }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: d.color, flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: d.color }}>{d.role}</div>
                      <div style={{ fontSize: 10, color: t.muted, fontFamily: 'Space Mono' }}>{d.username} / {d.password}</div>
                    </div>
                    <span style={{ fontSize: 11, color: t.muted }}>→</span>
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ flex: 1, height: 1, background: t.border }} />
              <span style={{ fontSize: 11, color: t.muted, fontFamily: 'Space Mono' }}>OR</span>
              <div style={{ flex: 1, height: 1, background: t.border }} />
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: t.muted, display: 'block', marginBottom: 6 }}>Username</label>
                  <input value={username} onChange={e => { setUsername(e.target.value); setError('') }} placeholder="Enter username"
                    style={{ width: '100%', background: t.input, border: `1px solid ${t.border}`, borderRadius: 8, padding: '11px 14px', color: t.text, fontSize: 14, boxSizing: 'border-box', outline: 'none' }} />
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: t.muted, display: 'block', marginBottom: 6 }}>Password</label>
                  <div style={{ position: 'relative' }}>
                    <input value={password} onChange={e => { setPassword(e.target.value); setError('') }} type={showPass ? 'text' : 'password'} placeholder="Enter password"
                      style={{ width: '100%', background: t.input, border: `1px solid ${t.border}`, borderRadius: 8, padding: '11px 44px 11px 14px', color: t.text, fontSize: 14, boxSizing: 'border-box', outline: 'none' }} />
                    <button type="button" onClick={() => setShowPass(!showPass)}
                      style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 15, color: t.muted }}>
                      {showPass ? '🙈' : '👁️'}
                    </button>
                  </div>
                </div>
                {error && <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, padding: '10px 14px', fontSize: 12, color: '#dc2626', fontWeight: 600 }}>❌ {error}</div>}
                <button type="submit" disabled={!username || !password || loading}
                  style={{ background: username && password ? '#1e3a5f' : '#e2e8f0', border: 'none', color: username && password ? '#fff' : '#94a3b8', padding: 13, borderRadius: 8, fontSize: 14, fontWeight: 700, cursor: username && password ? 'pointer' : 'not-allowed', width: '100%' }}>
                  {loading ? 'Signing in...' : 'Sign In →'}
                </button>
              </div>
            </form>

            <div style={{ textAlign: 'center', marginTop: 20 }}>
              <span style={{ fontSize: 12, color: t.muted }}>Not an admin? </span>
              <span onClick={() => navigate('/submit')} style={{ fontSize: 12, color: '#2563eb', fontWeight: 600, cursor: 'pointer' }}>File a Complaint →</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}