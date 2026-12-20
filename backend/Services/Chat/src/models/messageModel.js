import {Schema,model} from "mongoose"

const mesagesSchema = new Schema({
    conversationId:{
        type:Schema.Types.ObjectId,
        ref:"Conversation"   /// model name//
    },
    role:{
        type:String,
        enum:["user","assistant"]
    },
    content:String,
    images:[String] // arrays of string//
},{
    timestamps:true
})

const messageModel = model("Message",mesagesSchema)


export default messageModel