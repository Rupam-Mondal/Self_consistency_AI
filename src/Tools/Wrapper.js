import OpenAI from "openai";
import dotenv from 'dotenv';

dotenv.config();


const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function mainAnalysis(Object){
    try {
        const {OpenAIOutput , GoogleAIOutput , GroqAIOutput} = Object;
        
    } catch (error) {
        throw error
    }
}