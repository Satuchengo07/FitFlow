import { GoogleGenAI, Type, Schema } from "@google/genai";
import { GeneratePlanParams, WeeklyPlan } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const exerciseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING, description: "Nome do exercício em português" },
    muscleGroup: { 
      type: Type.STRING, 
      description: "Grupo muscular principal",
      enum: ["Peito", "Costas", "Pernas", "Ombros", "Braços", "Abdômen", "Cardio", "Corpo Todo", "Descanso"]
    },
    sets: { type: Type.INTEGER, description: "Número de séries" },
    reps: { type: Type.STRING, description: "Número de repetições (ex: '10-12' ou '15')" },
    restSeconds: { type: Type.INTEGER, description: "Tempo de descanso em segundos" },
    videoSearchTerm: { type: Type.STRING, description: "Termo curto para buscar vídeo no YouTube (ex: 'supino reto execução')" },
    notes: { type: Type.STRING, description: "Dicas breves de execução" }
  },
  required: ["name", "muscleGroup", "sets", "reps", "restSeconds", "videoSearchTerm"]
};

const workoutDaySchema: Schema = {
  type: Type.OBJECT,
  properties: {
    dayOfWeek: { type: Type.STRING, description: "Dia da semana (Segunda, Terça...)" },
    title: { type: Type.STRING, description: "Título do treino (ex: Treino A)" },
    focus: { type: Type.STRING, description: "Foco do dia (ex: Superiores)" },
    isRestDay: { type: Type.BOOLEAN, description: "Se é dia de descanso" },
    exercises: {
      type: Type.ARRAY,
      items: exerciseSchema
    }
  },
  required: ["dayOfWeek", "title", "focus", "isRestDay", "exercises"]
};

const weeklyPlanSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    studentName: { type: Type.STRING, description: "Nome do aluno (use 'Aluno' se não fornecido)" },
    goal: { type: Type.STRING, description: "Objetivo do plano" },
    schedule: {
      type: Type.ARRAY,
      items: workoutDaySchema
    }
  },
  required: ["studentName", "goal", "schedule"]
};

export const generateWorkoutPlan = async (params: GeneratePlanParams): Promise<WeeklyPlan> => {
  const prompt = `
    Crie uma ficha de treino semanal completa para um aluno com o seguinte perfil:
    - Nível: ${params.experienceLevel}
    - Frequência: ${params.daysPerWeek} dias por semana
    - Objetivo: ${params.goal}
    - Limitações/Observações: ${params.limitations || "Nenhuma"}

    A semana deve começar na Segunda-feira e ir até Domingo.
    Para dias de descanso, crie um objeto WorkoutDay com isRestDay=true e lista de exercícios vazia.
    Seja criativo e tecnicamente preciso. Use nomes de exercícios padrão em português.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: weeklyPlanSchema,
        systemInstruction: "Você é um personal trainer de elite, especialista em fisiologia do exercício.",
      },
    });

    if (response.text) {
      const data = JSON.parse(response.text) as WeeklyPlan;
      // Add IDs locally since AI generation might not produce consistent UUIDs
      data.schedule.forEach(day => {
        day.exercises.forEach((ex, idx) => {
          (ex as any).id = `${day.dayOfWeek}-${idx}-${Date.now()}`;
          (ex as any).completed = false;
        });
      });
      return data;
    }
    throw new Error("No content generated");
  } catch (error) {
    console.error("Error generating plan:", error);
    throw error;
  }
};
