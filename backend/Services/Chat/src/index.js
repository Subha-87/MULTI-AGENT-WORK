import dotenv from "dotenv";

dotenv.config();

import app from "./app.js";
import connectDB from "./config/dbConfig.js";

const PORT = process.env.CHAT_PORT || 8002;
const ChatServer = async () => {
   await connectDB()
  app.listen(PORT, () => {
    console.log(`Chat Server Started on Port - ${PORT}`);
  });
};

ChatServer();
