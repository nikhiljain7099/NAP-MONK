
import React, { useState, useEffect } from 'react';
import { NapLog } from '../types';

interface RecoveryModeProps {
  onFinish: (n: NapLog) => void;
}

const RecoveryMode: React.FC<RecoveryModeProps> = ({ onFinish }) => {
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(90 * 60); // 90 minutes
  const [showQuestions, setShowQuestions] = useState(false);
  const [clarity, setClarity] = useState(3);
  const [coldSplash, setColdSplash] = useState(false);

  useEffect(() => {
    // Fix: Use any for timer type to avoid 'Cannot find namespace NodeJS' error in browser environments
    let timer: any;
    if (isActive && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      setShowQuestions(true);
    }
    return () => clearInterval(timer);
  }, [isActive, timeLeft]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleComplete = () => {
    onFinish({
      id: Math.random().toString(36).substr(2, 9),
      startTime: new Date().toLocaleTimeString(),
      duration: 90,
      mentalClarity: clarity,
      coldSplash
    });
    setShowQuestions(false);
    setTimeLeft(90 * 60);
  };

  if (showQuestions) {
    return (
      <div className="p-10 flex flex-col items-center justify-center min-h-[80vh] text-center">
        <h2 className="text-3xl font-serif font-bold mb-8">Awaken</h2>
        <div className="space-y-8 w-full">
          <div>
            <p className="text-sm text-gray-400 mb-4 uppercase tracking-widest">Mental Clarity (1-5)</p>
            <div className="flex justify-between px-4">
              {[1, 2, 3, 4, 5].map(n => (
                <button 
                  key={n} 
                  onClick={() => setClarity(n)}
                  className={`w-10 h-10 rounded-full border transition-all ${clarity === n ? 'bg-muted-gold border-muted-gold text-black' : 'border-white/20'}`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-center space-x-4">
             <button 
              onClick={() => setColdSplash(!coldSplash)}
              className={`px-6 py-3 rounded-full border transition-all uppercase text-[10px] font-bold tracking-widest ${coldSplash ? 'bg-blue-500 border-blue-500 text-white' : 'border-white/20 text-gray-500'}`}
            >
              Cold Splash Done
            </button>
          </div>
          <button 
            onClick={handleComplete}
            className="w-full bg-white text-black py-4 rounded-2xl font-bold uppercase tracking-widest"
          >
            Re-Enter World
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`transition-all duration-1000 p-8 flex flex-col items-center justify-center min-h-[80vh] ${isActive ? 'bg-black scale-105' : ''}`}>
      {!isActive ? (
        <div className="text-center">
          <h1 className="text-4xl font-serif font-bold mb-2">Rest Mode</h1>
          <p className="text-muted-gold text-xs uppercase tracking-[0.3em] mb-12 italic">90-Minute Recovery</p>
          <div className="w-64 h-64 rounded-full border border-muted-gold/20 flex items-center justify-center mb-12">
            <span className="text-6xl font-light text-white/20 font-serif">90:00</span>
          </div>
          <button 
            onClick={() => setIsActive(true)}
            className="bg-muted-gold text-black px-12 py-4 rounded-full font-bold uppercase tracking-widest hover:scale-105 transition-transform"
          >
            Begin Silence
          </button>
        </div>
      ) : (
        <div className="text-center">
          <p className="text-gray-500 text-xs uppercase tracking-[0.5em] mb-8 animate-pulse">Deep Recovery in Progress</p>
          <div className="text-8xl font-serif font-light text-white mb-12">
            {formatTime(timeLeft)}
          </div>
          <button 
            onClick={() => setIsActive(false)}
            className="text-gray-500 text-[10px] uppercase tracking-widest underline decoration-muted-gold/30"
          >
            Interrupt Protocol
          </button>
        </div>
      )}
    </div>
  );
};

export default RecoveryMode;
