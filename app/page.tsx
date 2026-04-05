'use client';

import Link from 'next/link';

const FEATURES = [
  {
    icon: '📦',
    color: '#6366f1',
    title: 'Centralized Catalog',
    desc: 'Add, update, and delete cloud applications in one intelligent registry. Track every tool across AWS, Azure, GCP, and more.',
  },
  {
    icon: '🔗',
    color: '#10b981',
    title: 'Dependency Tracking',
    desc: 'Visualize complex dependency trees between applications. Understand the impact of updates before you ship.',
  },
  {
    icon: '🔍',
    color: '#3b82f6',
    title: 'Smart Search & Tagging',
    desc: 'Find any application instantly with full-text search, category filters, custom tags, and version-based filtering.',
  },
  {
    icon: '🤖',
    color: '#8b5cf6',
    title: 'AI Recommendations',
    desc: 'Get personalized app suggestions based on your usage patterns, team profile, and category preferences.',
  },
  {
    icon: '📊',
    color: '#f59e0b',
    title: 'Usage Analytics',
    desc: 'Track the most-used apps, version adoption rates, category distributions, and portfolio health over time.',
  },
  {
    icon: '🔒',
    color: '#ef4444',
    title: 'Version Control',
    desc: 'Maintain complete version histories for every application. Know what changed, when, and what depends on it.',
  },
];

const STATS = [
  { value: '15+', label: 'Pre-loaded Apps' },
  { value: '10', label: 'Cloud Categories' },
  { value: '∞', label: 'Scalable Catalog' },
  { value: 'AI', label: 'Powered Insights' },
];

const PROVIDERS = ['AWS', 'Azure', 'GCP', 'Multi-Cloud', 'On-Premise'];

