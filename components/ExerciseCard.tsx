import React from 'react';
import { PlayCircle, CheckCircle, Circle, Info } from 'lucide-react';
import { Exercise } from '../types';

interface ExerciseCardProps {
  exercise: Exercise;
  onToggleComplete: (id: string) => void;
}

const ExerciseCard: React.FC<ExerciseCardProps> = ({ exercise, onToggleComplete }) => {
  const handleVideoClick = () => {
    const query = encodeURIComponent(exercise.videoSearchTerm);
    window.open(`https://www.youtube.com/results?search_query=${query}`, '_blank');
  };

  return (
    <div className={`p-4 rounded-xl border mb-3 transition-all duration-300 ${
      exercise.completed 
        ? 'bg-emerald-900/20 border-emerald-500/30' 
        : 'bg-slate-800 border-slate-700 hover:border-blue-500/50'
    }`}>
      <div className="flex items-start justify-between gap-3">
        
        {/* Checkbox Area */}
        <button 
          onClick={() => onToggleComplete(exercise.id)}
          className="mt-1 flex-shrink-0 text-slate-400 hover:text-emerald-400 transition-colors"
        >
          {exercise.completed ? (
            <CheckCircle className="w-6 h-6 text-emerald-500" />
          ) : (
            <Circle className="w-6 h-6" />
          )}
        </button>

        {/* Content Area */}
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h4 className={`font-semibold text-lg ${exercise.completed ? 'text-slate-400 line-through' : 'text-white'}`}>
              {exercise.name}
            </h4>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-900 px-2 py-1 rounded">
              {exercise.muscleGroup}
            </span>
          </div>

          <div className="flex flex-wrap gap-4 mt-2 text-sm text-slate-300">
            <div className="flex items-center gap-1">
              <span className="text-blue-400 font-bold">{exercise.sets}</span> Séries
            </div>
            <div className="flex items-center gap-1">
              <span className="text-blue-400 font-bold">{exercise.reps}</span> Reps
            </div>
            <div className="flex items-center gap-1">
              <span className="text-orange-400 font-bold">{exercise.restSeconds}s</span> Descanso
            </div>
          </div>

          {exercise.notes && (
            <div className="mt-3 flex items-start gap-2 text-xs text-slate-400 bg-slate-900/50 p-2 rounded">
              <Info className="w-3 h-3 mt-0.5 flex-shrink-0" />
              <p>{exercise.notes}</p>
            </div>
          )}
        </div>

        {/* Video Button */}
        <button
          onClick={handleVideoClick}
          className="mt-1 p-2 rounded-full hover:bg-white/10 text-red-400 transition-colors group"
          title="Ver vídeo no YouTube"
        >
          <PlayCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default ExerciseCard;