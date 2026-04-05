'use client';

import React, { useState, useMemo } from 'react';
import { useStore } from '@/lib/store';
import { ALL_CATEGORIES, CATEGORY_COLORS, CATEGORY_EMOJIS, CloudApp, AppCategory, capitalize } from '@/lib/data';

interface RecPageProps {
  onAppClick: (id: string) => void;
}

const REASONS_AI   = ['Perfect fit for your infrastructure', 'High reliability score', 'Best in its category', 'Recommended by usage patterns'];
const REASONS_TREND= ['Used by 90%+ of organizations', 'Top growth this month', 'Industry standard choice', 'Highest satisfaction score'];
const REASONS_SIM  = ['Similar to tools you already use', 'Same ecosystem compatibility', 'Integrates with your stack', 'Same provider family'];

function RecCard({ app, reason, score, onClick }: { app: CloudApp; reason: string; score: number; onClick: () => void }) {
  const emoji = CATEGORY_EMOJIS[app.category] || '📦';
  const color = CATEGORY_COLORS[app.category] || '#6366f1';
  const statusColor = { active: '#10b981', beta: '#f59e0b', deprecated: '#ef4444', maintenance: '#3b82f6' }[app.status];
  const statusBg   = { active: 'var(--green-dim)', beta: 'var(--yellow-dim)', deprecated: 'var(--red-dim)', maintenance: 'var(--blue-dim)' }[app.status];

  return (
    <div onClick={onClick} style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)',
      padding: 20, cursor: 'pointer', transition: 'all 0.3s ease', position: 'relative',
    }}
      onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'rgba(99,102,241,0.4)'; el.style.transform = 'translateY(-3px)'; el.style.boxShadow = '0 12px 36px rgba(0,0,0,0.3)'; }}
      onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'var(--border)'; el.style.transform = 'translateY(0)'; el.style.boxShadow = 'none'; }}
    >
      <span style={{
        position: 'absolute', top: 14, right: 14,
        fontSize: '0.72rem', fontWeight: 700, padding: '2px 9px', borderRadius: 9999,
        background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: 'white',
      }}>{score}% match</span>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
        <div style={{ width: 40, height: 40, borderRadius: 11, display: 'grid', placeItems: 'center', fontSize: '1.1rem', background: `${color}20`, border: `1px solid ${color}30` }}>{emoji}</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{app.name}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6 }}>
            {app.category}
            <span style={{ padding: '1px 7px', borderRadius: 9999, fontSize: '0.68rem', fontWeight: 600, background: statusBg, color: statusColor }}>{capitalize(app.status)}</span>
          </div>
        </div>
      </div>
      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 10 }}>{reason}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
        {app.tags.slice(0, 2).map(t => (
          <span key={t} style={{ padding: '2px 8px', borderRadius: 9999, fontSize: '0.68rem', fontWeight: 500, background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', color: '#818cf8' }}>{t}</span>
        ))}
      </div>
    </div>
  );
}

function RecSection({ icon, title, badge, apps, reasons, baseScore, onAppClick }: {
  icon: string; title: string; badge: string; apps: CloudApp[]; reasons: string[]; baseScore: number; onAppClick: (id: string) => void;
}) {
  if (apps.length === 0) return null;
  return (
    <div style={{ marginBottom: 36 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <span style={{ fontSize: '1.2rem' }}>{icon}</span>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{title}</h3>
        <span style={{
          marginLeft: 'auto', padding: '3px 10px', borderRadius: 9999, fontSize: '0.72rem', fontWeight: 600,
          background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.25)', color: 'var(--accent-light)',
        }}>{badge}</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
        {apps.map((app, i) => (
          <RecCard key={app.id} app={app} reason={reasons[i % reasons.length]} score={baseScore - i * 3} onClick={() => onAppClick(app.id)} />
        ))}
      </div>
    </div>
  );
}

export function RecommendationsPage({ onAppClick }: RecPageProps) {
  const { apps } = useStore();
  const [catFilter, setCatFilter] = useState<AppCategory | ''>('');
  const [usageFilter, setUsageFilter] = useState<'high' | 'medium' | 'low'>('high');

  const cats = useMemo(() => [...new Set(apps.map(a => a.category))].sort(), [apps]);

  const aiPicked = useMemo(() =>
    [...apps].filter(a => (!catFilter || a.category === catFilter) && a.status !== 'deprecated')
      .sort((a, b) => (b.usage || 0) - (a.usage || 0)).slice(0, 4),
    [apps, catFilter]);

  const trending = useMemo(() =>
    [...apps].filter(a => a.status === 'active').sort((a, b) => (b.usage || 0) - (a.usage || 0)).slice(0, 4),
    [apps]);

  const topCat = catFilter || apps[0]?.category;
  const similar = useMemo(() =>
    [...apps].filter(a => a.category === topCat && a.status !== 'deprecated')
      .sort((a, b) => (b.usage || 0) - (a.usage || 0)).slice(0, 4),
    [apps, topCat]);

  const selectStyle: React.CSSProperties = {
    background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10,
    color: 'var(--text-primary)', fontFamily: 'inherit', fontSize: '0.875rem',
    padding: '9px 14px', outline: 'none', cursor: 'pointer',
  };

  return (
    <div style={{ animation: 'fadeSlideIn 0.35s ease' }}>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: '1.65rem', fontWeight: 800, background: 'linear-gradient(135deg, var(--text-primary), var(--text-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>AI Recommendations</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: 4 }}>Personalized suggestions based on usage patterns and categories</p>
      </div>

      {/* Profile Bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '14px 20px', marginBottom: 32, flexWrap: 'wrap' }}>
        <span style={{ fontWeight: 700, color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Your Profile:</span>
        <select value={catFilter} onChange={e => setCatFilter(e.target.value as AppCategory | '')} style={{ ...selectStyle, minWidth: 160 }}>
          <option value="">All Categories</option>
          {cats.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={usageFilter} onChange={e => setUsageFilter(e.target.value as 'high'|'medium'|'low')} style={{ ...selectStyle, minWidth: 180 }}>
          <option value="high">Heavy User (&gt;50 uses)</option>
          <option value="medium">Regular User (10–50)</option>
          <option value="low">Light User (&lt;10)</option>
        </select>
      </div>

      <RecSection icon="🤖" title="AI-Picked For You" badge="Personalized" apps={aiPicked} reasons={REASONS_AI} baseScore={98} onAppClick={onAppClick} />
      <RecSection icon="🔥" title="Trending in Your Category" badge="Popular" apps={trending} reasons={REASONS_TREND} baseScore={95} onAppClick={onAppClick} />
      <RecSection icon="⭐" title="Similar to What You Use" badge="Related" apps={similar} reasons={REASONS_SIM} baseScore={87} onAppClick={onAppClick} />
    </div>
  );
}
