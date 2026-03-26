import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { useTheme } from '../context/ThemeContext'
import { briefAPI } from '../services/api'
import Sidebar from '../components/Sidebar'

function scoreColor(s) {
  if (s >= 80) return '#16a34a'
  if (s >= 60) return '#d97706'
  return '#dc2626'
}

const PRIORITY_COLORS = { CRITICAL: '#dc2626', HIGH: '#dc2626', MEDIUM: '#d97706', INFO: '#2563eb' }

export default function ExecutiveBrief() {
  const navigate = useNavigate()
  const { dark, toggle } = useTheme()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const t = {
    bg: dark ? '#0a0d14' : '#f0f4f8',
    surface: dark ? '#111520' : '#ffffff',
    surface2: dark ? '#161c2d' : '#f8fafc',
    border: dark ? 'rgba(255,255,255,0.07)' : '#e2e8f0',
    text: dark ? '#e8eaf0' : '#1e293b',
    muted: dark ? '#6b7490' : '#64748b',
  }

  useEffect(() => {
    async function load() {
      try {
        const res = await briefAPI.weekly()
        setData(res.data)
      } catch (err) {
        setError('Failed to load brief. Check backend connection.')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) return (
    <div style={{ display: 'flex', minHeight: '100vh', background: t.bg, fontFamily: 'Inter, sans-serif' }}>
      <Sidebar dark={dark} />
      <main style={{ marginLeft: 230, flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', color: t.muted }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>⏳</div>
          <div>Loading executive brief from database...</div>
        </div>
      </main>
    </div>
  )

  if (error) return (
    <div style={{ display: 'flex', minHeight: '100vh', background: t.bg, fontFamily: 'Inter, sans-serif' }}>
      <Sidebar dark={dark} />
      <main style={{ marginLeft: 230, flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', color: '#dc2626' }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>❌</div>
          <div>{error}</div>
        </div>
      </main>
    </div>
  )

  const wardChartData = (data?.wardScores || []).slice(0, 10).map(w => ({
    name: w.ward?.replace('Ward ', 'W') || '',
    score: w.score,
  }))

  const deptChartData = (data?.topIssues || []).map(d => ({
    name: d.department,
    count: d.count,
  }))

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: t.bg, fontFamily: 'Inter, sans-serif', color: t.text }}>
      <style>{`@media print{aside,.no-print{display:none!important}main{margin-left:0!important}}`}</style>
      <Sidebar dark={dark} />

      <main style={{ marginLeft: 230, flex: 1, padding: 0 }}>
        <div style={{ background: '#1e3a5f', padding: '6px 28px', display: 'flex', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', fontFamily: 'Space Mono' }}>🇮🇳 GOVERNMENT OF INDIA · EXECUTIVE INTELLIGENCE BRIEF</div>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontFamily: 'Space Mono' }}>CONFIDENTIAL · LEADERSHIP ONLY</div>
        </div>

        <div style={{ padding: '24px 28px' }}>

          <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
            <div>
              <div style={{ fontSize: 21, fontWeight: 800 }}>🤖 AI Executive <span style={{ color: '#2563eb' }}>Intelligence Brief</span></div>
              <div style={{ fontSize: 11, color: t.muted, fontFamily: 'Space Mono', marginTop: 3 }}>Auto-generated from real database · {data?.total || 0} complaints analyzed</div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={toggle} style={{ background: t.surface, border: `1px solid ${t.border}`, color: t.text, padding: '8px 14px', borderRadius: 8, fontSize: 12, cursor: 'pointer', fontWeight: 600 }}>{dark ? '☀️' : '🌙'}</button>
              <button onClick={() => navigate('/dashboard')} style={{ background: 'transparent', border: `1px solid ${t.border}`, color: t.muted, padding: '8px 14px', borderRadius: 8, fontSize: 12, cursor: 'pointer' }}>← Dashboard</button>
              <button onClick={() => window.print()} style={{ background: '#1e3a5f', border: 'none', color: '#fff', padding: '8px 18px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>📄 Export PDF</button>
            </div>
          </div>

          {/* HEADER CARD */}
          <div style={{ background: 'linear-gradient(135deg, #1e3a5f, #1e40af)', borderRadius: 14, padding: 26, marginBottom: 18, color: '#fff', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontSize: 10, fontFamily: 'Space Mono', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 10 }}>🇮🇳 Confidential · For Leadership Use Only</div>
                <div style={{ fontSize: 26, fontWeight: 800, marginBottom: 6 }}>Weekly Governance Intelligence Report</div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 20 }}>Real data from {data?.total} complaints across {data?.wardScores?.length} wards</div>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  {[
                    { label: 'Total', value: data?.total },
                    { label: 'Resolved', value: data?.resolved },
                    { label: 'Open', value: data?.open },
                    { label: 'Escalated', value: data?.escalated },
                    { label: 'Resolution Rate', value: `${data?.resolutionRate}%` },
                  ].map((s, i) => (
                    <div key={i} style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 10, padding: '10px 16px', textAlign: 'center', minWidth: 80 }}>
                      <div style={{ fontSize: 20, fontWeight: 800, color: '#93c5fd' }}>{s.value}</div>
                      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', fontFamily: 'Space Mono', textTransform: 'uppercase', marginTop: 3 }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ textAlign: 'center', marginLeft: 24, flexShrink: 0 }}>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', fontFamily: 'Space Mono', marginBottom: 4 }}>DISTRICT GIS</div>
                <div style={{ fontSize: 60, fontWeight: 800, color: '#fde68a', lineHeight: 1 }}>{data?.districtGIS}</div>
                <div style={{ fontSize: 10, fontFamily: 'Space Mono', color: '#fde68a', marginTop: 4 }}>
                  {data?.districtGIS >= 70 ? '● GOOD' : data?.districtGIS >= 45 ? '● AVERAGE' : '● CRITICAL'}
                </div>
              </div>
            </div>
          </div>

          {/* AI RECOMMENDATIONS */}
          <div style={{ background: t.surface, border: `1px solid ${dark ? 'rgba(220,38,38,0.2)' : '#fecaca'}`, borderRadius: 12, padding: 20, marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>⚠️ AI Recommendations for Leadership</div>
              <div style={{ fontSize: 9, fontFamily: 'Space Mono', padding: '4px 10px', borderRadius: 4, background: dark ? 'rgba(220,38,38,0.1)' : '#fef2f2', color: '#dc2626', border: '1px solid #fecaca' }}>ACTION REQUIRED</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {(data?.recommendations || []).map((r, i) => (
                <div key={i} style={{ background: t.surface2, border: `1px solid ${t.border}`, borderLeft: `3px solid ${PRIORITY_COLORS[r.priority] || '#2563eb'}`, borderRadius: 8, padding: '14px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <span style={{ fontSize: 9, fontFamily: 'Space Mono', fontWeight: 700, color: PRIORITY_COLORS[r.priority] || '#2563eb' }}>{r.priority}</span>
                    <div style={{ fontSize: 13, fontWeight: 700, color: t.text }}>{r.title}</div>
                  </div>
                  <div style={{ fontSize: 12, color: t.muted, lineHeight: 1.6 }}>{r.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* WARD CHART + TOP ISSUES */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 14, marginBottom: 16 }}>

            <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>Top 10 Ward GIS Scores</div>
              <div style={{ fontSize: 11, color: t.muted, marginBottom: 16 }}>Governance performance index per ward</div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={wardChartData} margin={{ left: -20 }}>
                  <XAxis dataKey="name" tick={{ fill: t.muted, fontSize: 9 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fill: t.muted, fontSize: 9 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 8, color: t.text, fontSize: 12 }} cursor={{ fill: 'rgba(0,0,0,0.03)' }} />
                  <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                    {wardChartData.map((w, i) => <Cell key={i} fill={scoreColor(w.score)} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 10, flexWrap: 'wrap' }}>
                {[['#16a34a', 'Good (80+)'], ['#d97706', 'Average (60–79)'], ['#dc2626', 'Critical (<60)']].map(([c, l]) => (
                  <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 10, color: t.muted }}>
                    <span style={{ width: 8, height: 8, background: c, borderRadius: 2, display: 'inline-block' }} />
                    {l}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>Top Issues by Department</div>
              <div style={{ fontSize: 11, color: t.muted, marginBottom: 16 }}>Volume from real complaint data</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {(data?.topIssues || []).map((issue, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ fontSize: 13, minWidth: 120, color: t.text }}>{issue.department}</div>
                    <div style={{ flex: 1, height: 8, background: dark ? 'rgba(255,255,255,0.06)' : '#f1f5f9', borderRadius: 4, overflow: 'hidden' }}>
                      <div style={{ width: `${Math.round((issue.count / (data?.total || 1)) * 100)}%`, height: '100%', background: '#2563eb', borderRadius: 4 }} />
                    </div>
                    <div style={{ fontSize: 12, fontFamily: 'Space Mono', color: t.muted, fontWeight: 700, minWidth: 30 }}>{issue.count}</div>
                  </div>
                ))}
              </div>

              {/* SENTIMENT SUMMARY */}
              {data?.sentiment && (
                <div style={{ marginTop: 20, background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 10, padding: 14 }}>
                  <div style={{ fontSize: 10, color: t.muted, fontFamily: 'Space Mono', textTransform: 'uppercase', marginBottom: 10 }}>🧠 Citizen Sentiment</div>
                  <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
                    {[
                      { icon: '😊', label: 'Positive', val: data.sentiment.positivePercent, color: '#16a34a' },
                      { icon: '😐', label: 'Neutral', val: data.sentiment.neutralPercent, color: '#d97706' },
                      { icon: '😠', label: 'Negative', val: data.sentiment.negativePercent, color: '#dc2626' },
                    ].map((s, i) => (
                      <div key={i}>
                        <div style={{ fontSize: 22 }}>{s.icon}</div>
                        <div style={{ fontSize: 16, fontWeight: 800, color: s.color }}>{s.val}%</div>
                        <div style={{ fontSize: 10, color: t.muted }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* BEST + WORST WARD */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 16 }}>
            {[
              { label: 'Best Performing Ward', ward: data?.bestWard, color: '#16a34a', bg: dark ? 'rgba(22,163,74,0.06)' : '#f0fdf4', border: '#bbf7d0', icon: '🏆' },
              { label: 'Needs Immediate Attention', ward: data?.worstWard, color: '#dc2626', bg: dark ? 'rgba(220,38,38,0.06)' : '#fef2f2', border: '#fecaca', icon: '⚠️' },
            ].map((item, i) => (
              <div key={i} style={{ background: item.bg, border: `1px solid ${item.border}`, borderRadius: 12, padding: 20 }}>
                <div style={{ fontSize: 10, color: t.muted, fontFamily: 'Space Mono', textTransform: 'uppercase', marginBottom: 10 }}>{item.label}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ fontSize: 36 }}>{item.icon}</div>
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 800, color: item.color }}>{item.ward?.ward}</div>
                    <div style={{ fontSize: 28, fontWeight: 800, color: item.color }}>GIS: {item.ward?.score}/100</div>
                    <div style={{ fontSize: 12, color: t.muted }}>{item.ward?.total} complaints · {item.ward?.resolved} resolved</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* FOOTER */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderTop: `1px solid ${t.border}`, flexWrap: 'wrap', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ height: 3, width: 50, background: 'linear-gradient(90deg, #FF9933 33%, #fff 33%, #fff 66%, #138808 66%)', borderRadius: 2 }} />
              <span style={{ fontSize: 11, color: t.muted, fontFamily: 'Space Mono' }}>JANSETU AI · AUTO-GENERATED FROM REAL DATABASE</span>
            </div>
            <button onClick={() => window.print()} className="no-print" style={{ background: '#1e3a5f', border: 'none', color: '#fff', padding: '8px 18px', borderRadius: 8, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>📄 Export PDF</button>
          </div>
        </div>
      </main>
    </div>
  )
}

