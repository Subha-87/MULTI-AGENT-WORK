import dotenv from "dotenv"

dotenv.config()
import express from "express"
import cookieParser from "cookie-parser"

import logUser from "./routes/authRouteUser.js"



const app = express()

app.use(express.json())
app.use(cookieParser()) // ** essential to get cookie by req.cookies.cookies_name

app.get("/",(req,resp) => {
    resp.status(200).json({success:true,message:"Auth Server Connection Ok"})
})

// Register routes AFTER cookie-parser
app.use("/User",logUser) // login & logout user route //

export default app