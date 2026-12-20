import { AIMessage, HumanMessage, SystemMessage } from "@langchain/core/messages";
import { getMemory } from "../config/memoryAI.js";
import { getModel } from "../config/modelAI.js";

export const chatAgent = async (state) => {

  console.log("Chat Agent Primary State:",state)
  const llm = getModel("chat");
  const historMsg = await getMemory(state.conversationId)
  const searchContext = state.searchResults?`Web Search Result: ${JSON.stringify(state.searchResults)} Answer the user using only the above search result.`:""
  //console.log("Message History:",historMsg)
  
  const systemPrompt = `You are an Helpful intelligent AI Assistant your task is help to resolve simple user query,
                         Now if Search Context exisit - ${searchContext} give user answer on basis of search context,do not mention internal tools,
                         else say u dont have real time information about that query`;
  const messages=[
     new SystemMessage(systemPrompt)
  ]
  historMsg.forEach( msg=> { 
    if(msg.role=="user"){
      messages.push(new HumanMessage(msg.content))
    }else{
      messages.push(new AIMessage(msg.content))
    }
   });

   messages.push(new HumanMessage(state.prompt))
   console.log("messages array:",messages)
  /*const response = await llm.invoke([
    {
      role: "system",
      content: systemPrompt,//system prompt for chat agent//
    },
    {
      role: "human",
      content: state.prompt,
    },
  ]);*/
  const response = await llm.invoke(messages)
  console.log("chat-agent:",response)

  return {
    ...state,
    aiResponse: response.content,  //Returns { aiResponse: "..." } // update ai response state//
  };
};

/* 
messages array: [
  SystemMessage {
    "content": "You are an Helpful intelligent AI Assistant",
    "additional_kwargs": {},
    "response_metadata": {}
  },
  HumanMessage {
    "content": "ok ,my name is Subhajit",
    "additional_kwargs": {},
    "response_metadata": {}
  },
  AIMessage {
    "content": "Hello Subhajit! It's nice to meet you. How can I help you today?",
    "additional_kwargs": {},
    "response_metadata": {},
    "tool_calls": [],
    "invalid_tool_calls": []
  },
  HumanMessage {
    "content": "what is your cut of knowledge?",
    "additional_kwargs": {},
    "response_metadata": {}
  },
  AIMessage {
    "content": "My knowledge cutoff is **January 2025**. Therefore, I cannot provide you with any information about events or developments that have occurred since that time. \n\nIs there anything specific you'd like to know or discuss?",
    "additional_kwargs": {},
    "response_metadata": {},
    "tool_calls": [],
    "invalid_tool_calls": []
  },
  HumanMessage {
    "content": "what is my name?",
    "additional_kwargs": {},
    "response_metadata": {}
  },
  HumanMessage {
    "content": "what is my name?",
    "additional_kwargs": {},
    "response_metadata": {}
  }
]*/

/*
chat-agent: AIMessage {
  "content": "Hello! How can I help you today?",
  "additional_kwargs": {
    "finishReason": "STOP",
    "index": 0,
    "__gemini_function_call_thought_signatures__": {}
  },
  "response_metadata": {
    "tokenUsage": {
      "promptTokens": 10,
      "completionTokens": 9,
      "totalTokens": 19
    },
    "finishReason": "STOP",
    "index": 0,
    "finish_reason": "STOP",
    "normalized_finish_reason": "stop"
  },
  "tool_calls": [],
  "invalid_tool_calls": [],
  "usage_metadata": {
    "input_tokens": 10,
    "output_tokens": 9,
    "total_tokens": 19
  }
} */