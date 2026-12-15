import dotenv from "dotenv";

dotenv.config();

import app from "./app.js";

const PORT = process.env.AGENT_PORT || 8003;
const AgentServer = async () => {
  app.listen(PORT, () => {
    console.log(`Agent Server Started on Port - ${PORT}`);
  });
};

AgentServer();
