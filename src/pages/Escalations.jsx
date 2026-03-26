import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { escalationsAPI } from '../services/api'
import Sidebar from '../components/Sidebar'

const DEPARTMENTS = ['PWD — Roads', 'Jal Nigam — Water', 'UPPCL — Electricity', 'Nagar Palika — Sanitation', 'Health Department', 'District Collector']

export default function Escalations() {
  const navigate = useNavigate()
  const { dark, toggle } = useTheme()
  const [escalations, setEscalations] = useState([])
  const [loading, setLoading] = useState(true)
  const [assignModal, setAssignModal] = useState(null)
  const [selectedDept, setSelectedDept] = useState('')
  const [toast, setToast] = useState(null)
  const [filter, setFilter] = useState('ALL')
  const [notes, setNotes] = useState({})

  const t = {
    bg: dark ? '#0a0d14' : '#f0f4f8',
    surface: dark ? '#111520' : '#ffffff',
    surface2: dark ? '#161c2d' : '#f8fafc',
    border: dark ? 'rgba(255,255,255,0.07)' : '#e2e8f0',
    text: dark ? '#e8eaf0' : '#1e293b',
    muted: dark ? '#6b7490' : '#64748b',
  }

  useEffect(() => { loadEscalations() }, [])

  async function loadEscalations() {
    try {
      const res = await escalationsAPI.getAll()
      setEscalations(res.data || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  function showToast(msg, type = 'success') {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  async function handleAssign(id) {
    if (!selectedDept) return
    try {
      await escalationsAPI.assign(id, { department: selectedDept, admin_notes: notes[id] || '' })
      setEscalations(prev => prev.map(e => e.id === id ? { ...e, department: selectedDept, status: 'In Progress' } : e))
      showToast(`Assigned to ${selectedDept}`)
      setAssignModal(null)
      setSelectedDept('')
    } catch { showToast('Failed to assign', 'error') }
  }

  async function handleResolve(id) {
    try {
      await escalationsAPI.resolve(id)
      setEscalations(prev => prev.map(e => e.id === id ? { ...e, status: 'Resolved', is_escalated: false } : e))
      showToast('Marked as Resolved ✅')
    } catch { showToast('Failed to resolve', 'error') }
  }

  async function handleEscalateDM(id) {
    try {
      await escalationsAPI.escalateDM(id)
      setEscalations(prev => prev.map(e => e.id === id ? { ...e, escalated_to_dm: true } : e))
      showToast('Escalated to District Magistrate 🚨', 'warning')
    } catch { showToast('Failed to escalate', 'error') }
  }

  const filtered = escalations.filter(e => {
    if (filter === 'ALL') return true
    if (filter === 'RESOLVED') return e.status === 'Resolved'
    if (filter === 'OPEN') return e.status !== 'Resolved'
    return true
  })

  const resolved = escalations.filter(e => e.status === 'Resolved').length

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: t.bg, fontFamily: 'Inter, sans-serif', color: t.text }}>
      <style>{`textarea:focus{border-color:#2563eb!important;outline:none}`}</style>

      {toast && (
        <div style={{ position: 'fixed', top: 20, right: 20, zIndex: 1000, background: toast.type === 'warning' ? '#fef2f2' : toast.type === 'error' ? '#fef2f2' : '#f0fdf4', border: `1px solid ${toast.type === 'success' ? '#bbf7d0' : '#fecaca'}`, borderRadius: 10, padding: '12px 20px', fontSize: 13, fontWeight: 600, color: toast.type === 'success' ? '#16a34a' : '#dc2626', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', zIndex: 999 }}>
          {toast.msg}
        </div>
      )}

      {assignModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: t.surface, borderRadius: 16, padding: 28, maxWidth: 420, width: '90%', border: `1px solid ${t.border}` }}>
            <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 16 }}>Assign to Department</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
              {DEPARTMENTS.map(dept => (
                <div key={dept} onClick={() => setSelectedDept(dept)}
                  style={{ padding: '10px 14px', borderRadius: 8, border: `1px solid ${selectedDept === dept ? '#2563eb' : t.border}`, background: selectedDept === dept ? (dark ? 'rgba(37,99,235,0.1)' : '#eff6ff') : t.surface2, cursor: 'pointer', fontSize: 13, color: t.text, fontWeight: selectedDept === dept ? 700 : 400 }}>
                  {selectedDept === dept ? '✓ ' : ''}{dept}
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => { setAssignModal(null); setSelectedDept('') }} style={{ flex: 1, background: 'transparent', border: `1px solid ${t.border}`, color: t.muted, padding: 10, borderRadius: 8, fontSize: 13, cursor: 'pointer' }}>Cancel</button>
              <button onClick={() => handleAssign(assignModal)} disabled={!selectedDept} style={{ flex: 1, background: selectedDept ? '#1e3a5f' : '#e2e8f0', border: 'none', color: selectedDept ? '#fff' : '#94a3b8', padding: 10, borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: selectedDept ? 'pointer' : 'not-allowed' }}>Assign →</button>
            </div>
          </div>
        </div>
      )}

      <Sidebar dark={dark} />

      <main style={{ marginLeft: 230, flex: 1, padding: 0 }}>
        <div style={{ background: '#1e3a5f', padding: '6px 28px', display: 'flex', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', fontFamily: 'Space Mono' }}>🇮🇳 GOVERNMENT OF INDIA · ESCALATION MANAGEMENT</div>
          <button onClick={toggle} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', padding: '3px 10px', borderRadius: 6, fontSize: 10, cursor: 'pointer' }}>{dark ? '☀️' : '🌙'}</button>
        </div>

        <div style={{ padding: '24px 28px' }}>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
            <div>
              <div style={{ fontSize: 21, fontWeight: 800 }}>Active <span style={{ color: '#dc2626' }}>Escalations</span></div>
              <div style={{ fontSize: 11, color: t.muted, fontFamily: 'Space Mono', marginTop: 3 }}>{escalations.length} total · {resolved} resolved · Real database</div>
            </div>
            <button onClick={() => navigate('/dashboard')} style={{ background: '#1e3a5f', border: 'none', color: '#fff', padding: '8px 16px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>← Dashboard</button>
          </div>

          {/* KPIs */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 22 }}>
            {[
              { label: 'Total', value: escalations.length, color: '#2563eb', border: '#bfdbfe' },
              { label: 'Open', value: escalations.filter(e => e.status === 'Open').length, color: '#d97706', border: '#fde68a' },
              { label: 'In Progress', value: escalations.filter(e => e.status === 'In Progress').length, color: '#7c3aed', border: '#ddd6fe' },
              { label: 'Resolved', value: resolved, color: '#16a34a', border: '#bbf7d0' },
            ].map((k, i) => (
              <div key={i} style={{ background: t.surface, border: `1px solid ${dark ? t.border : k.border}`, borderTop: `3px solid ${k.color}`, borderRadius: 12, padding: 16 }}>
                <div style={{ fontSize: 9, color: t.muted, fontFamily: 'Space Mono', textTransform: 'uppercase', marginBottom: 8 }}>{k.label}</div>
                <div style={{ fontSize: 32, fontWeight: 800, color: k.color }}>{loading ? '...' : k.value}</div>
              </div>
            ))}
          </div>

          {/* FILTER */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 18, alignItems: 'center' }}>
            <span style={{ fontSize: 11, color: t.muted, fontFamily: 'Space Mono' }}>FILTER:</span>
            {['ALL', 'OPEN', 'RESOLVED'].map(f => (
              <button key={f} onClick={() => setFilter(f)}
                style={{ padding: '6px 14px', borderRadius: 20, fontSize: 11, fontWeight: 700, fontFamily: 'Space Mono', cursor: 'pointer', border: `1px solid ${filter === f ? '#2563eb' : t.border}`, background: filter === f ? (dark ? 'rgba(37,99,235,0.1)' : '#eff6ff') : t.surface, color: filter === f ? '#2563eb' : t.muted }}>
                {f}
              </button>
            ))}
            <span style={{ marginLeft: 'auto', fontSize: 12, color: t.muted }}>Showing {filtered.length} of {escalations.length}</span>
          </div>

          {/* LOADING */}
          {loading && (
            <div style={{ textAlign: 'center', padding: 60, color: t.muted }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>⏳</div>
              <div>Loading escalations from database...</div>
            </div>
          )}

          {/* EMPTY */}
          {!loading && filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: 60, color: t.muted, background: t.surface, borderRadius: 12, border: `1px solid ${t.border}` }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>✅</div>
              <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>No Escalations Found</div>
              <div style={{ fontSize: 13 }}>All escalated complaints have been resolved.</div>
            </div>
          )}

          {/* CARDS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {filtered.map(e => {
              const isResolved = e.status === 'Resolved'
              const borderColor = isResolved ? '#16a34a' : e.escalated_to_dm ? '#7c3aed' : '#dc2626'
              return (
                <div key={e.id} style={{ background: t.surface, border: `1px solid ${isResolved ? '#bbf7d0' : dark ? 'rgba(220,38,38,0.2)' : '#fecaca'}`, borderLeft: `4px solid ${borderColor}`, borderRadius: 12, padding: 22, opacity: isResolved ? 0.8 : 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
                        <span style={{ fontSize: 9, fontFamily: 'Space Mono', fontWeight: 700, padding: '3px 8px', borderRadius: 4, background: isResolved ? '#f0fdf4' : '#fef2f2', color: isResolved ? '#16a34a' : '#dc2626', border: `1px solid ${isResolved ? '#bbf7d0' : '#fecaca'}` }}>
                          {isResolved ? 'RESOLVED' : 'ESCALATED'}
                        </span>
                        {e.escalated_to_dm && !isResolved && <span style={{ fontSize: 9, fontFamily: 'Space Mono', fontWeight: 700, padding: '3px 8px', borderRadius: 4, background: '#f5f3ff', color: '#7c3aed', border: '1px solid #ddd6fe' }}>DM NOTIFIED</span>}
                        <span style={{ fontSize: 9, color: t.muted, fontFamily: 'Space Mono' }}>{e.status} · Ward {e.ward_complaint}</span>
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: t.text, marginBottom: 6, lineHeight: 1.4 }}>{e.complaint_text}</div>
                      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: 12, color: t.muted }}>
                        <span>📍 {e.street}</span>
                        <span>🏢 {e.department}</span>
                        <span>📅 {e.date}</span>
                      </div>
                    </div>
                  </div>

                  {!isResolved && (
                    <div style={{ marginBottom: 12 }}>
                      <label style={{ fontSize: 10, color: t.muted, fontFamily: 'Space Mono', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>Admin Notes</label>
                      <textarea value={notes[e.id] || ''} onChange={ev => setNotes(n => ({ ...n, [e.id]: ev.target.value }))} rows={2} placeholder="Add action notes..."
                        style={{ width: '100%', background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 8, padding: '8px 12px', color: t.text, fontSize: 12, resize: 'none', boxSizing: 'border-box', fontFamily: 'inherit' }} />
                    </div>
                  )}

                  <div style={{ display: 'flex', gap: 8, borderTop: `1px solid ${t.border}`, paddingTop: 12, flexWrap: 'wrap' }}>
                    {isResolved ? (
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#16a34a', padding: 8 }}>✅ Resolved — No further action needed</div>
                    ) : (
                      <>
                        <button onClick={() => setAssignModal(e.id)} style={{ background: '#1e3a5f', border: 'none', color: '#fff', padding: '8px 16px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>🏢 Assign Department</button>
                        <button onClick={() => handleResolve(e.id)} style={{ background: dark ? 'rgba(22,163,74,0.1)' : '#f0fdf4', border: '1px solid #bbf7d0', color: '#16a34a', padding: '8px 16px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>✅ Resolve</button>
                        <button onClick={() => handleEscalateDM(e.id)} disabled={e.escalated_to_dm} style={{ background: e.escalated_to_dm ? t.surface2 : (dark ? 'rgba(220,38,38,0.1)' : '#fef2f2'), border: `1px solid ${e.escalated_to_dm ? t.border : '#fecaca'}`, color: e.escalated_to_dm ? t.muted : '#dc2626', padding: '8px 16px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: e.escalated_to_dm ? 'not-allowed' : 'pointer' }}>
                          {e.escalated_to_dm ? '✓ DM Notified' : '🚨 Escalate to DM'}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {resolved > 0 && (
            <div style={{ marginTop: 20, background: dark ? 'rgba(22,163,74,0.06)' : '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 12, padding: 16, display: 'flex', gap: 14, alignItems: 'center' }}>
              <span style={{ fontSize: 28 }}>🎉</span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#16a34a' }}>{resolved} Escalation{resolved > 1 ? 's' : ''} Resolved</div>
                <div style={{ fontSize: 12, color: t.muted, marginTop: 2 }}>GIS scores will update in next cycle. Citizens notified automatically.</div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}