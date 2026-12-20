"use client";
import React, { useEffect } from "react";
import "./custom.css";

import Navbar from "./MainChat/Navbar";
import Main from "./MainChat/MainMessageList";
import Footer from "./MainChat/Footer";
import { getMessages } from "@/app/features/ConversationService";
import { useDispatch, useSelector } from "react-redux";
import { setMessages } from "@/redux/messageSlice";

const ChatLayout = () => {
  const dispatch = useDispatch();
  const { conversation = [], selectedConversation } = useSelector(
    (state) => state.conversation,
  );

  useEffect(() => {
    const getMessageDetails = async () => {
      if (selectedConversation) {
        if (selectedConversation.title == "New Chat") return;
        const data = await getMessages(selectedConversation?._id);
        dispatch(setMessages(data));
      }
    };
    getMessageDetails();
  }, [selectedConversation?._id]);
  return (
    <div className="chatLayout">
      {/* Section 1 */}
      <Navbar />

      {/* Section 2 */}
      <Main />

      {/* Section 3 */}
      <Footer />
    </div>
  );
};

export default ChatLayout;
