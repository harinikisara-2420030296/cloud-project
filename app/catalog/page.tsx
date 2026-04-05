import type { Metadata } from 'next';
import { StoreProvider } from '@/lib/store';
import { ToastProvider } from '@/components/Toast';
import { AppShell } from '@/components/AppShell';

export const metadata: Metadata = {
  title: 'Catalog — CloudCatalog AI',
  description: 'Manage, track, and optimize your cloud application portfolio.',
};

export default function CatalogPage() {
  return (
    <StoreProvider>
      <ToastProvider>
        <AppShell />
      </ToastProvider>
    </StoreProvider>
  );
}
