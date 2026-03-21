import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { useTheme } from '../context/ThemeContext'

const wardData = [
  { ward: 'W1 Katra', score: 84, total: 234, resolved: 196, escalated: 2, trend: 'up' },
  { ward: 'W2 Civil', score: 61, total: 312, resolved: 190, escalated: 8, trend: 'down' },
  { ward: 'W3 Ahraura', score: 38, total: 489, resolved: 186, escalated: 19, trend: 'down' },
  { ward: 'W4 Lalganj', score: 72, total: 267, resolved: 192, escalated: 5, trend: 'up' },
  { ward: 'W5 Chunar', score: 91, total: 178, resolved: 162, escalated: 0, trend: 'up' },
  { ward: 'W6 Majhawan', score: 44, total: 398, resolved: 174, escalated: 14, trend: 'down' },
]

const issues = [
  { category: '🛣️ Road / Pothole', count: 612, pct: 100, color: '#dc2626' },
  { category: '💧 Water / Drainage', count: 467, pct: 76, color: '#2563eb' },
  { category: '💡 Street Lighting', count: 354, pct: 58, color: '#d97706' },
  { category: '🗑️ Sanitation', count: 258, pct: 42, color: '#16a34a' },
  { category: '🌳 Parks', count: 89, pct: 15, color: '#7c3aed' },
]

const alerts = [
  { type: 'CRITICAL', text: 'Ward 3 (Ahraura) GIS dropped 23 points in 14 days — road & drainage cluster detected', color: '#dc2626', bg: '#fef2f2', border: '#fecaca' },
  { type: 'CRITICAL', text: 'Water pipe failure in Lalganj recurring 3rd time in 30 days — systemic issue confirmed', color: '#dc2626', bg: '#fef2f2', border: '#fecaca' },
  { type: 'WARNING', text: '89 complaints approaching SLA deadline — department reallocation needed within 48 hours', color: '#d97706', bg: '#fffbeb', border: '#fde68a' },
  { type: 'WARNING', text: 'Majhawan sanitation complaints up 34% week-on-week — escalation threshold approaching', color: '#d97706', bg: '#fffbeb', border: '#fde68a' },
]

const recommendations = [
  { num: '01', title: 'Immediate Infrastructure Audit — Ward 3', desc: 'Deploy PWD team to Ahraura. 9 road complaints from same 200m radius. GIS at 38 — lowest in district. Target resolution: 48 hours.', color: '#dc2626' },
  { num: '02', title: 'Pipeline Replacement — Lalganj Colony', desc: 'Water failure recurring 3rd time in 30 days. Temporary fixes not working. Permanent pipe replacement required. Estimated cost: ₹2.4L.', color: '#dc2626' },
  { num: '03', title: 'SLA Review — 89 Pending Complaints', desc: '89 complaints will breach SLA in 48 hours. Department-wise reallocation recommended. Priority: Road (34) and Water (28).', color: '#d97706' },
  { num: '04', title: 'Replicate Ward 5 Model District-Wide', desc: 'Chunar (GIS: 91) achieves 91% resolution in avg 18 hours. Study and replicate their workflow. Potential GIS gain: +15 points district avg.', color: '#16a34a' },
]

function scoreColor(s) {
  if (s >= 75) return '#16a34a'
  if (s >= 50) return '#d97706'
  return '#dc2626'
}

