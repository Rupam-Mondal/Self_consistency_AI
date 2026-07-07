import { AnalyseService } from "./AnalyseService.js";

export async function AnalyseController(req , res){
    try {
        const question = req?.body?.question;
        const result = await AnalyseService(question);

        return res.json({
            success: true,
            message:"Question is answered successfully",
            data: result
        })
    } catch (error) {
        return res.json({
            success:true,
            message:`Analyse failed:- ${error.message}`
        })
    }
}