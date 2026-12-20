import {configureStore} from "@reduxjs/toolkit"
import userReducer from "./userSlice"   // get reducer from userSlice
import conversationReducer from "./conversationSlice"
import messageReducer from "./messageSlice"

// configure store//
export const store = configureStore({
    reducer:{
         user:userReducer,     // consider slice as a data container
         conversation:conversationReducer ,// consider slice as a data  container
         message:messageReducer
    }
})