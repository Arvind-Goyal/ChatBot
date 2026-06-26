import {GoogleGenAI} from '@google/genai';
import "./env.js"

// console.log("API Key:", process.env.GEMINI_API_KEY);
const ai = new GoogleGenAI({
    apiKey:process.env.GEMINI_API_KEY,
});

export default ai;
