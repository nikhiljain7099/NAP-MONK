
import React, { useState, useEffect, useMemo } from 'react';
import { 
  DayPhase, 
  Screen, 
  UserProfile, 
  UserLevel, 
  DailyLog, 
  HourlyMetric,
  MealLog,
  NapLog
} from './types';
import { PHASE_SCHEDULE, COLORS, QUOTES } from './constants';
import Dashboard from './components/Dashboard';
import MealPlanner from './components/MealPlanner';
import RecoveryMode from './components/RecoveryMode';
import Tracker from './components/Tracker';
import DisciplineSystem from './components/DisciplineSystem';
import AuthScreen from './components/AuthScreen';
import Navigation from './components/Navigation';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('auth');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  
  const initialDailyLog = (): DailyLog => ({
    date: new Date().toISOString().split('T')[0],
    protein: 0,
    carbs: 0,
    fat: 0,
    calories: 0,
    water: 0,
    movementSteps: 0,
    disciplineScore: 100,
    completedTasks: [],
    meals: [],
    naps: [],
    hourlyMetrics: []
  });

  const [dailyLog, setDailyLog] = useState<DailyLog>(initialDailyLog());

  // Time management
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const currentPhase = useMemo(() => {
    const hours = currentTime.getHours();
    const minutes = currentTime.getMinutes();
    const timeVal = hours * 60 + minutes;

    for (const item of PHASE_SCHEDULE) {
      const [sh, sm] = item.start.split(':').map(Number);
      const [eh, em] = item.end.split(':').map(Number);
      const startVal = sh * 60 + sm;
      const endVal = eh * 60 + em;

      if (endVal < startVal) { // Handles night phase
        if (timeVal >= startVal || timeVal < endVal) return item.phase;
      } else {
        if (timeVal >= startVal && timeVal < endVal) return item.phase;
      }
    }
    return DayPhase.MORNING;
  }, [currentTime]);

  const handleLogin = (u: UserProfile) => {
    setUser(u);
    setCurrentScreen('dashboard');
  };

  const updateDailyLog = (updates: Partial<DailyLog>) => {
    setDailyLog(prev => ({ ...prev, ...updates }));
  };

  const resetDay = () => {
    if (window.confirm("End protocol for today and reset for the next mission?")) {
      setDailyLog(initialDailyLog());
      setCurrentScreen('dashboard');
    }
  };

  const handleAddMeal = (meal: MealLog) => {
    setDailyLog(prev => ({
      ...prev,
      meals: [...prev.meals, meal],
      protein: prev.protein + meal.proteinAmount,
      carbs: prev.carbs + meal.carbsAmount,
      fat: prev.fat + meal.fatAmount,
      calories: prev.calories + meal.caloriesAmount
    }));
  };

  const handleDeleteMeal = (id: string) => {
    const mealToDelete = dailyLog.meals.find(m => m.id === id);
    if (!mealToDelete) return;
    
    setDailyLog(prev => ({
      ...prev,
      meals: prev.meals.filter(m => m.id !== id),
      protein: Math.max(0, prev.protein - mealToDelete.proteinAmount),
      carbs: Math.max(0, prev.carbs - mealToDelete.carbsAmount),
      fat: Math.max(0, prev.fat - mealToDelete.fatAmount),
      calories: Math.max(0, prev.calories - mealToDelete.caloriesAmount)
    }));
  };

  const handleAddNap = (nap: NapLog) => {
    setDailyLog(prev => ({
      ...prev,
      naps: [...prev.naps, nap],
      disciplineScore: prev.disciplineScore + 5
    }));
  };

  const handleAddHourlyMetric = (metric: HourlyMetric) => {
    setDailyLog(prev => ({
      ...prev,
      hourlyMetrics: [...prev.hourlyMetrics, metric]
    }));
  };

  const renderScreen = () => {
    if (currentScreen === 'auth') return <AuthScreen onLogin={handleLogin} />;
    if (!user) return <AuthScreen onLogin={handleLogin} />;

    switch (currentScreen) {
      case 'dashboard':
        return (
          <Dashboard 
            user={user} 
            currentTime={currentTime} 
            currentPhase={currentPhase}
            log={dailyLog}
            updateLog={updateDailyLog}
            onReset={resetDay}
          />
        );
      case 'meals':
        return (
          <MealPlanner 
            user={user} 
            currentPhase={currentPhase} 
            meals={dailyLog.meals}
            onAddMeal={handleAddMeal}
            onDeleteMeal={handleDeleteMeal}
          />
        );
      case 'recovery':
        return <RecoveryMode onFinish={handleAddNap} />;
      case 'tracker':
        return (
          <Tracker 
            hourlyMetrics={dailyLog.hourlyMetrics} 
            onSave={handleAddHourlyMetric} 
          />
        );
      case 'discipline':
        return <DisciplineSystem user={user} log={dailyLog} />;
      default:
        return <Dashboard user={user} currentTime={currentTime} currentPhase={currentPhase} log={dailyLog} updateLog={updateDailyLog} onReset={resetDay} />;
    }
  };

  return (
    <div className="min-h-screen bg-soft-black text-white flex flex-col max-w-md mx-auto relative shadow-2xl overflow-hidden">
      <main className="flex-1 overflow-y-auto pb-24 page-transition">
        {renderScreen()}
      </main>
      
      {user && (
        <Navigation 
          currentScreen={currentScreen} 
          setScreen={setCurrentScreen} 
        />
      )}
    </div>
  );
};

export default App;
