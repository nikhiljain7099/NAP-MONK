
import React, { useState, useEffect } from 'react';
import { UserProfile, DayPhase, DailyLog, UserLevel } from '../types';
import { QUOTES } from '../constants';

interface DashboardProps {
  user: UserProfile;
  currentTime: Date;
  currentPhase: DayPhase;
  log: DailyLog;
  updateLog: (updates: Partial<DailyLog>) => void;
  onReset: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, currentTime, currentPhase, log, updateLog, onReset }) => {
  const [quote, setQuote] = useState(QUOTES[0]);

  useEffect(() => {
    setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
  }, [currentPhase]);

  const tasks = [
    { id: 'water', label: 'Log 500ml Water', action: () => updateLog({ water: log.water + 500 }) },
    { id: 'macro', label: 'Review Macro Symmetry', action: () => {} },
  ];

  // Daily Targets
  const targetProtein = 105;
  const targetCalories = 1800;
  const targetCarbs = 230; // Standard for 1800 kcal
  const targetFat = 50;    // Standard for 1800 kcal
  const targetWater = 3000; // 3L target

  const progressBars = [
    { 
      label: 'Calories', 
      value: (log.calories / targetCalories) * 100, 
      display: `${Math.round(log.calories)} / ${targetCalories} kcal`,
      color: 'bg-white' 
    },
    { 
      label: 'Protein', 
      value: (log.protein / targetProtein) * 100, 
      display: `${log.protein.toFixed(1)} / ${targetProtein} g`,
      color: 'bg-muted-gold' 
    },
    { 
      label: 'Carbs', 
      value: (log.carbs / targetCarbs) * 100, 
      display: `${log.carbs.toFixed(1)} / ${targetCarbs} g`,
      color: 'bg-gray-400' 
    },
    { 
      label: 'Fat', 
      value: (log.fat / targetFat) * 100, 
      display: `${log.fat.toFixed(1)} / ${targetFat} g`,
      color: 'bg-amber-600' 
    },
    { 
      label: 'Water', 
      value: (log.water / targetWater) * 100, 
      display: `${(log.water / 1000).toFixed(1)} / 3.0 L`,
      color: 'bg-blue-400' 
    }
  ];

  return (
    <div className="p-6 pt-10">
      <header className="mb-8 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-serif font-bold text-white mb-1 tracking-tight">MISSION CONTROL</h1>
          <p className="text-muted-gold text-[10px] uppercase tracking-widest italic font-light">
            NAP-MONK Protocol v1.2
          </p>
        </div>
        <button 
          onClick={onReset}
          className="bg-white/5 border border-white/10 p-2 rounded-lg hover:bg-red-500/10 transition-colors"
          title="Reset Day"
        >
          <span className="text-[10px] uppercase font-bold text-gray-400">Abort Day</span>
        </button>
      </header>

      {/* Clock and Phase */}
      <div className="mb-8 flex items-center space-x-4">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex-1">
          <p className="text-[10px] text-gray-500 uppercase tracking-tighter mb-1 font-bold">Chronos</p>
          <p className="text-2xl font-light text-white">
            {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
        <div className="bg-white/5 border border-muted-gold/30 rounded-2xl p-4 flex-1">
          <p className="text-[10px] text-muted-gold uppercase tracking-tighter mb-1 font-bold">Active Phase</p>
          <p className="text-xl font-bold text-white truncate">{currentPhase}</p>
        </div>
      </div>

      {/* Hero Quote */}
      <div className="bg-white/5 border-l-2 border-muted-gold p-6 mb-8 rounded-r-3xl">
        <p className="text-sm text-gray-300 leading-relaxed italic">
          "{quote}"
        </p>
      </div>

      {/* Daily Precision */}
      <section className="mb-10">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Metabolic Discipline</h3>
          <span className="text-[10px] font-bold text-muted-gold bg-muted-gold/10 px-2 py-0.5 rounded tracking-tighter">
            Abs Target Active
          </span>
        </div>
        <div className="space-y-6">
          {progressBars.map((bar) => (
            <div key={bar.label}>
              <div className="flex justify-between text-[10px] mb-2 uppercase tracking-widest">
                <span className="text-gray-400 font-bold">{bar.label}</span>
                <span className="text-white font-bold">{bar.display}</span>
              </div>
              <div className="h-1 bg-white/5 rounded-full overflow-hidden shadow-inner">
                <div 
                  className={`h-full ${bar.color} transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(255,255,255,0.05)]`} 
                  style={{ width: `${Math.min(100, bar.value)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Execution protocol */}
      <section>
        <div className="bg-off-white text-black rounded-3xl p-6 shadow-2xl transition-all active:scale-[0.98]">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 opacity-40">Immediate Protocol</h3>
          <div className="space-y-4">
            {tasks.map((task) => (
              <button 
                key={task.id} 
                onClick={task.action}
                className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-black/5 transition-colors border border-transparent hover:border-black/10 text-left"
              >
                <span className="text-sm font-semibold tracking-tight">{task.label}</span>
                <div className="w-5 h-5 rounded-full border border-black/20 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <footer className="mt-12 text-center pb-8">
         <p className="text-[8px] text-gray-600 uppercase tracking-[0.6em]">Absolute Focus • Master the Flesh</p>
      </footer>
    </div>
  );
};

export default Dashboard;
