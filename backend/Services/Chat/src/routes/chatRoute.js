import express from "express"
import { createConveration,getConversations,updateConversation,saveMessage,getMessages } from "../controller/chatController.js"

const router = express.Router()


router.post("/create-conversation",createConveration)
router.get("/get-conversations",getConversations)
router.put("/update-conversations",updateConversation)
router.post("/save-message",saveMessage)
router.get("/get-messages/:conversationId",getMessages)


export default router