'use client';

import React, { useState, useEffect } from 'react';
import { CloudApp, ALL_CATEGORIES, ALL_PROVIDERS, CATEGORY_EMOJIS, AppStatus, AppCategory, CloudProvider } from '@/lib/data';
import styles from './Modal.module.css';

interface AppFormModalProps {
  editApp?: CloudApp;
  allApps: CloudApp[];
  onClose: () => void;
  onSave: (data: Omit<CloudApp, 'id' | 'addedDate'>) => void;
}

const STATUSES: AppStatus[] = ['active','beta','maintenance','deprecated'];

export function AppFormModal({ editApp, allApps, onClose, onSave }: AppFormModalProps) {
  const [name, setName] = useState(editApp?.name || '');
  const [version, setVersion] = useState(editApp?.version || '');
  const [category, setCategory] = useState<AppCategory>(editApp?.category || 'Compute');
  const [status, setStatus] = useState<AppStatus>(editApp?.status || 'active');
  const [description, setDescription] = useState(editApp?.description || '');
  const [provider, setProvider] = useState<CloudProvider>(editApp?.provider || 'AWS');
  const [usage, setUsage] = useState(editApp?.usage || 0);
  const [tagsInput, setTagsInput] = useState((editApp?.tags || []).join(', '));
  const [versionsInput, setVersionsInput] = useState((editApp?.versions || []).join(', '));
  const [selectedDeps, setSelectedDeps] = useState<Set<string>>(new Set(editApp?.dependencies || []));
  const [error, setError] = useState('');

  const tags = tagsInput.split(',').map(t => t.trim()).filter(Boolean);

  const toggleDep = (id: string) => {
    setSelectedDeps(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleSave = () => {
    if (!name.trim() || !version.trim()) {
      setError('Name and Version are required.');
      return;
    }
    const versions = versionsInput.split(',').map(v => v.trim()).filter(Boolean);
    if (!versions.includes(version)) versions.push(version);
    onSave({ name: name.trim(), version: version.trim(), category, status, description, provider, usage, tags, dependencies: [...selectedDeps], versions });
  };

  const otherApps = allApps.filter(a => a.id !== editApp?.id);

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal} style={{ animation: 'fadeSlideIn 0.3s ease' }}>
        <div className={styles.header}>
          <h2 className={styles.title}>{editApp ? 'Edit Application' : 'Add New Application'}</h2>
          <button className={styles.closeBtn} onClick={onClose}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={16} height={16}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div className={styles.body}>
          {error && (
            <div style={{ background: 'var(--red-dim)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 10, padding: '10px 14px', color: 'var(--red)', fontSize: '0.85rem', marginBottom: 16 }}>
              {error}
            </div>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
            <FormGroup label="Application Name *">
              <FormInput value={name} onChange={setName} placeholder="e.g., AWS Lambda" />
            </FormGroup>
            <FormGroup label="Current Version *">
              <FormInput value={version} onChange={setVersion} placeholder="e.g., 3.2.1" />
            </FormGroup>
            <FormGroup label="Category *">
              <FormSelect value={category} onChange={v => setCategory(v as AppCategory)}>
                {ALL_CATEGORIES.map(c => <option key={c} value={c}>{CATEGORY_EMOJIS[c]} {c}</option>)}
              </FormSelect>
            </FormGroup>
            <FormGroup label="Status *">
              <FormSelect value={status} onChange={v => setStatus(v as AppStatus)}>
                {STATUSES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
              </FormSelect>
            </FormGroup>
            <FormGroup label="Description" full>
              <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3} placeholder="Describe this application..." style={{
                background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10,
                color: 'var(--text-primary)', fontFamily: 'inherit', fontSize: '0.875rem',
                padding: '10px 14px', width: '100%', resize: 'vertical', outline: 'none',
              }}/>
            </FormGroup>
            <FormGroup label="Cloud Provider">
              <FormSelect value={provider} onChange={v => setProvider(v as CloudProvider)}>
                {ALL_PROVIDERS.map(p => <option key={p} value={p}>{p}</option>)}
              </FormSelect>
            </FormGroup>
            <FormGroup label="Usage Count">
              <FormInput type="number" value={String(usage)} onChange={v => setUsage(parseInt(v) || 0)} />
            </FormGroup>
            <FormGroup label="Tags (comma-separated)" full>
              <FormInput value={tagsInput} onChange={setTagsInput} placeholder="serverless, scalable, managed" />
              {tags.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                  {tags.map(t => (
                    <span key={t} style={{ padding: '3px 9px', borderRadius: 9999, fontSize: '0.7rem', fontWeight: 500, background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', color: '#818cf8' }}>{t}</span>
                  ))}
                </div>
              )}
            </FormGroup>
            <FormGroup label="Version History (comma-separated)" full>
              <FormInput value={versionsInput} onChange={setVersionsInput} placeholder="1.0.0, 2.0.0, 3.2.1" />
            </FormGroup>
            <FormGroup label="Dependencies" full>
              {otherApps.length === 0 ? (
                <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem', padding: '12px 14px', background: 'var(--bg-card)', borderRadius: 10, border: '1px solid var(--border)' }}>No other applications yet</div>
              ) : (
                <div style={{
                  display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(190px,1fr))',
                  gap: 8, padding: 12,
                  background: 'var(--bg-card)', border: '1px solid var(--border)',
                  borderRadius: 10, maxHeight: 160, overflowY: 'auto',
                }}>
                  {otherApps.map(a => (
                    <label key={a.id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px', borderRadius: 8, cursor: 'pointer', transition: 'background 0.2s', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <input type="checkbox" checked={selectedDeps.has(a.id)} onChange={() => toggleDep(a.id)} />
                      {CATEGORY_EMOJIS[a.category]} {a.name}
                    </label>
                  ))}
                </div>
              )}
            </FormGroup>
          </div>
        </div>
        <div className={styles.footer}>
          <button className={styles.btnGhost} onClick={onClose}>Cancel</button>
          <button className={styles.btnPrimary} onClick={handleSave}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={15} height={15}><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
            {editApp ? 'Save Changes' : 'Add Application'}
          </button>
        </div>
      </div>
    </div>
  );
}

function FormGroup({ label, children, full }: { label: string; children: React.ReactNode; full?: boolean }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, gridColumn: full ? '1 / -1' : undefined }}>
      <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{label}</label>
      {children}
    </div>
  );
}

function FormInput({ value, onChange, placeholder = '', type = 'text' }: { value: string; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return (
    <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10,
      color: 'var(--text-primary)', fontFamily: 'inherit', fontSize: '0.875rem',
      padding: '10px 14px', width: '100%', outline: 'none',
    }} />
  );
}

function FormSelect({ value, onChange, children }: { value: string; onChange: (v: string) => void; children: React.ReactNode }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)} style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10,
      color: 'var(--text-primary)', fontFamily: 'inherit', fontSize: '0.875rem',
      padding: '10px 14px', width: '100%', outline: 'none', cursor: 'pointer',
    }}>
      {children}
    </select>
  );
}
