
import { GoogleGenAI, Type } from "@google/genai";

// Initialize GoogleGenAI using process.env.API_KEY directly
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getRuleGuardianWarning = async (food: string, phase: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User is trying to eat "${food}" during the "${phase}" phase of their NAP-MONK discipline protocol. 
      Generate a short (2-sentence max), stern but calm monk-like warning about why this breaks protocol and if they want to continue.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "This breaks NAP-MONK protocol. The path of the monk is narrow. Continue?";
  }
};

export interface NutritionData {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export const estimateNutrition = async (food: string): Promise<NutritionData> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Research and provide highly accurate nutritional data for the following meal/item: "${food}".
      Consider standard serving sizes if not specified. Be precise with fat and protein counts (e.g., if a banana, fat is near 0.3g).
      Return the data as a JSON object with exactly these keys: "calories", "protein", "carbs", "fat". 
      Values must be numbers (calories in kcal, others in grams). 
      Format: {"calories": X, "protein": Y, "carbs": Z, "fat": W}.
      Return ONLY the JSON object.`,
      config: {
        responseMimeType: "application/json",
        // Increase thinking budget for "research-like" precision if model supports it, 
        // but here we use flash for speed and reliability.
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    
    const data = JSON.parse(response.text || "{}");
    // Using parseFloat to catch decimal values from the model before rounding for the UI if needed
    return {
      calories: Math.round(Number(data.calories) || 0),
      protein: Number(data.protein) || 0,
      carbs: Number(data.carbs) || 0,
      fat: Number(data.fat) || 0
    };
  } catch (error) {
    console.error("Nutrition Estimation Error:", error);
    return { calories: 0, protein: 0, carbs: 0, fat: 0 };
  }
};

export const getEmergencyRecoveryPlan = async (failDetails: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `The user's day went off track: "${failDetails}". 
      Generate a 3-step emergency recovery plan to reset their mental state and physical discipline for the remainder of today and a strong start tomorrow. 
      Format as a list. Keep it concise and powerful.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text;
  } catch (error) {
    return "1. Immediate 5-min cold water splash. 2. Fast until next planned meal. 3. Sleep by 10 PM sharp.";
  }
};

export const getTransformationFeedback = async (metrics: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze these weekly body/mind metrics: ${JSON.stringify(metrics)}. 
      Provide a brief (50-word) 'Monk Wisdom' feedback on their transformation progress.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text;
  } catch (error) {
    return "Consistency is the foundation of change. Your discipline reflects your destiny.";
  }
};
