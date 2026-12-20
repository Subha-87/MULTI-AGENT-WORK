import { StateGraph, START, END } from "@langchain/langgraph";
import { agentState } from "./state.js";
import { routerAgent } from "./router.js";
import { chatAgent } from "../agents/chat.agent.js";
import { searchAgent } from "../agents/search.agent.js";
import { pdfAgent } from "../agents/pdf.agent.js";
import { pptAgent } from "../agents/ppt.agent.js";
import { excelAgent } from "../agents/excel.agent.js";
import { whichAgent } from "./conditionalNode.js";

// Create Workflow
const workflow = new StateGraph(agentState);

// Add Nodes to Workflow//
workflow.addNode("router", routerAgent);
workflow.addNode("chat", chatAgent);
workflow.addNode("search", searchAgent);
workflow.addNode("pdf", pdfAgent);
workflow.addNode("ppt", pptAgent);
workflow.addNode("excel", excelAgent);

//Connect node from Start->Router(for slection) //
workflow.addEdge(START, "router");

// Routes to Node based on Condition // Conditional routing
workflow.addConditionalEdges("router", whichAgent, {
  chat: "chat",
  search: "search",
  pdf: "pdf",
  ppt: "ppt",
  excel: "excel",
});
// Normal edges//
workflow.addEdge("search", "chat");
workflow.addEdge("chat", END);
workflow.addEdge("pdf", END);
workflow.addEdge("ppt", END);
workflow.addEdge("excel", END);

// Compile The Entire Graph //

export const graphAI = workflow.compile();
