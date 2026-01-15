
import React, { useState } from 'react';
import { UserProfile, DailyLog, UserLevel } from '../types';
import { getEmergencyRecoveryPlan } from '../services/geminiService';

interface DisciplineProps {
  user: UserProfile;
  log: DailyLog;
}

const DisciplineSystem: React.FC<DisciplineProps> = ({ user, log }) => {
  const [showRecovery, setShowRecovery] = useState(false);
  const [failDetails, setFailDetails] = useState('');
  const [recoveryPlan, setRecoveryPlan] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const levels = [
    { id: UserLevel.MONK, min: 0, color: 'text-gray-400' },
    { id: UserLevel.DISCIPLE, min: 20, color: 'text-blue-400' },
    { id: UserLevel.WARRIOR, min: 50, color: 'text-green-400' },
    { id: UserLevel.MASTER, min: 100, color: 'text-muted-gold' },
    { id: UserLevel.ALPHA, min: 200, color: 'text-white' },
  ];

  const handleEmergency = async () => {
    setLoading(true);
    const plan = await getEmergencyRecoveryPlan(failDetails);
    setRecoveryPlan(plan);
    setLoading(false);
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-serif font-bold mb-2">The Path</h1>
      <p className="text-muted-gold text-[10px] uppercase tracking-widest mb-8">Forged in fire, tempered in silence</p>

      {/* Level Progression */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-6 mb-6">
        <div className="flex justify-between items-center mb-6">
          <span className="text-xs font-bold text-gray-500 uppercase">Current Rank</span>
          <span className="text-lg font-serif font-bold text-muted-gold italic">{user.level}</span>
        </div>
        <div className="flex justify-between relative h-10 items-center">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/10 -translate-y-1/2"></div>
          {levels.map(l => (
            <div 
              key={l.id} 
              className={`w-3 h-3 rounded-full z-10 border-2 transition-all ${
                user.level === l.id ? 'bg-muted-gold border-white scale-150' : 'bg-black border-white/20'
              }`}
              title={l.id}
            />
          ))}
        </div>
        <div className="flex justify-between mt-2 text-[8px] text-gray-500 uppercase tracking-tighter">
          {levels.map(l => <span key={l.id}>{l.id}</span>)}
        </div>
      </div>

      <section className="space-y-4 mb-8">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex justify-between items-center">
          <span className="text-sm font-medium">Protein First Streak</span>
          <span className="text-lg font-bold text-muted-gold">12 Days</span>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex justify-between items-center">
          <span className="text-sm font-medium">Abs Mode Compliance</span>
          <span className="text-lg font-bold text-green-400">92%</span>
        </div>
      </section>

      {/* Emergency Mode */}
      <section>
        {!showRecovery ? (
          <button 
            onClick={() => setShowRecovery(true)}
            className="w-full bg-red-900/20 text-red-500 border border-red-500/20 py-4 rounded-xl font-bold uppercase tracking-widest text-xs"
          >
            Emergency Recovery Mode
          </button>
        ) : (
          <div className="bg-red-900/10 border border-red-500/30 rounded-3xl p-6 animate-pulse">
            <h2 className="text-lg font-bold text-red-500 mb-4 uppercase tracking-tighter">Damage Control Initialized</h2>
            <textarea 
              className="w-full bg-black/50 border border-red-500/20 rounded-xl p-4 text-sm text-white mb-4 h-24"
              placeholder="What went wrong? (e.g. Ate pizza, skipped nap)"
              value={failDetails}
              onChange={(e) => setFailDetails(e.target.value)}
            />
            {recoveryPlan ? (
              <div className="text-xs text-red-200 leading-relaxed mb-6 whitespace-pre-wrap">
                {recoveryPlan}
              </div>
            ) : (
              <button 
                onClick={handleEmergency}
                disabled={loading}
                className="w-full bg-red-500 text-white py-4 rounded-xl font-bold uppercase tracking-widest"
              >
                {loading ? 'Analyzing Failure...' : 'Get Reset Protocol'}
              </button>
            )}
            <button 
              onClick={() => {setShowRecovery(false); setRecoveryPlan(null);}}
              className="w-full text-gray-500 text-[10px] uppercase tracking-widest mt-4"
            >
              Exit Emergency Mode
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default DisciplineSystem;
