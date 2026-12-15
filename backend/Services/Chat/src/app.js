import express from "express"
import chatRouter  from "./routes/chatRoute.js"

const app = express()

app.use(express.json())

app.get("/",(req,resp) => {
    resp.status(200).json({message:"Chat Server API is Working",success:true})
})

app.use("/",chatRouter)

export default app