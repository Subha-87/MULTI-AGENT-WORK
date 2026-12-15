import dotenv from "dotenv"
dotenv.config()
import { ChatGroq } from "@langchain/groq"
import { ChatGoogleGenerativeAI } from "@langchain/google-genai"
import { ChatDeepSeek } from "@langchain/deepseek";

const modelGroq = new ChatGroq({
    model: "openai/gpt-oss-120b",
    temperature: 0,
    maxTokens: undefined,
    maxRetries: 2,
    apiKey:process.env.GROQ_API_KEY
    // other params...
})

const modelGemini = new ChatGoogleGenerativeAI({
    model: "gemini-3.1-flash-lite",
    temperature: 0,
    maxRetries: 2,
    apiKey:process.env.GOOGLE_API_KEY
    // other params...
})

const modelDeepSeek = new ChatDeepSeek({
    apiKey:process.env.DEEPSEEK_API_KEY,
    model:"deepseek-reasoner",
    temperature:0
})

export const getModel = async(agent) => {
    try {
        switch (agent) {
            case "chat":
                return modelDeepSeek;
            case "search":
                return modelGroq;   
            case "pdf":
                return modelGemini;   
            case "ppt":
                return modelGroq;   
            case "excel":
                return modelGroq;   
                
        
            default:
                return modelGroq;
        }
    } catch (error) {
        console.error(error)
        throw new Error("Somthing Wrong")
    }
}

