'use client';

import { incidents } from '@/lib/data';
import { useMemo } from 'react';

export default function DormBreakdown() {
  const dormData = useMemo(() => {
    const map = new Map<string, { count: number; impact: number }>();
    incidents.forEach((i) => {
      if (!i.dorm) return;
      const curr = map.get(i.dorm) || { count: 0, impact: 0 };
      curr.count += 1;
      curr.impact += i.impactCount;
      map.set(i.dorm, curr);
    });
    return Array.from(map.entries())
      .map(([name, v]) => ({ name, incidents: v.count, affected: v.impact }))
      .sort((a, b) => b.incidents - a.incidents);
  }, []);

  if (dormData.length === 0) {
    return (
      <div className="text-white/40 text-sm italic mt-2">
        No dorm-level data available in current incident set.
      </div>
    );
  }

  const maxIncidents = dormData[0]?.incidents || 1;

  return (
    <div className="space-y-2">
      <p className="text-xs font-mono uppercase tracking-wider text-white/50 mb-2">Dorms Hit Hardest</p>
      {dormData.map((d) => (
        <div key={d.name} className="flex items-center gap-3">
          <span className="w-28 text-sm text-white/80 truncate" title={d.name}>
            {d.name}
          </span>
          <div className="flex-1 h-4 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-red-600 to-red-400 rounded-full transition-all duration-700"
              style={{ width: `${(d.incidents / maxIncidents) * 100}%` }}
            />
          </div>
          <span className="text-xs font-mono text-white/60 w-20 text-right tabular-nums">
            {d.incidents} incidents · {d.affected.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}
