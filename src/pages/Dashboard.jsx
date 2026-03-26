import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import { complaintsAPI, wardsAPI, sentimentAPI } from '../services/api'
import Sidebar from '../components/Sidebar'

const DEPT_COLORS = { Roads: '#dc2626', Sanitation: '#2563eb', Maintenance: '#d97706', Parks: '#16a34a', Health: '#7c3aed' }

function KPI({ label, value, color, border, icon, change, loading }) {
  const { dark } = useTheme()
  return (
    <div style={{ background: dark ? '#111520' : '#fff', border: `1px solid ${dark ? 'rgba(255,255,255,0.07)' : border}`, borderTop: `3px solid ${color}`, borderRadius: 12, padding: '18px 16px', position: 'relative', overflow: 'hidden', transition: 'transform 0.2s' }}>
      <div style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: 1.5, color: dark ? '#6b7490' : '#64748b', fontFamily: 'Space Mono', marginBottom: 8 }}>{label}</div>
      <div style={{ fontSize: 36, fontWeight: 800, color, lineHeight: 1, marginBottom: 4 }}>
        {loading ? '...' : (typeof value === 'number' ? value.toLocaleString('en-IN') : value)}
      </div>
      <div style={{ fontSize: 11, color: dark ? '#6b7490' : '#64748b' }}>{change}</div>
      <div style={{ position: 'absolute', right: 14, top: 14, fontSize: 24, opacity: 0.1 }}>{icon}</div>
    </div>
  )
}

