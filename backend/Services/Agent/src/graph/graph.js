import { StateGraph } from "@langchain/langgraph";
import { agentState } from "./state.js";
import { routerAgent } from "./router.js";
import { chatAgent } from "../agents/chat.agent.js";
import { searchAgent } from "../agents/search.agent.js";
import { pdfAgent } from "../agents/pdf.agent.js";
import { pptAgent } from "../agents/ppt.agent.js";
import { excelAgent } from "../agents/excel.agent.js";

// Create Workflow
const workflow = new StateGraph(agentState);

// Add Nodes to Workflow//
workflow.addNode("router", routerAgent);
workflow.addNode("chat", chatAgent);
workflow.addNode("search", searchAgent);
workflow.addNode("pdf", pdfAgent);
workflow.addNode("ppt", pptAgent);
workflow.addNode("excel", excelAgent);

//Connect node from Start //
workflow.addEdge("__start__", "router");

// Routes to Node based on Condition //
workflow.addConditionalEdges(
  "router",
  (state) => {
    switch (state.agent) {
      case "chat":
        return "chat"; // selecting node by name //
      case "search":
        return "search"; // selecting node by name //
      case "pdf":
        return "pdf";
      case "ppt":
        return "ppt";
      case "excel":
        return "excel";

      default:
        return "chat";
    }
  },
  {
    chat: "chat",
    search: "search",
    pdf: "pdf",
    ppt: "ppt",
    excel: "excel",
  },
);

// End The Nodes //
workflow.addEdge("search","chat")
workflow.addEdge("chat","__end__")
workflow.addEdge("pdf","__end__")
workflow.addEdge("ppt","__end__")
workflow.addEdge("excel","__end__")

// Compile The Entire Graph //

export const graphAI = workflow.compile()
