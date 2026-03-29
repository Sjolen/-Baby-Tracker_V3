import React, { useState, useEffect, useRef } from 'react';
import { Timer, Droplet, Baby } from 'lucide-react';

export default function FeedingLog({ profileId, onAdd }) {
  const [type, setType] = useState('formula');
  const [amount, setAmount] = useState(120);
  const [side, setSide] = useState('left');
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isTimerRunning) {
      timerRef.current = setInterval(() => setSeconds(s => s + 1), 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isTimerRunning]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const entry = {
      id: crypto.randomUUID(),
      childId: profileId,
      type,
      timestamp: new Date().toISOString(),
      ...(type === 'formula' ? { amount: Number(amount) } : { duration: seconds, side })
    };
    onAdd(entry);
    setSeconds(0);
    setIsTimerRunning(false);
  };

  return (
    <div className="card p-6">
      <div className="flex gap-2 mb-6 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
        <button onClick={() => setType('formula')} className={`flex-1 py-2 rounded-lg text-xs font-black transition-all ${type === 'formula' ? 'bg-white dark:bg-gray-700 shadow-sm' : 'opacity-40'}`}>FLASKA</button>
        <button onClick={() => setType('breast')} className={`flex-1 py-2 rounded-lg text-xs font-black transition-all ${type === 'breast' ? 'bg-white dark:bg-gray-700 shadow-sm' : 'opacity-40'}`}>AMNING</button>
      </div>

      {type === 'formula' ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full text-3xl font-black p-4 rounded-xl border-2 border-gray-100 dark:border-gray-700 dark:bg-gray-800 text-center" />
          <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-xl font-black shadow-lg">SPARA MATNING</button>
        </form>
      ) : (
        <div className="space-y-6 text-center">
          <div className="text-5xl font-mono font-black">{Math.floor(seconds/60)}m {seconds%60}s</div>
          <div className="flex gap-2">
            {['left', 'right', 'both'].map(s => (
              <button key={s} onClick={() => setSide(s)} className={`flex-1 py-2 rounded-lg text-[10px] font-black border ${side === s ? 'bg-pink-100 text-pink-600 border-pink-300' : 'card'}`}>{s.toUpperCase()}</button>
            ))}
          </div>
          <div className="flex gap-3">
            <button onClick={() => setIsTimerRunning(!isTimerRunning)} className={`flex-[2] py-4 rounded-xl font-black text-white ${isTimerRunning ? 'bg-yellow-500' : 'bg-pink-600'}`}>{isTimerRunning ? 'PAUSA' : 'STARTA TIMER'}</button>
            <button onClick={handleSubmit} disabled={seconds < 5} className="flex-1 bg-gray-800 text-white rounded-xl font-black disabled:opacity-20">SPARA</button>
          </div>
        </div>
      )}
    </div>
  );
}