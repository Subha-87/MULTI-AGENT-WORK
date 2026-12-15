import express from "express"
import { agent } from "../controller/agentController.js"

const router = express.Router()

router.post("/chat",agent)


export default router