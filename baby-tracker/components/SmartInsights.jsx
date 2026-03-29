import React from 'react';
import { Timer, ArrowRightCircle } from 'lucide-react';
import { formatDistanceToNow, parseISO } from 'date-fns';
import { sv } from 'date-fns/locale';

export default function SmartInsights({ feedings }) {
  const lastFood = feedings.find(f => f.type === 'formula' || f.type === 'breast');
  const lastBreast = feedings.find(f => f.type === 'breast');

  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="card p-3 flex items-center gap-3">
        <Timer size={16} className="text-blue-500" />
        <div>
          <p className="text-[9px] font-black opacity-50 uppercase">Sedan mat</p>
          <p className="text-xs font-bold">{lastFood ? formatDistanceToNow(parseISO(lastFood.timestamp), { locale: sv }) : '—'}</p>
        </div>
      </div>
      <div className="card p-3 flex items-center gap-3">
        <ArrowRightCircle size={16} className="text-pink-500" />
        <div>
          <p className="text-[9px] font-black opacity-50 uppercase">Nästa sida</p>
          <p className="text-xs font-bold text-pink-600">
            {!lastBreast ? 'Valfri' : lastBreast.side === 'left' ? 'HÖGER' : 'VÄNSTER'}
          </p>
        </div>
      </div>
    </div>
  );
}