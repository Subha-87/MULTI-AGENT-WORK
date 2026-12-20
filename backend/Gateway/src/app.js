import dotenv from "dotenv"

dotenv.config()
import express from "express"
import proxy from "express-http-proxy"
import cors from "cors"
import cookieParser from "cookie-parser"
import userRouter from "./routes/userRoute.js"
import { proxyWithHeader } from "./utils/proxyHeader.js"
import protect from "./middleware/authMiddleware.js"
import morgan from "morgan"


const app = express()

app.use(express.json())
app.use(cors({
    origin:process.env.FRONTEND_URL,
    credentials:true
}))

app.use(morgan("dev"))
app.use(cookieParser())

/*app.use((req, res, next) => {
  console.log("Gateway Cookie Header:", req.headers.cookie);
  next();
});*/

app.get("/api",(req,resp) => {
    resp.status(200).json({success:true,message:"Gateway Server Connection Ok"})
})
app.use("/api/validUser",protect,userRouter) // get valid user//


app.use("/api/auth",proxy(process.env.AUTH_PROXY_URL))
app.use("/api/chat",protect,proxyWithHeader(process.env.CHAT_PROXY_URL))
app.use("/api/agent",protect,proxy(process.env.AGENT_PROXY_URL))


export default app