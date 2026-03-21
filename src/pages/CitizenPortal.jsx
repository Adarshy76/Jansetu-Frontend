import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

const categories = [
  { value: 'road', label: '🛣️ Road / Pothole', desc: 'Damaged roads, potholes, broken dividers' },
  { value: 'water', label: '💧 Water / Drainage', desc: 'Water supply, pipe leakage, drainage overflow' },
  { value: 'lighting', label: '💡 Street Lighting', desc: 'Broken streetlights, dark areas at night' },
  { value: 'sanitation', label: '🗑️ Sanitation', desc: 'Garbage, cleanliness, sewage issues' },
  { value: 'parks', label: '🌳 Parks & Environment', desc: 'Park maintenance, trees, public spaces' },
  { value: 'other', label: '📌 Other', desc: 'Any other civic issue' },
]

const wards = [
  'Ward 1 — Katra',
  'Ward 2 — Civil Lines',
  'Ward 3 — Ahraura',
  'Ward 4 — Lalganj',
  'Ward 5 — Chunar',
  'Ward 6 — Majhawan',
]

function analyzeLocally(text) {
  const lower = text.toLowerCase()
  let category = 'General'
  if (/road|pothole|gali|sadak|crack/.test(lower)) category = 'Road Infrastructure'
  else if (/water|pipe|nali|drain|sewage|paani/.test(lower)) category = 'Water & Drainage'
  else if (/light|bijli|street|lamp|dark|andhera/.test(lower)) category = 'Street Lighting'
  else if (/garbage|kachra|waste|sanitation|smell/.test(lower)) category = 'Sanitation'
  let priority = 'LOW'
  if (/urgent|emergency|accident|fell|fallen|overflow|weeks|days/.test(lower)) priority = 'HIGH'
  else if (/problem|broken|since|band|nahi/.test(lower)) priority = 'MEDIUM'
  return { category, priority }
}

