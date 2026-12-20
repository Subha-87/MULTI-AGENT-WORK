import dotenv from "dotenv";
dotenv.config();
import { TavilySearch } from "@langchain/tavily";

export const webSearchTool = new TavilySearch({
  maxResults: 5,
  topic: "general",
  tavilyApiKey: process.env.TAVILY_API_KEY,
  includeImages: true,
});
