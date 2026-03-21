import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, Cell } from 'recharts'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'

const categoryData = [
  { name: 'Road', value: 612, color: '#dc2626' },
  { name: 'Water', value: 467, color: '#2563eb' },
  { name: 'Lighting', value: 354, color: '#d97706' },
  { name: 'Sanitation', value: 258, color: '#16a34a' },
  { name: 'Parks', value: 89, color: '#7c3aed' },
]

const trendData = [
  { day: 'Mon', filed: 312, resolved: 241, escalated: 32 },
  { day: 'Tue', filed: 289, resolved: 278, escalated: 28 },
  { day: 'Wed', filed: 334, resolved: 290, escalated: 45 },
  { day: 'Thu', filed: 278, resolved: 312, escalated: 21 },
  { day: 'Fri', filed: 401, resolved: 356, escalated: 58 },
  { day: 'Sat', filed: 256, resolved: 234, escalated: 19 },
  { day: 'Sun', filed: 189, resolved: 212, escalated: 12 },
]

const wards = [
  { number: 1, name: 'Katra', score: 84, status: 'GOOD' },
  { number: 2, name: 'Civil Lines', score: 61, status: 'AVERAGE' },
  { number: 3, name: 'Ahraura', score: 38, status: 'CRITICAL' },
  { number: 4, name: 'Lalganj', score: 72, status: 'AVERAGE' },
  { number: 5, name: 'Chunar', score: 91, status: 'EXCELLENT' },
  { number: 6, name: 'Majhawan', score: 44, status: 'CRITICAL' },
]

const complaints = [
  { id: 'GRV-2847', cat: '🛣️ Road', ward: 'Ward 3', priority: 'HIGH', status: 'Escalated', time: '2h ago' },
  { id: 'GRV-2846', cat: '💧 Water', ward: 'Ward 4', priority: 'HIGH', status: 'In Progress', time: '3h ago' },
  { id: 'GRV-2845', cat: '💡 Lighting', ward: 'Ward 2', priority: 'MED', status: 'Open', time: '5h ago' },
  { id: 'GRV-2844', cat: '🗑️ Sanitation', ward: 'Ward 6', priority: 'HIGH', status: 'Escalated', time: '6h ago' },
  { id: 'GRV-2843', cat: '🛣️ Road', ward: 'Ward 1', priority: 'LOW', status: 'Resolved', time: '8h ago' },
  { id: 'GRV-2842', cat: '🌳 Parks', ward: 'Ward 5', priority: 'LOW', status: 'Resolved', time: '9h ago' },
  { id: 'GRV-2841', cat: '💧 Water', ward: 'Ward 3', priority: 'MED', status: 'In Progress', time: '11h ago' },
]

