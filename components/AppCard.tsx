'use client';

import React from 'react';
import { CloudApp, CATEGORY_COLORS, CATEGORY_EMOJIS, capitalize } from '@/lib/data';
import styles from './AppCard.module.css';

interface AppCardProps {
  app: CloudApp;
  onOpen: () => void;
  onEdit: (e: React.MouseEvent) => void;
  onDelete: (e: React.MouseEvent) => void;
}

const statusInfo: Record<string, { label: string; bg: string; color: string }> = {
  active:      { label: 'Active',      bg: 'var(--green-dim)',   color: 'var(--green)' },
  beta:        { label: 'Beta',        bg: 'var(--yellow-dim)',  color: 'var(--yellow)' },
  maintenance: { label: 'Maintenance', bg: 'var(--blue-dim)',    color: 'var(--blue)' },
  deprecated:  { label: 'Deprecated',  bg: 'var(--red-dim)',     color: 'var(--red)' },
};

export function AppCard({ app, onOpen, onEdit, onDelete }: AppCardProps) {
  const emoji = CATEGORY_EMOJIS[app.category] || '📦';
  const color = CATEGORY_COLORS[app.category] || '#6366f1';
  const sInfo = statusInfo[app.status] || statusInfo.active;
  const visibleTags = app.tags.slice(0, 3);
  const extraTags = app.tags.length - 3;

  return (
    <div className={styles.card} onClick={onOpen}>
      <div className={styles.topBar} style={{ background: `linear-gradient(90deg, ${color}, ${color}80)` }} />

      <div className={styles.cardHeader}>
        <div className={styles.appIcon} style={{ background: `${color}18`, border: `1px solid ${color}30` }}>{emoji}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className={styles.appName}>{app.name}</div>
          <div className={styles.appCat}>{app.category} · {app.provider}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
          <span style={{ padding: '3px 10px', borderRadius: 9999, fontSize: '0.72rem', fontWeight: 600, background: sInfo.bg, color: sInfo.color }}>
            {sInfo.label}
          </span>
          <div className={styles.actions} onClick={e => e.stopPropagation()}>
            <button className={styles.iconBtn} onClick={onEdit} title="Edit">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={13} height={13}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
            <button className={`${styles.iconBtn} ${styles.delete}`} onClick={onDelete} title="Delete">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={13} height={13}><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>
            </button>
          </div>
        </div>
      </div>

      <p className={styles.desc}>{app.description || 'No description provided.'}</p>

      <div className={styles.tags}>
        {visibleTags.map(t => (
          <span key={t} className={styles.tag}>{t}</span>
        ))}
        {extraTags > 0 && <span className={styles.tag}>+{extraTags}</span>}
      </div>

      <div className={styles.footer}>
        <span className={styles.version}>v{app.version}</span>
        <span className={styles.usage}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={12} height={12}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
          {(app.usage || 0).toLocaleString()}
        </span>
        {app.dependencies.length > 0 && (
          <span className={styles.deps}>{app.dependencies.length} dep{app.dependencies.length > 1 ? 's' : ''}</span>
        )}
      </div>
    </div>
  );
}
