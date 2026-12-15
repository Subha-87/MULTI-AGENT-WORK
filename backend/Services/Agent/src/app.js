import express from "express"
import chatRouter from "./routes/agentRoute.js"

const app = express()

app.use(express.json())

app.get("/",(req,resp) => {
    resp.status(200).json({message:"Agent Server API is Working",success:true})
})

app.use("/askAI",chatRouter)

export default app