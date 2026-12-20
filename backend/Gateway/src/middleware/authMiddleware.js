import redis from "../../../shared/redis/redis.js"

const protect = async(req,resp,next) => {
    try {
        console.log("Request is comming in middleware..")
        const sessionId = req.cookies?.session
        if(!sessionId){
            return resp.status(400).json({message:"Unauthorized",success:false})
        }
        const session = await redis.get(`session-${sessionId}`)
        //console.log("Redis Session:",session)
        if(!session) return resp.status(400).json({message:"Session Expired",success:false})
        req.user = JSON.parse(session)    
        next()
    } catch (error) {
        return resp.status(500).json({message:`Protect Error: ${error.message}`,success:false})
    }
}


export default protect