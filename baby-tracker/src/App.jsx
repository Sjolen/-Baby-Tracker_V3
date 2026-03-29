import React, { useState, useEffect } from 'react';
import { useStorage } from './hooks/useStorage';
import { calculateAgeInMonths, getDailyRecommendation } from './utils/helpers';
import { Sun, Moon, Sparkles, Zap, Baby as BabyIcon, PlusCircle } from 'lucide-react';

// Komponenter (Här i en fil för enkelhetens skull vid kopiering)
import Dashboard from './components/Dashboard';
import FeedingLog from './components/FeedingLog';
import ActivityLog from './components/ActivityLog';
import History from './components/History';
import Stats from './components/Stats';
import SmartInsights from './components/SmartInsights';
import ProfileForm from './components/ProfileForm';
import DataManagement from './components/DataManagement';

function App() {
  const [profiles, setProfiles] = useStorage('baby_profiles', []);
  const [feedings, setFeedings] = useStorage('baby_feedings', []);
  const [activeProfileId, setActiveProfileId] = useStorage('active_id', null);
  const [theme, setTheme] = useStorage('app_theme', 'light');
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const activeProfile = profiles.find(p => p.id === activeProfileId);
  const age = activeProfile ? calculateAgeInMonths(activeProfile.birthDate) : 0;
  const rec = getDailyRecommendation(age);

  const addEntry = (entry) => setFeedings([entry, ...feedings]);

  return (
    <div className="max-w-2xl mx-auto p-4 pb-20 space-y-6">
      <header className="flex justify-between items-center mb-2">
        <h1 className="text-2xl font-black tracking-tighter text-[var(--accent)]">BABY TRACKER</h1>
        <div className="flex bg-gray-200 dark:bg-gray-800 p-1 rounded-lg">
          {['light', 'dark', 'purple'].map(t => (
            <button key={t} onClick={() => setTheme(t)} className={`p-1.5 rounded-md ${theme === t ? 'bg-white dark:bg-gray-600 shadow-sm' : 'opacity-40'}`}>
              {t === 'light' ? <Sun size={16}/> : t === 'dark' ? <Moon size={16}/> : <Sparkles size={16}/>}
            </button>
          ))}
        </div>
      </header>

      {profiles.length > 0 && !isAdding && (
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {profiles.map(p => (
            <button key={p.id} onClick={() => setActiveProfileId(p.id)} className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-bold border ${activeProfileId === p.id ? 'bg-blue-600 text-white border-blue-600' : 'card text-gray-500'}`}>
              {p.name}
            </button>
          ))}
          <button onClick={() => setIsAdding(true)} className="p-2 card text-blue-600"><PlusCircle size={20}/></button>
        </div>
      )}

      {!activeProfile || isAdding ? (
        <ProfileForm onSave={(p) => { setProfiles([...profiles, p]); setActiveProfileId(p.id); setIsAdding(false); }} onCancel={() => setIsAdding(false)} showCancel={profiles.length > 0} />
      ) : (
        <>
          <SmartInsights feedings={feedings.filter(f => f.childId === activeProfileId)} />
          
          <div className="card p-4 border-l-4 border-l-yellow-400">
             <div className="flex items-center gap-2 text-xs font-black mb-3 opacity-60"><Zap size={14}/> SNABBMATNING (ML)</div>
             <div className="flex gap-2">
                {[90, 120, 150, 180].map(ml => (
                  <button key={ml} onClick={() => addEntry({id: crypto.randomUUID(), childId: activeProfileId, type: 'formula', amount: ml, timestamp: new Date().toISOString()})} className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-bold shadow-sm">{ml}</button>
                ))}
             </div>
          </div>

          <Dashboard profile={activeProfile} feedings={feedings} recommendation={rec} />
          <FeedingLog profileId={activeProfileId} onAdd={addEntry} />
          <ActivityLog profileId={activeProfileId} onAdd={addEntry} />
          <Stats feedings={feedings} profileId={activeProfileId} recommendation={rec} />
          <History feedings={feedings.filter(f => f.childId === activeProfileId)} onDelete={(id) => setFeedings(feedings.filter(f => f.id !== id))} onUpdate={(id, up) => setFeedings(feedings.map(f => f.id === id ? {...f, ...up} : f))} />
          <DataManagement profiles={profiles} feedings={feedings} onImport={(p, f) => {setProfiles(p); setFeedings(f);}} />
        </>
      )}
    </div>
  );
}

export default App;