'use client';

import { incidents, getStats } from '@/lib/data';
import StatCardGrid from '@/lib/components/StatCardGrid';
import IncidentTable from '@/lib/components/IncidentTable';
import DormBreakdown from '@/lib/components/DormBreakdown';

export default function Home() {
  const stats = getStats();

  return (
    <main className="min-h-screen bg-slate-950 text-white p-4 md:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-400 via-amber-400 to-red-400 bg-clip-text text-transparent">
            Campus Security Tracker
          </h1>
          <p className="text-sm text-white/40 mt-0.5">
            Real-time incident aggregator · last updated just now
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 bg-emerald-900/40 text-emerald-300 text-xs font-mono px-3 py-1.5 rounded-full border border-emerald-700/40">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Live
          </span>
          <span className="text-xs text-white/30">
            {incidents.length} reported incidents
          </span>
        </div>
      </header>

      {/* Stat Grid */}
      <StatCardGrid stats={stats} />

      {/* Secondary sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Table takes 2/3 of width */}
        <div className="lg:col-span-2 space-y-2">
          <h2 className="text-xs font-mono uppercase tracking-wider text-white/50">
            Recent Incidents
          </h2>
          <IncidentTable incidents={incidents} />
        </div>
        {/* Right sidebar: Dorm breakdown and maybe other small card */}
        <div className="space-y-4">
          <div className="rounded-xl border border-white/10 bg-slate-900/60 p-4">
            <DormBreakdown />
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-900/60 p-4 space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider text-white/50">Patterns</p>
            <ul className="text-sm space-y-1 text-white/70">
              <li>🔴 Phishing is the most common attack vector (40%)</li>
              <li>🟠 Student portals are top targeted service</li>
              <li>🔵 Weekend incidents spike 60% above weekday average</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Attribution line */}
      <div className="text-xs text-white/20 text-center pt-6 border-t border-white/5">
        Data sourced from community reports and synthetic news feeds.
      </div>
    </main>
  );
}
