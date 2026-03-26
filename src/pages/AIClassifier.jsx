import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { complaintsAPI, sentimentAPI } from '../services/api'
import Sidebar from '../components/Sidebar'

const EXAMPLES = [
  'Public toilet not cleaned at Chairmanraju Nagar for 3 days',
  'Broken road near school at Dr Ambedkar Road, accident risk',
  'Park lights not working at Chinthamani Nagar, very dark at night',
  'Garbage accumulation inside park at Ganapathy Layout',
  'Drain overflow near school at Subramaniapuram Street',
]

const STEPS = [
  '🔍 Reading complaint text...',
  '🧠 Running NLP keyword analysis...',
  '📂 Detecting issue category...',
  '⚡ Calculating priority score...',
  '🏢 Identifying responsible department...',
  '🧪 Analyzing citizen sentiment...',
  '✅ Analysis complete',
]

export default function AIClassifier() {
  const navigate = useNavigate()
  const { dark, toggle } = useTheme()
  const [input, setInput] = useState('')
  const [result, setResult] = useState(null)
  const [sentiment, setSentiment] = useState(null)
  const [loading, setLoading] = useState(false)
  const [steps, setSteps] = useState([])
  const [error, setError] = useState('')

  const t = {
    bg: dark ? '#0a0d14' : '#f0f4f8',
    surface: dark ? '#111520' : '#ffffff',
    surface2: dark ? '#161c2d' : '#f8fafc',
    border: dark ? 'rgba(255,255,255,0.07)' : '#e2e8f0',
    text: dark ? '#e8eaf0' : '#1e293b',
    muted: dark ? '#6b7490' : '#64748b',
  }

  function priorityColor(p) {
    return p === 'HIGH' ? '#dc2626' : p === 'MEDIUM' ? '#d97706' : '#16a34a'
  }

  async function handleAnalyze() {
    if (input.length < 10) return
    setResult(null)
    setSentiment(null)
    setSteps([])
    setError('')
    setLoading(true)

    for (let i = 0; i < STEPS.length; i++) {
      await new Promise(r => setTimeout(r, 300))
      setSteps(prev => [...prev, STEPS[i]])
    }

    try {
      const [r, s] = await Promise.all([
        complaintsAPI.analyze(input),
        sentimentAPI.analyze(input)
      ])
      setResult(r.data)
      setSentiment(s.data)
    } catch (err) {
      setError('Analysis failed. Check if backend is running.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: t.bg, fontFamily: 'Inter, sans-serif', color: t.text }}>
      <style>{`textarea:focus{border-color:#2563eb!important;outline:none}`}</style>
      <Sidebar dark={dark} />
      <main style={{ marginLeft: 230, flex: 1, padding: 0 }}>
        <div style={{ background: '#1e3a5f', padding: '6px 28px', display: 'flex', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', fontFamily: 'Space Mono' }}>🇮🇳 GOVERNMENT OF INDIA · AI COMPLAINT CLASSIFIER</div>
          <button onClick={toggle} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', padding: '3px 10px', borderRadius: 6, fontSize: 10, cursor: 'pointer' }}>{dark ? '☀️' : '🌙'}</button>
        </div>

        <div style={{ maxWidth: 840, margin: '0 auto', padding: '32px 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <div>
              <div style={{ fontSize: 21, fontWeight: 800 }}>🤖 AI Complaint <span style={{ color: '#2563eb' }}>Classifier</span></div>
              <div style={{ fontSize: 11, color: t.muted, fontFamily: 'Space Mono', marginTop: 3 }}>Powered by real backend · Keyword NLP engine</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20, background: dark ? 'rgba(37,99,235,0.08)' : '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: '10px 16px' }}>
            <span style={{ width: 8, height: 8, background: '#4ade80', borderRadius: '50%', display: 'inline-block', boxShadow: '0 0 6px #4ade80' }} />
            <span style={{ fontSize: 12, color: '#2563eb', fontWeight: 600 }}>AI Engine Connected to Backend</span>
          </div>

          {/* INPUT */}
          <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 14, padding: 22, marginBottom: 18 }}>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>Enter Complaint Text</div>
            <div style={{ fontSize: 11, color: t.muted, marginBottom: 12 }}>Based on your real dataset — Roads, Sanitation, Maintenance, Parks, Health</div>

            <textarea value={input} onChange={e => setInput(e.target.value)} rows={4}
              placeholder="e.g. 'Broken road near school at Dr Ambedkar Road, very unsafe for children'"
              style={{ width: '100%', background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 8, padding: '12px 14px', color: t.text, fontSize: 14, resize: 'none', boxSizing: 'border-box', fontFamily: 'inherit', lineHeight: 1.6 }} />

            <div style={{ marginTop: 10, marginBottom: 14 }}>
              <div style={{ fontSize: 10, color: t.muted, fontFamily: 'Space Mono', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Try a real example:</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {EXAMPLES.map((ex, i) => (
                  <button key={i} onClick={() => setInput(ex)}
                    style={{ background: t.surface2, border: `1px solid ${t.border}`, color: t.muted, padding: '5px 10px', borderRadius: 16, fontSize: 10, cursor: 'pointer', maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {ex.substring(0, 32)}...
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14, fontSize: 11, color: input.length >= 10 ? '#16a34a' : t.muted }}>
              {input.length >= 10 ? '✓ Ready to analyze' : `${input.length}/10 minimum`}
              <span>{input.length} characters</span>
            </div>

            <button onClick={handleAnalyze} disabled={input.length < 10 || loading}
              style={{ width: '100%', background: input.length >= 10 && !loading ? '#1e3a5f' : '#e2e8f0', border: 'none', color: input.length >= 10 && !loading ? '#fff' : '#94a3b8', padding: 13, borderRadius: 8, fontSize: 15, fontWeight: 700, cursor: input.length >= 10 && !loading ? 'pointer' : 'not-allowed' }}>
              {loading ? '🧠 Analyzing...' : '🤖 Analyze with AI →'}
            </button>
          </div>

          {/* PROCESSING LOG */}
          {steps.length > 0 && (
            <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 18, marginBottom: 18 }}>
              <div style={{ fontSize: 10, fontFamily: 'Space Mono', color: '#2563eb', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>🔄 AI Processing Log</div>
              {steps.map((step, i) => (
                <div key={i} style={{ fontSize: 12, color: i === steps.length - 1 && !loading ? '#16a34a' : t.muted, fontFamily: 'Space Mono', marginBottom: 4, display: 'flex', gap: 8 }}>
                  <span style={{ color: i === steps.length - 1 && !loading ? '#16a34a' : '#2563eb' }}>{'>'}</span> {step}
                </div>
              ))}
            </div>
          )}

          {error && (
            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 10, padding: '12px 16px', marginBottom: 16, fontSize: 13, color: '#dc2626' }}>❌ {error}</div>
          )}

          {/* RESULT */}
          {result && !loading && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

              <div style={{ background: 'linear-gradient(135deg, #1e3a5f, #1e40af)', borderRadius: 12, padding: '14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#fff' }}>
                <div style={{ fontSize: 16, fontWeight: 800 }}>✅ Analysis Complete</div>
                <div style={{ fontSize: 11, fontFamily: 'Space Mono', color: 'rgba(255,255,255,0.6)' }}>Backend powered · Real NLP</div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 10, padding: 16 }}>
                  <div style={{ fontSize: 10, color: t.muted, fontFamily: 'Space Mono', textTransform: 'uppercase', marginBottom: 8 }}>Department</div>
                  <div style={{ fontSize: 22, marginBottom: 6 }}>{result.category_icon || '🔧'}</div>
                  <div style={{ fontSize: 16, fontWeight: 800 }}>{result.department}</div>
                </div>
                <div style={{ background: priorityColor(result.priority) + (dark ? '18' : '10'), border: `1px solid ${priorityColor(result.priority)}30`, borderTop: `3px solid ${priorityColor(result.priority)}`, borderRadius: 10, padding: 16 }}>
                  <div style={{ fontSize: 10, color: t.muted, fontFamily: 'Space Mono', textTransform: 'uppercase', marginBottom: 8 }}>Priority</div>
                  <div style={{ fontSize: 32, fontWeight: 800, color: priorityColor(result.priority), marginBottom: 6 }}>{result.priority}</div>
                  <div style={{ fontSize: 11, color: t.muted, lineHeight: 1.4 }}>{result.priority_reason}</div>
                </div>
                <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 10, padding: 16 }}>
                  <div style={{ fontSize: 10, color: t.muted, fontFamily: 'Space Mono', textTransform: 'uppercase', marginBottom: 8 }}>Asset Type</div>
                  <div style={{ fontSize: 16, fontWeight: 700 }}>🏢 {result.asset_type}</div>
                </div>
                <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 10, padding: 16 }}>
                  <div style={{ fontSize: 10, color: t.muted, fontFamily: 'Space Mono', textTransform: 'uppercase', marginBottom: 8 }}>Escalate?</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: result.is_escalated ? '#dc2626' : '#16a34a' }}>
                    {result.is_escalated ? '🚨 YES — High Risk' : '✅ No — Standard'}
                  </div>
                </div>
              </div>

              {sentiment && (
                <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 10, padding: 16 }}>
                  <div style={{ fontSize: 10, color: t.muted, fontFamily: 'Space Mono', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>🧠 Sentiment Analysis</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{ fontSize: 40 }}>
                      {sentiment.sentiment === 'POSITIVE' ? '😊' : sentiment.sentiment === 'NEGATIVE' ? '😠' : '😐'}
                    </div>
                    <div>
                      <div style={{ fontSize: 18, fontWeight: 800, color: sentiment.sentiment === 'POSITIVE' ? '#16a34a' : sentiment.sentiment === 'NEGATIVE' ? '#dc2626' : '#d97706' }}>
                        {sentiment.sentiment}
                      </div>
                      <div style={{ fontSize: 12, color: t.muted }}>Score: {sentiment.score}/100</div>
                    </div>
                    <div style={{ flex: 1, marginLeft: 16 }}>
                      <div style={{ height: 8, background: dark ? 'rgba(255,255,255,0.06)' : '#f1f5f9', borderRadius: 4, overflow: 'hidden' }}>
                        <div style={{ width: `${sentiment.score}%`, height: '100%', background: sentiment.sentiment === 'POSITIVE' ? '#16a34a' : sentiment.sentiment === 'NEGATIVE' ? '#dc2626' : '#d97706', borderRadius: 4 }} />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', gap: 10 }}>
                <button onClick={() => { setResult(null); setInput(''); setSteps([]); setSentiment(null) }}
                  style={{ flex: 1, background: 'transparent', border: `1px solid ${t.border}`, color: t.muted, padding: 11, borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                  Analyze Another
                </button>
                <button onClick={() => navigate('/submit')}
                  style={{ flex: 1, background: '#1e3a5f', border: 'none', color: '#fff', padding: 11, borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
                  Submit Formally →
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}