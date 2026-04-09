import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getCulturalCompatibility(travelerInterests: string[], hostInterests: string[], hostBio: string[]) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `
        Act as a cultural matching expert for the app "Voisin D’ailleurs".
        
        Traveler Interests: ${travelerInterests.join(", ")}
        Host Interests: ${hostInterests.join(", ")}
        Host Bio: ${hostBio}
        
        Calculate a compatibility score (0-100) and provide a 2-sentence explanation of why they would get along.
        Return as JSON: { "score": number, "explanation": string }
      `,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error getting compatibility score:", error);
    return { score: 75, explanation: "You both share a passion for authentic cultural exchange!" };
  }
}
