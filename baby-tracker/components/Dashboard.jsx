import React from 'react';
import { Droplet, TrendingUp } from 'lucide-react';
import { isSameDay, parseISO } from 'date-fns';

export default function Dashboard({ profile, feedings, recommendation }) {
  const todayFeedings = feedings.filter(f => 
    f.childId === profile.id && 
    f.type === 'formula' && 
    isSameDay(parseISO(f.timestamp), new Date())
  );

  const totalToday = todayFeedings.reduce((sum, f) => sum + f.amount, 0);
  const progress = Math.min((totalToday / recommendation.min) * 100, 100);

  return (
    <div className="card p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-xl font-black">{profile.name}</h2>
          <p className="text-xs opacity-60 uppercase font-bold tracking-widest">Dagens intag</p>
        </div>
        <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-lg text-blue-600 dark:text-blue-300">
          <Droplet size={24} />
        </div>
      </div>

      <div className="flex items-baseline gap-2 mb-1">
        <span className="text-4xl font-black">{totalToday}</span>
        <span className="text-sm opacity-50 font-bold">ml / {recommendation.min}ml</span>
      </div>

      <div className="w-full bg-gray-100 dark:bg-gray-800 h-3 rounded-full overflow-hidden mb-4">
        <div 
          className="h-full bg-blue-500 transition-all duration-1000 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex items-center gap-2 text-xs font-bold opacity-70">
        <TrendingUp size={14} />
        <span>Mål: {recommendation.min} - {recommendation.max} ml per dygn</span>
      </div>
    </div>
  );
}