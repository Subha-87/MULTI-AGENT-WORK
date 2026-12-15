import messageModel from "../models/messageModel.js";
import conversationModel from "../models/conversationModel.js";

export const createConveration = async (req, resp) => {
  try {
    console.log("request coming..");
    const userId = req.headers["x-user-id"];
    console.log("user id is:", userId);
    const conversation = await conversationModel.create({
      userId: userId,
    });

    return resp.status(200).json({
      success: true,
      message: "Create Conversation",
      data: conversation,  // create one coveration object
    });
  } catch (error) {
    return resp.status(500).json({
      success: false,
      message: `create conversation error:-${error.message}`,
    });
  }
};

export const getConversations = async (req, resp) => {
  try {
    const userId = req.headers["x-user-id"];
    console.log("user id is:", userId);
    const conversation = await conversationModel
      .find({
        userId: userId,
      })
      .sort({ updatedAt: -1 });
    console.log(conversation);

    return resp.status(200).json({
      success: true,
      message: "Conversations fetched successfully",
      data: conversation, //return converation array []
    });
  } catch (error) {
    return resp.status(500).json({
      success: false,
      message: `getconversation error:-${error.message}`,
    });
  }
};

export const updateConversation = async (req, resp) => {
  try {
    const { id, title } = req.body;
    await conversationModel.findByIdAndUpdate(id, {
      title,
    });
    return resp
      .status(200)
      .json({ success: true, message: "conversation updated" });
  } catch (error) {
    return resp.status(500).json({
      success: false,
      message: `update error:-${error.message}`,
    });
  }
};

export const saveMessage = async (req, resp) => {
  try {
    const { conversationId, role, content } = req.body;
    const payloadMsg = {
      conversationId,
      role,
      content,
    };
    const result = await messageModel.create(payloadMsg);
    return resp.status(200).json({
      success: true,
      message: "Message Saves Successfully",
      data: result,
    });
  } catch (error) {
    return resp.status(500).json({
      success: false,
      message: `saving error:-${error.message}`,
    });
  }
};

export const getMessages = async (req, resp) => {
  try {
    const { conversationId } = req.params;
    const userId = req.headers["x-user-id"];

    const result = await messageModel
      .find({ conversationId: conversationId})
      .sort({ updatedAt: -1 });
    return resp.status(200).json({
      success: true,
      message: "Message Fetched Successful",
      data: result,
    });
  } catch (error) {
    return resp.status(500).json({
      success: false,
      message: `Fetching error:-${error.message}`,
    });
  }
};
