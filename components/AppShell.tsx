'use client';

import React, { useState, useMemo } from 'react';
import { useStore } from '@/lib/store';
import { useToast } from './Toast';
import { CloudApp, CATEGORY_COLORS, CATEGORY_EMOJIS, capitalize } from '@/lib/data';
import { DashboardPage } from './DashboardPage';
import { CatalogPage } from './CatalogPage';
import { AnalyticsPage } from './AnalyticsPage';
import { RecommendationsPage } from './RecommendationsPage';
import { DependenciesPage } from './DependenciesPage';
import { AppFormModal } from './AppFormModal';
import { DetailModal } from './DetailModal';
import styles from './AppShell.module.css';

type Page = 'dashboard' | 'catalog' | 'analytics' | 'recommendations' | 'dependencies';

const NAV_ITEMS: { id: Page; label: string; icon: React.ReactNode }[] = [
  {
    id: 'dashboard', label: 'Dashboard',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={18} height={18}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,
  },
  {
    id: 'catalog', label: 'App Catalog',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={18} height={18}><path d="M4 6h16M4 10h16M4 14h16M4 18h16"/></svg>,
  },
  {
    id: 'analytics', label: 'Analytics',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={18} height={18}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  },
  {
    id: 'recommendations', label: 'Recommendations',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={18} height={18}><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>,
  },
  {
    id: 'dependencies', label: 'Dependencies',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={18} height={18}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>,
  },
];

const PAGE_TITLES: Record<Page, string> = {
  dashboard: 'Dashboard', catalog: 'App Catalog',
  analytics: 'Analytics', recommendations: 'Recommendations', dependencies: 'Dependency Map',
};

