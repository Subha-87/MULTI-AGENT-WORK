import axios from "axios";
import { agentAIService } from "./aiService.js";
import { addMessage } from "../config/memoryAI.js";
import redis from "../../../../shared/redis/redis.js";
export const agent = async (req, resp) => {
  try {
    console.log(req.body);
    const { prompt, conversationId } = req.body;

    //await redis.del(`messages-${conversationId}`)
    // Saving User Message In Chat Services//
    await axios.post(`${process.env.CHAT_SERVICE_URL}/save-message`, {
      conversationId,
      role: "user",
      content: prompt,
      images:[]
    });
    // GET AI Response Services// {answer,image}
    const result = await agentAIService(prompt, conversationId);

    // Add user messages(prompt) in Redis//
    await addMessage(conversationId, "user", prompt);

    // Saving AI Message In Redis//
    await addMessage(conversationId, "assistant", result.answer);
    // Saving AI Message In Chat Services//
    await axios.post(`${process.env.CHAT_SERVICE_URL}/save-message`, {
      conversationId,
      role: "assistant",
      content: result.answer,
      images:result.image
    });

    return resp
      .status(200)
      .json({ success: true, message: result.answer, images: result.image });
  } catch (error) {
    resp
      .status(500)
      .json({ message: `Error Message :${error.message}`, success: false });
  }
};
