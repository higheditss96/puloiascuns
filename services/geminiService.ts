import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generatePoem(names: string[], theme: string): Promise<string> {
  const model = 'gemini-2.5-flash';
  const namesString = names.join(', ');

  const systemInstruction = "You are a multilingual poet. Write short, original poems with warm imagery and gentle rhythm.";

  const userPrompt = `Names to weave into the poem: ${namesString}
${theme ? `Mood/Theme (optional): ${theme}` : ''}

Requirements:
- Write the poem in the most appropriate language based on the names and theme. If unsure, default to English.
- 4–8 lines.
- Include the name(s) "${namesString}" naturally in the poem.
- Evoke a cozy café atmosphere subtly when suitable (not mandatory).
- No profanity or explicit content.
- Output only the poem text, with line breaks.`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
      },
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error generating poem from Gemini API:", error);
    throw new Error("Failed to communicate with the poetry AI.");
  }
}