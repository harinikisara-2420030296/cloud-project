'use client';

import React, { useEffect, useRef, useMemo } from 'react';
import { useStore } from '@/lib/store';
import { CATEGORY_COLORS } from '@/lib/data';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, ArcElement, Title, Tooltip, Legend, Filler,
} from 'chart.js';
import { Bar, Line, Doughnut, Pie } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler);

const TOOLTIP_OPTS = {
  backgroundColor: 'rgba(12,12,22,0.96)',
  titleColor: '#f8fafc', bodyColor: '#94a3b8',
  borderColor: 'rgba(255,255,255,0.08)', borderWidth: 1,
  padding: 12, cornerRadius: 10,
};

const SCALE_OPTS = {
  x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#4b5563', font: { size: 11 } } },
  y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#4b5563', font: { size: 11 } } },
};

const LEGEND_OPTS = { labels: { color: '#94a3b8', font: { size: 11 }, boxWidth: 12, padding: 12 } };

function ChartCard({ title, children, wide }: { title: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)', padding: 24,
      gridColumn: wide ? '1 / -1' : undefined,
    }}>
      <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: 20 }}>{title}</h3>
      {children}
    </div>
  );
}

export function AnalyticsPage() {
  const { apps } = useStore();

  const catUsage = useMemo(() => {
    const m: Record<string, number> = {};
    apps.forEach(a => { m[a.category] = (m[a.category] || 0) + (a.usage || 0); });
    return m;
  }, [apps]);

  const top10 = useMemo(() => [...apps].sort((a, b) => (b.usage || 0) - (a.usage || 0)).slice(0, 10), [apps]);

  const statusCounts = useMemo(() => {
    const m = { active: 0, beta: 0, maintenance: 0, deprecated: 0 };
    apps.forEach(a => { if (a.status in m) m[a.status as keyof typeof m]++; });
    return m;
  }, [apps]);

  const versionMap = useMemo(() => {
    const m: Record<string, number> = {};
    apps.forEach(a => { const v = a.version.split('.')[0] + '.x'; m[v] = (m[v] || 0) + 1; });
    return Object.entries(m).sort((a, b) => b[0].localeCompare(a[0]));
  }, [apps]);
  const totalApps = apps.length || 1;

  // Simulated trend data
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const top5 = apps.slice(0, 5);

  const trendData = {
    labels: days,
    datasets: top5.map(app => ({
      label: app.name,
      data: days.map(() => Math.round((app.usage * 0.12) + Math.random() * app.usage * 0.06)),
      borderColor: CATEGORY_COLORS[app.category] || '#6366f1',
      backgroundColor: (CATEGORY_COLORS[app.category] || '#6366f1') + '18',
      tension: 0.4, fill: false, pointRadius: 4,
      borderWidth: 2,
    })),
  };

  const catLabels = Object.keys(catUsage);
  const catColors = catLabels.map(l => CATEGORY_COLORS[l as keyof typeof CATEGORY_COLORS] || '#6366f1');

  const catBreakdownData = {
    labels: catLabels,
    datasets: [{
      label: 'Total Usage', data: Object.values(catUsage),
      backgroundColor: catColors.map(c => c + 'bb'),
      borderColor: catColors, borderWidth: 1.5, borderRadius: 6,
    }],
  };

  const topAppsData = {
    labels: top10.map(a => a.name),
    datasets: [{
      label: 'Usage Count',
      data: top10.map(a => a.usage || 0),
      backgroundColor: top10.map(a => (CATEGORY_COLORS[a.category] || '#6366f1') + 'bb'),
      borderColor: top10.map(a => CATEGORY_COLORS[a.category] || '#6366f1'),
      borderWidth: 1.5, borderRadius: 6,
    }],
  };

  const statusData = {
    labels: ['Active', 'Beta', 'Maintenance', 'Deprecated'],
    datasets: [{
      data: Object.values(statusCounts),
      backgroundColor: ['#10b981cc', '#f59e0bcc', '#3b82f6cc', '#ef4444cc'],
      borderColor: ['#10b981', '#f59e0b', '#3b82f6', '#ef4444'],
      borderWidth: 2,
    }],
  };

  return (
    <div style={{ animation: 'fadeSlideIn 0.35s ease' }}>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: '1.65rem', fontWeight: 800, background: 'linear-gradient(135deg, var(--text-primary), var(--text-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Analytics</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: 4 }}>Deep insights into your application portfolio</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <ChartCard title="Usage Trends (7 Days)">
          <div style={{ height: 260 }}>
            <Line data={trendData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: LEGEND_OPTS, tooltip: TOOLTIP_OPTS }, scales: SCALE_OPTS }} />
          </div>
        </ChartCard>

        <ChartCard title="Usage by Category">
          <div style={{ height: 260 }}>
            <Bar data={catBreakdownData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: TOOLTIP_OPTS }, scales: SCALE_OPTS }} />
          </div>
        </ChartCard>

        <ChartCard title="Top Applications by Usage" wide>
          <div style={{ height: 280 }}>
            <Bar data={topAppsData} options={{ responsive: true, maintainAspectRatio: false, indexAxis: 'y' as const, plugins: { legend: { display: false }, tooltip: TOOLTIP_OPTS }, scales: SCALE_OPTS }} />
          </div>
        </ChartCard>

        <ChartCard title="Status Distribution">
          <div style={{ height: 240, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Pie data={statusData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: LEGEND_OPTS, tooltip: TOOLTIP_OPTS } }} />
          </div>
        </ChartCard>

        <ChartCard title="Version Adoption">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {versionMap.map(([v, count]) => (
              <div key={v} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.8rem', color: 'var(--text-secondary)', minWidth: 50 }}>{v}</span>
                <div style={{ flex: 1, height: 6, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', borderRadius: 3, transition: 'width 1s ease',
                    background: 'linear-gradient(90deg, #6366f1, #8b5cf6)',
                    width: `${Math.round((count / totalApps) * 100)}%`,
                  }} />
                </div>
                <span style={{ fontSize: '0.8rem', fontWeight: 600, minWidth: 36, textAlign: 'right' }}>{Math.round((count / totalApps) * 100)}%</span>
              </div>
            ))}
            {versionMap.length === 0 && <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No version data yet</span>}
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
