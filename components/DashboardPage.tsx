'use client';

import React, { useMemo } from 'react';
import { useStore } from '@/lib/store';
import { CATEGORY_COLORS, CATEGORY_EMOJIS, capitalize, formatDate } from '@/lib/data';

interface DashboardPageProps {
  onAppClick: (id: string) => void;
  onNavigate: (page: string) => void;
}

function StatCard({ icon, value, label, trend, trendColor }: { icon: React.ReactNode; value: number | string; label: string; trend: string; trendColor: string }) {
  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)',
      padding: 20, display: 'flex', alignItems: 'center', gap: 16,
      transition: 'all 0.2s ease', cursor: 'default',
    }}>
      {icon}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: '1.8rem', fontWeight: 800, lineHeight: 1 }}>{value}</div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 4 }}>{label}</div>
      </div>
      <span style={{
        fontSize: '0.72rem', fontWeight: 600, padding: '3px 9px', borderRadius: 9999,
        background: trendColor + '22', color: trendColor,
        border: `1px solid ${trendColor}44`,
      }}>{trend}</span>
    </div>
  );
}

function IconBox({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <div style={{ width: 44, height: 44, borderRadius: 12, background: color + '20', color, display: 'grid', placeItems: 'center', flexShrink: 0 }}>
      {children}
    </div>
  );
}

