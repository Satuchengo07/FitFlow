import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Dumbbell, 
  Menu, 
  User, 
  TrendingUp, 
  ChevronRight, 
  Coffee,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import ExerciseCard from './components/ExerciseCard';
import PlanGeneratorModal from './components/PlanGeneratorModal';
import { WeeklyPlan, WorkoutDay, GeneratePlanParams } from './types';
import { generateWorkoutPlan } from './services/geminiService';
import { DEFAULT_PLAN } from './services/mockData';

const STORAGE_KEY = 'fitflow_workout_plan';

const App: React.FC = () => {
  // Initialize state from localStorage if available
  const [currentPlan, setCurrentPlan] = useState<WeeklyPlan>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_PLAN;
    } catch (e) {
      console.error("Error loading plan from storage:", e);
      return DEFAULT_PLAN;
    }
  });

  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Set selected day to current day of week on mount
  useEffect(() => {
    const today = new Date().getDay(); // 0 is Sunday
    // Map Sunday (0) to index 6, Monday (1) to 0, etc.
    const mappedIndex = today === 0 ? 6 : today - 1;
    setSelectedDayIndex(mappedIndex);
  }, []);

  // Save to localStorage whenever the plan changes (completion or new plan)
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentPlan));
  }, [currentPlan]);

  const handleToggleExercise = (exerciseId: string) => {
    const newPlan = { ...currentPlan };
    const day = newPlan.schedule[selectedDayIndex];
    const exercise = day.exercises.find(e => e.id === exerciseId);
    if (exercise) {
      exercise.completed = !exercise.completed;
      setCurrentPlan(newPlan);
    }
  };

  const handleGeneratePlan = async (params: GeneratePlanParams) => {
    try {
      const newPlan = await generateWorkoutPlan(params);
      setCurrentPlan(newPlan);
      setSelectedDayIndex(0);
    } catch (error) {
      console.error("Failed to generate plan", error);
    }
  };

  const currentDay: WorkoutDay = currentPlan.schedule[selectedDayIndex];
  const completedCount = currentDay.exercises.filter(e => e.completed).length;
  const totalExercises = currentDay.exercises.length;
  const progress = totalExercises > 0 ? (completedCount / totalExercises) * 100 : 0;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20 md:pb-0">
      
      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-tr from-blue-500 to-purple-600 p-2 rounded-lg">
            <Dumbbell className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">FitFlow<span className="text-purple-400">.AI</span></h1>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="text-sm bg-slate-800 hover:bg-slate-700 text-purple-300 px-3 py-1.5 rounded-full border border-purple-500/30 transition-colors flex items-center gap-2"
        >
          <User className="w-4 h-4" />
          <span>Novo Treino</span>
        </button>
      </nav>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row h-[calc(100vh-65px)]">
        
        {/* Sidebar / Weekly Schedule */}
        <aside className="w-full md:w-80 bg-slate-900 border-r border-slate-800 overflow-y-auto">
          <div className="p-4">
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 px-2">
              Sua Semana
            </h2>
            <div className="flex md:flex-col gap-2 overflow-x-auto pb-2 md:pb-0 snap-x">
              {currentPlan.schedule.map((day, index) => {
                const isSelected = selectedDayIndex === index;
                const completedExercisesInDay = day.exercises.filter(e => e.completed).length;
                const totalInDay = day.exercises.length;
                const isDayComplete = totalInDay > 0 && completedExercisesInDay === totalInDay;

                return (
                  <button
                    key={index}
                    onClick={() => setSelectedDayIndex(index)}
                    className={`min-w-[140px] md:min-w-0 snap-start text-left p-3 rounded-xl transition-all border-l-4 flex flex-col gap-1 relative ${
                      isSelected 
                        ? 'bg-slate-800 border-purple-500 shadow-lg shadow-purple-900/20' 
                        : 'bg-transparent border-transparent hover:bg-slate-800/50 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex justify-between items-center w-full">
                      <span className={`font-bold ${isSelected ? 'text-white' : 'text-slate-400'}`}>
                        {day.dayOfWeek}
                      </span>
                      {isDayComplete && !day.isRestDay && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      )}
                    </div>
                    <span className="text-xs text-slate-500 truncate w-full">
                      {day.isRestDay ? 'Descanso' : day.focus}
                    </span>
                    
                    {/* Progress bar for the day */}
                    {!day.isRestDay && totalInDay > 0 && (
                      <div className="w-full h-1 bg-slate-800 rounded-full mt-2 overflow-hidden">
                        <div 
                          className="h-full bg-emerald-500 transition-all" 
                          style={{ width: `${(completedExercisesInDay / totalInDay) * 100}%` }}
                        />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
          
          {/* Plan Info Card - Desktop */}
          <div className="hidden md:block p-6 mt-4 border-t border-slate-800">
            <div className="bg-slate-800/50 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-slate-400 mb-1">Objetivo Atual</h3>
              <p className="text-white font-medium">{currentPlan.goal}</p>
              <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                <Calendar className="w-3 h-3" />
                <span>Planejado para {currentPlan.studentName}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-slate-950 p-4 md:p-8 relative">
          
          {/* Header for Day */}
          <header className="mb-8">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                  {currentDay.title}
                  {currentDay.isRestDay && <Coffee className="w-6 h-6 text-orange-400" />}
                </h2>
                <p className="text-slate-400 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-purple-400" />
                  Foco: <span className="text-slate-300">{currentDay.focus}</span>
                </p>
              </div>
              
              {!currentDay.isRestDay && (
                <div className="text-right hidden sm:block">
                  <div className="text-2xl font-bold text-white">
                    {completedCount} <span className="text-slate-500 text-lg">/ {totalExercises}</span>
                  </div>
                  <div className="text-xs text-slate-500 uppercase">Exercícios Completos</div>
                </div>
              )}
            </div>

            {/* Progress Bar (Mobile/Desktop) */}
            {!currentDay.isRestDay && (
              <div className="mt-6 w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ease-out ${
                    progress === 100 ? 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]' : 'bg-gradient-to-r from-blue-500 to-purple-600'
                  }`}
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}
          </header>

          {/* Exercise List */}
          <div className="space-y-4 pb-20">
            {currentDay.isRestDay ? (
              <div className="flex flex-col items-center justify-center h-64 text-center border-2 border-dashed border-slate-800 rounded-2xl bg-slate-900/20">
                <Coffee className="w-16 h-16 text-slate-700 mb-4" />
                <h3 className="text-xl font-semibold text-slate-400">Dia de Descanso</h3>
                <p className="text-slate-500 max-w-md mt-2">
                  A recuperação é tão importante quanto o treino. Hidrate-se bem, coma alimentos nutritivos e durma bem.
                </p>
              </div>
            ) : (
              currentDay.exercises.map((exercise) => (
                <ExerciseCard 
                  key={exercise.id} 
                  exercise={exercise} 
                  onToggleComplete={handleToggleExercise}
                />
              ))
            )}
            
            {!currentDay.isRestDay && currentDay.exercises.length === 0 && (
              <div className="text-center p-8 text-slate-500">
                <AlertCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>Nenhum exercício cadastrado para hoje.</p>
              </div>
            )}
          </div>
          
          {/* Completion Message */}
          {!currentDay.isRestDay && progress === 100 && (
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-auto md:right-8 bg-emerald-600 text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 animate-bounce z-50">
              <CheckCircle2 className="w-6 h-6" />
              <span className="font-bold">Treino Concluído! Parabéns!</span>
            </div>
          )}

        </main>
      </div>

      <PlanGeneratorModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onGenerate={handleGeneratePlan}
      />
    </div>
  );
};

export default App;