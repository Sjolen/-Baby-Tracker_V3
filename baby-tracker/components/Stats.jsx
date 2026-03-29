import React from 'react';
import { subDays, format, isSameDay, parseISO } from 'date-fns';
import { sv } from 'date-fns/locale';

export default function Stats({ feedings, profileId, recommendation }) {
  const days = [...Array(7)].map((_, i) => subDays(new Date(), i)).reverse();
  const data = days.map(d => {
    const total = feedings
      .filter(f => f.childId === profileId && f.type === 'formula' && isSameDay(parseISO(f.timestamp), d))
      .reduce((sum, f) => sum + f.amount, 0);
    return { label: format(d, 'eee', { locale: sv }), value: total };
  });

  const max = Math.max(...data.map(d => d.value), recommendation.max);

  return (
    <div className="card p-6">
      <h3 className="text-xs font-black opacity-50 uppercase mb-6 tracking-widest">Veckans trend (ml)</h3>
      <div className="flex items-end justify-between h-32 gap-2">
        {data.map((d, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
            <div className={`w-full rounded-t-sm transition-all duration-500 ${d.value < recommendation.min && d.value > 0 ? 'bg-yellow-400' : 'bg-blue-500'}`} style={{ height: `${(d.value / max) * 100}%` }} />
            <span className="text-[10px] font-black opacity-40 uppercase">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}