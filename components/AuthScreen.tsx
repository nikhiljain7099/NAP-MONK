
import React, { useState } from 'react';
import { UserProfile, UserLevel } from '../types';

interface AuthScreenProps {
  onLogin: (u: UserProfile) => void;
}

const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({
      name: email.split('@')[0],
      email: email,
      level: UserLevel.MONK,
      streak: 5,
      absScore: 88,
      maintenanceDaysUsedThisWeek: 1
    });
  };

  return (
    <div className="min-h-screen flex flex-col justify-center px-10 bg-soft-black">
      <div className="mb-12 text-center">
        <h1 className="text-5xl font-serif font-bold text-white mb-2 tracking-tight">NAP-MONK</h1>
        <p className="text-muted-gold text-[10px] uppercase tracking-[0.4em] font-light">
          Build the body. Master the mind.
        </p>
      </div>

      <form onSubmit={handleAuth} className="space-y-6">
        <div>
          <input 
            type="email" 
            placeholder="Identity (Email)"
            className="w-full bg-transparent border-b border-white/20 py-4 focus:outline-none focus:border-muted-gold transition-colors text-white text-sm"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <input 
            type="password" 
            placeholder="Access Key"
            className="w-full bg-transparent border-b border-white/20 py-4 focus:outline-none focus:border-muted-gold transition-colors text-white text-sm"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        
        <button 
          type="submit"
          className="w-full bg-off-white text-black py-4 rounded-xl font-bold uppercase tracking-[0.2em] text-xs hover:bg-muted-gold transition-all"
        >
          {isLogin ? 'Initiate Session' : 'Create Covenant'}
        </button>
      </form>

      <p className="mt-8 text-center text-xs text-gray-500 uppercase tracking-widest font-light">
        {isLogin ? 'New to the order?' : 'Already a disciple?'} 
        <button 
          onClick={() => setIsLogin(!isLogin)}
          className="ml-2 text-muted-gold underline decoration-muted-gold/30"
        >
          {isLogin ? 'Join' : 'Enter'}
        </button>
      </p>

      <footer className="mt-20 text-center opacity-20">
        <p className="text-[8px] uppercase tracking-[0.5em] text-white">v 1.0.0 Monastic OS</p>
      </footer>
    </div>
  );
};

export default AuthScreen;
