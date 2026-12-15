import { getModel } from "../config/modelAI.js";
import { systemPrompt } from "../prompt/llmPrompt.js";

export const routerAgent = async (state) => {
  const llm = await getModel("router");
  const response = await llm.invoke(
    ["system", systemPrompt],
    ["human", `${state.prompt}`],
  );
  console.log(response)
  return {
    ...state,
    agent:response.content.trim().toLowerCase()
  }
};
