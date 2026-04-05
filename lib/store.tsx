'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  CloudApp, loadApps, saveApps, generateId, filterAndSort, SortKey
} from '@/lib/data';

interface StoreCtx {
  apps: CloudApp[];
  addApp: (data: Omit<CloudApp, 'id' | 'addedDate'>) => void;
  updateApp: (id: string, data: Partial<CloudApp>) => void;
  deleteApp: (id: string) => void;
  getApp: (id: string) => CloudApp | undefined;
  filteredApps: (opts: { search?: string; category?: string; status?: string; tag?: string; sort?: SortKey }) => CloudApp[];
}

const StoreContext = createContext<StoreCtx | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [apps, setApps] = useState<CloudApp[]>([]);

  useEffect(() => {
    setApps(loadApps());
  }, []);

  const persist = useCallback((updated: CloudApp[]) => {
    setApps(updated);
    saveApps(updated);
  }, []);

  const addApp = useCallback((data: Omit<CloudApp, 'id' | 'addedDate'>) => {
    setApps(prev => {
      const newApp: CloudApp = { ...data, id: generateId(), addedDate: new Date().toISOString().split('T')[0] };
      const updated = [newApp, ...prev];
      saveApps(updated);
      return updated;
    });
  }, []);

  const updateApp = useCallback((id: string, data: Partial<CloudApp>) => {
    setApps(prev => {
      const updated = prev.map(a => a.id === id ? { ...a, ...data } : a);
      saveApps(updated);
      return updated;
    });
  }, []);

  const deleteApp = useCallback((id: string) => {
    setApps(prev => {
      const updated = prev
        .filter(a => a.id !== id)
        .map(a => ({ ...a, dependencies: a.dependencies.filter(d => d !== id) }));
      saveApps(updated);
      return updated;
    });
  }, []);

  const getApp = useCallback((id: string) => apps.find(a => a.id === id), [apps]);

  const filteredApps = useCallback(
    (opts: { search?: string; category?: string; status?: string; tag?: string; sort?: SortKey }) =>
      filterAndSort(apps, opts),
    [apps]
  );

  return (
    <StoreContext.Provider value={{ apps, addApp, updateApp, deleteApp, getApp, filteredApps }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
