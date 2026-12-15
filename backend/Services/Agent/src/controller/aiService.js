import { graphAI } from "../graph/graph.js"
export const agentAIService = async(prompt,id) => {
    try {
        const result = await graphAI.invoke({prompt,id})
        console.log("Graph Response:",result)
        const aiOutput = result.aiResponse
        return aiOutput
    } catch (error) {
        console.error(error)
        throw new Error(`AI Serice Error:${error.message}`)
    }
}

/*const result: StateType<{
 prompt: LastValue<unknown>;
 aiResponse: LastValue<unknown>;
 agent: LastValue<unknown>;
 conversationId: LastValue<unknown>;
}*/