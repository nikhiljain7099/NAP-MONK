
import React, { useState } from 'react';
import { HourlyMetric } from '../types';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface TrackerProps {
  hourlyMetrics: HourlyMetric[];
  onSave: (m: HourlyMetric) => void;
}

const Tracker: React.FC<TrackerProps> = ({ hourlyMetrics, onSave }) => {
  const [energy, setEnergy] = useState(3);
  const [focus, setFocus] = useState(3);

  const handleSave = () => {
    const hour = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    onSave({ hour, energy, focus });
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-serif font-bold mb-2">The Wave</h1>
      <p className="text-muted-gold text-[10px] uppercase tracking-widest mb-8">Today's Neural Performance</p>

      {/* Hourly Performance Graph */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-6 mb-8 h-72 relative overflow-hidden">
        <div className="absolute top-4 left-6 flex space-x-4 z-10">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-muted-gold"></div>
            <span className="text-[10px] text-gray-400 uppercase font-bold">Energy</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-white"></div>
            <span className="text-[10px] text-gray-400 uppercase font-bold">Focus</span>
          </div>
        </div>
        
        {hourlyMetrics.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={hourlyMetrics}>
              <defs>
                <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#c5a059" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#c5a059" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorFocus" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ffffff" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#ffffff" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
              <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{fill: '#4b5563', fontSize: 10}} />
              <YAxis hide domain={[0, 5]} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #c5a05933', borderRadius: '12px', fontSize: '10px' }}
                itemStyle={{ color: '#c5a059', padding: 0 }}
                cursor={{ stroke: '#ffffff10' }}
              />
              <Area type="monotone" dataKey="energy" stroke="#c5a059" fillOpacity={1} fill="url(#colorEnergy)" strokeWidth={2} />
              <Area type="monotone" dataKey="focus" stroke="#ffffff" fillOpacity={1} fill="url(#colorFocus)" strokeWidth={1} strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-gray-600 space-y-2">
            <span className="text-3xl opacity-20 italic font-serif">Awaiting Data</span>
            <p className="text-[10px] uppercase tracking-widest opacity-50">Log your first state check below</p>
          </div>
        )}
      </div>

      {/* Hourly Calibration */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-8">State Calibration</h3>
        <div className="space-y-8">
          <div>
            <div className="flex justify-between mb-3 items-end">
              <label className="text-[10px] font-bold uppercase text-gray-500 tracking-wider">Neural Energy</label>
              <span className="text-lg font-serif font-bold text-muted-gold">{energy}</span>
            </div>
            <input 
              type="range" min="1" max="5" step="0.5"
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-muted-gold"
              value={energy}
              onChange={(e) => setEnergy(parseFloat(e.target.value))}
            />
          </div>
          
          <div>
            <div className="flex justify-between mb-3 items-end">
              <label className="text-[10px] font-bold uppercase text-gray-500 tracking-wider">Focus Intensity</label>
              <span className="text-lg font-serif font-bold text-white">{focus}</span>
            </div>
            <input 
              type="range" min="1" max="5" step="0.5"
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white"
              value={focus}
              onChange={(e) => setFocus(parseFloat(e.target.value))}
            />
          </div>

          <button 
            onClick={handleSave}
            className="w-full bg-off-white text-black py-4 rounded-2xl font-bold uppercase tracking-[0.2em] text-xs shadow-lg hover:bg-muted-gold transition-colors"
          >
            Commit State to Wave
          </button>
        </div>
      </div>
      
      <p className="mt-8 text-[9px] text-gray-600 text-center uppercase tracking-[0.3em] leading-relaxed">
        The observer and the observed are one.<br/>Control the observation, control the state.
      </p>
    </div>
  );
};

export default Tracker;
