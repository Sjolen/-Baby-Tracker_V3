import React from 'react';
import { Download, Upload } from 'lucide-react';

export default function DataManagement({ profiles, feedings, onImport }) {
  const exportData = () => {
    const data = JSON.stringify({ profiles, feedings });
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `baby-data-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  return (
    <div className="flex gap-2">
      <button onClick={exportData} className="flex-1 card p-3 flex justify-center items-center gap-2 text-[10px] font-black uppercase opacity-60"><Download size={14}/> Backup</button>
      <label className="flex-1 card p-3 flex justify-center items-center gap-2 text-[10px] font-black uppercase opacity-60 cursor-pointer">
        <Upload size={14}/> Import
        <input type="file" className="hidden" onChange={(e) => {
          const reader = new FileReader();
          reader.onload = (ev) => {
            const data = JSON.parse(ev.target.result);
            onImport(data.profiles, data.feedings);
          };
          reader.readAsText(e.target.files[0]);
        }} />
      </label>
    </div>
  );
}