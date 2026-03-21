import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'

const stats = [
  { value: '15M+', label: 'Grievances Filed Yearly in India' },
  { value: '30%', label: 'Are Repeat Complaints' },
  { value: '40%', label: 'Miss SLA Deadlines' },
  { value: '0', label: 'Existing Systems Have Ward GIS' },
]

const features = [
  { icon: '📊', title: 'Governance Intelligence Score', desc: 'Every ward gets a real-time score out of 100. Leaders see exactly which areas need attention — like a report card for governance.', tag: 'Core Innovation', color: '#2563eb' },
  { icon: '🤖', title: 'AI Complaint Classifier', desc: 'Every complaint is instantly categorized, prioritized, and assigned. No manual sorting. No delays. Pure intelligence.', tag: 'AI Powered', color: '#16a34a' },
  { icon: '⚡', title: 'Predictive Escalation Engine', desc: 'When 5+ complaints hit the same area in 48 hours, the system auto-escalates. Governance shifts from reactive to proactive.', tag: 'Predictive', color: '#dc2626' },
  { icon: '🗺️', title: 'Micro-Area Clustering', desc: 'Complaints from the same street auto-cluster. Duplicate issues merge. Systemic failures surface before they become crises.', tag: 'Smart Mapping', color: '#d97706' },
  { icon: '📄', title: 'Executive AI Brief', desc: 'Every Monday, leaders get a one-page AI-generated intelligence report. Worst wards, top issues, resolution rates — ready to act.', tag: 'Leadership Tool', color: '#7c3aed' },
  { icon: '🔐', title: 'Secure Role-Based Access', desc: 'Citizens, admins, and district leaders each see only what they need. JWT auth, audit logs, and department-level data isolation.', tag: 'Enterprise Ready', color: '#0891b2' },
]

const problems = [
  'Ticket forwarding — no intelligence layer',
  'No ward-level performance tracking',
  '20-30% complaints are duplicates',
  'Leaders have zero real-time visibility',
  'Reactive governance — crises happen first',
]

