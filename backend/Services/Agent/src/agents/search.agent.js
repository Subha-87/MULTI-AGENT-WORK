import { webSearchTool } from "../config/tavilyAI.js";

export const searchAgent = async (state) => {
  console.log("search agent primary state:", state);
  try {
    const response = await webSearchTool.invoke({
      query: state.prompt,
    });

    console.log("Tavily response:", response);

    // Returns all these state responses to Chat Agent//
    return {
      ...state,
      searchResults: response.results ?? [],
      images: response.images ?? [],
    };
  } catch (error) {
    console.error("Tavily search failed:", error);

    throw error;
  }
};
