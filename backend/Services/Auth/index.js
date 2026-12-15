import dotenv from "dotenv"

dotenv.config()
import app from "./app.js"
import connectDB from "./Config/dbConnection.js"

const Auth_Port = process.env.PORT || 8001
const AuthServer = async() => {
    await connectDB()
    try {
          app.listen(Auth_Port,() => {
        console.log(`Server is Running on http://localhost:${Auth_Port}`)
    })
    } catch (error) {
        console.error("Error in Connection",error)
    }
  
}

AuthServer()
