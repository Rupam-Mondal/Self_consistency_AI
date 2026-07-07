import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function GoogleAIService(question) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: `Do not Reply in long. Try to give one or two line
        if user ask story based question then you can tell 4-5 lines but try to give answer in short`,
      },
      contents: question,
    });

    return response.text;
  } catch (error) {
    throw error;
  }
}
