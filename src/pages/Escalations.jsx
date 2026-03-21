import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

const initialEscalations = [
  {
    id: 'ESC-001', title: 'Road Collapse — Ahraura Market Gali', ward: 'Ward 3 — Ahraura',
    type: 'Road Infrastructure', count: 9, time: '2 hours ago', level: 'CRITICAL',
    desc: '9 complaints registered from a 200m radius within 48 hours. Two-wheeler accidents reported. PWD intervention required immediately.',
    status: 'Unresolved', dept: 'PWD — Public Works Department', gis: 38,
  },
  {
    id: 'ESC-002', title: 'Water Supply Failure — Lalganj Colony', ward: 'Ward 4 — Lalganj',
    type: 'Water & Drainage', count: 7, time: '5 hours ago', level: 'CRITICAL',
    desc: 'Water supply disrupted for 72+ hours. Recurring 3rd time in 30 days. Systemic pipe failure suspected. Jal Nigam audit required.',
    status: 'In Progress', dept: 'Jal Nigam — Water Authority', gis: 72,
  },
  {
    id: 'ESC-003', title: 'Street Lights Out — Civil Lines Sector B', ward: 'Ward 2 — Civil Lines',
    type: 'Street Lighting', count: 5, time: '1 day ago', level: 'WARNING',
    desc: '5 streetlights non-functional for 6 days. Night safety risk for residents. SLA breach in 48 hours if unresolved.',
    status: 'Open', dept: 'UPPCL — Electricity Department', gis: 61,
  },
  {
    id: 'ESC-004', title: 'Garbage Overflow — Majhawan Ward', ward: 'Ward 6 — Majhawan',
    type: 'Sanitation', count: 4, time: '6 hours ago', level: 'WARNING',
    desc: '4 overlapping location reports. Garbage not collected for 5 days. Health hazard risk. Nagar Palika schedule failure.',
    status: 'Open', dept: 'Nagar Palika — Sanitation Wing', gis: 44,
  },
]

const departments = [
  'PWD — Public Works Department',
  'Jal Nigam — Water Authority',
  'UPPCL — Electricity Department',
  'Nagar Palika — Sanitation Wing',
  'General Administration',
  'District Collector Office',
]

const navItems = [
  { icon: '🏠', label: 'Home', path: '/' },
  { icon: '📊', label: 'Dashboard', path: '/dashboard' },
  { icon: '📋', label: 'Complaints', path: '/submit', badge: 12 },
  { icon: '⚡', label: 'Escalations', path: '/escalations', active: true, badge: 4 },
  { icon: '🤖', label: 'AI Classifier', path: '/classifier' },
  { icon: '📄', label: 'Exec Brief', path: '/brief' },
]

