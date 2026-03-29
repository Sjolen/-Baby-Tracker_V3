import React, { useState, useEffect, useRef } from 'react';
import { Moon, Baby as DiaperIcon, Play, Square } from 'lucide-react';

export default function ActivityLog({ profileId, onAdd }) {
  const [mode, setMode] = useState('diaper');
  const [isSleeping, setIsSleeping] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isSleeping) {
      timerRef.current = setInterval(() => setSeconds(s => s + 1), 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isSleeping]);

  const save = (data) => {
    onAdd({ id: crypto.randomUUID(), childId: profileId, timestamp: new Date().toISOString(), ...data });
    setSeconds(0);
    setIsSleeping(false);
  };

  return (
    <div className="card overflow-hidden">
      <div className="flex border-b dark:border-gray-700">
        <button onClick={() => setMode('diaper')} className={`flex-1 py-3 text-xs font-black ${mode === 'diaper' ? 'bg-yellow-50 text-yellow-600' : 'opacity-40'}`}>BLÖJA</button>
        <button onClick={() => setMode('sleep')} className={`flex-1 py-3 text-xs font-black ${mode === 'sleep' ? 'bg-indigo-50 text-indigo-600' : 'opacity-40'}`}>SÖMN</button>
      </div>
      <div className="p-6">
        {mode === 'diaper' ? (
          <div className="grid grid-cols-2 gap-2">
            {['Kiss', 'Bajs', 'Båda', 'Torr'].map(t => (
              <button key={t} onClick={() => save({ type: 'diaper', note: t })} className="py-3 card hover:border-yellow-400 font-bold text-sm">{t}</button>
            ))}
          </div>
        ) : (
          <div className="text-center space-y-4">
            <div className="text-3xl font-mono font-black">{Math.floor(seconds/3600)}h {Math.floor((seconds%3600)/60)}m</div>
            <div className="flex justify-center gap-2">
              <button onClick={() => setIsSleeping(!isSleeping)} className={`p-4 rounded-full text-white ${isSleeping ? 'bg-yellow-500' : 'bg-indigo-600'}`}>{isSleeping ? <Square fill="white"/> : <Play fill="white"/>}</button>
              <button onClick={() => save({ type: 'sleep', duration: seconds })} disabled={seconds < 10} className="px-6 card font-black disabled:opacity-20">SPARA SÖMN</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}