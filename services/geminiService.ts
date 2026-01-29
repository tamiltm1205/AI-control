
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export async function getAIResponse(userPrompt: string, dashboardState: any) {
  if (!API_KEY) return "AI Assistant is offline. Please check your API configuration.";

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const model = 'gemini-3-flash-preview';
    
    const context = `
      You are the "AI Officer Assistant" for the Nilgiris Smart City Control Room.
      Current Dashboard State:
      - Total Tourists: ${dashboardState.kpis[0].value}
      - Total Vehicles: ${dashboardState.kpis[1].value}
      - Capacity Usage: ${dashboardState.kpis[2].value}
      - Risk Level: ${dashboardState.kpis[3].value}
      - Main Congestion Point: Ooty Lake Gate
      - Parking Status: Charring Cross is nearly full.
      
      Respond professionally as a government assistant. Keep it brief and data-driven.
      Offer specific tactical advice for traffic management.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: userPrompt,
      config: {
        systemInstruction: context,
        temperature: 0.7,
      },
    });

    return response.text || "I am unable to process your request at the moment.";
  } catch (error) {
    console.error("AI Service Error:", error);
    return "The AI system encountered an error while processing your request.";
  }
}