export default function ExecutiveBrief() {
  const navigate = useNavigate()
  const { dark, toggle } = useTheme()
  const [printing, setPrinting] = useState(false)

  const t = {
    bg: dark ? '#0a0d14' : '#f0f4f8',
    surface: dark ? '#111520' : '#ffffff',
    surface2: dark ? '#161c2d' : '#f8fafc',
    border: dark ? 'rgba(255,255,255,0.07)' : '#e2e8f0',
    text: dark ? '#e8eaf0' : '#1e293b',
    muted: dark ? '#6b7490' : '#64748b',
  }

  const navItems = [
    { icon: '🏠', label: 'Home', path: '/' },
    { icon: '📊', label: 'Dashboard', path: '/dashboard' },
    { icon: '📋', label: 'Complaints', path: '/submit', badge: 12 },
    { icon: '⚡', label: 'Escalations', path: '/escalations', badge: 4 },
    { icon: '🤖', label: 'AI Classifier', path: '/classifier' },
    { icon: '📄', label: 'Exec Brief', path: '/brief', active: true },
  ]

  function handlePrint() {
    setPrinting(true)
    setTimeout(() => { window.print(); setPrinting(false) }, 300)
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: t.bg, fontFamily: 'Inter, sans-serif', color: t.text, transition: 'all 0.3s' }}>

      <style>{`
        @media print {
          aside, .no-print { display: none !important; }
          main { margin-left: 0 !important; }
          body { background: white !important; }
        }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 2px; }
        * { transition: background 0.3s, color 0.2s; }
      `}</style>

      {/* SIDEBAR */}
      <aside style={{ width: 230, minHeight: '100vh', background: '#1e3a5f', display: 'flex', flexDirection: 'column', padding: 0, position: 'fixed', top: 0, left: 0, zIndex: 50 }}>
        <div style={{ height: 4, background: 'linear-gradient(90deg, #FF9933 33%, #ffffff 33%, #ffffff 66%, #138808 66%)' }} />
        <div onClick={() => navigate('/')} style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer' }}>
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
          {navItems.map((item, i) => (
            <div key={i} onClick={() => navigate(item.path)}
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 600, marginBottom: 2, color: item.active ? '#fff' : 'rgba(255,255,255,0.6)', background: item.active ? 'rgba(255,255,255,0.15)' : 'transparent', border: item.active ? '1px solid rgba(255,255,255,0.2)' : '1px solid transparent' }}>
              <span>{item.icon}</span>
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && <span style={{ background: '#dc2626', color: '#fff', fontSize: 9, padding: '2px 6px', borderRadius: 8 }}>{item.badge}</span>}
            </div>
          ))}
        </nav>
        <div style={{ padding: '14px 16px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ height: 3, background: 'linear-gradient(90deg, #FF9933 33%, #fff 33%, #fff 66%, #138808 66%)', borderRadius: 2, marginBottom: 10 }} />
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
            🇮🇳 &nbsp;GOVERNMENT OF INDIA · JANSETU AI · DISTRICT MIRZAPUR
          </div>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontFamily: 'Space Mono' }}>
            Digital Democracy Initiative · 2026
          </div>
        </div>

        <div style={{ padding: '24px 28px' }}>

          {/* TOPBAR */}
          <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <div>
              <div style={{ fontSize: 21, fontWeight: 800 }}>🤖 AI Executive <span style={{ color: '#2563eb' }}>Intelligence Brief</span></div>
              <div style={{ fontSize: 11, color: t.muted, fontFamily: 'Space Mono', marginTop: 3 }}>
                District: Mirzapur, UP &nbsp;·&nbsp; Week: March 17–23, 2026 &nbsp;·&nbsp; Auto-generated by JanSetu AI
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={toggle} style={{ background: t.surface, border: `1px solid ${t.border}`, color: t.text, padding: '8px 14px', borderRadius: 8, fontSize: 12, cursor: 'pointer', fontWeight: 600 }}>
                {dark ? '☀️ Light' : '🌙 Dark'}
              </button>
              <button onClick={() => navigate('/dashboard')} style={{ background: 'transparent', border: `1px solid ${t.border}`, color: t.muted, padding: '8px 14px', borderRadius: 8, fontSize: 12, cursor: 'pointer' }}>
                ← Dashboard
              </button>
              <button onClick={handlePrint} style={{ background: '#1e3a5f', border: 'none', color: '#fff', padding: '8px 18px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
                {printing ? 'Preparing...' : '📄 Export PDF'}
              </button>
            </div>
          </div>

          {/* BRIEF HEADER CARD */}
          <div style={{ background: 'linear-gradient(135deg, #1e3a5f, #1e40af)', borderRadius: 16, padding: 28, marginBottom: 20, color: '#fff', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontSize: 10, fontFamily: 'Space Mono', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 10 }}>🇮🇳 Confidential · For Leadership Use Only</div>
                <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 6 }}>Weekly Governance Intelligence Report</h1>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 20 }}>Mirzapur District, Uttar Pradesh &nbsp;·&nbsp; March 17–23, 2026</div>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  {[
                    { label: 'Total Filed', value: '2,847', color: '#93c5fd' },
                    { label: 'Resolved', value: '1,934', color: '#86efac' },
                    { label: 'Pending', value: '649', color: '#fde68a' },
                    { label: 'Escalated', value: '264', color: '#fca5a5' },
                    { label: 'Resolution Rate', value: '68%', color: '#86efac' },
                  ].map((s, i) => (
                    <div key={i} style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 10, padding: '10px 16px', textAlign: 'center', minWidth: 90 }}>
                      <div style={{ fontSize: 20, fontWeight: 800, color: s.color }}>{s.value}</div>
                      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', fontFamily: 'Space Mono', textTransform: 'uppercase', marginTop: 3 }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ textAlign: 'center', marginLeft: 24, flexShrink: 0 }}>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', fontFamily: 'Space Mono', marginBottom: 6, textTransform: 'uppercase' }}>District GIS</div>
                <div style={{ fontSize: 64, fontWeight: 800, color: '#fde68a', lineHeight: 1 }}>64</div>
                <div style={{ fontSize: 11, fontFamily: 'Space Mono', color: '#fde68a', marginTop: 4 }}>● AVERAGE</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>Out of 100</div>
              </div>
            </div>
          </div>

          {/* ALERTS */}
          <div style={{ background: t.surface, border: `1px solid ${dark ? 'rgba(220,38,38,0.2)' : '#fecaca'}`, borderRadius: 14, padding: 22, marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: t.text }}>⚠️ Alerts Requiring Leadership Attention</div>
              <div style={{ fontSize: 9, fontFamily: 'Space Mono', padding: '4px 10px', borderRadius: 4, background: dark ? 'rgba(220,38,38,0.1)' : '#fef2f2', color: '#dc2626', border: '1px solid #fecaca' }}>ACTION REQUIRED</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {alerts.map((a, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, background: dark ? (a.color === '#dc2626' ? 'rgba(220,38,38,0.07)' : 'rgba(217,119,6,0.07)') : a.bg, border: `1px solid ${dark ? (a.color === '#dc2626' ? 'rgba(220,38,38,0.2)' : 'rgba(217,119,6,0.2)') : a.border}`, borderLeft: `3px solid ${a.color}`, borderRadius: 8, padding: '12px 16px' }}>
                  <span style={{ fontSize: 9, fontFamily: 'Space Mono', fontWeight: 700, color: a.color, background: dark ? 'transparent' : a.bg, padding: '3px 6px', borderRadius: 4, border: `1px solid ${a.color}30`, whiteSpace: 'nowrap' }}>{a.type}</span>
                  <span style={{ fontSize: 13, color: t.text, lineHeight: 1.5 }}>{a.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* WARD SCORECARD + CHART */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 16, marginBottom: 20 }}>

            {/* WARD TABLE */}
            <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 14, padding: 22 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: t.text, marginBottom: 4 }}>Ward Performance Scorecard</div>
              <div style={{ fontSize: 11, color: t.muted, marginBottom: 16 }}>GIS Score = Resolution Rate (40%) + Escalation Penalty (30%) + Repeat Complaint Penalty (30%)</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                <thead>
                  <tr style={{ background: t.surface2 }}>
                    {['Ward', 'GIS', 'Total', 'Resolved', 'Escalated', 'Trend'].map(h => (
                      <th key={h} style={{ textAlign: 'left', padding: '8px 10px', color: t.muted, fontFamily: 'Space Mono', fontSize: 9, textTransform: 'uppercase', borderBottom: `1px solid ${t.border}` }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {wardData.map((w, i) => (
                    <tr key={i} style={{ borderBottom: `1px solid ${t.border}` }}>
                      <td style={{ padding: '10px', fontWeight: 600, color: t.text }}>{w.ward}</td>
                      <td style={{ padding: '10px', fontWeight: 800, color: scoreColor(w.score) }}>{w.score}</td>
                      <td style={{ padding: '10px', color: t.muted }}>{w.total}</td>
                      <td style={{ padding: '10px', color: '#16a34a', fontWeight: 600 }}>{w.resolved}</td>
                      <td style={{ padding: '10px', color: w.escalated > 5 ? '#dc2626' : t.muted, fontWeight: w.escalated > 5 ? 700 : 400 }}>{w.escalated}</td>
                      <td style={{ padding: '10px', color: w.trend === 'up' ? '#16a34a' : '#dc2626', fontWeight: 700, fontSize: 16 }}>{w.trend === 'up' ? '↑' : '↓'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* GIS CHART */}
            <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 14, padding: 22 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: t.text, marginBottom: 4 }}>GIS Score by Ward</div>
              <div style={{ fontSize: 11, color: t.muted, marginBottom: 16 }}>Visual comparison of all 6 wards</div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={wardData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
                  <XAxis dataKey="ward" tick={{ fill: t.muted, fontSize: 9 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fill: t.muted, fontSize: 9 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 8, color: t.text, fontSize: 12 }} cursor={{ fill: 'rgba(0,0,0,0.03)' }} />
                  <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                    {wardData.map((w, i) => <Cell key={i} fill={scoreColor(w.score)} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', gap: 14, justifyContent: 'center', marginTop: 12, flexWrap: 'wrap' }}>
                {[['#16a34a', 'Good (75+)'], ['#d97706', 'Average (50–74)'], ['#dc2626', 'Critical (<50)']].map(([color, label]) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: t.muted }}>
                    <span style={{ width: 10, height: 10, background: color, borderRadius: 2, display: 'inline-block' }} />
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* TOP ISSUES */}
          <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 14, padding: 22, marginBottom: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: t.text, marginBottom: 4 }}>Top Recurring Issues This Week</div>
            <div style={{ fontSize: 11, color: t.muted, marginBottom: 18 }}>By volume across all 6 wards</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {issues.map((issue, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ fontSize: 13, minWidth: 190, color: t.text }}>{issue.category}</div>
                  <div style={{ flex: 1, height: 8, background: dark ? 'rgba(255,255,255,0.06)' : '#f1f5f9', borderRadius: 4, overflow: 'hidden' }}>
                    <div style={{ width: `${issue.pct}%`, height: '100%', background: issue.color, borderRadius: 4 }} />
                  </div>
                  <div style={{ fontSize: 13, fontFamily: 'Space Mono', color: t.muted, minWidth: 36, textAlign: 'right', fontWeight: 700 }}>{issue.count}</div>
                </div>
              ))}
            </div>
          </div>

          {/* AI RECOMMENDATIONS */}
          <div style={{ background: dark ? '#111520' : '#fff', border: `1px solid ${dark ? 'rgba(37,99,235,0.2)' : '#bfdbfe'}`, borderRadius: 14, padding: 22, marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <div style={{ width: 32, height: 32, background: '#1e3a5f', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🤖</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: t.text }}>AI Recommendations for Leadership</div>
                <div style={{ fontSize: 11, color: t.muted }}>Generated by JanSetu AI · Confidence: High</div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {recommendations.map((r, i) => (
                <div key={i} style={{ background: t.surface2, border: `1px solid ${t.border}`, borderLeft: `3px solid ${r.color}`, borderRadius: 10, padding: '16px 18px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <span style={{ fontSize: 10, fontFamily: 'Space Mono', fontWeight: 800, color: r.color }}>{r.num}</span>
                    <div style={{ fontSize: 13, fontWeight: 700, color: t.text }}>{r.title}</div>
                  </div>
                  <div style={{ fontSize: 12, color: t.muted, lineHeight: 1.6 }}>{r.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* FOOTER */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderTop: `1px solid ${t.border}`, flexWrap: 'wrap', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ height: 3, width: 50, background: 'linear-gradient(90deg, #FF9933 33%, #fff 33%, #fff 66%, #138808 66%)', borderRadius: 2 }} />
              <span style={{ fontSize: 11, color: t.muted, fontFamily: 'Space Mono' }}>JANSETU AI · GOVERNANCE INTELLIGENCE ENGINE</span>
            </div>
            <span style={{ fontSize: 11, color: t.muted, fontFamily: 'Space Mono' }}>AUTO-GENERATED · MARCH 17–23, 2026</span>
            <button onClick={handlePrint} className="no-print" style={{ background: '#1e3a5f', border: 'none', color: '#fff', padding: '8px 18px', borderRadius: 8, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>
              📄 Export PDF
            </button>
          </div>

        </div>
      </main>
    </div>
  )
}