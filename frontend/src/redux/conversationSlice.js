import { createSlice } from "@reduxjs/toolkit";

// data packet container//
const conversationSlice = createSlice({
  // "conversation slice has now two state component"
  name: "conversation", // reducer name
  initialState: {
    conversation: [], // state name //
    selectedConversation: null,
    convTitle: "",
  },
  reducers: {
    setConversation: (state, action) => {
      //console.log("reducer:",action.payload)
      state.conversation = Array.isArray(action.payload) ? action.payload : [];
    },
    addConversation: (state, action) => {
      state.conversation.unshift(action.payload);
    },
    setSelectConversation: (state, action) => {
      state.selectedConversation = action.payload;
    },
    setConvTitle: (state, action) => {
      const { title, conversationId } = action.payload;
      state.conversation = state.conversation.map((conv) =>
        conv._id == conversationId ? { ...conv, title } : { conv },
      );
      if(state.selectedConversation?._id ==conversationId){
           state.selectedConversation={...state.selectedConversation,title}
      }
    },
  },
});

export const {
  setConversation,
  addConversation,
  setSelectConversation,
  setConvTitle,
} = conversationSlice.actions;
export default conversationSlice.reducer;
