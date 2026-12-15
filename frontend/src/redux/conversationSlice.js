import { createSlice } from "@reduxjs/toolkit";

const conversationSlice = createSlice({
  name: "conversation",  // reducer name
  initialState: {
    conversations: [], // state name //
    selectedConversation: null,
  },
  reducers: {
    setConversation: (state, action) => {
      //console.log("reducer:",action.payload)
      state.conversations = Array.isArray(action.payload) ? action.payload : [];
    },
    addConversation: (state, action) => {
      state.conversations.unshift(action.payload);
    },
    setSelectConversation: (state, action) => {
      state.selectedConversation = action.payload;
    },
  },
});

export const { setConversation, addConversation,setSelectConversation } = conversationSlice.actions;
export default conversationSlice.reducer;
