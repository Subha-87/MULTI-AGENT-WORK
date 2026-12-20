import { graphAI } from "../graph/graph.js";
export const agentAIService = async (prompt, id) => {
  try {
    const result = await graphAI.invoke({
      prompt: prompt,
      aiResponse: "",
      agent: "",
      conversationId: id,
    });
    console.log("Graph Response:", result);
    const aiOutput = {
      answer: result.aiResponse,
      image: result.images ? result.images : [],
    };
    return aiOutput;
  } catch (error) {
    console.error(error);
    throw new Error(`AI Serice Error:${error.message}`);
  }
};

/*const result: StateType<{
 prompt: LastValue<unknown>;
 aiResponse: LastValue<unknown>;
 agent: LastValue<unknown>;
 conversationId: LastValue<unknown>;
}
Graph Response: {
  prompt: 'hi',
  aiResponse: 'Hello! How can I help you today?',
  agent: 'chat',
  conversationId: '6b19acfe6c30762620987416'
} 

*/
