export enum MuscleGroup {
  Chest = 'Peito',
  Back = 'Costas',
  Legs = 'Pernas',
  Shoulders = 'Ombros',
  Arms = 'Braços',
  Abs = 'Abdômen',
  Cardio = 'Cardio',
  FullBody = 'Corpo Todo',
  Rest = 'Descanso'
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  sets: number;
  reps: string; // string to allow ranges like "10-12" or "Falha"
  restSeconds: number;
  videoSearchTerm: string; // Used to generate a YouTube search link
  notes?: string;
  completed?: boolean;
}

export interface WorkoutDay {
  dayOfWeek: string; // "Segunda", "Terça", etc.
  title: string; // e.g., "Treino A - Empurrar"
  focus: string; // e.g., "Peito e Tríceps"
  exercises: Exercise[];
  isRestDay: boolean;
}

export interface WeeklyPlan {
  studentName: string;
  goal: string;
  schedule: WorkoutDay[];
}

// AI Service Types
export interface GeneratePlanParams {
  experienceLevel: 'Iniciante' | 'Intermediário' | 'Avançado';
  daysPerWeek: number;
  goal: string;
  limitations?: string;
}