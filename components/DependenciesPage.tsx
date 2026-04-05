'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { CATEGORY_COLORS, CATEGORY_EMOJIS, CloudApp } from '@/lib/data';

export function DependenciesPage() {
  const { apps, getApp } = useStore();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedApp = selectedId ? getApp(selectedId) : null;
  const deps = selectedApp ? selectedApp.dependencies.map(id => getApp(id)).filter(Boolean) as CloudApp[] : [];

  function DepNode({ app, depth = 0 }: { app: CloudApp; depth?: number }) {
    const subDeps = app.dependencies.map(id => getApp(id)).filter(Boolean) as CloudApp[];
    const color = CATEGORY_COLORS[app.category] || '#6366f1';
    const dotColor = app.status === 'deprecated' ? '#ef4444' : app.status === 'beta' ? '#f59e0b' : '#10b981';

    return (
      <div>
        <div style={{
          display: 'flex', alignItems: 'flex-start', gap: 12, padding: '14px 16px',
          borderRadius: 12, background: depth === 0 ? 'rgba(99,102,241,0.08)' : 'rgba(255,255,255,0.025)',
          border: depth === 0 ? '1px solid rgba(99,102,241,0.3)' : '1px solid var(--border)',
          animation: 'fadeSlideIn 0.3s ease',
        }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, display: 'grid', placeItems: 'center', background: `${color}15`, border: `1px solid ${color}25`, fontSize: '1.1rem', flexShrink: 0 }}>
            {CATEGORY_EMOJIS[app.category] || '📦'}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
              <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{app.name}</span>
              {depth === 0 && <span style={{ fontSize: '0.68rem', fontWeight: 700, padding: '1px 7px', borderRadius: 9999, background: 'rgba(99,102,241,0.15)', color: '#818cf8' }}>ROOT</span>}
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: dotColor, display: 'inline-block' }} />
            </div>
            <div style={{ fontSize: '0.75rem', fontFamily: "'JetBrains Mono', monospace", color: 'var(--text-secondary)' }}>
              v{app.version} · {app.provider}
            </div>
            {subDeps.length > 0 && (
              <div style={{ marginTop: 12, paddingLeft: 20, borderLeft: '2px dashed var(--border)' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: 8 }}>
                  {depth === 0 ? `Direct Dependencies (${subDeps.length})` : `Transitive (${subDeps.length})`}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {subDeps.map(d => <DepNode key={d.id} app={d} depth={depth + 1} />)}
                </div>
              </div>
            )}
            {subDeps.length === 0 && depth === 0 && apps.length > 0 && (
              <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: 8 }}>No dependencies</div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ animation: 'fadeSlideIn 0.35s ease' }}>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: '1.65rem', fontWeight: 800, background: 'linear-gradient(135deg, var(--text-primary), var(--text-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Dependency Map</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: 4 }}>Visualize connections and version requirements between applications</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 20 }}>
        {/* App List */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 20 }}>
          <h4 style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: 14, color: 'var(--text-secondary)' }}>Select Application</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5, maxHeight: 520, overflowY: 'auto' }}>
            {apps.map(app => {
              const isActive = selectedId === app.id;
              return (
                <button key={app.id} onClick={() => setSelectedId(app.id)} style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', borderRadius: 10,
                  cursor: 'pointer', border: isActive ? '1px solid rgba(99,102,241,0.35)' : '1px solid transparent',
                  background: isActive ? 'rgba(99,102,241,0.1)' : 'transparent', transition: 'all 0.2s',
                  textAlign: 'left', width: '100%', fontFamily: 'inherit', color: isActive ? '#818cf8' : 'var(--text-secondary)',
                }}>
                  <div style={{ width: 28, height: 28, borderRadius: 7, display: 'grid', placeItems: 'center', fontSize: '0.85rem', background: `${CATEGORY_COLORS[app.category] || '#6366f1'}20`, flexShrink: 0 }}>
                    {CATEGORY_EMOJIS[app.category] || '📦'}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{app.name}</div>
                    <div style={{ fontSize: '0.7rem', fontFamily: "'JetBrains Mono', monospace", opacity: 0.7 }}>v{app.version}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dep Tree */}
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 24 }}>
          {!selectedApp ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 300, color: 'var(--text-muted)', gap: 12 }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} width={48} height={48}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
              <span style={{ fontSize: '0.9rem' }}>Select an application from the list</span>
            </div>
          ) : (
            <>
              <div style={{ fontSize: '0.9rem', marginBottom: 20, paddingBottom: 16, borderBottom: '1px solid var(--border)', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>{selectedApp.name}</strong>
                {' '}— dependency tree
                <span style={{ marginLeft: 8, fontFamily: "'JetBrains Mono', monospace", fontSize: '0.75rem', color: 'var(--text-muted)' }}>v{selectedApp.version}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <DepNode app={selectedApp} />
              </div>
            </>
          )}

          {/* Legend */}
          <div style={{ display: 'flex', gap: 20, marginTop: 24, paddingTop: 16, borderTop: '1px solid var(--border)', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            {[['#10b981','Direct / Active'],['#f59e0b','Beta'],['#ef4444','Deprecated']].map(([c, l]) => (
              <span key={l} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: c, display: 'inline-block' }} />
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
