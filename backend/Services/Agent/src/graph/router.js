import { getModel } from "../config/modelAI.js";
import { systemPrompt } from "../prompt/llmPrompt.js";

export const routerAgent = async (state) => {
  const llm = getModel("router");
  console.log("LLM instance:", llm.constructor.name);
  console.log("Invoke function:", typeof llm.invoke);

  const response = await llm.invoke([
    ["system", systemPrompt],
    ["human", `${state.prompt}`], //prompt:"user input"
  ]);
  console.log("Router Agent Response:", response);
  const agentName = String(response.content).trim().toLowerCase();//get selected agent from agent(ai) response content
  return {
    ...state,
    agent: agentName,     //Returns { agent: "chat" } // state updated by router agent(ai)
  };
};

/*
Router Agent Response: AIMessage {
  "content": "chat", // <-- here router select agent name by response //
  "additional_kwargs": {
    "finishReason": "STOP",
    "index": 0,
    "__gemini_function_call_thought_signatures__": {}
  },
  "response_metadata": {
    "tokenUsage": {
      "promptTokens": 129,
      "completionTokens": 1,
      "totalTokens": 130
    },
    "finishReason": "STOP",
    "index": 0,
    "finish_reason": "STOP",
    "normalized_finish_reason": "stop"
  },
  "tool_calls": [],
  "invalid_tool_calls": [],
  "usage_metadata": {
    "input_tokens": 129,
    "output_tokens": 1,
    "total_tokens": 130
  }
}
*/