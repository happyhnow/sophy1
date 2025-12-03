import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize the client
const ai = new GoogleGenAI({ apiKey });

export const generateDiaryReflection = async (
  gratitude: string,
  manifestation: string
): Promise<string> => {
  if (!apiKey) {
    return "找不到 API 金鑰，請檢查環境設定。";
  }

  const prompt = `
    你是一位充滿智慧、慈悲且富有靈性的導師，正在引導使用者進行「神奇日記」的練習（基於吸引力法則與感恩）。
    
    使用者寫下了：
    1. 感恩的事項："${gratitude}"
    2. 對未來的願望："${manifestation}"
    
    你的任務：
    1. 溫暖地肯定他們的感恩之心。
    2. 針對他們特定的未來願望，提供一個簡短有力且具體的視覺化技巧或肯定語，幫助他們感覺願望彷彿已經實現。
    3. 語氣要空靈、充滿鼓勵且帶有魔法感。
    4. 保持回覆簡潔（150字以內）。
    5. 請務必使用繁體中文 (Traditional Chinese) 回覆。
    6. 僅返回純文本。
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.7,
      }
    });

    return response.text || "宇宙正在聆聽，但連結似乎有些微弱。請保持信念。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "星象正在重組，請稍後再試，以聆聽宇宙的低語。";
  }
};