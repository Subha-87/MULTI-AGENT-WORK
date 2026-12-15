import {Schema,model} from "mongoose"

const conversationSchema = new Schema({
    title:{
        type:String,
        default:"New Chat"
    },
    userId:{
        type:String
    }
},{
    timestamps:true
})

const conversationModel = model("Conversation",conversationSchema)

export default conversationModel