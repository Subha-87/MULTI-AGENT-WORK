
"use client";

import React, { useState } from "react";
import "../custom.css";
import { Mic, Paperclip, Send } from "lucide-react";
import { Button } from "@mui/material";
import { sendMessage } from "@/app/features/MessageServices";
import { useDispatch, useSelector } from "react-redux";
import { addMessages } from "@/redux/messageSlice";
import { addConversation, setConvTitle, setSelectConversation } from "@/redux/conversationSlice";
import { createConversation,updateConversation } from "@/app/features/ConversationService";

const Footer = () => {
  const dispatch = useDispatch();

  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);

  const { selectedConversation } = useSelector(
    (state) => state.conversation
  );

  const handleSubmit = async () => {
    const prompt = value.trim();

    //if (!prompt || !selectedConversation || loading) return;
    let conversation = selectedConversation
    if(!conversation){
      const resp = await createConversation()
      dispatch(setSelectConversation(resp)) // set new conversation data into redux store//
      dispatch(addConversation(resp)) // for showing new chat conversation list in Left sidebar//
      conversation = resp
    }
    if(conversation.title =="New Chat"){
      await updateConversation({id:conversation._id,title:value.trim()})
      dispatch(setConvTitle({conversationId:conversation._id,title:value.slice(0,40)}))
    }

    const payload = {
      prompt,
      conversationId: conversation._id,
    };

    dispatch(addMessages({ role: "user", content: prompt }));
    setValue("");
    setLoading(true);

    try {
      const data = await sendMessage(payload);

      dispatch(
        addMessages({ role: "assistant", content: data.message, images:data.images })
      );
    } catch (error) {
      console.error("Message sending failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="chatFooter">
      <div className="chatInput">

        <div className="inputActions">
          <Button className="inputActionButton">
            <Paperclip size={19} />
          </Button>

          <Button className="inputActionButton">
            <Mic size={19} />
          </Button>
        </div>

        <input
          type="text"
          placeholder="Ask Adriyan anything..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit();
            }
          }}
        />

        <Button
          className="sendButton"
          disabled={!value.trim() || loading}
          onClick={handleSubmit}
        >
          <Send size={18} />
        </Button>

      </div>
    </footer>
  );
};

export default Footer;
