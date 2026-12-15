import { getModel } from "../config/modelAI.js";

export const chatAgent = async (state) => {
  const llm = getModel("chat");
  const systemPrompt = "You are an Helpful intelligent AI Assistant";
  const response = await llm.invoke([
    {
      role: "system",
      content: systemPrompt,
    },
    {
      role: "human",
      content: state.prompt,
    },
  ]);

  return {
    ...state,
    aiResponse: response.content,
  };
};
