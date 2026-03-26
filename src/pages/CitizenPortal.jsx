import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { complaintsAPI } from '../services/api'
import Sidebar from '../components/Sidebar'

const DEPARTMENTS = ['Roads', 'Sanitation', 'Maintenance', 'Parks', 'Health']

export default function CitizenPortal() {
  const navigate = useNavigate()
  const { dark, toggle } = useTheme()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ citizen_name: '', phone: '', complaint_text: '', ward_number: '', street: '' })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const t = {
    bg: dark ? '#0a0d14' : '#f0f4f8',
    surface: dark ? '#111520' : '#ffffff',
    surface2: dark ? '#161c2d' : '#f8fafc',
    border: dark ? 'rgba(255,255,255,0.07)' : '#e2e8f0',
    text: dark ? '#e8eaf0' : '#1e293b',
    muted: dark ? '#6b7490' : '#64748b',
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  async function handleSubmit() {
    if (!form.citizen_name || !form.phone || !form.complaint_text) {
      setError('Please fill all required fields')
      return
    }
    setLoading(true)
    try {
      const res = await complaintsAPI.submit(form)
      setResult(res.data)
      setStep(3)
    } catch (err) {
      setError(err.response?.data?.error || 'Submission failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (step === 3 && result) return (
    <div style={{ display: 'flex', minHeight: '100vh', background: t.bg, fontFamily: 'Inter, sans-serif', color: t.text }}>
      <Sidebar dark={dark} />
      <main style={{ marginLeft: 230, flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40 }}>
        <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 20, padding: 48, maxWidth: 520, width: '100%' }}>
          <div style={{ width: 72, height: 72, background: '#f0fdf4', border: '2px solid #16a34a', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, margin: '0 auto 20px' }}>✅</div>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>Complaint Registered!</div>
            <div style={{ fontSize: 13, color: t.muted, lineHeight: 1.6 }}>Your complaint has been analyzed by AI and forwarded to the concerned department.</div>
          </div>

          <div style={{ background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 12, padding: 20, marginBottom: 20 }}>
            <div style={{ fontSize: 10, color: '#2563eb', fontFamily: 'Space Mono', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>🤖 AI Analysis Result</div>
            {[
              { label: 'Department', value: result.ai_analysis?.department, color: '#2563eb' },
              { label: 'Priority', value: result.ai_analysis?.priority, color: result.ai_analysis?.priority === 'HIGH' ? '#dc2626' : result.ai_analysis?.priority === 'MEDIUM' ? '#d97706' : '#16a34a' },
              { label: 'Status', value: result.complaint?.status || 'Open', color: '#16a34a' },
              { label: 'Sentiment', value: result.ai_analysis?.sentiment, color: '#7c3aed' },
            ].map((r, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: i < 3 ? `1px solid ${t.border}` : 'none', fontSize: 13 }}>
                <span style={{ color: t.muted }}>{r.label}</span>
                <span style={{ fontWeight: 700, color: r.color }}>{r.value}</span>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={() => { setStep(1); setForm({ citizen_name: '', phone: '', complaint_text: '', ward_number: '', street: '' }); setResult(null) }}
              style={{ flex: 1, background: 'transparent', border: `1px solid ${t.border}`, color: t.muted, padding: 12, borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
              Submit Another
            </button>
            <button onClick={() => navigate('/')}
              style={{ flex: 1, background: '#1e3a5f', border: 'none', color: '#fff', padding: 12, borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
              Go Home →
            </button>
          </div>
        </div>
      </main>
    </div>
  )

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: t.bg, fontFamily: 'Inter, sans-serif', color: t.text }}>
      <style>{`input:focus,textarea:focus,select:focus{border-color:#2563eb!important;outline:none}`}</style>
      <Sidebar dark={dark} />
      <main style={{ marginLeft: 230, flex: 1, padding: 0 }}>
        <div style={{ background: '#1e3a5f', padding: '6px 28px', display: 'flex', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', fontFamily: 'Space Mono' }}>🇮🇳 GOVERNMENT OF INDIA · CITIZEN GRIEVANCE PORTAL</div>
          <button onClick={toggle} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', padding: '3px 10px', borderRadius: 6, fontSize: 10, cursor: 'pointer' }}>{dark ? '☀️' : '🌙'}</button>
        </div>
        <div style={{ maxWidth: 640, margin: '0 auto', padding: '36px 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div style={{ fontSize: 11, fontFamily: 'Space Mono', color: '#2563eb', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 10 }}>Citizen Grievance Portal</div>
            <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 10 }}>File Your Complaint</h1>
            <p style={{ fontSize: 14, color: t.muted, lineHeight: 1.6 }}>AI instantly categorizes and prioritizes your complaint for faster resolution.</p>
          </div>

          {/* STEPS */}
          <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 28 }}>
            {[{ num: 1, label: 'Your Details' }, { num: 2, label: 'The Problem' }].map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14, marginBottom: 6, background: step > s.num ? '#16a34a' : step === s.num ? '#1e3a5f' : t.surface2, color: step >= s.num ? '#fff' : t.muted, border: `2px solid ${step > s.num ? '#16a34a' : step === s.num ? '#1e3a5f' : t.border}` }}>
                    {step > s.num ? '✓' : s.num}
                  </div>
                  <div style={{ fontSize: 10, fontFamily: 'Space Mono', color: step === s.num ? '#1e3a5f' : t.muted, textTransform: 'uppercase' }}>{s.label}</div>
                </div>
                {i < 1 && <div style={{ height: 2, width: 60, background: step > s.num ? '#16a34a' : t.border, marginBottom: 22, flexShrink: 0 }} />}
              </div>
            ))}
          </div>

          <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 16, padding: 28 }}>

            {step === 1 && (
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 20 }}>Your Details</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 600, color: t.muted, display: 'block', marginBottom: 7 }}>Full Name *</label>
                    <input name="citizen_name" value={form.citizen_name} onChange={handleChange} placeholder="Enter your full name"
                      style={{ width: '100%', background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 8, padding: '11px 14px', color: t.text, fontSize: 14, boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 600, color: t.muted, display: 'block', marginBottom: 7 }}>Phone Number * (10 digits)</label>
                    <input name="phone" value={form.phone} onChange={handleChange} placeholder="10-digit mobile number" maxLength={10}
                      style={{ width: '100%', background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 8, padding: '11px 14px', color: t.text, fontSize: 14, boxSizing: 'border-box' }} />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 20 }}>Describe the Problem</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 600, color: t.muted, display: 'block', marginBottom: 7 }}>Ward Number</label>
                    <input name="ward_number" value={form.ward_number} onChange={handleChange} placeholder="e.g. 10, 24, 39..."
                      style={{ width: '100%', background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 8, padding: '11px 14px', color: t.text, fontSize: 14, boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 600, color: t.muted, display: 'block', marginBottom: 7 }}>Street / Location</label>
                    <input name="street" value={form.street} onChange={handleChange} placeholder="Street name or landmark"
                      style={{ width: '100%', background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 8, padding: '11px 14px', color: t.text, fontSize: 14, boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
                      <label style={{ fontSize: 12, fontWeight: 600, color: t.muted }}>Describe the Issue *</label>
                      <span style={{ fontSize: 11, color: form.complaint_text.length >= 10 ? '#16a34a' : t.muted, fontFamily: 'Space Mono' }}>{form.complaint_text.length}/10 min</span>
                    </div>
                    <textarea name="complaint_text" value={form.complaint_text} onChange={handleChange} rows={4}
                      placeholder="Describe the problem clearly. The AI will auto-categorize and prioritize it..."
                      style={{ width: '100%', background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 8, padding: '11px 14px', color: t.text, fontSize: 14, resize: 'vertical', boxSizing: 'border-box', fontFamily: 'inherit', lineHeight: 1.6 }} />
                  </div>
                  <div style={{ background: dark ? 'rgba(217,119,6,0.06)' : '#fff7ed', border: '1px solid #fed7aa', borderRadius: 8, padding: '10px 14px', fontSize: 12, color: '#d97706' }}>
                    🤖 AI Tip: Words like "unsafe", "broken", "overflow" trigger HIGH priority automatically.
                  </div>
                </div>
              </div>
            )}

            {error && <div style={{ marginTop: 14, background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, padding: '10px 14px', fontSize: 12, color: '#dc2626' }}>❌ {error}</div>}

            <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
              {step > 1 && (
                <button onClick={() => setStep(step - 1)} style={{ flex: 1, background: 'transparent', border: `1px solid ${t.border}`, color: t.text, padding: 12, borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>← Back</button>
              )}
              {step < 2 && (
                <button onClick={() => setStep(2)} disabled={!form.citizen_name || form.phone.length < 10}
                  style={{ flex: 1, background: form.citizen_name && form.phone.length === 10 ? '#1e3a5f' : '#e2e8f0', border: 'none', color: form.citizen_name && form.phone.length === 10 ? '#fff' : '#94a3b8', padding: 12, borderRadius: 8, fontSize: 14, fontWeight: 700, cursor: form.citizen_name && form.phone.length === 10 ? 'pointer' : 'not-allowed' }}>
                  Continue →
                </button>
              )}
              {step === 2 && (
                <button onClick={handleSubmit} disabled={form.complaint_text.length < 10 || loading}
                  style={{ flex: 1, background: form.complaint_text.length >= 10 && !loading ? '#1e3a5f' : '#e2e8f0', border: 'none', color: form.complaint_text.length >= 10 && !loading ? '#fff' : '#94a3b8', padding: 12, borderRadius: 8, fontSize: 14, fontWeight: 700, cursor: form.complaint_text.length >= 10 && !loading ? 'pointer' : 'not-allowed' }}>
                  {loading ? '🤖 AI Analyzing...' : '✅ Submit Complaint'}
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}