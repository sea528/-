import { GoogleGenAI, Type } from "@google/genai";
import { Quest, SkillItem } from "../types";

const getAI = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API Key not found");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

// --- Quest Life AI ---
export const generateDailyQuests = async (userInterests: string): Promise<Partial<Quest>[]> => {
  const ai = getAI();
  if (!ai) return [];

  try {
    const prompt = `Generate 3 gamified real-life daily quests in Korean (Hangul) for a user interested in: ${userInterests}. 
    Categories must be one of: physical, intellect, social, wealth, mental, creativity.
    Return JSON only.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              category: { type: Type.STRING },
              xpReward: { type: Type.INTEGER },
            },
            required: ['title', 'description', 'category', 'xpReward'],
          },
        },
      },
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as Partial<Quest>[];
  } catch (error) {
    console.error("Failed to generate quests", error);
    return [];
  }
};

export const cheerUserUp = async (questTitle: string): Promise<string> => {
  const ai = getAI();
  if (!ai) return "잘했어요!";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a very short, enthusiastic RPG-style system message in Korean congratulating the player for completing the quest: "${questTitle}". Max 1 sentence.`,
    });
    return response.text || "퀘스트 완료!";
  } catch (e) {
    return "퀘스트 완료!";
  }
};

// --- Ditto Pick AI ---
export const analyzeDecision = async (optionA: string, optionB: string): Promise<string> => {
  const ai = getAI();
  if (!ai) return "분석할 수 없습니다.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Compare briefly "${optionA}" vs "${optionB}" for a Gen Z user in Korea. Give a 1-sentence verdict in Korean on which is trendier or more practical. Start with "추천: "`,
    });
    return response.text || "";
  } catch (e) {
    return "";
  }
};

// --- Snack Skill AI ---
export const optimizeSkillListing = async (rawInput: string): Promise<Partial<SkillItem>> => {
  const ai = getAI();
  if (!ai) return {};

  try {
    const prompt = `Turn this rough input into a catchy "Snack Skill" listing (micro-gig service) in Korean: "${rawInput}".
    Create a catchy title, a persuasive short description, and suggested tags. 
    The service should take about 10 minutes to perform.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ['title', 'description', 'tags'],
        },
      },
    });
    const text = response.text;
    if (!text) return {};
    return JSON.parse(text);
  } catch (error) {
    console.error("Failed to optimize skill", error);
    return {};
  }
};