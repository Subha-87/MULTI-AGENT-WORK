import express from "express"
import verifyFirebaseToken from "../middleware/authMiddleware.js"

import { login,loginControl,logOut } from "../controllers/authController.js"

const router = express.Router()


router.post("/Userlogin",login)
router.post("/UserLogin_two",verifyFirebaseToken,loginControl)
router.post("/Userlogout",logOut)

export default router