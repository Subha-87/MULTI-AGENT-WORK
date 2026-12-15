import { Schema,model} from "mongoose"

const UserSchema = new Schema({
  firebaseUid:{
    type:String,
    unique:true
  },  
  name:{
    type:String,
    require:true
  },
  email:{
    type:String,
    require:true
  },
  avatar:String
},{
    timestamps:true
})


const UserModel = model("User",UserSchema)

export default UserModel