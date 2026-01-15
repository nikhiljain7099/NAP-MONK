
import React from 'react';
import { Screen } from '../types';

interface NavigationProps {
  currentScreen: Screen;
  setScreen: (s: Screen) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentScreen, setScreen }) => {
  const items = [
    { id: 'dashboard', label: 'Home', icon: '⚡' },
    { id: 'meals', label: 'Eat', icon: '🍱' },
    { id: 'recovery', label: 'Nap', icon: '🧘' },
    { id: 'tracker', label: 'Stats', icon: '📉' },
    { id: 'discipline', label: 'Path', icon: '⚔️' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-black/80 backdrop-blur-lg border-t border-white/10 flex justify-around items-center py-4 px-2 z-50">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => setScreen(item.id as Screen)}
          className={`flex flex-col items-center transition-all ${
            currentScreen === item.id ? 'text-muted-gold scale-110' : 'text-gray-500'
          }`}
        >
          <span className="text-xl mb-1">{item.icon}</span>
          <span className="text-[10px] uppercase tracking-widest font-medium">
            {item.label}
          </span>
        </button>
      ))}
    </nav>
  );
};

export default Navigation;
