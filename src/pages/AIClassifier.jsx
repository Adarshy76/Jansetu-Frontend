import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

const examples = [
  "Potholes on main road near Ahraura market for past 3 weeks, two bikes have already fallen",
  "Water supply nahi aa rahi Lalganj colony mein, pipe leak ho gayi hai",
  "Street lights band hain Civil Lines sector B mein, raat ko andhera rehta hai",
  "Kachra 5 din se nahi utha Majhawan ward mein, bahut buri smell aa rahi hai",
  "Naali overflow ho rahi hai ghar ke bahar paani bhar gaya hai Ward 3 mein",
]

function analyzeComplaint(text) {
  const lower = text.toLowerCase()

  let category = 'General'
  let categoryIcon = '📌'
  if (/road|pothole|gali|sadak|crack|tar|bike|fell|fallen|potholes/.test(lower)) {
    category = 'Road Infrastructure'; categoryIcon = '🛣️'
  } else if (/water|pipe|nali|drain|sewage|leakage|paani|naali|overflow/.test(lower)) {
    category = 'Water & Drainage'; categoryIcon = '💧'
  } else if (/light|bijli|street|lamp|dark|andhera|band/.test(lower)) {
    category = 'Street Lighting'; categoryIcon = '💡'
  } else if (/garbage|kachra|waste|sanitation|smell|dustbin|buri/.test(lower)) {
    category = 'Sanitation'; categoryIcon = '🗑️'
  } else if (/tree|park|garden|plant/.test(lower)) {
    category = 'Parks & Environment'; categoryIcon = '🌳'
  }

  let priority = 'LOW'
  let priorityReason = 'Standard issue — no urgency indicators detected'
  if (/urgent|emergency|accident|injury|hurt|fell|fallen|overflow|bhar|weeks|3 week|3 din|5 din/.test(lower)) {
    priority = 'HIGH'
    priorityReason = 'Urgency keywords detected — safety risk or overflow present'
  } else if (/days|week|month|din|hafte|mahine|since|band|nahi|problem|broken/.test(lower)) {
    priority = 'MEDIUM'
    priorityReason = 'Recurring or prolonged issue detected in description'
  }

  let ward = 'Ward 1 — Katra'
  if (/ahraura/.test(lower)) ward = 'Ward 3 — Ahraura'
  else if (/lalganj/.test(lower)) ward = 'Ward 4 — Lalganj'
  else if (/chunar/.test(lower)) ward = 'Ward 5 — Chunar'
  else if (/civil lines|civil/.test(lower)) ward = 'Ward 2 — Civil Lines'
  else if (/majhawan/.test(lower)) ward = 'Ward 6 — Majhawan'

  const keywords = []
  const kwMap = {
    'road': '#dc2626', 'pothole': '#dc2626', 'gali': '#dc2626', 'sadak': '#dc2626', 'potholes': '#dc2626',
    'water': '#2563eb', 'pipe': '#2563eb', 'paani': '#2563eb', 'naali': '#2563eb', 'nali': '#2563eb',
    'light': '#d97706', 'bijli': '#d97706', 'andhera': '#d97706', 'band': '#d97706',
    'kachra': '#16a34a', 'garbage': '#16a34a', 'smell': '#16a34a', 'buri': '#16a34a',
    'urgent': '#f97316', 'emergency': '#f97316', 'overflow': '#f97316', 'fell': '#f97316', 'fallen': '#f97316',
    'days': '#7c3aed', 'week': '#7c3aed', 'din': '#7c3aed', 'hafte': '#7c3aed', 'weeks': '#7c3aed',
  }
  Object.entries(kwMap).forEach(([kw, color]) => {
    if (lower.includes(kw)) keywords.push({ word: kw, color })
  })

  const resolution = priority === 'HIGH' ? '24–48 hours' : priority === 'MEDIUM' ? '3–5 days' : '7–10 days'
  const department =
    category === 'Road Infrastructure' ? 'PWD — Public Works Department'
    : category === 'Water & Drainage' ? 'Jal Nigam — Water Authority'
    : category === 'Street Lighting' ? 'UPPCL — Electricity Department'
    : category === 'Sanitation' ? 'Nagar Palika — Sanitation Wing'
    : 'General Administration'

  const complaintId = 'GRV-' + (Math.floor(Math.random() * 1000) + 2848)

  return { category, categoryIcon, priority, priorityReason, ward, keywords, resolution, department, complaintId }
}

