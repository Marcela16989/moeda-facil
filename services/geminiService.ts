
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export async function getMarketInsight(currencyPair: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-latest',
      contents: `Provide a brief, simplified market insight for the currency pair ${currencyPair}. 
      Explain potential reasons for its recent movement and what a traveler or small investor should keep in mind. 
      Keep it professional, helpful, and in Portuguese. Max 3 short paragraphs.`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    console.error('Gemini error:', error);
    return "Desculpe, não foi possível carregar os insights de mercado no momento.";
  }
}