const roles = [
  { icon: '👤', label: 'Citizen', desc: 'File complaints, track status, use AI Classifier', color: '#16a34a', bg: '#f0fdf4', border: '#bbf7d0' },
  { icon: '👩‍💼', label: 'Ward Administrator', desc: 'Manage complaints, view dashboard, handle escalations', color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe' },
  { icon: '🏛️', label: 'District Magistrate', desc: 'Full access — Executive Brief, all reports, district overview', color: '#7c3aed', bg: '#f5f3ff', border: '#ddd6fe' },
]

const howItWorks = [
  { step: '01', icon: '📝', title: 'Citizen Files', desc: 'Complaint submitted via portal in Hindi, English or Hinglish' },
  { step: '02', icon: '🤖', title: 'AI Analyzes', desc: 'Auto-categorized, prioritized and ward assigned instantly' },
  { step: '03', icon: '⚡', title: 'Admin Acts', desc: 'Routed to right department with full context and priority' },
  { step: '04', icon: '✅', title: 'GIS Updated', desc: 'Ward score recalculated, citizen notified of resolution' },
]

export default function Landing() {
  const navigate = useNavigate()
  const { dark, toggle } = useTheme()

  const t = {
    bg: dark ? '#0a0d14' : '#f0f4f8',
    surface: dark ? '#111520' : '#ffffff',
    surface2: dark ? '#161c2d' : '#f8fafc',
    border: dark ? 'rgba(255,255,255,0.07)' : '#e2e8f0',
    text: dark ? '#e8eaf0' : '#1e293b',
    muted: dark ? '#6b7490' : '#64748b',
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', background: t.bg, color: t.text, minHeight: '100vh', transition: 'all 0.3s' }}>

      <style>{`
        .fade-up { opacity: 0; transform: translateY(24px); transition: all 0.6s ease; }
        .fade-up.visible { opacity: 1; transform: translateY(0); }
        .nav-link:hover { color: #93c5fd !important; }
        .feature-card:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(0,0,0,0.12); }
        .stat-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,0.08); }
        .prob-item:hover { transform: translateX(4px); }
        .role-card:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(0,0,0,0.08); }
        .how-card:hover { transform: translateY(-3px); }
        * { transition: background 0.3s, color 0.2s; }
      `}</style>

      {/* INDIA FLAG STRIP */}
      <div style={{ height: 5, background: 'linear-gradient(90deg, #FF9933 33%, #ffffff 33%, #ffffff 66%, #138808 66%)' }} />

      {/* GOV TOP BAR */}
      <div style={{ background: '#1e3a5f', padding: '7px 48px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)', fontFamily: 'Space Mono', letterSpacing: 1 }}>
          🇮🇳 &nbsp; GOVERNMENT OF INDIA &nbsp;·&nbsp; DIGITAL DEMOCRACY INITIATIVE &nbsp;·&nbsp; HACKATHON 2026
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', fontFamily: 'Space Mono' }}>
            DOMAIN 2: DIGITAL DEMOCRACY
          </div>
          <button onClick={toggle} style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', padding: '4px 10px', borderRadius: 6, fontSize: 11, cursor: 'pointer', fontFamily: 'Space Mono' }}>
            {dark ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </div>

      {/* STICKY NAV */}
      <nav style={{ background: dark ? 'rgba(10,13,20,0.97)' : 'rgba(30,58,95,0.98)', backdropFilter: 'blur(12px)', padding: '0 48px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>

        {/* LOGO */}
        <div onClick={() => navigate('/')} style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
          <div style={{ width: 36, height: 36, background: '#fff', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14, color: '#1e3a5f' }}>JS</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 16, color: '#fff' }}>JanSetu AI</div>
            <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', fontFamily: 'Space Mono', letterSpacing: 1 }}>GOVERNANCE INTELLIGENCE</div>
          </div>
        </div>

        {/* NAV LINKS — scrollable */}
        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
          {[
            { label: 'Features', id: 'features' },
            { label: 'Problem', id: 'problem' },
            { label: 'Solution', id: 'solution' },
            { label: 'How It Works', id: 'howitworks' },
            { label: 'Roles', id: 'roles' },
          ].map(item => (
            <span key={item.label} className="nav-link"
              onClick={() => scrollTo(item.id)}
              style={{ fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.65)', cursor: 'pointer', transition: 'color 0.2s' }}>
              {item.label}
            </span>
          ))}
        </div>

        {/* CTA BUTTONS */}
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button onClick={() => navigate('/submit')} style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.25)', color: '#fff', padding: '8px 18px', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
            File Complaint
          </button>
          <button onClick={() => navigate('/login')} style={{ background: '#fff', border: 'none', color: '#1e3a5f', padding: '8px 18px', borderRadius: 8, fontSize: 13, fontWeight: 800, cursor: 'pointer' }}>
            Login / Sign In →
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ background: dark ? 'linear-gradient(135deg, #0d1117 0%, #1e2a3a 100%)' : 'linear-gradient(135deg, #1e3a5f 0%, #1e40af 100%)', padding: '100px 48px', textAlign: 'center', color: '#fff', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '40px 40px', pointerEvents: 'none' }} />
        {/* Glow */}
        <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(147,197,253,0.08) 0%, transparent 70%)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 820, margin: '0 auto', position: 'relative' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', padding: '6px 18px', borderRadius: 20, marginBottom: 28 }}>
            <span style={{ width: 6, height: 6, background: '#4ade80', borderRadius: '50%', display: 'inline-block', boxShadow: '0 0 8px #4ade80' }} />
            <span style={{ fontSize: 11, fontFamily: 'Space Mono', letterSpacing: 1, textTransform: 'uppercase', color: 'rgba(255,255,255,0.9)' }}>Domain 2: Digital Democracy · Smart PS-CRM</span>
          </div>

          <h1 style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.12, marginBottom: 24, color: '#fff' }}>
            India's Grievance Systems<br />
            Need <span style={{ color: '#93c5fd' }}>Intelligence.</span><br />
            Not Just Tickets.
          </h1>

          <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.72)', lineHeight: 1.7, marginBottom: 40, maxWidth: 580, margin: '0 auto 40px' }}>
            JanSetu AI transforms fragmented complaint systems into a real-time governance intelligence platform — with ward-level GIS scoring, predictive escalations, and AI-powered insights for leaders.
          </p>

          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => navigate('/login')} style={{ background: '#fff', border: 'none', color: '#1e3a5f', padding: '14px 32px', borderRadius: 10, fontSize: 15, fontWeight: 800, cursor: 'pointer' }}>
              View Live Dashboard →
            </button>
            <button onClick={() => navigate('/submit')} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.35)', color: '#fff', padding: '14px 32px', borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>
              File a Complaint
            </button>
            <button onClick={() => navigate('/classifier')} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.25)', color: 'rgba(255,255,255,0.8)', padding: '14px 32px', borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>
              Try AI Classifier
            </button>
          </div>

          <div style={{ marginTop: 36, fontSize: 11, color: 'rgba(255,255,255,0.35)', fontFamily: 'Space Mono', letterSpacing: 1 }}>
            BUILT BY COLOTIX · TEAM JANSETU · MIRZAPUR, UP
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ padding: '60px 48px', background: t.surface, borderBottom: `1px solid ${t.border}` }}>
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <div style={{ fontSize: 11, fontFamily: 'Space Mono', color: '#2563eb', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 }}>The Scale of the Problem</div>
            <div style={{ fontSize: 14, color: t.muted }}>Why India's grievance systems desperately need intelligence</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20 }}>
            {stats.map((s, i) => (
              <div key={i} className="stat-card fade-up" style={{ background: i === 3 ? (dark ? 'rgba(220,38,38,0.08)' : '#fef2f2') : t.surface2, border: `1px solid ${i === 3 ? (dark ? 'rgba(220,38,38,0.2)' : '#fecaca') : t.border}`, borderTop: `3px solid ${i === 3 ? '#dc2626' : '#2563eb'}`, borderRadius: 14, padding: '28px 20px', textAlign: 'center', transition: 'all 0.2s' }}>
                <div style={{ fontSize: 44, fontWeight: 800, color: i === 3 ? '#dc2626' : '#1e3a5f', marginBottom: 10 }}>{s.value}</div>
                <div style={{ fontSize: 13, color: t.muted, lineHeight: 1.5 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section id="problem" style={{ padding: '80px 48px', background: t.bg }}>
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <div className="fade-up" style={{ textAlign: 'center', marginBottom: 50 }}>
            <div style={{ fontSize: 11, fontFamily: 'Space Mono', color: '#dc2626', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>The Problem</div>
            <h2 style={{ fontSize: 40, fontWeight: 800, color: t.text, marginBottom: 14 }}>
              India's Grievance Systems Are <span style={{ color: '#dc2626' }}>Broken</span>
            </h2>
            <p style={{ fontSize: 15, color: t.muted, maxWidth: 500, margin: '0 auto' }}>Existing platforms forward complaints. They don't create intelligence.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
            <div className="fade-up" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {problems.map((p, i) => (
                <div key={i} className="prob-item" style={{ background: t.surface, border: `1px solid ${dark ? 'rgba(220,38,38,0.15)' : '#fecaca'}`, borderLeft: '3px solid #dc2626', borderRadius: 10, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 12, fontSize: 13, color: t.text, transition: 'transform 0.2s' }}>
                  <span style={{ color: '#dc2626', fontWeight: 800, fontSize: 16 }}>✕</span> {p}
                </div>
              ))}
            </div>
            <div className="fade-up" style={{ background: t.surface, border: `1px solid ${dark ? 'rgba(37,99,235,0.2)' : '#bfdbfe'}`, borderRadius: 14, padding: 28 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                <div style={{ width: 32, height: 32, background: '#1e3a5f', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800, color: '#fff' }}>JS</div>
                <div style={{ fontSize: 12, fontFamily: 'Space Mono', color: '#2563eb', letterSpacing: 1, textTransform: 'uppercase', fontWeight: 700 }}>JanSetu AI Changes This</div>
              </div>
              {[
                'AI intelligence layer on every complaint',
                'Ward-level Governance Intelligence Score',
                'Auto-clustering of duplicate complaints',
                'Real-time escalation alerts for leaders',
                'Predictive — acts before crisis hits',
                'Role-based access for every stakeholder',
              ].map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, marginBottom: 14, color: t.text }}>
                  <span style={{ width: 20, height: 20, background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#16a34a', fontWeight: 800, fontSize: 11, flexShrink: 0 }}>✓</span>
                  {s}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={{ padding: '80px 48px', background: t.surface }}>
        <div style={{ maxWidth: 1040, margin: '0 auto' }}>
          <div className="fade-up" style={{ textAlign: 'center', marginBottom: 50 }}>
            <div style={{ fontSize: 11, fontFamily: 'Space Mono', color: '#2563eb', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>Platform Features</div>
            <h2 style={{ fontSize: 40, fontWeight: 800, color: t.text }}>What Makes JanSetu <span style={{ color: '#2563eb' }}>Different</span></h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 18 }}>
            {features.map((f, i) => (
              <div key={i} className="feature-card fade-up" style={{ background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 14, padding: 24, transition: 'all 0.25s', cursor: 'default' }}>
                <div style={{ fontSize: 34, marginBottom: 14 }}>{f.icon}</div>
                <div style={{ display: 'inline-block', fontSize: 9, fontFamily: 'Space Mono', padding: '3px 8px', borderRadius: 4, marginBottom: 10, fontWeight: 700, background: `${f.color}15`, color: f.color, border: `1px solid ${f.color}30` }}>{f.tag}</div>
                <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 8, color: t.text }}>{f.title}</div>
                <div style={{ fontSize: 13, color: t.muted, lineHeight: 1.6 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="howitworks" style={{ padding: '80px 48px', background: t.bg }}>
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <div className="fade-up" style={{ textAlign: 'center', marginBottom: 50 }}>
            <div style={{ fontSize: 11, fontFamily: 'Space Mono', color: '#2563eb', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>How It Works</div>
            <h2 style={{ fontSize: 40, fontWeight: 800, color: t.text }}>From Complaint to <span style={{ color: '#16a34a' }}>Resolution</span></h2>
            <p style={{ fontSize: 14, color: t.muted, marginTop: 12, maxWidth: 500, margin: '12px auto 0' }}>Four simple steps — powered by AI at every stage</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
            {howItWorks.map((s, i) => (
              <div key={i} className="how-card fade-up" style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 14, padding: 22, textAlign: 'center', position: 'relative', transition: 'all 0.2s' }}>
                <div style={{ fontSize: 11, fontFamily: 'Space Mono', color: '#2563eb', fontWeight: 800, marginBottom: 14, background: '#eff6ff', border: '1px solid #bfdbfe', display: 'inline-block', padding: '3px 10px', borderRadius: 20 }}>{s.step}</div>
                <div style={{ fontSize: 36, marginBottom: 14 }}>{s.icon}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: t.text, marginBottom: 8 }}>{s.title}</div>
                <div style={{ fontSize: 12, color: t.muted, lineHeight: 1.6 }}>{s.desc}</div>
                {i < 3 && (
                  <div style={{ position: 'absolute', right: -12, top: '50%', fontSize: 20, color: t.border, zIndex: 1, transform: 'translateY(-50%)' }}>→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTION / ROLES */}
      <section id="solution" style={{ padding: '80px 48px', background: t.surface }}>
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <div className="fade-up" style={{ textAlign: 'center', marginBottom: 50 }}>
            <div style={{ fontSize: 11, fontFamily: 'Space Mono', color: '#2563eb', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>The Solution</div>
            <h2 style={{ fontSize: 40, fontWeight: 800, color: t.text }}>One Platform. <span style={{ color: '#2563eb' }}>Every Stakeholder.</span></h2>
            <p style={{ fontSize: 14, color: t.muted, marginTop: 12, maxWidth: 500, margin: '12px auto 0' }}>JanSetu AI serves citizens, administrators, and leaders — each with tailored access and tools.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20, marginBottom: 40 }}>
            {roles.map((r, i) => (
              <div key={i} className="role-card fade-up" style={{ background: dark ? t.surface2 : r.bg, border: `1px solid ${dark ? t.border : r.border}`, borderTop: `3px solid ${r.color}`, borderRadius: 14, padding: 24, transition: 'all 0.2s', textAlign: 'center' }}>
                <div style={{ fontSize: 42, marginBottom: 14 }}>{r.icon}</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: dark ? t.text : r.color, marginBottom: 10 }}>{r.label}</div>
                <div style={{ fontSize: 13, color: t.muted, lineHeight: 1.6, marginBottom: 16 }}>{r.desc}</div>
                <button onClick={() => navigate('/login')} style={{ background: r.color, border: 'none', color: '#fff', padding: '8px 20px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer', width: '100%' }}>
                  Login as {r.label} →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO IS IT FOR */}
      <section id="roles" style={{ padding: '80px 48px', background: t.bg }}>
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <div className="fade-up" style={{ textAlign: 'center', marginBottom: 50 }}>
            <div style={{ fontSize: 11, fontFamily: 'Space Mono', color: '#2563eb', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>Who Benefits</div>
            <h2 style={{ fontSize: 40, fontWeight: 800, color: t.text }}>Built for <span style={{ color: '#2563eb' }}>Bharat</span></h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 }}>
            {[
              { icon: '🏘️', title: 'Residents & Citizens', desc: 'File complaints in Hindi, English or Hinglish. Track status. Know your ward score. Get notified on resolution.', color: '#16a34a' },
              { icon: '🏢', title: 'Municipal Corporations', desc: 'Real-time dashboard of all complaints. AI-prioritized queue. Department routing. SLA tracking.', color: '#2563eb' },
              { icon: '👨‍💼', title: 'Ward Administrators', desc: 'Ward-level GIS score. Escalation alerts. Performance benchmarking against other wards.', color: '#d97706' },
              { icon: '🏛️', title: 'District Leadership', desc: 'Weekly AI executive brief. District overview. Systemic issue detection. Data-driven policy decisions.', color: '#7c3aed' },
            ].map((item, i) => (
              <div key={i} className="fade-up" style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 14, padding: 24, display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <div style={{ fontSize: 36, flexShrink: 0 }}>{item.icon}</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: item.color, marginBottom: 8 }}>{item.title}</div>
                  <div style={{ fontSize: 13, color: t.muted, lineHeight: 1.6 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS BANNER */}
      <section style={{ padding: '60px 48px', background: dark ? '#111520' : '#1e3a5f', color: '#fff' }}>
        <div style={{ maxWidth: 960, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20, textAlign: 'center' }}>
          {[
            { value: '6', label: 'Wards Covered', icon: '🗺️' },
            { value: '2,847', label: 'Complaints Processed', icon: '📋' },
            { value: '68%', label: 'Resolution Rate', icon: '✅' },
            { value: '4', label: 'Active Escalations', icon: '⚡' },
          ].map((s, i) => (
            <div key={i} className="fade-up" style={{ padding: '20px 10px' }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
              <div style={{ fontSize: 40, fontWeight: 800, color: '#93c5fd', marginBottom: 6 }}>{s.value}</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '90px 48px', background: 'linear-gradient(135deg, #1e3a5f, #1e40af)', textAlign: 'center', color: '#fff' }}>
        <div style={{ maxWidth: 640, margin: '0 auto' }}>
          <div style={{ fontSize: 11, fontFamily: 'Space Mono', color: 'rgba(255,255,255,0.5)', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 16 }}>🇮🇳 For Bharat. By Bharat.</div>
          <h2 style={{ fontSize: 46, fontWeight: 800, marginBottom: 16, color: '#fff' }}>
            Governance That <span style={{ color: '#93c5fd' }}>Thinks.</span>
          </h2>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.7)', marginBottom: 40, lineHeight: 1.7 }}>
            JanSetu AI doesn't replace grievance systems.<br />It makes them intelligent.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => navigate('/login')} style={{ background: '#fff', border: 'none', color: '#1e3a5f', padding: '14px 36px', borderRadius: 10, fontSize: 15, fontWeight: 800, cursor: 'pointer' }}>
              Get Started →
            </button>
            <button onClick={() => navigate('/submit')} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.3)', color: '#fff', padding: '14px 36px', borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>
              File a Complaint
            </button>
            <button onClick={() => navigate('/classifier')} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.8)', padding: '14px 36px', borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>
              Try AI Classifier
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: '#0f1f35', padding: '32px 48px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16, marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 32, height: 32, background: '#fff', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, color: '#1e3a5f' }}>JS</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>JanSetu AI</div>
              <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', fontFamily: 'Space Mono' }}>GOVERNANCE INTELLIGENCE ENGINE</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 24 }}>
            {['Dashboard', 'File Complaint', 'AI Classifier', 'Login'].map((link, i) => (
              <span key={i} onClick={() => navigate(i === 0 ? '/login' : i === 1 ? '/submit' : i === 2 ? '/classifier' : '/login')}
                style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', cursor: 'pointer', fontWeight: 500 }}>
                {link}
              </span>
            ))}
          </div>
          <div style={{ height: 3, width: 60, background: 'linear-gradient(90deg, #FF9933 33%, #fff 33%, #fff 66%, #138808 66%)', borderRadius: 2 }} />
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 20, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', fontFamily: 'Space Mono' }}>
            TEAM COLOTIX · DOMAIN 2: DIGITAL DEMOCRACY · HACKATHON 2026
          </div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', fontFamily: 'Space Mono' }}>
            🇮🇳 MADE IN INDIA · MIRZAPUR, UTTAR PRADESH
          </div>
        </div>
      </footer>

    </div>
  )
}