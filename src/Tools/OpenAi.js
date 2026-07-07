import OpenAI from "openai";
import dotenv from 'dotenv';

dotenv.config();


const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function OpenAIService(question) {
  try {
    const response = await client.responses.create({
      model: "gpt-4o-mini",
      instructions: `Do not Reply in long. Try to give one or two line
      if user ask story based question then you can tell 4-5 lines but try to give answer in short`,
      input: question
    });

    return response.output_text;
  } catch (error) {
    throw error;
  }
}