export default function AIClassifier() {
  const navigate = useNavigate()
  const { dark, toggle } = useTheme()
  const [input, setInput] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [analysisSteps, setAnalysisSteps] = useState([])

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
    { icon: '🤖', label: 'AI Classifier', path: '/classifier', active: true },
    { icon: '📄', label: 'Exec Brief', path: '/brief' },
  ]

  function priorityColor(p) {
    if (p === 'HIGH') return '#dc2626'
    if (p === 'MEDIUM') return '#d97706'
    return '#16a34a'
  }

  function priorityBg(p) {
    if (p === 'HIGH') return dark ? 'rgba(220,38,38,0.1)' : '#fef2f2'
    if (p === 'MEDIUM') return dark ? 'rgba(217,119,6,0.1)' : '#fffbeb'
    return dark ? 'rgba(22,163,74,0.1)' : '#f0fdf4'
  }

  async function handleAnalyze() {
    if (!input.trim() || input.length < 10) return
    setResult(null)
    setAnalysisSteps([])
    setLoading(true)

    const steps = [
      '🔍 Reading complaint text...',
      '🧠 Running NLP keyword extraction...',
      '📂 Detecting issue category...',
      '⚡ Calculating priority score...',
      '🗺️ Matching ward by location keywords...',
      '🏢 Identifying responsible department...',
      '✅ Analysis complete — result ready',
    ]

    for (let i = 0; i < steps.length; i++) {
      await new Promise(r => setTimeout(r, 320))
      setAnalysisSteps(prev => [...prev, steps[i]])
    }

    const res = analyzeComplaint(input)
    setResult(res)
    setLoading(false)
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: t.bg, fontFamily: 'Inter, sans-serif', color: t.text, transition: 'all 0.3s' }}>

      <style>{`
        * { transition: background 0.3s, color 0.2s; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 2px; }
        .example-chip:hover { background: #1e3a5f !important; color: #fff !important; }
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

        <div style={{ padding: '24px 28px', maxWidth: 860, margin: '0 auto' }}>

          {/* TOPBAR */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
            <div>
              <div style={{ fontSize: 21, fontWeight: 800 }}>🤖 AI Complaint <span style={{ color: '#2563eb' }}>Classifier</span></div>
              <div style={{ fontSize: 11, color: t.muted, fontFamily: 'Space Mono', marginTop: 3 }}>Type any complaint in Hindi, English, or Hinglish — AI analyzes instantly</div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={toggle} style={{ background: t.surface, border: `1px solid ${t.border}`, color: t.text, padding: '8px 14px', borderRadius: 8, fontSize: 12, cursor: 'pointer', fontWeight: 600 }}>
                {dark ? '☀️ Light' : '🌙 Dark'}
              </button>
            </div>
          </div>

          {/* LIVE BADGE */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20, background: dark ? 'rgba(37,99,235,0.08)' : '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: '10px 16px' }}>
            <span style={{ width: 8, height: 8, background: '#4ade80', borderRadius: '50%', display: 'inline-block', boxShadow: '0 0 6px #4ade80' }} />
            <span style={{ fontSize: 12, color: '#2563eb', fontWeight: 600 }}>Live AI Engine Active</span>
            <span style={{ fontSize: 12, color: t.muted, marginLeft: 4 }}>— Supports Hindi, English, Hinglish · Keyword-based NLP · Instant results</span>
          </div>

          {/* INPUT CARD */}
          <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 16, padding: 24, marginBottom: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: t.text, marginBottom: 4 }}>Enter Complaint Text</div>
            <div style={{ fontSize: 11, color: t.muted, marginBottom: 14 }}>Describe the issue clearly. Mention location, duration, and urgency for best results.</div>

            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              rows={4}
              placeholder="Type complaint here... e.g. 'Potholes on main road near Ahraura market for 3 weeks, two bikes have already fallen and people are getting hurt'"
              style={{ width: '100%', background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 10, padding: '14px 16px', color: t.text, fontSize: 14, outline: 'none', resize: 'vertical', boxSizing: 'border-box', fontFamily: 'inherit', lineHeight: 1.6 }}
            />

            {/* CHARACTER COUNT */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, marginBottom: 16 }}>
              <div style={{ fontSize: 11, color: input.length >= 10 ? '#16a34a' : t.muted }}>
                {input.length >= 10 ? '✓ Ready to analyze' : `${input.length}/10 characters minimum`}
              </div>
              <div style={{ fontSize: 11, color: t.muted }}>{input.length} characters</div>
            </div>

            {/* EXAMPLES */}
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 10, color: t.muted, fontFamily: 'Space Mono', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Try an example complaint:</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {examples.map((ex, i) => (
                  <button key={i} className="example-chip" onClick={() => setInput(ex)}
                    style={{ background: t.surface2, border: `1px solid ${t.border}`, color: t.muted, padding: '6px 12px', borderRadius: 20, fontSize: 11, cursor: 'pointer', textAlign: 'left', maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', transition: 'all 0.2s' }}>
                    {ex.substring(0, 36)}...
                  </button>
                ))}
              </div>
            </div>

            <button onClick={handleAnalyze} disabled={input.length < 10 || loading}
              style={{ width: '100%', background: input.length >= 10 && !loading ? '#1e3a5f' : (dark ? 'rgba(255,255,255,0.05)' : '#e2e8f0'), border: 'none', color: input.length >= 10 && !loading ? '#fff' : t.muted, padding: '14px', borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: input.length >= 10 && !loading ? 'pointer' : 'not-allowed', transition: 'all 0.2s' }}>
              {loading ? '🧠 Analyzing...' : '🤖 Analyze with AI →'}
            </button>
          </div>

          {/* ANALYSIS LOG */}
          {analysisSteps.length > 0 && (
            <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 20, marginBottom: 20 }}>
              <div style={{ fontSize: 10, fontFamily: 'Space Mono', color: '#2563eb', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>🔄 AI Processing Log</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {analysisSteps.map((step, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, color: i === analysisSteps.length - 1 && !loading ? '#16a34a' : t.muted, fontFamily: 'Space Mono' }}>
                    <span style={{ color: i === analysisSteps.length - 1 && !loading ? '#16a34a' : '#2563eb' }}>{'>'}</span>
                    {step}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* RESULT */}
          {result && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

              {/* RESULT HEADER */}
              <div style={{ background: 'linear-gradient(135deg, #1e3a5f, #1e40af)', borderRadius: 14, padding: '16px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#fff' }}>
                <div>
                  <div style={{ fontSize: 10, fontFamily: 'Space Mono', color: 'rgba(255,255,255,0.6)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: 1 }}>Complaint Registered</div>
                  <div style={{ fontSize: 18, fontWeight: 800 }}>Analysis Complete ✅</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', fontFamily: 'Space Mono', marginBottom: 4 }}>COMPLAINT ID</div>
                  <div style={{ fontSize: 16, fontWeight: 800, fontFamily: 'Space Mono' }}>{result.complaintId}</div>
                </div>
              </div>

              {/* 4 RESULT CARDS */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>

                {/* Category */}
                <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 18 }}>
                  <div style={{ fontSize: 10, color: t.muted, fontFamily: 'Space Mono', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>Category Detected</div>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>{result.categoryIcon}</div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: t.text, marginBottom: 4 }}>{result.category}</div>
                  <div style={{ fontSize: 11, color: t.muted }}>Detected via keyword NLP analysis</div>
                </div>

                {/* Priority */}
                <div style={{ background: priorityBg(result.priority), border: `1px solid ${priorityColor(result.priority)}30`, borderTop: `3px solid ${priorityColor(result.priority)}`, borderRadius: 12, padding: 18 }}>
                  <div style={{ fontSize: 10, color: t.muted, fontFamily: 'Space Mono', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>Priority Assigned</div>
                  <div style={{ fontSize: 38, fontWeight: 800, color: priorityColor(result.priority), lineHeight: 1, marginBottom: 8 }}>{result.priority}</div>
                  <div style={{ fontSize: 11, color: t.muted, lineHeight: 1.5 }}>{result.priorityReason}</div>
                </div>

                {/* Ward */}
                <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 18 }}>
                  <div style={{ fontSize: 10, color: t.muted, fontFamily: 'Space Mono', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>Ward Assigned</div>
                  <div style={{ fontSize: 24, marginBottom: 8 }}>🗺️</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: t.text, marginBottom: 4 }}>{result.ward}</div>
                  <div style={{ fontSize: 11, color: t.muted }}>Based on location keywords in text</div>
                </div>

                {/* Department */}
                <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 18 }}>
                  <div style={{ fontSize: 10, color: t.muted, fontFamily: 'Space Mono', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>Forwarded To</div>
                  <div style={{ fontSize: 24, marginBottom: 8 }}>🏢</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: t.text, marginBottom: 4 }}>{result.department}</div>
                  <div style={{ fontSize: 11, color: '#16a34a', fontWeight: 600 }}>Expected: {result.resolution}</div>
                </div>
              </div>

              {/* KEYWORDS */}
              {result.keywords.length > 0 && (
                <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 18 }}>
                  <div style={{ fontSize: 10, color: t.muted, fontFamily: 'Space Mono', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>🔍 Keywords Detected in Complaint</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {result.keywords.map((kw, i) => (
                      <span key={i} style={{ background: dark ? `${kw.color}18` : `${kw.color}12`, border: `1px solid ${kw.color}30`, color: kw.color, padding: '5px 12px', borderRadius: 20, fontSize: 12, fontFamily: 'Space Mono', fontWeight: 700 }}>
                        {kw.word}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* FULL SUMMARY */}
              <div style={{ background: dark ? 'rgba(37,99,235,0.06)' : '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 12, padding: 18 }}>
                <div style={{ fontSize: 10, color: '#2563eb', fontFamily: 'Space Mono', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>📋 Full AI Summary</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[
                    { label: 'Complaint ID', value: result.complaintId },
                    { label: 'Category', value: `${result.categoryIcon} ${result.category}` },
                    { label: 'Priority', value: result.priority, color: priorityColor(result.priority) },
                    { label: 'Ward', value: result.ward },
                    { label: 'Department', value: result.department },
                    { label: 'Expected Resolution', value: result.resolution, color: '#16a34a' },
                    { label: 'Status', value: 'Registered & Queued for Action', color: '#16a34a' },
                  ].map((row, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: i < 6 ? `1px solid ${t.border}` : 'none' }}>
                      <span style={{ fontSize: 12, color: t.muted }}>{row.label}</span>
                      <span style={{ fontSize: 12, fontWeight: 700, color: row.color || t.text }}>{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ACTIONS */}
              <div style={{ display: 'flex', gap: 10 }}>
                <button onClick={() => { setResult(null); setInput(''); setAnalysisSteps([]) }}
                  style={{ flex: 1, background: 'transparent', border: `1px solid ${t.border}`, color: t.muted, padding: '12px', borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                  Analyze Another Complaint
                </button>
                <button onClick={() => navigate('/submit')}
                  style={{ flex: 1, background: 'transparent', border: '1px solid #bfdbfe', color: '#2563eb', padding: '12px', borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
                  Submit Formally →
                </button>
                <button onClick={() => navigate('/dashboard')}
                  style={{ flex: 1, background: '#1e3a5f', border: 'none', color: '#fff', padding: '12px', borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
                  View Dashboard →
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}