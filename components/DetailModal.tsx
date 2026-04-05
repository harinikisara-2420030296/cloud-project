'use client';

import React from 'react';
import { CATEGORY_COLORS, CATEGORY_EMOJIS, CloudApp, capitalize, formatDate } from '@/lib/data';
import { useStore } from '@/lib/store';
import styles from './Modal.module.css';

interface DetailModalProps {
  app: CloudApp;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onRecordUsage: () => void;
}

export function DetailModal({ app, onClose, onEdit, onDelete, onRecordUsage }: DetailModalProps) {
  const { getApp } = useStore();
  const emoji = CATEGORY_EMOJIS[app.category] || '📦';
  const color = CATEGORY_COLORS[app.category] || '#6366f1';
  const deps = app.dependencies.map(id => getApp(id)).filter(Boolean) as CloudApp[];

  const statusColors: Record<string, string> = {
    active: '#10b981', beta: '#f59e0b', maintenance: '#3b82f6', deprecated: '#ef4444',
  };
  const statusBg: Record<string, string> = {
    active: 'rgba(16,185,129,0.15)', beta: 'rgba(245,158,11,0.15)',
    maintenance: 'rgba(59,130,246,0.15)', deprecated: 'rgba(239,68,68,0.15)',
  };

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={`${styles.modal} ${styles.wide}`} style={{ animation: 'fadeSlideIn 0.3s ease' }}>
        {/* Header */}
        <div className={styles.header}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16,
              background: `${color}20`, border: `1px solid ${color}40`,
              display: 'grid', placeItems: 'center', fontSize: '1.6rem',
            }}>{emoji}</div>
            <div>
              <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>{app.name}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 8 }}>
                {app.category} • {app.provider}
                <span style={{
                  padding: '2px 9px', borderRadius: 9999, fontSize: '0.72rem', fontWeight: 600,
                  background: statusBg[app.status], color: statusColors[app.status],
                  border: `1px solid ${statusColors[app.status]}40`,
                }}>{capitalize(app.status)}</span>
              </div>
            </div>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={16} height={16}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        {/* Body */}
        <div className={styles.body}>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: 24, fontSize: '0.9rem' }}>
            {app.description || 'No description provided.'}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            {/* Details */}
            <div>
              <h4 className={styles.sectionTitle}>Details</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  ['Version', <span key="v" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.82rem' }}>v{app.version}</span>],
                  ['Provider', app.provider],
                  ['Usage', `${app.usage?.toLocaleString() || 0} uses`],
                  ['Added', formatDate(app.addedDate)],
                ].map(([k, v]) => (
                  <div key={String(k)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{k}</span>
                    <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tags & Versions */}
            <div>
              <h4 className={styles.sectionTitle}>Tags</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                {app.tags.length > 0 ? app.tags.map(t => (
                  <span key={t} style={{
                    padding: '3px 10px', borderRadius: 9999, fontSize: '0.72rem', fontWeight: 500,
                    background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', color: '#818cf8',
                  }}>{t}</span>
                )) : <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>No tags</span>}
              </div>
              <h4 className={styles.sectionTitle}>Version History</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {app.versions.map(v => (
                  <span key={v} style={{
                    fontFamily: "'JetBrains Mono', monospace", fontSize: '0.75rem',
                    padding: '3px 10px', borderRadius: 9999,
                    background: v === app.version ? 'rgba(99,102,241,0.15)' : 'rgba(255,255,255,0.05)',
                    border: v === app.version ? '1px solid rgba(99,102,241,0.4)' : '1px solid var(--border)',
                    color: v === app.version ? '#818cf8' : 'var(--text-secondary)',
                  }}>{v}</span>
                ))}
              </div>
            </div>

            {/* Dependencies - full width */}
            <div style={{ gridColumn: '1 / -1' }}>
              <h4 className={styles.sectionTitle}>Dependencies ({deps.length})</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {deps.length > 0 ? deps.map(d => (
                  <div key={d.id} style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    padding: '6px 12px', borderRadius: 10,
                    background: 'var(--bg-card)', border: '1px solid var(--border)', fontSize: '0.82rem',
                  }}>
                    <span>{CATEGORY_EMOJIS[d.category]}</span>
                    <span style={{ fontWeight: 600 }}>{d.name}</span>
                    <span style={{ color: 'var(--text-muted)', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.72rem' }}>v{d.version}</span>
                  </div>
                )) : <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>No dependencies</span>}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={styles.footer}>
          <button className={styles.btnGhost} onClick={onRecordUsage}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={15} height={15}><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
            Record Usage
          </button>
          <button className={styles.btnSecondary} onClick={onEdit}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={15} height={15}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            Edit
          </button>
          <button className={styles.btnDanger} onClick={onDelete}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={15} height={15}><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
