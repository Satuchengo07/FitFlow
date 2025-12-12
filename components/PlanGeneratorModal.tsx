import React, { useState } from 'react';
import { X, Sparkles, Loader2 } from 'lucide-react';
import { GeneratePlanParams } from '../types';

interface PlanGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGenerate: (params: GeneratePlanParams) => Promise<void>;
}

const PlanGeneratorModal: React.FC<PlanGeneratorModalProps> = ({ isOpen, onClose, onGenerate }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<GeneratePlanParams>({
    experienceLevel: 'Iniciante',
    daysPerWeek: 3,
    goal: 'Hipertrofia',
    limitations: ''
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onGenerate(formData);
      onClose();
    } catch (error) {
      console.error(error);
      alert("Erro ao gerar treino. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-800/50">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" />
            Gerar Treino com IA
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Nível de Experiência</label>
            <select 
              value={formData.experienceLevel}
              onChange={e => setFormData({...formData, experienceLevel: e.target.value as any})}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 outline-none"
            >
              <option value="Iniciante">Iniciante</option>
              <option value="Intermediário">Intermediário</option>
              <option value="Avançado">Avançado</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Dias por Semana ({formData.daysPerWeek})</label>
            <input 
              type="range" 
              min="1" 
              max="7" 
              value={formData.daysPerWeek}
              onChange={e => setFormData({...formData, daysPerWeek: parseInt(e.target.value)})}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>1 dia</span>
              <span>7 dias</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Objetivo Principal</label>
            <input 
              type="text" 
              required
              placeholder="Ex: Emagrecimento, Ganho de massa, Resistência..."
              value={formData.goal}
              onChange={e => setFormData({...formData, goal: e.target.value})}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 outline-none placeholder-slate-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Limitações ou Foco Específico (Opcional)</label>
            <textarea 
              rows={3}
              placeholder="Ex: Tenho dor no joelho, quero focar em glúteos..."
              value={formData.limitations}
              onChange={e => setFormData({...formData, limitations: e.target.value})}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 outline-none placeholder-slate-600 resize-none"
            />
          </div>

          <div className="pt-4">
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg transform transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Criando seu plano...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Gerar Ficha Personalizada
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PlanGeneratorModal;