'use client';

import { Incident, FilterType, SortField, SortDir } from '@/lib/data';
import { formatDate, timeAgo } from '@/lib/utils';
import { useState, useMemo } from 'react';

const typeColors: Record<string, string> = {
  data_breach: 'bg-red-600/60 text-red-100',
  phishing: 'bg-amber-600/60 text-amber-100',
  stolen_credentials: 'bg-blue-600/60 text-blue-100',
  compromised_account: 'bg-purple-600/60 text-purple-100',
};

export default function IncidentTable({ incidents: all }: { incidents: Incident[] }) {
  const [filter, setFilter] = useState<FilterType>('all');
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortDir, setSortDir] = useState<SortDir>('desc');

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('desc');
    }
  };

  const filtered = useMemo(() => {
    let items = filter === 'all' ? all : all.filter((i) => i.type === filter);
    items = [...items].sort((a, b) => {
      let cmp = 0;
      if (sortField === 'date') cmp = new Date(a.date).getTime() - new Date(b.date).getTime();
      else if (sortField === 'impactCount') cmp = a.impactCount - b.impactCount;
      else if (sortField === 'campus') cmp = a.campus.localeCompare(b.campus);
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return items;
  }, [all, filter, sortField, sortDir]);

  const sortIndicator = (field: SortField) => {
    if (sortField !== field) return '';
    return sortDir === 'asc' ? ' ▲' : ' ▼';
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-3">
        <label className="text-xs font-mono uppercase tracking-wider text-white/50">Filter:</label>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as FilterType)}
          className="bg-slate-800 border border-white/10 text-white text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Types</option>
          <option value="data_breach">Data Breach</option>
          <option value="phishing">Phishing</option>
          <option value="stolen_credentials">Stolen Credentials</option>
          <option value="compromised_account">Compromised Account</option>
        </select>
      </div>
      <div className="overflow-x-auto rounded-lg border border-white/10">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-800/80 text-white/60 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-4 py-3 font-medium">Type</th>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium cursor-pointer hover:text-white/80" onClick={() => toggleSort('campus')}>
                Campus{sortIndicator('campus')}
              </th>
              <th className="px-4 py-3 font-medium">Service</th>
              <th className="px-4 py-3 font-medium cursor-pointer hover:text-white/80" onClick={() => toggleSort('date')}>
                Date{sortIndicator('date')}
              </th>
              <th className="px-4 py-3 font-medium cursor-pointer hover:text-white/80" onClick={() => toggleSort('impactCount')}>
                Affected{sortIndicator('impactCount')}
              </th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filtered.map((inc) => (
              <tr key={inc.id} className="hover:bg-white/5 transition-colors">
                <td className="px-4 py-3">
                  <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wide ${typeColors[inc.type] || 'bg-slate-600 text-slate-200'}`}>
                    {inc.type.replace(/_/g, ' ')}
                  </span>
                </td>
                <td className="px-4 py-3 font-medium text-white/90 max-w-xs truncate pr-8 cursor-help group realtive before:absolute before:invisible before:group-hover:visible before:content-[attr(data-tip)] before:bg-slate-700 before:text-white before:text-xs before:rounded before:p-2 before:whitespace-normal before:max-w-md before:left-0 before:-top-10 before:z-10" data-tip={inc.description} title={inc.description}>
                  {inc.title}
                </td>
                <td className="px-4 py-3 text-white/70">{inc.campus}</td>
                <td className="px-4 py-3 text-white/60">{inc.service}</td>
                <td className="px-4 py-3 text-white/60 tabular-nums" title={`${formatDate(inc.date)} (${timeAgo(inc.date)})`}>
                  {formatDate(inc.date)}
                </td>
                <td className="px-4 py-3 text-white/80 tabular-nums">{inc.impactCount.toLocaleString()}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center gap-1 text-xs font-medium ${inc.resolved ? 'text-emerald-400' : 'text-red-400'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${inc.resolved ? 'bg-emerald-400' : 'bg-red-400'}`} />
                    {inc.resolved ? 'Resolved' : 'Active'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
