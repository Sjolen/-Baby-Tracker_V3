import React from 'react';
import { format, parseISO } from 'date-fns';
import { sv } from 'date-fns/locale';
import { Trash2, Droplet, Baby, Moon } from 'lucide-react';

export default function History({ feedings, onDelete }) {
  return (
    <div className="space-y-2">
      <h3 className="text-xs font-black opacity-50 uppercase px-1 tracking-widest">Historik</h3>
      <div className="card divide-y dark:divide-gray-700">
        {feedings.slice(0, 15).map(f => (
          <div key={f.id} className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="opacity-40">
                {f.type === 'formula' && <Droplet size={16}/>}
                {f.type === 'breast' && <Baby size={16}/>}
                {f.type === 'sleep' && <Moon size={16}/>}
                {f.type === 'diaper' && <div className="text-[10px] font-black">B</div>}
              </div>
              <div>
                <p className="text-sm font-black">
                  {f.type === 'formula' && `${f.amount} ml`}
                  {f.type === 'breast' && `Amning (${f.side})`}
                  {f.type === 'sleep' && `Sovit ${Math.floor(f.duration/60)} min`}
                  {f.type === 'diaper' && `Blöja: ${f.note}`}
                </p>
                <p className="text-[10px] opacity-40 font-bold uppercase">{format(parseISO(f.timestamp), 'HH:mm - d MMM', { locale: sv })}</p>
              </div>
            </div>
            <button onClick={() => onDelete(f.id)} className="p-2 text-red-400 opacity-20 hover:opacity-100"><Trash2 size={16}/></button>
          </div>
        ))}
      </div>
    </div>
  );
}