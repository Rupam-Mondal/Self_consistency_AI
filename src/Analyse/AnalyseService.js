
import { GroqAIService } from "../Tools/Groq.js";
import { GoogleAIService } from "../Tools/Gemini.js";
import { OpenAIService } from "../Tools/OpenAi.js";


export async function AnalyseService(question){
    try {
        const OpenAIOutput = await OpenAIService(question);
        const GoogleAIOutput = await GoogleAIService(question);
        const GroqAIOutput = await GroqAIService(question);
        const Object = {
            OpenAIOutput,
            GoogleAIOutput,
            GroqAIOutput
        }

        return Object;
    } catch (error) {
        console.log(error)
        throw error;
    }
}