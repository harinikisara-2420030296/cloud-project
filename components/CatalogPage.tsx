'use client';

import React, { useState, useMemo } from 'react';
import { useStore } from '@/lib/store';
import { ALL_CATEGORIES, capitalize, SortKey } from '@/lib/data';
import { AppCard } from './AppCard';
import { CloudApp } from '@/lib/data';

interface CatalogPageProps {
  onAppClick: (id: string) => void;
  onEdit: (app: CloudApp) => void;
  onDelete: (id: string) => void;
  onAddNew: () => void;
}

export function CatalogPage({ onAppClick, onEdit, onDelete, onAddNew }: CatalogPageProps) {
  const { filteredApps } = useStore();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('');
  const [sort, setSort] = useState<SortKey>('name');
  const [activeTag, setActiveTag] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const items = useMemo(() => filteredApps({ search, category, status, tag: activeTag, sort }), [filteredApps, search, category, status, activeTag, sort]);

  const allTags = useMemo(() => {
    const s = new Set<string>();
    filteredApps({}).forEach(a => a.tags.forEach(t => s.add(t)));
    return [...s].sort();
  }, [filteredApps]);

  const inputStyle: React.CSSProperties = {
    background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10,
    color: 'var(--text-primary)', fontFamily: 'inherit', fontSize: '0.875rem',
    padding: '10px 14px', outline: 'none', transition: 'border-color 0.2s',
  };

  return (
    <div style={{ animation: 'fadeSlideIn 0.35s ease' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24, gap: 16, flexWrap: 'wrap' }}>
        <div>
          <h2 style={{ fontSize: '1.65rem', fontWeight: 800, background: 'linear-gradient(135deg, var(--text-primary), var(--text-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Application Catalog</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: 4 }}>{items.length} application{items.length !== 1 ? 's' : ''} found</p>
        </div>
        <button onClick={onAddNew} style={{
          display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 20px',
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: 'white',
          border: 'none', borderRadius: 10, fontWeight: 600, fontSize: '0.875rem',
          cursor: 'pointer', boxShadow: '0 4px 14px rgba(99,102,241,0.3)',
          transition: 'all 0.2s', fontFamily: 'inherit',
        }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={16} height={16}><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Add Application
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={16} height={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search applications..." style={{ ...inputStyle, paddingLeft: 38, width: '100%' }} />
        </div>
        <select value={category} onChange={e => setCategory(e.target.value)} style={{ ...inputStyle, cursor: 'pointer' }}>
          <option value="">All Categories</option>
          {ALL_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={status} onChange={e => setStatus(e.target.value)} style={{ ...inputStyle, cursor: 'pointer' }}>
          <option value="">All Status</option>
          {['active','beta','maintenance','deprecated'].map(s => <option key={s} value={s}>{capitalize(s)}</option>)}
        </select>
        <select value={sort} onChange={e => setSort(e.target.value as SortKey)} style={{ ...inputStyle, cursor: 'pointer' }}>
          <option value="name">Sort: Name</option>
          <option value="usage">Sort: Most Used</option>
          <option value="date">Sort: Newest</option>
          <option value="version">Sort: Version</option>
        </select>
        {/* View toggle */}
        <div style={{ display: 'flex', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden' }}>
          {(['grid','list'] as const).map(mode => (
            <button key={mode} onClick={() => setViewMode(mode)} style={{
              background: viewMode === mode ? 'rgba(99,102,241,0.12)' : 'none',
              border: 'none', cursor: 'pointer', padding: '9px 12px',
              color: viewMode === mode ? '#818cf8' : 'var(--text-muted)', transition: 'all 0.2s',
            }}>
              {mode === 'grid'
                ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={16} height={16}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
                : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={16} height={16}><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>}
            </button>
          ))}
        </div>
      </div>

      {/* Tag Pills */}
      {allTags.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 20 }}>
          {['', ...allTags].map(t => (
            <button key={t || '__all'} onClick={() => setActiveTag(t)} style={{
              padding: '4px 14px', borderRadius: 9999, fontSize: '0.78rem', fontWeight: 500, cursor: 'pointer',
              border: activeTag === t ? '1px solid var(--accent)' : '1px solid var(--border)',
              background: activeTag === t ? 'rgba(99,102,241,0.12)' : 'transparent',
              color: activeTag === t ? '#818cf8' : 'var(--text-secondary)', transition: 'all 0.2s', fontFamily: 'inherit',
            }}>{t ? `#${t}` : 'All Tags'}</button>
          ))}
        </div>
      )}

      {/* Grid / Empty */}
      {items.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '64px 20px', color: 'var(--text-secondary)' }}>
          <div style={{ fontSize: '4rem', marginBottom: 14 }}>📦</div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>No applications found</h3>
          <p style={{ marginBottom: 24 }}>Try adjusting your filters or add a new application</p>
          <button onClick={onAddNew} style={{
            display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 22px',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: 'white',
            border: 'none', borderRadius: 10, fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer', fontFamily: 'inherit',
          }}>Add First Application</button>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: viewMode === 'grid' ? 'repeat(auto-fill, minmax(290px, 1fr))' : '1fr',
          gap: 18,
        }}>
          {items.map(app => (
            <AppCard
              key={app.id}
              app={app}
              onOpen={() => onAppClick(app.id)}
              onEdit={e => { e.stopPropagation(); onEdit(app); }}
              onDelete={e => { e.stopPropagation(); onDelete(app.id); }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
