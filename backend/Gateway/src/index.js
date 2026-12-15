import dotenv from "dotenv"

dotenv.config()
import app from "./app.js"

const Gateway_Port = process.env.GATEWAY_PORT || 8000
const GatewayServer = () => {
    try {
        app.listen(Gateway_Port,() => {
        console.log(`Server is Running on http://localhost:${Gateway_Port}`)
    })
    } catch (error) {
        console.error("Error in Connection")
    }
  
}

GatewayServer()


