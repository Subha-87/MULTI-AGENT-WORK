import { createSlice } from "@reduxjs/toolkit";

const messagesSlice = createSlice({
  // "message slice has now only two state component//"  
  name: "message",
  initialState: {
    messages: [],
    
  },
  reducers: {
    setMessages: (state, action) => {
      state.messages = action.payload;
    },

    addMessages:(state,action) => {
      state.messages.push(action.payload)
    }
  },
});

export const { setMessages,addMessages} = messagesSlice.actions;

export default messagesSlice.reducer;
