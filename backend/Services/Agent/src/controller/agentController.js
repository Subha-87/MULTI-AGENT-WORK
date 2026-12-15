import axios from "axios";
import { agentAIService } from "./aiService.js";
export const agent = async (req, resp) => {
  try {
    const { prompt, conversationId } = req.body;
    await axios.post(`${process.env.CHAT_SERIVE_UR}/save-message`, {
      conversationId,
      role: "user",
      content: prompt,
    });
    const result = await agentAIService(prompt, conversationId);
    return resp.status(200).json({success:true,message:result})
  } catch (error) {
    resp
      .status(500)
      .json({ message: `Error Message :${error.message}`, success: false });
  }
};