const escalations = [
  { title: 'Road Collapse — Ahraura Market Gali', ward: 'Ward 3', count: 9, time: '2h ago', level: 'critical' },
  { title: 'Water Supply Failure — Lalganj Colony', ward: 'Ward 4', count: 7, time: '5h ago', level: 'critical' },
  { title: 'Street Lights Out — Civil Lines Sector B', ward: 'Ward 2', count: 5, time: '1d ago', level: 'warning' },
  { title: 'Garbage Overflow — Majhawan Ward', ward: 'Ward 6', count: 4, time: '6h ago', level: 'warning' },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const { dark, toggle } = useTheme()
  const { user, logout } = useAuth()
  const [time, setTime] = useState(new Date())
  const [counts, setCounts] = useState({ total: 0, resolved: 0, pending: 0, escalated: 0 })

  const t = {
    bg: dark ? '#0a0d14' : '#f0f4f8',
    surface: dark ? '#111520' : '#ffffff',
    surface2: dark ? '#161c2d' : '#f8fafc',
    border: dark ? 'rgba(255,255,255,0.07)' : '#e2e8f0',
    text: dark ? '#e8eaf0' : '#1e293b',
    muted: dark ? '#6b7490' : '#64748b',
  }

  // Role-based nav
  const navItems = [
    { icon: '🏠', label: 'Home', path: '/' },
    ...(user?.role === 'admin' || user?.role === 'leader' ? [
      { icon: '📊', label: 'Dashboard', path: '/dashboard', active: true },
      { icon: '📋', label: 'Complaints', path: '/submit', badge: 12 },
      { icon: '⚡', label: 'Escalations', path: '/escalations', badge: 4 },
    ] : []),
    { icon: '🤖', label: 'AI Classifier', path: '/classifier' },
    ...(user?.role === 'leader' ? [
      { icon: '📄', label: 'Exec Brief', path: '/brief' },
    ] : []),
  ]

  function scoreColor(s) {
    if (s >= 75) return '#16a34a'
    if (s >= 50) return '#d97706'
    return '#dc2626'
  }

  function scoreBg(s) {
    if (dark) return '#161c2d'
    if (s >= 75) return '#f0fdf4'
    if (s >= 50) return '#fffbeb'
    return '#fef2f2'
  }

  function priorityStyle(p) {
    if (p === 'HIGH') return { background: dark ? 'rgba(220,38,38,0.15)' : '#fef2f2', color: '#dc2626', border: '1px solid #fecaca' }
    if (p === 'MED') return { background: dark ? 'rgba(217,119,6,0.15)' : '#fffbeb', color: '#d97706', border: '1px solid #fde68a' }
    return { background: dark ? 'rgba(22,163,74,0.15)' : '#f0fdf4', color: '#16a34a', border: '1px solid #bbf7d0' }
  }

  function statusStyle(s) {
    if (s === 'Escalated') return { color: '#dc2626', background: dark ? 'rgba(220,38,38,0.1)' : '#fef2f2' }
    if (s === 'In Progress') return { color: '#d97706', background: dark ? 'rgba(217,119,6,0.1)' : '#fffbeb' }
    if (s === 'Resolved') return { color: '#16a34a', background: dark ? 'rgba(22,163,74,0.1)' : '#f0fdf4' }
    return { color: '#2563eb', background: dark ? 'rgba(37,99,235,0.1)' : '#eff6ff' }
  }

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const targets = { total: 2847, resolved: 1934, pending: 649, escalated: 264 }
    let step = 0
    const interval = setInterval(() => {
      step++
      const p = Math.min(step / 60, 1)
      setCounts({
        total: Math.round(targets.total * p),
        resolved: Math.round(targets.resolved * p),
        pending: Math.round(targets.pending * p),
        escalated: Math.round(targets.escalated * p),
      })
      if (step >= 60) clearInterval(interval)
    }, 25)
    return () => clearInterval(interval)
  }, [])

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: t.bg, fontFamily: 'Inter, sans-serif', color: t.text, transition: 'all 0.3s' }}>

      <style>{`
        .nav-item:hover { background: rgba(255,255,255,0.1) !important; }
        .kpi-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,0.12); }
        .ward-card:hover { transform: scale(1.03); box-shadow: 0 4px 16px rgba(0,0,0,0.1); }
        .esc-card:hover { transform: translateY(-2px); box-shadow: 0 4px 16px rgba(0,0,0,0.08); }
        * { transition: background 0.3s, color 0.2s; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 2px; }
      `}</style>

      {/* SIDEBAR */}
      <aside style={{ width: 230, minHeight: '100vh', background: '#1e3a5f', display: 'flex', flexDirection: 'column', position: 'fixed', top: 0, left: 0, zIndex: 50 }}>

        {/* India Flag Strip */}
        <div style={{ height: 4, background: 'linear-gradient(90deg, #FF9933 33%, #ffffff 33%, #ffffff 66%, #138808 66%)' }} />

        {/* Logo — clicks go home */}
        <div onClick={() => navigate('/')} style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 36, height: 36, background: '#fff', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14, color: '#1e3a5f' }}>JS</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 15, color: '#fff' }}>JanSetu AI</div>
              <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', fontFamily: 'Space Mono', letterSpacing: 1 }}>GOV INTELLIGENCE</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ padding: '16px 10px', flex: 1 }}>
          <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: 2, fontFamily: 'Space Mono', padding: '0 8px', marginBottom: 8 }}>Navigation</div>
          {navItems.map((item, i) => (
            <div key={i} className="nav-item" onClick={() => navigate(item.path)}
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 600, marginBottom: 2, color: item.active ? '#fff' : 'rgba(255,255,255,0.6)', background: item.active ? 'rgba(255,255,255,0.15)' : 'transparent', border: item.active ? '1px solid rgba(255,255,255,0.2)' : '1px solid transparent' }}>
              <span style={{ fontSize: 15 }}>{item.icon}</span>
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && <span style={{ background: '#dc2626', color: '#fff', fontSize: 9, padding: '2px 6px', borderRadius: 8, fontFamily: 'Space Mono' }}>{item.badge}</span>}
            </div>
          ))}

          {/* Role Badge */}
          {user && (
            <div style={{ margin: '16px 8px 0', padding: '10px 12px', background: 'rgba(255,255,255,0.06)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', fontFamily: 'Space Mono', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>Logged in as</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 20 }}>{user.avatar}</span>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>{user.name}</div>
                  <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', fontFamily: 'Space Mono' }}>{user.designation}</div>
                </div>
              </div>
              {user.dept && (
                <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.35)', marginTop: 4, lineHeight: 1.4 }}>{user.dept}</div>
              )}
            </div>
          )}
        </nav>

        {/* Footer */}
        <div style={{ padding: '14px 16px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ height: 3, background: 'linear-gradient(90deg, #FF9933 33%, #fff 33%, #fff 66%, #138808 66%)', borderRadius: 2, marginBottom: 10 }} />
          {user && (
            <button onClick={() => { logout(); navigate('/login') }}
              style={{ width: '100%', background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', color: '#fca5a5', padding: '7px', borderRadius: 6, fontSize: 11, cursor: 'pointer', fontWeight: 600, marginBottom: 8 }}>
              🚪 Sign Out
            </button>
          )}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 7, height: 7, background: '#4ade80', borderRadius: '50%', display: 'inline-block', boxShadow: '0 0 6px #4ade80' }} />
            <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', fontFamily: 'Space Mono' }}>🇮🇳 SYSTEM LIVE</span>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main style={{ marginLeft: 230, flex: 1, padding: 0 }}>

        {/* GOV STRIP */}
        <div style={{ background: dark ? '#0d1117' : '#1e3a5f', padding: '6px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', fontFamily: 'Space Mono', letterSpacing: 1 }}>
            🇮🇳 &nbsp;GOVERNMENT OF INDIA · JANSETU AI PLATFORM · DISTRICT MIRZAPUR
          </div>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontFamily: 'Space Mono' }}>
            Digital Democracy Initiative · 2026
          </div>
        </div>

        <div style={{ padding: '24px 28px' }}>

          {/* TOPBAR */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
            <div>
              <div style={{ fontSize: 21, fontWeight: 800, color: t.text }}>
                {user?.role === 'leader' ? '🏛️' : '📊'} Governance <span style={{ color: '#2563eb' }}>Intelligence</span> Dashboard
              </div>
              <div style={{ fontSize: 11, color: t.muted, fontFamily: 'Space Mono', marginTop: 3 }}>
                District: Mirzapur, Uttar Pradesh &nbsp;·&nbsp;
                {user?.role === 'leader' ? 'District Leadership View' : user?.role === 'admin' ? 'Administrator View' : 'Overview'}
                &nbsp;·&nbsp; Live Demo Data
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <button onClick={toggle} style={{ background: t.surface, border: `1px solid ${t.border}`, color: t.text, padding: '8px 14px', borderRadius: 8, fontSize: 12, cursor: 'pointer', fontWeight: 600 }}>
                {dark ? '☀️ Light' : '🌙 Dark'}
              </button>
              <div style={{ fontFamily: 'Space Mono', fontSize: 12, color: t.muted, background: t.surface, padding: '8px 14px', borderRadius: 8, border: `1px solid ${t.border}` }}>
                {time.toLocaleTimeString('en-IN', { hour12: false })}
              </div>
              <div onClick={() => navigate('/escalations')} style={{ background: dark ? 'rgba(220,38,38,0.1)' : '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '8px 16px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                🚨 4 Active Escalations ↗
              </div>
            </div>
          </div>

          {/* ROLE WELCOME BANNER */}
          {user && (
            <div style={{ background: user.role === 'leader' ? 'linear-gradient(135deg, #1e3a5f, #1e40af)' : user.role === 'admin' ? (dark ? 'rgba(37,99,235,0.08)' : '#eff6ff') : t.surface, border: user.role === 'leader' ? 'none' : `1px solid ${t.border}`, borderRadius: 12, padding: '14px 20px', marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 28 }}>{user.avatar}</span>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: user.role === 'leader' ? '#fff' : t.text }}>
                    Welcome, {user.name}
                  </div>
                  <div style={{ fontSize: 11, color: user.role === 'leader' ? 'rgba(255,255,255,0.6)' : t.muted, fontFamily: 'Space Mono' }}>
                    {user.designation} {user.dept ? `· ${user.dept}` : user.ward ? `· ${user.ward}` : ''}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {user.role === 'leader' && (
                  <button onClick={() => navigate('/brief')} style={{ background: '#fff', border: 'none', color: '#1e3a5f', padding: '8px 16px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
                    📄 View Exec Brief →
                  </button>
                )}
                {user.role === 'admin' && (
                  <button onClick={() => navigate('/escalations')} style={{ background: '#dc2626', border: 'none', color: '#fff', padding: '8px 16px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
                    ⚡ Handle Escalations →
                  </button>
                )}
              </div>
            </div>
          )}

          {/* KPI CARDS */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 20 }}>
            {[
              { label: 'Total Complaints', value: counts.total, color: '#2563eb', borderColor: '#bfdbfe', icon: '📋', change: '↑ 12% this week', sub: 'Since last Monday' },
              { label: 'Resolved', value: counts.resolved, color: '#16a34a', borderColor: '#bbf7d0', icon: '✅', change: '68% resolution rate', sub: 'Above district avg' },
              { label: 'Pending', value: counts.pending, color: '#d97706', borderColor: '#fde68a', icon: '⏳', change: 'SLA breach risk: 30%', sub: '89 near deadline' },
              { label: 'Escalated', value: counts.escalated, color: '#dc2626', borderColor: '#fecaca', icon: '🚨', change: '↑ 3 new today', sub: 'Needs attention' },
            ].map((k, i) => (
              <div key={i} className="kpi-card" style={{ background: t.surface, border: `1px solid ${dark ? t.border : k.borderColor}`, borderTop: `3px solid ${k.color}`, borderRadius: 12, padding: '18px 16px', position: 'relative', overflow: 'hidden', cursor: 'default', transition: 'all 0.2s' }}>
                <div style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: 1.5, color: t.muted, fontFamily: 'Space Mono', marginBottom: 8 }}>{k.label}</div>
                <div style={{ fontSize: 36, fontWeight: 800, color: k.color, lineHeight: 1, marginBottom: 4 }}>{k.value.toLocaleString('en-IN')}</div>
                <div style={{ fontSize: 11, color: k.color, fontWeight: 600, marginBottom: 2 }}>{k.change}</div>
                <div style={{ fontSize: 10, color: t.muted }}>{k.sub}</div>
                <div style={{ position: 'absolute', right: 14, top: 14, fontSize: 26, opacity: 0.1 }}>{k.icon}</div>
              </div>
            ))}
          </div>

          {/* WARD GIS + CATEGORY CHART */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 14, marginBottom: 16 }}>

            {/* WARD GIS */}
            <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: t.text }}>Ward Governance Intelligence Score</div>
                  <div style={{ fontSize: 11, color: t.muted, marginTop: 2 }}>AI-calculated performance index · Updated in real-time</div>
                </div>
                <div style={{ fontSize: 9, fontFamily: 'Space Mono', padding: '4px 10px', borderRadius: 6, background: dark ? 'rgba(37,99,235,0.15)' : '#eff6ff', color: '#2563eb', border: '1px solid #bfdbfe' }}>🤖 AI-SCORED</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
                {wards.map((w, i) => (
                  <div key={i} className="ward-card" style={{ background: scoreBg(w.score), border: `1px solid ${scoreColor(w.score)}25`, borderRadius: 10, padding: 12, textAlign: 'center', cursor: 'pointer', transition: 'all 0.2s' }}>
                    <div style={{ fontSize: 9, color: t.muted, fontFamily: 'Space Mono', textTransform: 'uppercase', marginBottom: 6 }}>W{w.number} — {w.name}</div>
                    <div style={{ fontSize: 34, fontWeight: 800, color: scoreColor(w.score), marginBottom: 4 }}>{w.score}</div>
                    <div style={{ height: 4, background: dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)', borderRadius: 2, overflow: 'hidden', marginBottom: 5 }}>
                      <div style={{ width: `${w.score}%`, height: '100%', background: scoreColor(w.score), borderRadius: 2 }} />
                    </div>
                    <div style={{ fontSize: 9, fontFamily: 'Space Mono', color: scoreColor(w.score), fontWeight: 700 }}>● {w.status}</div>
                  </div>
                ))}
              </div>
              {/* AI Insight */}
              <div style={{ marginTop: 14, background: dark ? 'rgba(220,38,38,0.07)' : '#fef2f2', border: `1px solid ${dark ? 'rgba(220,38,38,0.2)' : '#fecaca'}`, borderRadius: 10, padding: '12px 14px', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 18 }}>⚠️</span>
                <div>
                  <div style={{ fontSize: 10, color: '#dc2626', fontFamily: 'Space Mono', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>AI Insight</div>
                  <div style={{ fontSize: 12, color: t.text, lineHeight: 1.6 }}>
                    <span style={{ color: '#dc2626', fontWeight: 700 }}>Ward 3 (Ahraura)</span> GIS dropped 23 points in 14 days. Road & drainage clusters detected. Immediate intervention required.
                  </div>
                </div>
              </div>
            </div>

            {/* CATEGORY CHART */}
            <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: t.text, marginBottom: 4 }}>Complaints by Category</div>
              <div style={{ fontSize: 11, color: t.muted, marginBottom: 16 }}>This week's distribution across all wards</div>
              <ResponsiveContainer width="100%" height={170}>
                <BarChart data={categoryData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
                  <XAxis dataKey="name" tick={{ fill: t.muted, fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: t.muted, fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 8, color: t.text, fontSize: 12 }} cursor={{ fill: 'rgba(0,0,0,0.03)' }} />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {categoryData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {categoryData.map((c, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 8, color: t.text }}>
                      <span style={{ width: 8, height: 8, borderRadius: 2, background: c.color, display: 'inline-block' }} />
                      {c.name}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 60, height: 4, background: dark ? 'rgba(255,255,255,0.07)' : '#f1f5f9', borderRadius: 2, overflow: 'hidden' }}>
                        <div style={{ width: `${(c.value / 612) * 100}%`, height: '100%', background: c.color, borderRadius: 2 }} />
                      </div>
                      <span style={{ fontFamily: 'Space Mono', fontSize: 11, color: t.muted, minWidth: 30, textAlign: 'right', fontWeight: 700 }}>{c.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ESCALATIONS + TABLE */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 14, marginBottom: 16 }}>

            {/* ESCALATIONS */}
            <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: t.text }}>⚠️ Active Escalations</div>
                  <div style={{ fontSize: 11, color: t.muted, marginTop: 2 }}>Click any to manage</div>
                </div>
                <div onClick={() => navigate('/escalations')} style={{ fontSize: 9, fontFamily: 'Space Mono', padding: '4px 8px', borderRadius: 4, background: dark ? 'rgba(220,38,38,0.1)' : '#fef2f2', color: '#dc2626', border: '1px solid #fecaca', cursor: 'pointer' }}>
                  MANAGE ALL ↗
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {escalations.map((e, i) => (
                  <div key={i} className="esc-card" onClick={() => navigate('/escalations')}
                    style={{ background: dark ? (e.level === 'critical' ? 'rgba(220,38,38,0.06)' : 'rgba(217,119,6,0.06)') : (e.level === 'critical' ? '#fef2f2' : '#fffbeb'), borderLeft: `3px solid ${e.level === 'critical' ? '#dc2626' : '#d97706'}`, border: `1px solid ${e.level === 'critical' ? (dark ? 'rgba(220,38,38,0.2)' : '#fecaca') : (dark ? 'rgba(217,119,6,0.2)' : '#fde68a')}`, borderRadius: 8, padding: '10px 12px', cursor: 'pointer', transition: 'all 0.2s' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 700, color: t.text, marginBottom: 3 }}>{e.title}</div>
                        <div style={{ fontSize: 10, color: t.muted, fontFamily: 'Space Mono' }}>{e.ward} · {e.time}</div>
                      </div>
                      <div style={{ fontSize: 24, fontWeight: 800, color: e.level === 'critical' ? '#dc2626' : '#d97706', marginLeft: 12 }}>{e.count}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* COMPLAINT TABLE */}
            <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: t.text }}>Live Complaint Feed</div>
                  <div style={{ fontSize: 11, color: t.muted, marginTop: 2 }}>Most recent citizen submissions</div>
                </div>
                <div style={{ fontSize: 9, fontFamily: 'Space Mono', padding: '4px 8px', borderRadius: 4, background: dark ? 'rgba(22,163,74,0.1)' : '#f0fdf4', color: '#16a34a', border: '1px solid #bbf7d0' }}>● LIVE</div>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                  <thead>
                    <tr style={{ background: t.surface2 }}>
                      {['ID', 'Category', 'Ward', 'Priority', 'Status', 'Time'].map(h => (
                        <th key={h} style={{ textAlign: 'left', padding: '8px 10px', color: t.muted, fontFamily: 'Space Mono', fontSize: 9, textTransform: 'uppercase', letterSpacing: 1, borderBottom: `1px solid ${t.border}` }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {complaints.map((c, i) => (
                      <tr key={i} style={{ borderBottom: `1px solid ${t.border}` }}>
                        <td style={{ padding: '9px 10px', fontFamily: 'Space Mono', fontSize: 10, color: t.muted }}>{c.id}</td>
                        <td style={{ padding: '9px 10px', color: t.text }}>{c.cat}</td>
                        <td style={{ padding: '9px 10px', fontFamily: 'Space Mono', fontSize: 10, color: t.text }}>{c.ward}</td>
                        <td style={{ padding: '9px 10px' }}>
                          <span style={{ ...priorityStyle(c.priority), padding: '3px 8px', borderRadius: 20, fontSize: 10, fontFamily: 'Space Mono', fontWeight: 700 }}>{c.priority}</span>
                        </td>
                        <td style={{ padding: '9px 10px' }}>
                          <span style={{ ...statusStyle(c.status), padding: '3px 8px', borderRadius: 4, fontSize: 10, fontFamily: 'Space Mono' }}>{c.status}</span>
                        </td>
                        <td style={{ padding: '9px 10px', fontSize: 10, color: t.muted, fontFamily: 'Space Mono' }}>{c.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button onClick={() => navigate('/submit')} style={{ marginTop: 14, width: '100%', background: 'transparent', border: `1px solid ${t.border}`, color: t.muted, padding: '10px', borderRadius: 8, fontSize: 12, cursor: 'pointer', fontWeight: 600 }}>
                + Submit New Complaint
              </button>
            </div>
          </div>

          {/* TREND + QUICK STATS */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 14 }}>

            {/* TREND */}
            <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: t.text, marginBottom: 4 }}>7-Day Resolution Trend</div>
              <div style={{ fontSize: 11, color: t.muted, marginBottom: 16 }}>Complaints filed vs resolved vs escalated</div>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={trendData}>
                  <XAxis dataKey="day" tick={{ fill: t.muted, fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: t.muted, fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 8, color: t.text, fontSize: 12 }} />
                  <Line type="monotone" dataKey="filed" stroke="#2563eb" strokeWidth={2} dot={{ fill: '#2563eb', r: 3 }} name="Filed" />
                  <Line type="monotone" dataKey="resolved" stroke="#16a34a" strokeWidth={2} dot={{ fill: '#16a34a', r: 3 }} name="Resolved" />
                  <Line type="monotone" dataKey="escalated" stroke="#dc2626" strokeWidth={2} dot={{ fill: '#dc2626', r: 3 }} name="Escalated" />
                </LineChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', gap: 20, marginTop: 12, justifyContent: 'center' }}>
                {[['#2563eb', 'Filed'], ['#16a34a', 'Resolved'], ['#dc2626', 'Escalated']].map(([color, label]) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: t.muted }}>
                    <span style={{ width: 24, height: 3, background: color, borderRadius: 2, display: 'inline-block' }} />
                    {label}
                  </div>
                ))}
              </div>
            </div>

            {/* QUICK STATS */}
            <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: t.text, marginBottom: 4 }}>Quick Stats</div>
              {[
                { label: 'Best Ward', value: 'Ward 5 — Chunar', sub: 'GIS: 91/100 · Excellent', color: '#16a34a' },
                { label: 'Worst Ward', value: 'Ward 3 — Ahraura', sub: 'GIS: 38/100 · Critical', color: '#dc2626' },
                { label: 'Avg Resolution', value: '2.4 Days', sub: 'Down from 3.1 last week', color: '#2563eb' },
                { label: 'Satisfaction', value: '74%', sub: 'Based on 1,240 feedback', color: '#d97706' },
                { label: 'SLA Compliance', value: '68%', sub: '89 breaches this week', color: '#7c3aed' },
              ].map((s, i) => (
                <div key={i} style={{ background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 10, padding: '10px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: 10, color: t.muted, fontFamily: 'Space Mono', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 3 }}>{s.label}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: t.text }}>{s.value}</div>
                    <div style={{ fontSize: 10, color: t.muted, marginTop: 2 }}>{s.sub}</div>
                  </div>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: s.color, flexShrink: 0 }} />
                </div>
              ))}

              {/* Leader-only button */}
              {user?.role === 'leader' && (
                <button onClick={() => navigate('/brief')} style={{ marginTop: 4, background: '#1e3a5f', border: 'none', color: '#fff', padding: '10px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
                  📄 Generate Executive Brief →
                </button>
              )}
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}