export default function Dashboard() {
  const navigate = useNavigate()
  const { dark, toggle } = useTheme()
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [wardData, setWardData] = useState([])
  const [complaints, setComplaints] = useState([])
  const [sentiment, setSentiment] = useState(null)
  const [loading, setLoading] = useState(true)
  const [time, setTime] = useState(new Date())

  const t = {
    bg: dark ? '#0a0d14' : '#f0f4f8',
    surface: dark ? '#111520' : '#ffffff',
    surface2: dark ? '#161c2d' : '#f8fafc',
    border: dark ? 'rgba(255,255,255,0.07)' : '#e2e8f0',
    text: dark ? '#e8eaf0' : '#1e293b',
    muted: dark ? '#6b7490' : '#64748b',
  }

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    async function load() {
      try {
        const [s, w, c, sent] = await Promise.all([
          complaintsAPI.getStats(),
          wardsAPI.getScores(),
          complaintsAPI.getAll({ limit: 10 }),
          sentimentAPI.analysis(),
        ])
        setStats(s.data)
        setWardData(w.data?.wards || [])
        setComplaints(c.data || [])
        setSentiment(sent.data?.overall)
      } catch (err) {
        console.error('Dashboard load error:', err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  function scoreColor(s) {
    if (s >= 80) return '#16a34a'
    if (s >= 60) return '#d97706'
    return '#dc2626'
  }

  const deptChartData = (stats?.departments || []).map(d => ({
    name: d.name,
    value: d.count,
    color: DEPT_COLORS[d.name] || '#94a3b8'
  }))

  const topWards = wardData.slice(0, 8)

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: t.bg, fontFamily: 'Inter, sans-serif', color: t.text }}>
      <style>{`.hover-card:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(0,0,0,0.1)}`}</style>
      <Sidebar dark={dark} />

      <main style={{ marginLeft: 230, flex: 1, padding: 0 }}>
        {/* GOV STRIP */}
        <div style={{ background: '#1e3a5f', padding: '6px 28px', display: 'flex', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', fontFamily: 'Space Mono' }}>🇮🇳 GOVERNMENT OF INDIA · JANSETU AI · GOVERNANCE INTELLIGENCE</div>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontFamily: 'Space Mono' }}>Digital Democracy Initiative · 2026</div>
        </div>

        <div style={{ padding: '24px 28px' }}>

          {/* TOPBAR */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
            <div>
              <div style={{ fontSize: 21, fontWeight: 800 }}>Governance <span style={{ color: '#2563eb' }}>Intelligence</span> Dashboard</div>
              <div style={{ fontSize: 11, color: t.muted, fontFamily: 'Space Mono', marginTop: 3 }}>
                Real Data · {stats?.total || 0} Complaints · {wardData.length} Wards
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <button onClick={toggle} style={{ background: t.surface, border: `1px solid ${t.border}`, color: t.text, padding: '8px 14px', borderRadius: 8, fontSize: 12, cursor: 'pointer', fontWeight: 600 }}>
                {dark ? '☀️ Light' : '🌙 Dark'}
              </button>
              <div style={{ fontFamily: 'Space Mono', fontSize: 12, color: t.muted, background: t.surface, padding: '8px 14px', borderRadius: 8, border: `1px solid ${t.border}` }}>
                {time.toLocaleTimeString('en-IN', { hour12: false })}
              </div>
              <div onClick={() => navigate('/escalations')} style={{ background: dark ? 'rgba(220,38,38,0.1)' : '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '8px 16px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
                ⚡ Escalations ↗
              </div>
            </div>
          </div>

          {/* WELCOME BANNER */}
          {user && (
            <div style={{ background: 'linear-gradient(135deg, #1e3a5f, #1e40af)', borderRadius: 12, padding: '14px 20px', marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#fff' }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>Welcome, {user.name}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', fontFamily: 'Space Mono' }}>{user.designation} {user.dept ? `· ${user.dept}` : ''}</div>
              </div>
              {user.role === 'leader' && (
                <button onClick={() => navigate('/brief')} style={{ background: '#fff', border: 'none', color: '#1e3a5f', padding: '8px 16px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
                  📄 Executive Brief →
                </button>
              )}
            </div>
          )}

          {/* KPI CARDS */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 20 }}>
            <KPI label="Total Complaints" value={stats?.total} color="#2563eb" border="#bfdbfe" icon="📋" change={`${stats?.departments?.[0]?.name || ''} top category`} loading={loading} />
            <KPI label="Resolved" value={stats?.resolved} color="#16a34a" border="#bbf7d0" icon="✅" change={`${stats?.resolutionRate || 0}% resolution rate`} loading={loading} />
            <KPI label="In Progress" value={stats?.inProgress} color="#d97706" border="#fde68a" icon="⏳" change={`${stats?.open || 0} open complaints`} loading={loading} />
            <KPI label="Escalated" value={stats?.escalated} color="#dc2626" border="#fecaca" icon="🚨" change="Needs immediate action" loading={loading} />
          </div>

          {/* WARD GIS + DEPT CHART */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 14, marginBottom: 16 }}>

            {/* WARD GIS */}
            <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>Ward GIS Scores</div>
                  <div style={{ fontSize: 11, color: t.muted, marginTop: 2 }}>AI-calculated governance performance per ward</div>
                </div>
                <div style={{ fontSize: 9, fontFamily: 'Space Mono', padding: '4px 10px', borderRadius: 6, background: dark ? 'rgba(37,99,235,0.15)' : '#eff6ff', color: '#2563eb', border: '1px solid #bfdbfe' }}>🤖 AI-SCORED</div>
              </div>
              {loading ? (
                <div style={{ textAlign: 'center', padding: 40, color: t.muted }}>Loading ward data...</div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
                  {topWards.map((w, i) => (
                    <div key={i} style={{ background: dark ? '#161c2d' : (w.score >= 70 ? '#f0fdf4' : w.score >= 45 ? '#fffbeb' : '#fef2f2'), border: `1px solid ${scoreColor(w.score)}25`, borderRadius: 8, padding: '10px 8px', textAlign: 'center' }}>
                      <div style={{ fontSize: 9, color: t.muted, fontFamily: 'Space Mono', marginBottom: 4 }}>{w.ward_name}</div>
                      <div style={{ fontSize: 26, fontWeight: 800, color: scoreColor(w.score), marginBottom: 3 }}>{w.score}</div>
                      <div style={{ height: 3, background: dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)', borderRadius: 2, overflow: 'hidden' }}>
                        <div style={{ width: `${w.score}%`, height: '100%', background: scoreColor(w.score) }} />
                      </div>
                      <div style={{ fontSize: 8, fontFamily: 'Space Mono', color: scoreColor(w.score), marginTop: 4, fontWeight: 700 }}>{w.status}</div>
                    </div>
                  ))}
                </div>
              )}
              {!loading && wardData.length > 8 && (
                <div style={{ textAlign: 'center', marginTop: 12, fontSize: 12, color: t.muted }}>
                  + {wardData.length - 8} more wards · Avg District GIS: <strong style={{ color: '#2563eb' }}>{Math.round(wardData.reduce((s, w) => s + w.score, 0) / wardData.length)}</strong>
                </div>
              )}
            </div>

            {/* DEPT CHART */}
            <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>Complaints by Department</div>
              <div style={{ fontSize: 11, color: t.muted, marginBottom: 16 }}>Real data from {stats?.total || 0} complaints</div>
              {loading ? (
                <div style={{ textAlign: 'center', padding: 40, color: t.muted }}>Loading...</div>
              ) : (
                <>
                  <ResponsiveContainer width="100%" height={160}>
                    <BarChart data={deptChartData} margin={{ left: -20 }}>
                      <XAxis dataKey="name" tick={{ fill: t.muted, fontSize: 9 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: t.muted, fontSize: 9 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 8, fontSize: 12, color: t.text }} cursor={{ fill: 'rgba(0,0,0,0.03)' }} />
                      <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                        {deptChartData.map((d, i) => <Cell key={i} fill={d.color} />)}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 12 }}>
                    {deptChartData.map((d, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12 }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span style={{ width: 8, height: 8, borderRadius: 2, background: d.color, display: 'inline-block' }} />
                          {d.name}
                        </span>
                        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                          <div style={{ width: 50, height: 4, background: dark ? 'rgba(255,255,255,0.07)' : '#f1f5f9', borderRadius: 2, overflow: 'hidden' }}>
                            <div style={{ width: `${Math.round((d.value / (stats?.total || 1)) * 100)}%`, height: '100%', background: d.color }} />
                          </div>
                          <span style={{ fontFamily: 'Space Mono', fontSize: 11, color: t.muted, fontWeight: 700 }}>{d.value}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* SENTIMENT + COMPLAINTS TABLE */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 14, marginBottom: 16 }}>

            {/* SENTIMENT */}
            <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>🧠 Citizen Sentiment</div>
              <div style={{ fontSize: 11, color: t.muted, marginBottom: 16 }}>AI analysis of all complaint text</div>
              {loading || !sentiment ? (
                <div style={{ textAlign: 'center', padding: 20, color: t.muted }}>Analyzing...</div>
              ) : (
                <>
                  <div style={{ textAlign: 'center', marginBottom: 16 }}>
                    <div style={{ fontSize: 40 }}>
                      {sentiment.overall === 'POSITIVE' ? '😊' : sentiment.overall === 'NEGATIVE' ? '😠' : '😐'}
                    </div>
                    <div style={{ fontSize: 16, fontWeight: 800, color: sentiment.overall === 'POSITIVE' ? '#16a34a' : sentiment.overall === 'NEGATIVE' ? '#dc2626' : '#d97706' }}>
                      {sentiment.overall} Overall
                    </div>
                    <div style={{ fontSize: 12, color: t.muted, marginTop: 4 }}>Score: {sentiment.overallScore}/100</div>
                  </div>
                  {[
                    { label: '😊 Positive', val: sentiment.positivePercent, color: '#16a34a', count: sentiment.positive },
                    { label: '😐 Neutral', val: sentiment.neutralPercent, color: '#d97706', count: sentiment.neutral },
                    { label: '😠 Negative', val: sentiment.negativePercent, color: '#dc2626', count: sentiment.negative },
                  ].map((s, i) => (
                    <div key={i} style={{ marginBottom: 10 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                        <span style={{ color: t.text }}>{s.label}</span>
                        <span style={{ fontWeight: 700, color: s.color, fontFamily: 'Space Mono' }}>{s.val}%</span>
                      </div>
                      <div style={{ height: 6, background: dark ? 'rgba(255,255,255,0.06)' : '#f1f5f9', borderRadius: 3, overflow: 'hidden' }}>
                        <div style={{ width: `${s.val}%`, height: '100%', background: s.color, borderRadius: 3 }} />
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>

            {/* COMPLAINTS TABLE */}
            <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>Recent Complaints</div>
                  <div style={{ fontSize: 11, color: t.muted, marginTop: 2 }}>Live from database</div>
                </div>
                <div style={{ fontSize: 9, fontFamily: 'Space Mono', padding: '4px 8px', borderRadius: 4, background: dark ? 'rgba(22,163,74,0.1)' : '#f0fdf4', color: '#16a34a', border: '1px solid #bbf7d0' }}>● LIVE</div>
              </div>
              {loading ? (
                <div style={{ textAlign: 'center', padding: 40, color: t.muted }}>Loading complaints...</div>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                    <thead>
                      <tr style={{ background: t.surface2 }}>
                        {['Ward', 'Complaint', 'Dept', 'Status'].map(h => (
                          <th key={h} style={{ textAlign: 'left', padding: '7px 10px', color: t.muted, fontFamily: 'Space Mono', fontSize: 9, textTransform: 'uppercase', borderBottom: `1px solid ${t.border}` }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {complaints.map((c, i) => {
                        const statusStyle = c.status === 'Resolved' ? { color: '#16a34a', bg: '#f0fdf4' }
                          : c.status === 'In Progress' ? { color: '#d97706', bg: '#fffbeb' }
                          : { color: '#2563eb', bg: '#eff6ff' }
                        return (
                          <tr key={i} style={{ borderBottom: `1px solid ${t.border}` }}>
                            <td style={{ padding: '8px 10px', fontFamily: 'Space Mono', fontSize: 10, color: t.muted, whiteSpace: 'nowrap' }}>W{c.ward_complaint}</td>
                            <td style={{ padding: '8px 10px', color: t.text, maxWidth: 200 }}>
                              <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={c.complaint_text}>
                                {c.complaint_text?.substring(0, 45)}...
                              </div>
                            </td>
                            <td style={{ padding: '8px 10px', whiteSpace: 'nowrap' }}>
                              <span style={{ fontSize: 10, color: DEPT_COLORS[c.department] || t.muted, fontWeight: 600 }}>{c.department}</span>
                            </td>
                            <td style={{ padding: '8px 10px' }}>
                              <span style={{ fontSize: 10, fontFamily: 'Space Mono', color: statusStyle.color, background: statusStyle.bg, padding: '2px 8px', borderRadius: 4 }}>{c.status}</span>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* RESOLUTION RATE */}
          <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>District Performance Summary</div>
            <div style={{ fontSize: 11, color: t.muted, marginBottom: 16 }}>Key metrics from real data</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 14 }}>
              {[
                { label: 'Resolution Rate', value: `${stats?.resolutionRate || 0}%`, color: '#16a34a', target: '70%' },
                { label: 'Total Wards', value: wardData.length, color: '#2563eb', target: 'Active' },
                { label: 'Best Ward GIS', value: wardData.length ? Math.max(...wardData.map(w => w.score)) : '-', color: '#16a34a', target: 'Excellent' },
                { label: 'Worst Ward GIS', value: wardData.length ? Math.min(...wardData.map(w => w.score)) : '-', color: '#dc2626', target: 'Critical' },
                { label: 'Avg Ward GIS', value: wardData.length ? Math.round(wardData.reduce((s, w) => s + w.score, 0) / wardData.length) : '-', color: '#d97706', target: 'Target: 70' },
              ].map((s, i) => (
                <div key={i} style={{ background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 10, padding: '14px 12px', textAlign: 'center' }}>
                  <div style={{ fontSize: 10, color: t.muted, fontFamily: 'Space Mono', textTransform: 'uppercase', marginBottom: 6 }}>{s.label}</div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: s.color, marginBottom: 4 }}>{loading ? '...' : s.value}</div>
                  <div style={{ fontSize: 10, color: t.muted }}>{s.target}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}