export function AppShell() {
  const { apps, addApp, updateApp, deleteApp, getApp } = useStore();
  const { showToast } = useToast();

  const [page, setPage] = useState<Page>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [detailId, setDetailId] = useState<string | null>(null);
  const [editApp, setEditApp] = useState<CloudApp | undefined>(undefined);
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchDrop, setShowSearchDrop] = useState(false);

  const detailApp = detailId ? getApp(detailId) : undefined;

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return apps.filter(a =>
      a.name.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q) ||
      a.tags.some(t => t.includes(q))
    ).slice(0, 6);
  }, [apps, searchQuery]);

  function handleAddNew() { setEditApp(undefined); setShowForm(true); }
  function handleEdit(app: CloudApp) { setEditApp(app); setShowForm(true); setDetailId(null); }

  function handleSave(data: Omit<CloudApp, 'id' | 'addedDate'>) {
    if (editApp) {
      updateApp(editApp.id, data);
      showToast(`"${data.name}" updated successfully!`, 'success');
    } else {
      addApp(data);
      showToast(`"${data.name}" added to catalog!`, 'success');
    }
    setShowForm(false);
    setEditApp(undefined);
  }

  function handleDelete(id: string) {
    const app = getApp(id);
    if (!app) return;
    if (confirm(`Delete "${app.name}"? This cannot be undone.`)) {
      deleteApp(id);
      showToast(`"${app.name}" deleted`, 'info');
      setDetailId(null);
    }
  }

  function handleRecordUsage(id: string) {
    const app = getApp(id);
    if (app) {
      updateApp(id, { usage: (app.usage || 0) + 1 });
      showToast(`Usage recorded for "${app.name}"`, 'info');
      setDetailId(id); // refresh
    }
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Background */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
        background: 'radial-gradient(ellipse 80% 50% at 20% 0%, rgba(99,102,241,0.1) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 100%, rgba(139,92,246,0.08) 0%, transparent 60%)',
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.04) 1px, transparent 0)', backgroundSize: '48px 48px' }} />
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 99 }} />
      )}

      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.open : ''}`}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '22px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ width: 40, height: 40, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', borderRadius: 10, display: 'grid', placeItems: 'center', boxShadow: '0 0 24px rgba(99,102,241,0.4)', flexShrink: 0 }}>
            <svg viewBox="0 0 32 32" fill="none" width={22} height={22}>
              <path d="M8 22C5.24 22 3 19.76 3 17C3 14.58 4.72 12.55 7.03 12.1C7.01 11.9 7 11.7 7 11.5C7 8.46 9.46 6 12.5 6C14.32 6 15.93 6.88 16.97 8.22C17.63 7.76 18.44 7.5 19.31 7.5C21.46 7.5 23.2 9.08 23.46 11.12C25.98 11.57 28 13.77 28 16.5C28 19.54 25.54 22 22.5 22H8Z" fill="white" fillOpacity={0.9}/>
              <path d="M16 14V26M12 22L16 26L20 22" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: '1.05rem', fontWeight: 700 }}>CloudCatalog</span>
            <span style={{ fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.08em', padding: '2px 6px', borderRadius: 4, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: 'white' }}>AI</span>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '18px 12px', display: 'flex', flexDirection: 'column', gap: 3, overflowY: 'auto' }}>
          {NAV_ITEMS.map(item => (
            <button key={item.id} onClick={() => { setPage(item.id); setSidebarOpen(false); }} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '11px 14px', borderRadius: 12,
              color: page === item.id ? '#818cf8' : 'var(--text-secondary)',
              background: page === item.id ? 'rgba(99,102,241,0.12)' : 'transparent',
              border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.9rem', fontWeight: 500,
              transition: 'all 0.2s', textAlign: 'left', width: '100%',
              position: 'relative',
            }}>
              {page === item.id && (
                <div style={{ position: 'absolute', left: 0, top: '20%', bottom: '20%', width: 3, borderRadius: 2, background: 'linear-gradient(180deg, #6366f1, #8b5cf6)' }} />
              )}
              {item.icon}
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.id === 'catalog' && (
                <span style={{ background: '#6366f1', color: 'white', fontSize: '0.68rem', fontWeight: 600, padding: '1px 7px', borderRadius: 9999 }}>{apps.length}</span>
              )}
            </button>
          ))}
        </nav>

        {/* User */}
        <div style={{ padding: '14px 12px', borderTop: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 12, background: 'var(--bg-card)' }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'grid', placeItems: 'center', fontSize: '0.75rem', fontWeight: 700, color: 'white', flexShrink: 0, position: 'relative' }}>
              AD
              <span style={{ position: 'absolute', bottom: -2, right: -2, width: 9, height: 9, borderRadius: '50%', background: '#10b981', border: '2px solid var(--bg-secondary)', animation: 'pulseGreen 2s ease-in-out infinite' }} />
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>Admin User</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Cloud Architect</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', marginLeft: 260, position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <header style={{
          position: 'sticky', top: 0, zIndex: 50, height: 68,
          background: 'rgba(9,9,15,0.88)', backdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 28px', gap: 14,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <button onClick={() => setSidebarOpen(s => !s)} style={{ display: 'none', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: 0 }} className={styles.menuBtn}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={20} height={20}><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
            <span style={{ fontWeight: 600, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{PAGE_TITLES[page]}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {/* Global Search */}
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={16} height={16} style={{ position: 'absolute', left: 12, color: 'var(--text-muted)', pointerEvents: 'none' }}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                <input
                  type="text"
                  placeholder="Search applications..."
                  value={searchQuery}
                  onChange={e => { setSearchQuery(e.target.value); setShowSearchDrop(true); }}
                  onFocus={() => setShowSearchDrop(true)}
                  onBlur={() => setTimeout(() => setShowSearchDrop(false), 180)}
                  style={{
                    background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10,
                    color: 'var(--text-primary)', fontFamily: 'inherit', fontSize: '0.875rem',
                    padding: '9px 14px 9px 36px', width: 260, outline: 'none', transition: 'all 0.2s',
                  }}
                />
              </div>
              {showSearchDrop && searchResults.length > 0 && (
                <div style={{
                  position: 'absolute', top: 'calc(100% + 6px)', left: 0, right: 0,
                  background: 'rgba(12,12,22,0.99)', backdropFilter: 'blur(20px)',
                  border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden',
                  boxShadow: '0 12px 40px rgba(0,0,0,0.4)', zIndex: 200,
                }}>
                  {searchResults.map(a => (
                    <div key={a.id} onMouseDown={() => { setDetailId(a.id); setSearchQuery(''); setShowSearchDrop(false); }} style={{
                      display: 'flex', alignItems: 'center', gap: 12, padding: '11px 16px',
                      cursor: 'pointer', borderBottom: '1px solid var(--border)', transition: 'background 0.15s',
                    }}
                      onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'var(--bg-card-hover)'}
                      onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
                    >
                      <div style={{ width: 32, height: 32, borderRadius: 8, display: 'grid', placeItems: 'center', background: `${CATEGORY_COLORS[a.category]}20`, fontSize: '0.9rem' }}>{CATEGORY_EMOJIS[a.category]}</div>
                      <div>
                        <div style={{ fontSize: '0.875rem', fontWeight: 500 }}>{a.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{a.category} · v{a.version}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Add Button */}
            <button onClick={handleAddNew} style={{
              display: 'inline-flex', alignItems: 'center', gap: 7, padding: '9px 18px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: 'white',
              border: 'none', borderRadius: 10, fontWeight: 600, fontSize: '0.875rem',
              cursor: 'pointer', boxShadow: '0 4px 14px rgba(99,102,241,0.3)',
              transition: 'all 0.2s', fontFamily: 'inherit', whiteSpace: 'nowrap',
            }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={15} height={15}><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              Add App
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main style={{ flex: 1, padding: 28, overflowY: 'auto' }}>
          {page === 'dashboard' && <DashboardPage onAppClick={id => setDetailId(id)} onNavigate={p => setPage(p as Page)} />}
          {page === 'catalog' && <CatalogPage onAppClick={id => setDetailId(id)} onEdit={handleEdit} onDelete={handleDelete} onAddNew={handleAddNew} />}
          {page === 'analytics' && <AnalyticsPage />}
          {page === 'recommendations' && <RecommendationsPage onAppClick={id => setDetailId(id)} />}
          {page === 'dependencies' && <DependenciesPage />}
        </main>
      </div>

      {/* Modals */}
      {showForm && (
        <AppFormModal
          editApp={editApp}
          allApps={apps}
          onClose={() => { setShowForm(false); setEditApp(undefined); }}
          onSave={handleSave}
        />
      )}
      {detailApp && (
        <DetailModal
          app={detailApp}
          onClose={() => setDetailId(null)}
          onEdit={() => { handleEdit(detailApp); }}
          onDelete={() => handleDelete(detailApp.id)}
          onRecordUsage={() => handleRecordUsage(detailApp.id)}
        />
      )}
    </div>
  );
}
