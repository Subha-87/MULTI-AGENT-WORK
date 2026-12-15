import express from  "express"

import {getCurrentUser} from "../controller/userController.js"
import protect from "../middleware/authMiddleware.js"

const router = express.Router()


router.get("/",protect,getCurrentUser)


export default router