
import { GoogleGenAI, Type } from "@google/genai";
import { SkillPlan } from "../types";
import { Language } from "../translations";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSkillPlan = async (userGoal: string, language: Language): Promise<SkillPlan> => {
  const ai = getAI();
  
  const langMap: Record<Language, string> = {
    en: 'English',
    'zh-CN': 'Simplified Chinese',
    'zh-TW': 'Traditional Chinese',
    ko: 'Korean',
    ja: 'Japanese',
    my: 'Burmese'
  };

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Create a 5-day micro-skill learning plan for: "${userGoal}". 
    The entire response must be written in ${langMap[language]}.
    Each day must have a task that takes exactly 5 minutes or less. 
    Make it actionable, psychological, and practical.`,
    config: {
      systemInstruction: "You are a world-class performance coach specializing in micro-learning. You break complex skills down into 5-minute daily 'atomic' habits. Your plans are encouraging yet rigorous.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          skillName: { type: Type.STRING },
          description: { type: Type.STRING },
          difficulty: { type: Type.STRING, enum: ['Beginner', 'Intermediate', 'Advanced'] },
          days: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                dayNumber: { type: Type.INTEGER },
                title: { type: Type.STRING },
                task: { type: Type.STRING },
                whyItWorks: { type: Type.STRING },
                toolsNeeded: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                }
              },
              required: ["dayNumber", "title", "task", "whyItWorks"]
            }
          }
        },
        required: ["skillName", "description", "difficulty", "days"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  
  return JSON.parse(text) as SkillPlan;
};
