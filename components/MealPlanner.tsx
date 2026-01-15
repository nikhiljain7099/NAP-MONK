
import React, { useState } from 'react';
import { UserProfile, DayPhase, MealLog } from '../types';
import { FORBIDDEN_FOODS } from '../constants';
import { getRuleGuardianWarning, estimateNutrition, NutritionData } from '../services/geminiService';

interface MealPlannerProps {
  user: UserProfile;
  currentPhase: DayPhase;
  meals: MealLog[];
  onAddMeal: (m: MealLog) => void;
  onDeleteMeal: (id: string) => void;
}

const MealPlanner: React.FC<MealPlannerProps> = ({ user, currentPhase, meals, onAddMeal, onDeleteMeal }) => {
  const [food, setFood] = useState('');
  const [selectedPhase, setSelectedPhase] = useState<DayPhase>(currentPhase);
  const [isMaintenance, setIsMaintenance] = useState(false);
  const [warning, setWarning] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [estimatedNutrition, setEstimatedNutrition] = useState<NutritionData | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!food) return;

    setIsLoading(true);

    // 1. Precise Nutritional Research
    const nutrition = await estimateNutrition(food);
    setEstimatedNutrition(nutrition);

    // 2. Protocol Guardian Validation
    const isForbidden = FORBIDDEN_FOODS.some(f => food.toLowerCase().includes(f.toLowerCase()));
    const needsProteinGate = selectedPhase === DayPhase.BREAKFAST;

    // Strict protocol: Breakfast must have significant protein (threshold 12g)
    if (isForbidden || (needsProteinGate && nutrition.protein < 12)) {
      const msg = await getRuleGuardianWarning(food, selectedPhase);
      setWarning(msg || "This breaks protocol. The path is narrow. Proceed?");
      setIsLoading(false);
      return;
    }

    addMeal(nutrition);
  };

  const addMeal = (nutrition: NutritionData) => {
    onAddMeal({
      id: Math.random().toString(36).substr(2, 9),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      phase: selectedPhase,
      food,
      proteinFirst: true,
      maintenance: isMaintenance,
      proteinAmount: nutrition.protein,
      carbsAmount: nutrition.carbs,
      fatAmount: nutrition.fat,
      caloriesAmount: nutrition.calories
    });
    setFood('');
    setIsMaintenance(false);
    setWarning(null);
    setEstimatedNutrition(null);
    setIsLoading(false);
  };

  const dayPhases = Object.values(DayPhase);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-serif font-bold mb-6">Fueling Station</h1>
      
      <div className="bg-white/5 border border-white/10 rounded-3xl p-6 mb-8">
        <h3 className="text-xs font-bold text-muted-gold uppercase tracking-widest mb-4 font-serif italic">Log Substance</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Cycle Phase</label>
            <select 
              className="w-full bg-black border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-muted-gold appearance-none text-sm transition-all"
              value={selectedPhase}
              onChange={(e) => setSelectedPhase(e.target.value as DayPhase)}
            >
              {dayPhases.map(phase => (
                <option key={phase} value={phase}>{phase}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Item Description</label>
            <input
              type="text"
              placeholder="e.g. 1 medium Banana, 30g Almonds..."
              className="w-full bg-black border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-muted-gold transition-colors text-sm"
              value={food}
              onChange={(e) => setFood(e.target.value)}
            />
          </div>

          <div className="flex items-center space-x-3 pt-2">
            <input
              type="checkbox"
              id="maint"
              className="w-4 h-4 rounded border-white/20 bg-black text-muted-gold focus:ring-muted-gold"
              checked={isMaintenance}
              onChange={(e) => setIsMaintenance(e.target.checked)}
            />
            <label htmlFor="maint" className="text-[10px] text-gray-400 uppercase tracking-widest font-medium">Maintenance Day</label>
          </div>

          {warning && (
            <div className="p-4 bg-red-900/20 border border-red-500/50 rounded-xl">
              <p className="text-xs text-red-200 leading-relaxed mb-2 italic">"{warning}"</p>
              {estimatedNutrition && (
                <p className="text-[10px] text-gray-400 mb-3 uppercase font-bold tracking-tighter">
                  Research: {estimatedNutrition.protein.toFixed(1)}g P | {estimatedNutrition.fat.toFixed(1)}g F | {estimatedNutrition.calories} kcal
                </p>
              )}
              <div className="flex space-x-3">
                <button 
                  type="button" 
                  onClick={() => addMeal(estimatedNutrition!)}
                  className="text-[10px] font-bold text-red-500 uppercase tracking-widest underline"
                >
                  Confirm Entry
                </button>
                <button 
                  type="button" 
                  onClick={() => {setWarning(null); setFood(''); setEstimatedNutrition(null);}}
                  className="text-[10px] font-bold text-gray-400 uppercase tracking-widest underline"
                >
                  Discard
                </button>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading || !food}
            className="w-full bg-muted-gold text-black font-bold uppercase tracking-[0.2em] py-4 rounded-xl hover:bg-white transition-all disabled:opacity-30 text-xs shadow-xl active:scale-95"
          >
            {isLoading ? 'Deep Scan in Progress...' : 'Log to OS'}
          </button>
        </form>
      </div>

      <section>
        <div className="flex justify-between items-center mb-6 px-1">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Protocol Intake History</h3>
        </div>
        <div className="space-y-4">
          {meals.length === 0 && (
            <div className="py-16 text-center border-2 border-dashed border-white/5 rounded-3xl bg-white/[0.01]">
              <p className="text-[10px] text-gray-600 italic uppercase tracking-[0.3em]">No intake recorded for this mission.</p>
            </div>
          )}
          {[...meals].reverse().map(meal => (
            <div key={meal.id} className="flex justify-between items-center p-5 bg-white/5 rounded-2xl border border-white/10 group hover:border-white/20 transition-all">
              <div className="flex-1">
                <p className="text-sm font-bold text-white tracking-tight">{meal.food}</p>
                <div className="flex flex-wrap gap-x-3 gap-y-1 mt-3">
                  <div className="flex flex-col">
                    <span className="text-[8px] text-gray-500 uppercase font-black">Protein</span>
                    <span className="text-[10px] text-muted-gold font-bold">{meal.proteinAmount.toFixed(1)}g</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[8px] text-gray-500 uppercase font-black">Carbs</span>
                    <span className="text-[10px] text-gray-300 font-bold">{meal.carbsAmount.toFixed(1)}g</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[8px] text-gray-500 uppercase font-black">Fat</span>
                    <span className="text-[10px] text-amber-600 font-bold">{meal.fatAmount.toFixed(1)}g</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[8px] text-gray-500 uppercase font-black">Energy</span>
                    <span className="text-[10px] text-white/50 font-bold">{Math.round(meal.caloriesAmount)} kcal</span>
                  </div>
                </div>
                <p className="text-[9px] text-gray-600 uppercase tracking-widest mt-2">{meal.phase} • {meal.time}</p>
              </div>
              <div className="flex items-center space-x-3">
                {meal.maintenance && <span className="text-[8px] bg-white text-black px-1.5 py-0.5 rounded font-black uppercase">MTN</span>}
                <button 
                  onClick={() => onDeleteMeal(meal.id)}
                  className="w-9 h-9 rounded-full bg-red-500/5 text-red-500/40 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100 border border-red-500/10"
                  title="Correct Mistake"
                >
                  <span className="text-xl leading-none">&times;</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default MealPlanner;
