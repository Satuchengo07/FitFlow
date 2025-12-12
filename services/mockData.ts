import { WeeklyPlan, MuscleGroup } from "../types";

export const DEFAULT_PLAN: WeeklyPlan = {
  studentName: "Novo Aluno",
  goal: "Adaptação e Condicionamento",
  schedule: [
    {
      dayOfWeek: "Segunda",
      title: "Treino A - Superiores",
      focus: "Peito, Costas e Abdômen",
      isRestDay: false,
      exercises: [
        {
          id: "def-1",
          name: "Flexão de Braços",
          muscleGroup: MuscleGroup.Chest,
          sets: 3,
          reps: "10-15",
          restSeconds: 60,
          videoSearchTerm: "flexão de braços execução correta",
          notes: "Mantenha o corpo reto.",
          completed: false
        },
        {
          id: "def-2",
          name: "Remada Curvada com Halteres",
          muscleGroup: MuscleGroup.Back,
          sets: 3,
          reps: "12",
          restSeconds: 60,
          videoSearchTerm: "remada curvada halteres",
          notes: "Contraia bem as costas no topo.",
          completed: false
        },
        {
          id: "def-3",
          name: "Prancha Abdominal",
          muscleGroup: MuscleGroup.Abs,
          sets: 3,
          reps: "30-45s",
          restSeconds: 45,
          videoSearchTerm: "prancha abdominal correta",
          completed: false
        }
      ]
    },
    {
      dayOfWeek: "Terça",
      title: "Treino B - Inferiores",
      focus: "Pernas e Panturrilhas",
      isRestDay: false,
      exercises: [
        {
          id: "def-4",
          name: "Agachamento Livre (Peso do corpo)",
          muscleGroup: MuscleGroup.Legs,
          sets: 4,
          reps: "15",
          restSeconds: 90,
          videoSearchTerm: "agachamento livre execução",
          completed: false
        },
        {
          id: "def-5",
          name: "Afundo Estático",
          muscleGroup: MuscleGroup.Legs,
          sets: 3,
          reps: "12 cada",
          restSeconds: 60,
          videoSearchTerm: "afundo estático execução",
          completed: false
        }
      ]
    },
    {
      dayOfWeek: "Quarta",
      title: "Descanso Ativo",
      focus: "Recuperação",
      isRestDay: true,
      exercises: []
    },
    {
      dayOfWeek: "Quinta",
      title: "Treino A - Superiores",
      focus: "Peito, Costas e Ombros",
      isRestDay: false,
      exercises: [
        {
          id: "def-6",
          name: "Desenvolvimento com Halteres",
          muscleGroup: MuscleGroup.Shoulders,
          sets: 3,
          reps: "12",
          restSeconds: 60,
          videoSearchTerm: "desenvolvimento halteres sentado",
          completed: false
        }
      ]
    },
    {
      dayOfWeek: "Sexta",
      title: "Treino B - Inferiores",
      focus: "Pernas Completo",
      isRestDay: false,
      exercises: [
        {
          id: "def-7",
          name: "Stiff com Halteres",
          muscleGroup: MuscleGroup.Legs,
          sets: 3,
          reps: "12",
          restSeconds: 60,
          videoSearchTerm: "stiff com halteres execução",
          completed: false
        }
      ]
    },
    {
      dayOfWeek: "Sábado",
      title: "Cardio",
      focus: "Aeróbico",
      isRestDay: false,
      exercises: [
        {
          id: "def-8",
          name: "Caminhada Acelerada ou Corrida Leve",
          muscleGroup: MuscleGroup.Cardio,
          sets: 1,
          reps: "30 min",
          restSeconds: 0,
          videoSearchTerm: "técnica de corrida leve",
          completed: false
        }
      ]
    },
    {
      dayOfWeek: "Domingo",
      title: "Descanso Total",
      focus: "Relaxamento",
      isRestDay: true,
      exercises: []
    }
  ]
};