import React, { useState } from 'react';

export default function ProfileForm({ onSave, onCancel, showCancel }) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');

  return (
    <div className="card p-8 space-y-6">
      <h2 className="text-2xl font-black text-center">Vem ska vi spåra?</h2>
      <div className="space-y-4">
        <input type="text" placeholder="Barnets namn" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-4 rounded-xl border-2 dark:bg-gray-800 dark:border-gray-700 font-bold" />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full p-4 rounded-xl border-2 dark:bg-gray-800 dark:border-gray-700 font-bold" />
      </div>
      <button onClick={() => onSave({ id: crypto.randomUUID(), name, birthDate: date })} className="w-full bg-blue-600 text-white py-4 rounded-xl font-black">SKAPA PROFIL</button>
      {showCancel && <button onClick={onCancel} className="w-full text-sm font-bold opacity-50">AVBRYT</button>}
    </div>
  );
}