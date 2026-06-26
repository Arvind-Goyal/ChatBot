import { generateResponse } from "../services/geminiService.js";

export const chat = async(req,res)=>{

    try {
        const {prompt} = req.body;

        if(!prompt){
            res.status(400).json({
                success:false,
                message:"Promt is required",
            });
        }
        const answer = await generateResponse(prompt);
        res.json({
            success:true,
            answer,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
}