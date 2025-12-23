
import { GoogleGenAI, Type } from "@google/genai";

export async function generateMelody(mood: string): Promise<string[]> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a short piano melody sequence (5-10 notes) for a "${mood}" mood using only these notes: C3, Db3, D3, Eb3, E3, F3, Gb3, G3, Ab3, A3, Bb3, B3, C4, Db4, D4, Eb4, E4, F4, Gb4, G4, Ab4, A4, Bb4, B4.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          melody: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "An array of note names string"
          }
        },
        required: ["melody"]
      }
    }
  });

  try {
    const data = JSON.parse(response.text);
    return data.melody;
  } catch (e) {
    return ["C3", "E3", "G3", "C4"];
  }
}
