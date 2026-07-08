import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const system_prompt = `
Think yourself as a judge. You will be given three response from three LLM
model you have to find similarities between. find the which answer hold the majority
you have to think on that answer and bring the best answer of that question

we are going to follow a pipeline of "Intial" , "Analyse" , "Think" and "Output"
    
    Pipeline:-
     - "Intial" when user give an input, we will have an intial thought process on what this user is trying tell
     - "Analyse" analyse the answer you got from 3 LLM
     - "Think" Now think which answer has the majority and correctness of the answer
     - "Analyse" now analyse the answer and improve it
     - "Output" this is where we can give final result

    you do not need to return this pipeline steps in answer
    you just need to return the output step result.. pipeline for your
    own thinking process. answer should be in 4-5 line max
    
`;

export async function mainAnalysis(Object) {
  try {
    const { OpenAIOutput, GoogleAIOutput, GroqAIOutput } = Object;
    const response = await client.responses.create({
      model: "gpt-4o-mini",
      instructions:system_prompt,
      input: `${OpenAIOutput} , ${GoogleAIOutput} , ${GroqAIOutput}`,
    });

    return response.output_text;
  } catch (error) {
    throw error;
  }
}
