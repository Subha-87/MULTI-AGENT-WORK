
"use client";

import { useEffect } from "react";
import { getConversation } from "../../features/ConversationService.js";
import { useDispatch, useSelector } from "react-redux";
import {
  setConversation,
  setSelectConversation,
} from "@/redux/conversationSlice";
import { MessageSquare } from "lucide-react";
import styles from "../SideBarCon.module.css";

const SideBarCon = () => {
  const dispatch = useDispatch();

  const { conversations = [], selectedConversation } = useSelector(
    (state) => state.conversation
  );

  useEffect(() => {
    const getConv = async () => {
      try {
        const result = await getConversation();
        //console.log("component mount:",result)
        dispatch(setConversation(result.data));
      } catch (error) {
        console.error("Failed to fetch conversations:", error);
      }
    };

    getConv();
  }, [dispatch]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.heading}>
        {conversations.length === 0 ? "No Recent Conversation" : "Recents"}
      </div>

      <div className={styles.conversationList}>
        {conversations.map((conv) => {
          const isActive =
            selectedConversation?._id === conv?._id;

          return (
            <div
              key={conv._id}
              onClick={() => dispatch(setSelectConversation(conv))}
              className={`${styles.conversationItem} ${
                isActive ? styles.active : ""
              }`}
            >
              <MessageSquare
                size={17}
                strokeWidth={1.8}
                className={styles.messageIcon}
              />

              <span className={styles.conversationTitle}>
                {conv?.title || "New Chat"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SideBarCon;
