export const whichAgent = (state) => {
  switch (
    state.agent // state is upadated by router agent
  ) {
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
};
