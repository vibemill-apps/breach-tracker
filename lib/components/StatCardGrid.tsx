'use client';

import { StatCardData } from '@/lib/data';
import { trendArrow } from '@/lib/utils';

const colorMap: Record<string, { bg: string; text: string; accent: string }> = {
  red: { bg: 'bg-red-900/30', text: 'text-red-200', accent: 'bg-red-500' },
  amber: { bg: 'bg-amber-900/30', text: 'text-amber-200', accent: 'bg-amber-500' },
  emerald: { bg: 'bg-emerald-900/30', text: 'text-emerald-200', accent: 'bg-emerald-500' },
  blue: { bg: 'bg-blue-900/30', text: 'text-blue-200', accent: 'bg-blue-500' },
  slate: { bg: 'bg-slate-800/50', text: 'text-slate-200', accent: 'bg-slate-400' },
};

export default function StatCardGrid({ stats }: { stats: StatCardData[] }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((s, i) => {
        const c = colorMap[s.color] || colorMap.slate;
        return (
          <div
            key={i}
            className={`relative overflow-hidden rounded-xl border border-white/10 ${c.bg} p-4 transition-all hover:scale-[1.02] hover:shadow-xl hover:border-white/20 cursor-default`}
          >
            <div className={`absolute top-0 left-0 w-1 h-full ${c.accent}`} />
            <p className="text-xs font-mono uppercase tracking-wider text-white/60 mb-1">
              {s.label}
            </p>
            <p className={`text-3xl font-bold ${c.text} tabular-nums`}>
              {s.value.toLocaleString()}
              {s.unit && <span className="text-sm font-normal text-white/40 ml-1">{s.unit}</span>}
            </p>
            {s.trend && (
              <p className="mt-1 flex items-center gap-1 text-xs font-medium text-white/50">
                <span className={s.trend === 'up' ? 'text-red-400' : s.trend === 'down' ? 'text-emerald-400' : 'text-white/40'}>
                  {trendArrow(s.trend)}
                </span>
                {s.trendLabel}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