export default function LandingPage() {
  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif", background: '#09090f', color: '#f8fafc', minHeight: '100vh', overflowX: 'hidden' }}>

      {/* Background */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 90% 60% at 15% -10%, rgba(99,102,241,0.18) 0%, transparent 60%), radial-gradient(ellipse 70% 50% at 85% 110%, rgba(139,92,246,0.14) 0%, transparent 60%)' }} />
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.035) 1px, transparent 0)', backgroundSize: '48px 48px' }} />
      </div>

      {/* ── NAVBAR ── */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 100, borderBottom: '1px solid rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)', background: 'rgba(9,9,15,0.85)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 28px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', borderRadius: 10, display: 'grid', placeItems: 'center', boxShadow: '0 0 20px rgba(99,102,241,0.4)', flexShrink: 0 }}>
              <svg viewBox="0 0 32 32" fill="none" width={20} height={20}>
                <path d="M8 22C5.24 22 3 19.76 3 17C3 14.58 4.72 12.55 7.03 12.1C7.01 11.9 7 11.7 7 11.5C7 8.46 9.46 6 12.5 6C14.32 6 15.93 6.88 16.97 8.22C17.63 7.76 18.44 7.5 19.31 7.5C21.46 7.5 23.2 9.08 23.46 11.12C25.98 11.57 28 13.77 28 16.5C28 19.54 25.54 22 22.5 22H8Z" fill="white" fillOpacity={0.9}/>
                <path d="M16 14V26M12 22L16 26L20 22" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <span style={{ fontSize: '1rem', fontWeight: 700 }}>CloudCatalog</span>
              <span style={{ fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.08em', padding: '2px 6px', borderRadius: 4, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: 'white' }}>AI</span>
            </div>
          </div>
          {/* Nav links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {['Features', 'Analytics', 'Providers'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} style={{ padding: '7px 14px', borderRadius: 8, fontSize: '0.875rem', fontWeight: 500, color: 'rgba(248,250,252,0.6)', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#f8fafc')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(248,250,252,0.6)')}
              >{item}</a>
            ))}
            <Link href="/catalog" style={{
              display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 18px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: 'white',
              borderRadius: 10, fontWeight: 600, fontSize: '0.875rem', textDecoration: 'none',
              boxShadow: '0 4px 14px rgba(99,102,241,0.35)', transition: 'all 0.2s',
            }}>
              Open App →
            </Link>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '100px 28px 80px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        {/* Badge */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px', borderRadius: 9999, border: '1px solid rgba(99,102,241,0.35)', background: 'rgba(99,102,241,0.1)', marginBottom: 28, fontSize: '0.82rem', fontWeight: 600, color: '#818cf8' }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981', animation: 'pulse 2s ease-in-out infinite', display: 'inline-block' }} />
          Intelligent Cloud Management Platform
        </div>

        <h1 style={{ fontSize: 'clamp(2.4rem, 6vw, 4.2rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: 24, letterSpacing: '-0.02em' }}>
          Your Cloud Applications,{' '}
          <span style={{ background: 'linear-gradient(135deg, #818cf8 0%, #a78bfa 50%, #c4b5fd 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            Intelligently Managed
          </span>
        </h1>

        <p style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)', color: '#94a3b8', maxWidth: 620, margin: '0 auto 44px', lineHeight: 1.75 }}>
          A centralized catalog system to track versions, manage dependencies, get AI-powered recommendations, and gain deep analytics on your entire cloud portfolio.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
          <Link href="/catalog" style={{
            display: 'inline-flex', alignItems: 'center', gap: 10, padding: '14px 32px',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: 'white',
            borderRadius: 14, fontWeight: 700, fontSize: '1rem', textDecoration: 'none',
            boxShadow: '0 8px 28px rgba(99,102,241,0.4)', transition: 'all 0.2s', letterSpacing: '-0.01em',
          }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={18} height={18}><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            Launch Application
          </Link>
          <a href="#features" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 28px',
            background: 'rgba(255,255,255,0.04)', color: '#f8fafc',
            border: '1px solid rgba(255,255,255,0.1)', borderRadius: 14,
            fontWeight: 600, fontSize: '1rem', textDecoration: 'none', transition: 'all 0.2s',
          }}>
            Explore Features
          </a>
        </div>

        {/* App Preview Mockup */}
        <div style={{ marginTop: 72, position: 'relative' }}>
          {/* Glow */}
          <div style={{ position: 'absolute', inset: '-20px', background: 'radial-gradient(ellipse 70% 50% at 50% 60%, rgba(99,102,241,0.2), transparent 70%)', pointerEvents: 'none' }} />
          <div style={{
            background: 'rgba(15,15,26,0.9)', border: '1px solid rgba(99,102,241,0.25)',
            borderRadius: 20, overflow: 'hidden',
            boxShadow: '0 40px 100px rgba(0,0,0,0.6), 0 0 0 1px rgba(99,102,241,0.15)',
            maxWidth: 960, margin: '0 auto', position: 'relative', zIndex: 1,
          }}>
            {/* Fake browser bar */}
            <div style={{ background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.07)', padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#ef4444', display: 'inline-block' }} />
              <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#f59e0b', display: 'inline-block' }} />
              <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#10b981', display: 'inline-block' }} />
              <div style={{ flex: 1, background: 'rgba(255,255,255,0.05)', borderRadius: 6, padding: '4px 14px', marginLeft: 8, fontSize: '0.75rem', color: '#475569' }}>
                localhost:3000/catalog
              </div>
            </div>
            {/* Fake UI */}
            <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', minHeight: 380 }}>
              {/* Sidebar */}
              <div style={{ borderRight: '1px solid rgba(255,255,255,0.06)', padding: '18px 12px', display: 'flex', flexDirection: 'column', gap: 4 }}>
                {['Dashboard','App Catalog','Analytics','Recommendations','Dependencies'].map((item, i) => (
                  <div key={item} style={{
                    padding: '9px 12px', borderRadius: 10, fontSize: '0.8rem', fontWeight: 500,
                    background: i === 1 ? 'rgba(99,102,241,0.12)' : 'transparent',
                    color: i === 1 ? '#818cf8' : '#475569',
                    display: 'flex', alignItems: 'center', gap: 8,
                  }}>
                    <span style={{ width: 14, height: 14, borderRadius: 3, background: i === 1 ? '#6366f1' : 'rgba(255,255,255,0.05)', display: 'inline-block', flexShrink: 0 }} />
                    {item}
                  </div>
                ))}
              </div>
              {/* Main area */}
              <div style={{ padding: 20 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 16 }}>
                  {[['Active Apps','12','#10b981'],['In Beta','2','#f59e0b'],['Deprecated','1','#ef4444']].map(([label, val, color]) => (
                    <div key={label} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, padding: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 32, height: 32, borderRadius: 9, background: color + '20', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                        <span style={{ width: 10, height: 10, borderRadius: '50%', background: color, display: 'inline-block' }} />
                      </div>
                      <div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 800, lineHeight: 1 }}>{val}</div>
                        <div style={{ fontSize: '0.68rem', color: '#475569', marginTop: 2 }}>{label}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
                  {['AWS Lambda ⚡','DynamoDB 🗄️','K8s Engine ⚙️','Azure Blob 💾','SageMaker 🤖','Datadog 📡'].map(name => (
                    <div key={name} style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 10, padding: '10px 12px', fontSize: '0.72rem', fontWeight: 500, color: '#64748b' }}>{name}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ maxWidth: 900, margin: '0 auto', padding: '20px 28px 80px', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 1, background: 'rgba(255,255,255,0.06)', borderRadius: 18, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.07)' }}>
          {STATS.map((s, i) => (
            <div key={s.label} style={{ padding: '28px 16px', textAlign: 'center', background: 'rgba(15,15,26,0.9)', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
              <div style={{ fontSize: '2.4rem', fontWeight: 900, background: 'linear-gradient(135deg, #818cf8, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1, marginBottom: 8 }}>{s.value}</div>
              <div style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 28px 100px', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div style={{ display: 'inline-block', padding: '5px 14px', borderRadius: 9999, border: '1px solid rgba(99,102,241,0.3)', background: 'rgba(99,102,241,0.08)', fontSize: '0.78rem', fontWeight: 600, color: '#818cf8', marginBottom: 16 }}>
            Powerful Features
          </div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 14 }}>
            Everything you need to manage{' '}
            <span style={{ background: 'linear-gradient(135deg, #818cf8, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>cloud apps</span>
          </h2>
          <p style={{ color: '#64748b', fontSize: '1.05rem', maxWidth: 520, margin: '0 auto' }}>
            From dependency tracking to AI recommendations — CloudCatalog AI handles it all.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px,1fr))', gap: 20 }}>
          {FEATURES.map(f => (
            <div key={f.title} style={{
              background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 18, padding: '28px 26px', transition: 'all 0.3s ease', cursor: 'default',
              position: 'relative', overflow: 'hidden',
            }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = `${f.color}50`; el.style.background = `${f.color}08`; el.style.transform = 'translateY(-4px)'; el.style.boxShadow = `0 12px 40px rgba(0,0,0,0.3), 0 0 0 1px ${f.color}20`; }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'rgba(255,255,255,0.07)'; el.style.background = 'rgba(255,255,255,0.03)'; el.style.transform = 'translateY(0)'; el.style.boxShadow = 'none'; }}
            >
              <div style={{ width: 52, height: 52, borderRadius: 14, background: `${f.color}18`, border: `1px solid ${f.color}30`, display: 'grid', placeItems: 'center', fontSize: '1.5rem', marginBottom: 18 }}>{f.icon}</div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 10 }}>{f.title}</h3>
              <p style={{ color: '#64748b', fontSize: '0.875rem', lineHeight: 1.7 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROVIDERS ── */}
      <section id="providers" style={{ maxWidth: 1200, margin: '0 auto', padding: '20px 28px 80px', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <p style={{ color: '#475569', fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 24 }}>Supports all major cloud providers</p>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 14 }}>
            {PROVIDERS.map(p => (
              <div key={p} style={{ padding: '10px 24px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)', fontSize: '0.875rem', fontWeight: 600, color: '#94a3b8' }}>{p}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 28px 120px', position: 'relative', zIndex: 1 }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(139,92,246,0.12) 50%, rgba(99,102,241,0.08) 100%)',
          border: '1px solid rgba(99,102,241,0.25)', borderRadius: 28,
          padding: 'clamp(40px,6vw,80px) clamp(28px,5vw,72px)',
          textAlign: 'center', position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', top: -80, right: -80, width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.2), transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: -60, left: -60, width: 240, height: 240, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.15), transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ position: 'relative' }}>
            <div style={{ fontSize: '2.8rem', marginBottom: 16 }}>🚀</div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 14 }}>
              Ready to take control of your{' '}
              <span style={{ background: 'linear-gradient(135deg, #818cf8, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>cloud portfolio?</span>
            </h2>
            <p style={{ color: '#64748b', fontSize: '1.05rem', maxWidth: 480, margin: '0 auto 36px', lineHeight: 1.7 }}>
              Start managing your applications intelligently. 15+ apps pre-loaded, AI recommendations ready out of the box.
            </p>
            <Link href="/catalog" style={{
              display: 'inline-flex', alignItems: 'center', gap: 10, padding: '15px 38px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: 'white',
              borderRadius: 14, fontWeight: 700, fontSize: '1.05rem', textDecoration: 'none',
              boxShadow: '0 8px 32px rgba(99,102,241,0.45)', transition: 'all 0.25s',
            }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={18} height={18}><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              Launch CloudCatalog AI
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '28px', textAlign: 'center', color: '#334155', fontSize: '0.82rem', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 6 }}>
          <div style={{ width: 22, height: 22, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', borderRadius: 6, display: 'grid', placeItems: 'center' }}>
            <svg viewBox="0 0 32 32" fill="none" width={13} height={13}><path d="M8 22C5.24 22 3 19.76 3 17C3 14.58 4.72 12.55 7.03 12.1C7.01 11.9 7 11.7 7 11.5C7 8.46 9.46 6 12.5 6C14.32 6 15.93 6.88 16.97 8.22C17.63 7.76 18.44 7.5 19.31 7.5C21.46 7.5 23.2 9.08 23.46 11.12C25.98 11.57 28 13.77 28 16.5C28 19.54 25.54 22 22.5 22H8Z" fill="white" fillOpacity={0.9}/><path d="M16 14V26M12 22L16 26L20 22" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <span style={{ fontWeight: 700, color: '#475569' }}>CloudCatalog AI</span>
        </div>
        <p>Intelligent Cloud Application Catalog System · Built with Next.js</p>
      </footer>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(0.85); }
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(99,102,241,0.4); border-radius: 10px; }
      `}</style>
    </div>
  );
}