export default function Escalations() {
  const navigate = useNavigate()
  const { dark, toggle } = useTheme()
  const [escalations, setEscalations] = useState(initialEscalations)
  const [assignModal, setAssignModal] = useState(null) // holds escalation id
  const [selectedDept, setSelectedDept] = useState('')
  const [resolvedIds, setResolvedIds] = useState([])
  const [toast, setToast] = useState(null)
  const [filterLevel, setFilterLevel] = useState('ALL')
  const [notes, setNotes] = useState({})

  const t = {
    bg: dark ? '#0a0d14' : '#f0f4f8',
    surface: dark ? '#111520' : '#ffffff',
    surface2: dark ? '#161c2d' : '#f8fafc',
    border: dark ? 'rgba(255,255,255,0.07)' : '#e2e8f0',
    text: dark ? '#e8eaf0' : '#1e293b',
    muted: dark ? '#6b7490' : '#64748b',
  }

  function showToast(msg, type = 'success') {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  function handleAssign(id) {
    if (!selectedDept) return
    setEscalations(prev => prev.map(e =>
      e.id === id ? { ...e, dept: selectedDept, status: 'In Progress' } : e
    ))
    showToast(`Assigned to ${selectedDept}`)
    setAssignModal(null)
    setSelectedDept('')
  }

  function handleResolve(id) {
    setEscalations(prev => prev.map(e =>
      e.id === id ? { ...e, status: 'Resolved' } : e
    ))
    setResolvedIds(prev => [...prev, id])
    showToast('Marked as Resolved ✅')
  }

  function handleEscalate(id) {
    setEscalations(prev => prev.map(e =>
      e.id === id ? { ...e, status: 'Escalated to DM', level: 'CRITICAL' } : e
    ))
    showToast('Escalated to District Magistrate 🚨', 'warning')
  }

  function handleNoteChange(id, val) {
    setNotes(prev => ({ ...prev, [id]: val }))
  }

  const filtered = escalations.filter(e => filterLevel === 'ALL' || e.level === filterLevel)
  const activeCount = escalations.filter(e => e.status !== 'Resolved').length
  const resolvedCount = escalations.filter(e => e.status === 'Resolved').length
  const criticalCount = escalations.filter(e => e.level === 'CRITICAL' && e.status !== 'Resolved').length

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: t.bg, fontFamily: 'Inter, sans-serif', color: t.text, transition: 'all 0.3s' }}>

      <style>{`
        * { transition: background 0.3s, color 0.2s; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 2px; }
        .esc-card:hover { box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
        textarea:focus { border-color: #2563eb !important; outline: none; }
      `}</style>

      {/* TOAST */}
      {toast && (
        <div style={{ position: 'fixed', top: 20, right: 20, zIndex: 1000, background: toast.type === 'warning' ? '#fef2f2' : '#f0fdf4', border: `1px solid ${toast.type === 'warning' ? '#fecaca' : '#bbf7d0'}`, borderRadius: 10, padding: '12px 20px', fontSize: 13, fontWeight: 600, color: toast.type === 'warning' ? '#dc2626' : '#16a34a', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
          {toast.msg}
        </div>
      )}

      {/* ASSIGN MODAL */}
      {assignModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: t.surface, borderRadius: 16, padding: 32, maxWidth: 440, width: '90%', border: `1px solid ${t.border}` }}>
            <div style={{ fontSize: 17, fontWeight: 800, color: t.text, marginBottom: 6 }}>Assign to Department</div>
            <div style={{ fontSize: 13, color: t.muted, marginBottom: 20 }}>
              Escalation: <strong>{escalations.find(e => e.id === assignModal)?.title}</strong>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
              {departments.map(dept => (
                <div key={dept} onClick={() => setSelectedDept(dept)}
                  style={{ padding: '12px 16px', borderRadius: 10, border: `1px solid ${selectedDept === dept ? '#2563eb' : t.border}`, background: selectedDept === dept ? (dark ? 'rgba(37,99,235,0.1)' : '#eff6ff') : t.surface2, cursor: 'pointer', fontSize: 13, color: t.text, fontWeight: selectedDept === dept ? 700 : 400 }}>
                  {selectedDept === dept ? '✓ ' : ''}{dept}
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => { setAssignModal(null); setSelectedDept('') }}
                style={{ flex: 1, background: 'transparent', border: `1px solid ${t.border}`, color: t.muted, padding: '11px', borderRadius: 10, fontSize: 13, cursor: 'pointer' }}>
                Cancel
              </button>
              <button onClick={() => handleAssign(assignModal)} disabled={!selectedDept}
                style={{ flex: 1, background: selectedDept ? '#1e3a5f' : (dark ? 'rgba(255,255,255,0.05)' : '#e2e8f0'), border: 'none', color: selectedDept ? '#fff' : t.muted, padding: '11px', borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: selectedDept ? 'pointer' : 'not-allowed' }}>
                Assign →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SIDEBAR */}
      <aside style={{ width: 230, minHeight: '100vh', background: '#1e3a5f', display: 'flex', flexDirection: 'column', position: 'fixed', top: 0, left: 0, zIndex: 50 }}>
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
          <span style={{ width: 7, height: 7, background: '#4ade80', borderRadius: '50%', display: 'inline-block', boxShadow: '0 0 6px #4ade80' }} />
          <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', fontFamily: 'Space Mono', marginLeft: 8 }}>🇮🇳 SYSTEM LIVE</span>
        </div>
      </aside>

      {/* MAIN */}
      <main style={{ marginLeft: 230, flex: 1, padding: 0 }}>

        {/* GOV STRIP */}
        <div style={{ background: dark ? '#0d1117' : '#1e3a5f', padding: '6px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', fontFamily: 'Space Mono', letterSpacing: 1 }}>🇮🇳 &nbsp;GOVERNMENT OF INDIA · JANSETU AI · ESCALATION MANAGEMENT</div>
          <button onClick={toggle} style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', padding: '3px 10px', borderRadius: 6, fontSize: 10, cursor: 'pointer' }}>
            {dark ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>

        <div style={{ padding: '24px 28px' }}>

          {/* TOPBAR */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <div>
              <div style={{ fontSize: 21, fontWeight: 800 }}>Active <span style={{ color: '#dc2626' }}>Escalations</span></div>
              <div style={{ fontSize: 11, color: t.muted, fontFamily: 'Space Mono', marginTop: 3 }}>District: Mirzapur, UP · Requiring immediate administrative action</div>
            </div>
            <button onClick={() => navigate('/dashboard')} style={{ background: '#1e3a5f', border: 'none', color: '#fff', padding: '8px 16px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
              ← Dashboard
            </button>
          </div>

          {/* KPI CARDS */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 24 }}>
            {[
              { label: 'Total Escalations', value: escalations.length, color: '#2563eb', border: '#bfdbfe' },
              { label: 'Critical', value: criticalCount, color: '#dc2626', border: '#fecaca' },
              { label: 'Resolved Today', value: resolvedCount, color: '#16a34a', border: '#bbf7d0' },
              { label: 'Avg Cluster Size', value: '6.25', color: '#d97706', border: '#fde68a' },
            ].map((k, i) => (
              <div key={i} style={{ background: t.surface, border: `1px solid ${dark ? t.border : k.border}`, borderTop: `3px solid ${k.color}`, borderRadius: 12, padding: 18 }}>
                <div style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: 1.5, color: t.muted, fontFamily: 'Space Mono', marginBottom: 8 }}>{k.label}</div>
                <div style={{ fontSize: 34, fontWeight: 800, color: k.color }}>{k.value}</div>
              </div>
            ))}
          </div>

          {/* FILTER BAR */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 20, alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: t.muted, fontFamily: 'Space Mono', marginRight: 4 }}>FILTER:</span>
            {['ALL', 'CRITICAL', 'WARNING'].map(level => (
              <button key={level} onClick={() => setFilterLevel(level)}
                style={{ padding: '6px 14px', borderRadius: 20, fontSize: 11, fontWeight: 700, fontFamily: 'Space Mono', cursor: 'pointer', border: `1px solid ${filterLevel === level ? (level === 'CRITICAL' ? '#dc2626' : level === 'WARNING' ? '#d97706' : '#2563eb') : t.border}`, background: filterLevel === level ? (level === 'CRITICAL' ? '#fef2f2' : level === 'WARNING' ? '#fffbeb' : '#eff6ff') : t.surface, color: filterLevel === level ? (level === 'CRITICAL' ? '#dc2626' : level === 'WARNING' ? '#d97706' : '#2563eb') : t.muted }}>
                {level}
              </button>
            ))}
            <div style={{ marginLeft: 'auto', fontSize: 12, color: t.muted }}>
              Showing {filtered.length} of {escalations.length} escalations
            </div>
          </div>

          {/* ESCALATION CARDS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {filtered.map((e) => {
              const isResolved = e.status === 'Resolved'
              const levelColor = e.level === 'CRITICAL' ? '#dc2626' : '#d97706'
              const levelBorder = e.level === 'CRITICAL' ? (dark ? 'rgba(220,38,38,0.2)' : '#fecaca') : (dark ? 'rgba(217,119,6,0.2)' : '#fde68a')
              const levelBg = e.level === 'CRITICAL' ? (dark ? 'rgba(220,38,38,0.05)' : '#fef2f2') : (dark ? 'rgba(217,119,6,0.05)' : '#fffbeb')

              return (
                <div key={e.id} className="esc-card" style={{ background: isResolved ? (dark ? 'rgba(22,163,74,0.05)' : '#f0fdf4') : t.surface, border: `1px solid ${isResolved ? (dark ? 'rgba(22,163,74,0.2)' : '#bbf7d0') : levelBorder}`, borderLeft: `4px solid ${isResolved ? '#16a34a' : levelColor}`, borderRadius: 14, padding: 24, transition: 'box-shadow 0.2s', opacity: isResolved ? 0.8 : 1 }}>

                  {/* CARD HEADER */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                        <span style={{ fontSize: 9, fontFamily: 'Space Mono', fontWeight: 700, padding: '3px 8px', borderRadius: 4, background: isResolved ? '#f0fdf4' : levelBg, color: isResolved ? '#16a34a' : levelColor, border: `1px solid ${isResolved ? '#bbf7d0' : levelBorder}` }}>
                          {isResolved ? 'RESOLVED' : e.level}
                        </span>
                        <span style={{ fontSize: 9, fontFamily: 'Space Mono', color: t.muted }}>{e.id}</span>
                        <span style={{ fontSize: 9, fontFamily: 'Space Mono', color: t.muted }}>· {e.time}</span>
                        {e.status === 'In Progress' && <span style={{ fontSize: 9, fontFamily: 'Space Mono', color: '#d97706', background: '#fffbeb', border: '1px solid #fde68a', padding: '2px 6px', borderRadius: 4 }}>IN PROGRESS</span>}
                        {e.status === 'Escalated to DM' && <span style={{ fontSize: 9, fontFamily: 'Space Mono', color: '#dc2626', background: '#fef2f2', border: '1px solid #fecaca', padding: '2px 6px', borderRadius: 4 }}>ESCALATED TO DM</span>}
                      </div>
                      <div style={{ fontSize: 17, fontWeight: 800, color: t.text, marginBottom: 8 }}>{e.title}</div>
                      <div style={{ fontSize: 13, color: t.muted, lineHeight: 1.6, marginBottom: 12 }}>{e.desc}</div>
                      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
                        <div style={{ fontSize: 12 }}><span style={{ color: t.muted }}>Ward: </span><span style={{ fontWeight: 600, color: t.text }}>{e.ward}</span></div>
                        <div style={{ fontSize: 12 }}><span style={{ color: t.muted }}>Type: </span><span style={{ fontWeight: 600, color: t.text }}>{e.type}</span></div>
                        <div style={{ fontSize: 12 }}><span style={{ color: t.muted }}>Assigned: </span><span style={{ fontWeight: 600, color: t.text }}>{e.dept}</span></div>
                        <div style={{ fontSize: 12 }}><span style={{ color: t.muted }}>Ward GIS: </span><span style={{ fontWeight: 700, color: e.gis < 50 ? '#dc2626' : '#d97706' }}>{e.gis}/100</span></div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'center', marginLeft: 24, flexShrink: 0 }}>
                      <div style={{ fontSize: 52, fontWeight: 800, color: isResolved ? '#16a34a' : levelColor, lineHeight: 1 }}>{e.count}</div>
                      <div style={{ fontSize: 10, color: t.muted, fontFamily: 'Space Mono' }}>COMPLAINTS</div>
                    </div>
                  </div>

                  {/* ADMIN NOTES */}
                  {!isResolved && (
                    <div style={{ marginBottom: 14 }}>
                      <div style={{ fontSize: 11, color: t.muted, fontFamily: 'Space Mono', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>Admin Notes</div>
                      <textarea
                        value={notes[e.id] || ''}
                        onChange={ev => handleNoteChange(e.id, ev.target.value)}
                        placeholder="Add action notes, observations, or instructions for department..."
                        rows={2}
                        style={{ width: '100%', background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 8, padding: '10px 12px', color: t.text, fontSize: 12, resize: 'none', boxSizing: 'border-box', fontFamily: 'inherit' }}
                      />
                    </div>
                  )}

                  {/* ACTION BUTTONS */}
                  <div style={{ display: 'flex', gap: 10, borderTop: `1px solid ${t.border}`, paddingTop: 14, flexWrap: 'wrap' }}>
                    {isResolved ? (
                      <div style={{ flex: 1, textAlign: 'center', fontSize: 13, fontWeight: 700, color: '#16a34a', padding: '10px' }}>
                        ✅ Resolved — No further action required
                      </div>
                    ) : (
                      <>
                        <button onClick={() => setAssignModal(e.id)}
                          style={{ flex: 1, background: '#1e3a5f', border: 'none', color: '#fff', padding: '10px 16px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer', minWidth: 140 }}>
                          🏢 Assign to Department
                        </button>
                        <button onClick={() => handleResolve(e.id)}
                          style={{ flex: 1, background: dark ? 'rgba(22,163,74,0.1)' : '#f0fdf4', border: '1px solid #bbf7d0', color: '#16a34a', padding: '10px 16px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer', minWidth: 120 }}>
                          ✅ Mark Resolved
                        </button>
                        <button onClick={() => handleEscalate(e.id)}
                          style={{ flex: 1, background: dark ? 'rgba(220,38,38,0.1)' : '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '10px 16px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer', minWidth: 160 }}>
                          🚨 Escalate to DM
                        </button>
                        <button
                          style={{ padding: '10px 14px', background: 'transparent', border: `1px solid ${t.border}`, color: t.muted, borderRadius: 8, fontSize: 12, cursor: 'pointer' }}
                          onClick={() => navigate('/brief')}>
                          📄 View Report
                        </button>
                      </>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* RESOLVED SUMMARY */}
          {resolvedCount > 0 && (
            <div style={{ marginTop: 24, background: dark ? 'rgba(22,163,74,0.06)' : '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 12, padding: 18, display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ fontSize: 32 }}>🎉</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#16a34a', marginBottom: 4 }}>
                  {resolvedCount} Escalation{resolvedCount > 1 ? 's' : ''} Resolved This Session
                </div>
                <div style={{ fontSize: 12, color: t.muted }}>
                  Great work. GIS scores for affected wards will update in the next cycle. Citizens will be notified automatically.
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  )
}