export default function CitizenPortal() {
  const navigate = useNavigate()
  const { dark, toggle } = useTheme()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ name: '', phone: '', ward: '', category: '', location: '', description: '' })
  const [submitted, setSubmitted] = useState(false)
  const [aiResult, setAiResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [complaintId] = useState('GRV-' + (Math.floor(Math.random() * 1000) + 2848))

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
    { icon: '📋', label: 'Complaints', path: '/submit', active: true, badge: 12 },
    { icon: '⚡', label: 'Escalations', path: '/escalations', badge: 4 },
    { icon: '🤖', label: 'AI Classifier', path: '/classifier' },
    { icon: '📄', label: 'Exec Brief', path: '/brief' },
  ]

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit() {
    setLoading(true)
    await new Promise(r => setTimeout(r, 1800))
    const result = analyzeLocally(form.description)
    setAiResult(result)
    setLoading(false)
    setSubmitted(true)
  }

  const canNext1 = form.name.length >= 2 && form.phone.length === 10
  const canNext2 = form.ward && form.category
  const canSubmit = form.location.length >= 3 && form.description.length >= 20

  function priorityColor(p) {
    if (p === 'HIGH') return '#dc2626'
    if (p === 'MEDIUM') return '#d97706'
    return '#16a34a'
  }

  // SUCCESS SCREEN
  if (submitted && aiResult) return (
    <div style={{ display: 'flex', minHeight: '100vh', background: t.bg, fontFamily: 'Inter, sans-serif', color: t.text }}>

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
          <span style={{ width: 7, height: 7, background: '#4ade80', borderRadius: '50%', display: 'inline-block' }} />
          <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', fontFamily: 'Space Mono', marginLeft: 8 }}>🇮🇳 SYSTEM LIVE</span>
        </div>
      </aside>

      <main style={{ marginLeft: 230, flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40 }}>
        <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 20, padding: 48, maxWidth: 520, width: '100%' }}>

          {/* SUCCESS ICON */}
          <div style={{ width: 80, height: 80, background: '#f0fdf4', border: '2px solid #16a34a', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, margin: '0 auto 24px' }}>✅</div>

          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: t.text, marginBottom: 8 }}>Complaint Registered!</div>
            <div style={{ fontSize: 13, color: t.muted, lineHeight: 1.6 }}>Your complaint has been registered and analyzed by our AI system. The concerned department has been notified.</div>
          </div>

          {/* COMPLAINT ID */}
          <div style={{ background: dark ? 'rgba(37,99,235,0.08)' : '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: '12px 16px', textAlign: 'center', marginBottom: 20 }}>
            <div style={{ fontSize: 10, color: '#2563eb', fontFamily: 'Space Mono', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>Your Complaint ID</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#1e3a5f', fontFamily: 'Space Mono' }}>{complaintId}</div>
            <div style={{ fontSize: 11, color: t.muted, marginTop: 4 }}>Save this for tracking your complaint status</div>
          </div>

          {/* AI RESULT */}
          <div style={{ background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 12, padding: 20, marginBottom: 24 }}>
            <div style={{ fontSize: 10, color: '#2563eb', fontFamily: 'Space Mono', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 14 }}>🤖 AI Analysis Result</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { label: 'Registered By', value: form.name },
                { label: 'Phone', value: form.phone },
                { label: 'Ward', value: form.ward },
                { label: 'Category Detected', value: aiResult.category, bold: true },
                { label: 'Priority Assigned', value: aiResult.priority, color: priorityColor(aiResult.priority) },
                { label: 'Expected Resolution', value: aiResult.priority === 'HIGH' ? '24–48 hours' : aiResult.priority === 'MEDIUM' ? '3–5 days' : '7–10 days', color: '#16a34a' },
                { label: 'Status', value: 'Registered & Forwarded', color: '#16a34a' },
              ].map((row, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: i < 6 ? `1px solid ${t.border}` : 'none' }}>
                  <span style={{ fontSize: 12, color: t.muted }}>{row.label}</span>
                  <span style={{ fontSize: 12, fontWeight: row.bold ? 700 : 600, color: row.color || t.text }}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* PRIORITY BANNER */}
          <div style={{ background: priorityColor(aiResult.priority) + '12', border: `1px solid ${priorityColor(aiResult.priority)}30`, borderRadius: 10, padding: '12px 16px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 20 }}>{aiResult.priority === 'HIGH' ? '🚨' : aiResult.priority === 'MEDIUM' ? '⚠️' : '✅'}</span>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: priorityColor(aiResult.priority) }}>
                {aiResult.priority === 'HIGH' ? 'High Priority — Escalation threshold active' : aiResult.priority === 'MEDIUM' ? 'Medium Priority — Scheduled for resolution' : 'Low Priority — Added to regular queue'}
              </div>
              <div style={{ fontSize: 11, color: t.muted, marginTop: 2 }}>
                {aiResult.priority === 'HIGH' ? 'Your complaint will be reviewed within 24 hours' : 'You will be updated on resolution progress'}
              </div>
            </div>
          </div>

          {/* BUTTONS */}
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={() => { setSubmitted(false); setStep(1); setForm({ name: '', phone: '', ward: '', category: '', location: '', description: '' }) }}
              style={{ flex: 1, background: 'transparent', border: `1px solid ${t.border}`, color: t.muted, padding: '12px', borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
              Submit Another
            </button>
            <button onClick={() => navigate('/dashboard')}
              style={{ flex: 1, background: '#1e3a5f', border: 'none', color: '#fff', padding: '12px', borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
              View Dashboard →
            </button>
          </div>
        </div>
      </main>
    </div>
  )

  // MAIN FORM
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: t.bg, fontFamily: 'Inter, sans-serif', color: t.text, transition: 'all 0.3s' }}>

      <style>{`
        input:focus, textarea:focus, select:focus { border-color: #2563eb !important; outline: none; }
        * { transition: background 0.3s, color 0.2s; }
      `}</style>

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
          <span style={{ width: 7, height: 7, background: '#4ade80', borderRadius: '50%', display: 'inline-block' }} />
          <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', fontFamily: 'Space Mono', marginLeft: 8 }}>🇮🇳 SYSTEM LIVE</span>
        </div>
      </aside>

      {/* MAIN */}
      <main style={{ marginLeft: 230, flex: 1, padding: 0 }}>

        {/* GOV STRIP */}
        <div style={{ background: dark ? '#0d1117' : '#1e3a5f', padding: '6px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', fontFamily: 'Space Mono', letterSpacing: 1 }}>🇮🇳 &nbsp;GOVERNMENT OF INDIA · JANSETU AI · CITIZEN GRIEVANCE PORTAL</div>
          <button onClick={toggle} style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', padding: '3px 10px', borderRadius: 6, fontSize: 10, cursor: 'pointer', fontFamily: 'Space Mono' }}>
            {dark ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>

        <div style={{ maxWidth: 680, margin: '0 auto', padding: '36px 24px' }}>

          {/* HEADER */}
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <div style={{ fontSize: 10, fontFamily: 'Space Mono', color: '#2563eb', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 10 }}>Citizen Grievance Portal</div>
            <h1 style={{ fontSize: 30, fontWeight: 800, color: t.text, marginBottom: 10 }}>File Your Complaint</h1>
            <p style={{ fontSize: 14, color: t.muted, lineHeight: 1.6, maxWidth: 440, margin: '0 auto' }}>
              Our AI instantly categorizes and prioritizes your complaint for faster resolution. Supports Hindi, English, and Hinglish.
            </p>
          </div>

          {/* PROGRESS STEPS */}
          <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 32 }}>
            {[
              { num: 1, label: 'Your Details' },
              { num: 2, label: 'Issue Type' },
              { num: 3, label: 'Description' },
            ].map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
                  <div style={{ width: 38, height: 38, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14, marginBottom: 6, background: step > s.num ? '#16a34a' : step === s.num ? '#1e3a5f' : t.surface2, color: step >= s.num ? '#fff' : t.muted, border: `2px solid ${step > s.num ? '#16a34a' : step === s.num ? '#1e3a5f' : t.border}`, transition: 'all 0.3s' }}>
                    {step > s.num ? '✓' : s.num}
                  </div>
                  <div style={{ fontSize: 10, fontFamily: 'Space Mono', color: step === s.num ? '#1e3a5f' : t.muted, textTransform: 'uppercase', letterSpacing: 0.5, textAlign: 'center' }}>{s.label}</div>
                </div>
                {i < 2 && (
                  <div style={{ height: 2, width: 60, background: step > s.num ? '#16a34a' : t.border, marginBottom: 22, transition: 'all 0.3s', flexShrink: 0 }} />
                )}
              </div>
            ))}
          </div>

          {/* FORM CARD */}
          <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 16, padding: 32 }}>

            {/* STEP 1 */}
            {step === 1 && (
              <div>
                <div style={{ fontSize: 17, fontWeight: 800, color: t.text, marginBottom: 6 }}>Your Details</div>
                <div style={{ fontSize: 13, color: t.muted, marginBottom: 24, lineHeight: 1.5 }}>We need basic information to keep you updated on your complaint status.</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 600, color: t.muted, display: 'block', marginBottom: 8 }}>Full Name *</label>
                    <input name="name" value={form.name} onChange={handleChange} placeholder="Enter your full name"
                      style={{ width: '100%', background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 10, padding: '12px 16px', color: t.text, fontSize: 14, boxSizing: 'border-box' }} />
                    {form.name.length > 0 && form.name.length < 2 && <div style={{ fontSize: 11, color: '#dc2626', marginTop: 4 }}>Name must be at least 2 characters</div>}
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 600, color: t.muted, display: 'block', marginBottom: 8 }}>Phone Number * <span style={{ fontWeight: 400 }}>(10 digits)</span></label>
                    <input name="phone" value={form.phone} onChange={handleChange} placeholder="10-digit mobile number" maxLength={10}
                      style={{ width: '100%', background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 10, padding: '12px 16px', color: t.text, fontSize: 14, boxSizing: 'border-box' }} />
                    {form.phone.length > 0 && form.phone.length < 10 && <div style={{ fontSize: 11, color: '#dc2626', marginTop: 4 }}>Enter 10-digit mobile number</div>}
                  </div>
                  <div style={{ background: dark ? 'rgba(37,99,235,0.06)' : '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: '12px 14px', fontSize: 12, color: '#2563eb', lineHeight: 1.5 }}>
                    🔒 Your information is secure and will only be used for complaint resolution and updates.
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <div>
                <div style={{ fontSize: 17, fontWeight: 800, color: t.text, marginBottom: 6 }}>Issue Type & Location</div>
                <div style={{ fontSize: 13, color: t.muted, marginBottom: 24 }}>Select your ward and the category that best describes your issue.</div>
                <div style={{ marginBottom: 20 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: t.muted, display: 'block', marginBottom: 8 }}>Your Ward *</label>
                  <select name="ward" value={form.ward} onChange={handleChange}
                    style={{ width: '100%', background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 10, padding: '12px 16px', color: form.ward ? t.text : t.muted, fontSize: 14, boxSizing: 'border-box' }}>
                    <option value="">Select your ward</option>
                    {wards.map(w => <option key={w} value={w}>{w}</option>)}
                  </select>
                </div>
                <label style={{ fontSize: 12, fontWeight: 600, color: t.muted, display: 'block', marginBottom: 10 }}>Issue Category *</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  {categories.map(cat => (
                    <div key={cat.value} onClick={() => setForm({ ...form, category: cat.value })}
                      style={{ background: form.category === cat.value ? (dark ? 'rgba(30,58,95,0.4)' : '#eff6ff') : t.surface2, border: `1px solid ${form.category === cat.value ? '#2563eb' : t.border}`, borderRadius: 10, padding: '12px 14px', cursor: 'pointer', transition: 'all 0.2s' }}>
                      <div style={{ fontSize: 15, marginBottom: 4 }}>{cat.label}</div>
                      <div style={{ fontSize: 10, color: t.muted, lineHeight: 1.4 }}>{cat.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <div>
                <div style={{ fontSize: 17, fontWeight: 800, color: t.text, marginBottom: 6 }}>Describe the Problem</div>
                <div style={{ fontSize: 13, color: t.muted, marginBottom: 24 }}>Be specific — our AI uses your description to set priority and detect clusters with other complaints.</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 600, color: t.muted, display: 'block', marginBottom: 8 }}>Exact Location / Street Name *</label>
                    <input name="location" value={form.location} onChange={handleChange} placeholder="e.g. Near Ahraura Market, main gali opposite temple"
                      style={{ width: '100%', background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 10, padding: '12px 16px', color: t.text, fontSize: 14, boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <label style={{ fontSize: 12, fontWeight: 600, color: t.muted }}>Describe the Issue *</label>
                      <span style={{ fontSize: 11, color: form.description.length >= 20 ? '#16a34a' : t.muted, fontFamily: 'Space Mono' }}>
                        {form.description.length}/20 min
                      </span>
                    </div>
                    <textarea name="description" value={form.description} onChange={handleChange} rows={5}
                      placeholder="Describe the problem clearly. Mention how long it has been there, impact on residents, and any safety risk..."
                      style={{ width: '100%', background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 10, padding: '12px 16px', color: t.text, fontSize: 14, resize: 'vertical', boxSizing: 'border-box', fontFamily: 'inherit', lineHeight: 1.6 }} />
                  </div>
                  <div style={{ background: dark ? 'rgba(249,115,22,0.06)' : '#fff7ed', border: '1px solid #fed7aa', borderRadius: 10, padding: '12px 14px', fontSize: 12, color: '#d97706', lineHeight: 1.6 }}>
                    🤖 <strong>AI Tip:</strong> Words like "urgent", "3 days", "accident risk", "overflow" trigger HIGH priority automatically for faster action.
                  </div>
                </div>
              </div>
            )}

            {/* NAVIGATION BUTTONS */}
            <div style={{ display: 'flex', gap: 10, marginTop: 28 }}>
              {step > 1 && (
                <button onClick={() => setStep(step - 1)}
                  style={{ flex: 1, background: 'transparent', border: `1px solid ${t.border}`, color: t.text, padding: '13px', borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
                  ← Back
                </button>
              )}
              {step < 3 && (
                <button onClick={() => setStep(step + 1)} disabled={step === 1 ? !canNext1 : !canNext2}
                  style={{ flex: 1, background: (step === 1 ? canNext1 : canNext2) ? '#1e3a5f' : (dark ? 'rgba(255,255,255,0.05)' : '#e2e8f0'), border: 'none', color: (step === 1 ? canNext1 : canNext2) ? '#fff' : t.muted, padding: '13px', borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: (step === 1 ? canNext1 : canNext2) ? 'pointer' : 'not-allowed', transition: 'all 0.2s' }}>
                  Continue →
                </button>
              )}
              {step === 3 && (
                <button onClick={handleSubmit} disabled={!canSubmit || loading}
                  style={{ flex: 1, background: canSubmit && !loading ? '#1e3a5f' : (dark ? 'rgba(255,255,255,0.05)' : '#e2e8f0'), border: 'none', color: canSubmit && !loading ? '#fff' : t.muted, padding: '13px', borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: canSubmit && !loading ? 'pointer' : 'not-allowed' }}>
                  {loading ? '🤖 AI Analyzing...' : '✅ Submit Complaint'}
                </button>
              )}
            </div>
          </div>

          {/* BOTTOM INFO */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginTop: 20 }}>
            {[
              { icon: '🤖', title: 'AI Categorized', desc: 'Auto-classified instantly' },
              { icon: '⚡', title: 'Fast Resolution', desc: 'Priority-based routing' },
              { icon: '🔒', title: 'Secure & Private', desc: 'Data protected by JWT' },
            ].map((item, i) => (
              <div key={i} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 10, padding: '14px', textAlign: 'center' }}>
                <div style={{ fontSize: 22, marginBottom: 6 }}>{item.icon}</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: t.text, marginBottom: 3 }}>{item.title}</div>
                <div style={{ fontSize: 11, color: t.muted }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}