export function DashboardPage({ onAppClick, onNavigate }: DashboardPageProps) {
  const { apps } = useStore();

  const stats = useMemo(() => ({
    total: apps.length,
    active: apps.filter(a => a.status === 'active').length,
    beta: apps.filter(a => a.status === 'beta').length,
    deprecated: apps.filter(a => a.status === 'deprecated').length,
    totalUsage: apps.reduce((s, a) => s + (a.usage || 0), 0),
    categories: new Set(apps.map(a => a.category)).size,
    uniqueTags: new Set(apps.flatMap(a => a.tags)).size,
  }), [apps]);

  const recent = useMemo(() => [...apps].sort((a, b) => new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime()).slice(0, 5), [apps]);
  const mostUsed = useMemo(() => [...apps].sort((a, b) => (b.usage || 0) - (a.usage || 0)).slice(0, 5), [apps]);
  const maxUsage = mostUsed[0]?.usage || 1;

  const catCounts = useMemo(() => {
    const m: Record<string, number> = {};
    apps.forEach(a => { m[a.category] = (m[a.category] || 0) + 1; });
    return Object.entries(m).sort((a, b) => b[1] - a[1]);
  }, [apps]);

  return (
    <div style={{ animation: 'fadeSlideIn 0.35s ease' }}>
      {/* Hero */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr auto', gap: 24, alignItems: 'center',
        background: 'linear-gradient(135deg, rgba(99,102,241,0.12) 0%, rgba(139,92,246,0.08) 50%, transparent 100%)',
        border: '1px solid rgba(99,102,241,0.2)', borderRadius: 'var(--radius-lg)',
        padding: '36px 40px', marginBottom: 28, position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -60, right: 200, width: 240, height: 240, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.15), transparent 70%)', pointerEvents: 'none',
        }} />
        <div>
          <h1 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontWeight: 900, lineHeight: 1.2, marginBottom: 10 }}>
            Intelligent Cloud{' '}
            <span style={{ background: 'linear-gradient(135deg, #818cf8, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Application Catalog
            </span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: 28, maxWidth: 500 }}>
            Manage, discover, and optimize your cloud portfolio with AI-powered insights
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            {[
              { value: stats.total, label: 'Total Apps' },
              { value: stats.categories, label: 'Categories' },
              { value: stats.totalUsage.toLocaleString(), label: 'Total Uses' },
            ].map((s, i, arr) => (
              <React.Fragment key={s.label}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    display: 'block', fontSize: '2rem', fontWeight: 800, lineHeight: 1,
                    background: 'linear-gradient(135deg, #818cf8, #a78bfa)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                  }}>{s.value}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 4 }}>{s.label}</div>
                </div>
                {i < arr.length - 1 && <div style={{ width: 1, height: 36, background: 'linear-gradient(180deg, transparent, var(--border), transparent)' }} />}
              </React.Fragment>
            ))}
          </div>
        </div>
        {/* Orbit visual */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'relative', width: 160, height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{
              width: 52, height: 52, borderRadius: 14,
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'grid', placeItems: 'center', zIndex: 2,
              boxShadow: '0 0 36px rgba(99,102,241,0.5)', fontSize: '1.5rem',
            }}>☁️</div>
            {['⚡','🔒','📊','🚀'].map((e, i) => (
              <div key={i} style={{
                position: 'absolute', fontSize: '1rem',
                left: '50%', top: '50%',
                transform: `translate(-50%, -50%) rotate(${i * 90}deg) translateY(-64px)`,
              }}>{e}</div>
            ))}
            <div style={{
              position: 'absolute', width: 128, height: 128, borderRadius: '50%',
              border: '1px dashed rgba(99,102,241,0.25)',
              animation: 'orbitSpin 10s linear infinite',
            }} />
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 16, marginBottom: 28 }}>
        <StatCard
          icon={<IconBox color="#10b981"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={22} height={22}><polyline points="20 6 9 17 4 12"/></svg></IconBox>}
          value={stats.active} label="Active Apps" trend="+12%" trendColor="#10b981" />
        <StatCard
          icon={<IconBox color="#f59e0b"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={22} height={22}><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></IconBox>}
          value={stats.beta} label="In Beta" trend="Stable" trendColor="#f59e0b" />
        <StatCard
          icon={<IconBox color="#ef4444"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={22} height={22}><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg></IconBox>}
          value={stats.deprecated} label="Deprecated" trend="-3%" trendColor="#ef4444" />
        <StatCard
          icon={<IconBox color="#8b5cf6"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={22} height={22}><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg></IconBox>}
          value={stats.uniqueTags} label="Unique Tags" trend="+5 new" trendColor="#8b5cf6" />
      </div>

      {/* Cards Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
        {/* Recent */}
        <Card title="Recently Added" action={<button onClick={() => onNavigate('catalog')} style={{ background: 'none', border: 'none', color: 'var(--accent-light)', fontSize: '0.8rem', fontWeight: 500, cursor: 'pointer' }}>View All →</button>}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {recent.map(a => (
              <div key={a.id} onClick={() => onAppClick(a.id)} style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', borderRadius: 10,
                background: 'rgba(255,255,255,0.025)', border: '1px solid transparent', cursor: 'pointer', transition: 'all 0.2s',
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--bg-card-hover)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.025)'; (e.currentTarget as HTMLElement).style.borderColor = 'transparent'; }}
              >
                <div style={{ width: 34, height: 34, borderRadius: 9, display: 'grid', placeItems: 'center', fontSize: '1rem', background: `${CATEGORY_COLORS[a.category]}20`, flexShrink: 0 }}>{CATEGORY_EMOJIS[a.category]}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.name}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{formatDate(a.addedDate)}</div>
                </div>
                <span style={{
                  padding: '2px 8px', borderRadius: 9999, fontSize: '0.68rem', fontWeight: 600, flexShrink: 0,
                  background: a.status === 'active' ? 'var(--green-dim)' : a.status === 'beta' ? 'var(--yellow-dim)' : 'var(--red-dim)',
                  color: a.status === 'active' ? 'var(--green)' : a.status === 'beta' ? 'var(--yellow)' : 'var(--red)',
                }}>{capitalize(a.status)}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Most Used */}
        <Card title="🔥 Most Used">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {mostUsed.map(a => (
              <div key={a.id} onClick={() => onAppClick(a.id)} style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', borderRadius: 10,
                background: 'rgba(255,255,255,0.025)', border: '1px solid transparent', cursor: 'pointer', transition: 'all 0.2s',
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--bg-card-hover)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.025)'; (e.currentTarget as HTMLElement).style.borderColor = 'transparent'; }}
              >
                <div style={{ width: 34, height: 34, borderRadius: 9, display: 'grid', placeItems: 'center', fontSize: '1rem', background: `${CATEGORY_COLORS[a.category]}20`, flexShrink: 0 }}>{CATEGORY_EMOJIS[a.category]}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: 4 }}>{a.name}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ height: 4, width: 70, background: 'var(--border)', borderRadius: 2, overflow: 'hidden' }}>
                      <div style={{ height: '100%', borderRadius: 2, background: 'linear-gradient(90deg, #6366f1, #8b5cf6)', width: `${Math.round((a.usage / maxUsage) * 100)}%` }} />
                    </div>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{a.usage.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Category breakdown */}
        <Card title="Category Distribution">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {catCounts.slice(0, 7).map(([cat, count]) => (
              <div key={cat} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: '0.85rem' }}>{CATEGORY_EMOJIS[cat as keyof typeof CATEGORY_EMOJIS] || '📦'}</span>
                <span style={{ fontSize: '0.8rem', flex: 1, color: 'var(--text-secondary)' }}>{cat}</span>
                <div style={{ width: 80, height: 5, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ height: '100%', borderRadius: 3, background: CATEGORY_COLORS[cat as keyof typeof CATEGORY_COLORS] || '#6366f1', width: `${Math.round((count / apps.length) * 100)}%` }} />
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, minWidth: 18, textAlign: 'right' }}>{count}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function Card({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 22 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
        <h3 style={{ fontSize: '0.95rem', fontWeight: 700 }}>{title}</h3>
        {action}
      </div>
      {children}
    </div>
  );
}
