
"use client";

import { Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import Logout from "@/app/components/Logout";

import {
  Plus,
  MessageSquare,
  Sparkles,
  LogOut,
} from "lucide-react";

import { setMessages } from "@/redux/messageSlice";
import { useEffect } from "react";
import { getConversation } from "../../../features/ConversationService.js";

import {
  setConversation,
  setSelectConversation,
} from "@/redux/conversationSlice";

// ===================================
// SIDEBAR MAIN - CHAT HISTORY
// ===================================

export const SideBarMain = () => {
  const dispatch = useDispatch();

  const { conversation = [], selectedConversation } = useSelector(
    (state) => state.conversation
  );

  useEffect(() => {
    const getConv = async () => {
      try {
        const result = await getConversation();
        dispatch(setConversation(result.data));
      } catch (error) {
        console.error("Failed to fetch conversations:", error);
      }
    };

    getConv();
  }, [dispatch]);

  return (
    <div className="historyWrapper">
      <div className="historyHeading">
        <span>YOUR WORKSPACE</span>
        <span className="historyCount">{conversation.length}</span>
      </div>

      <div className="historyList">
        {conversation.length === 0 ? (
          <div className="emptyHistory">
            <MessageSquare size={20} />
            <p>No conversations yet</p>
            <span>Start a new chat to begin.</span>
          </div>
        ) : (
          conversation.map((conv) => {
            const isActive =
              selectedConversation?._id === conv?._id;

            return (
              <button
                key={conv._id}
                type="button"
                onClick={() => dispatch(setSelectConversation(conv))}
                className={`historyItem ${
                  isActive ? "historyItemActive" : ""
                }`}
              >
                <MessageSquare
                  size={17}
                  strokeWidth={1.8}
                  className="historyIcon"
                />

                <span className="historyTitle">
                  {conv?.title || "New Chat"}
                </span>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};

// ===================================
// SIDEBAR TOP - NEW CHAT
// ===================================

export const SideBarTop = () => {
  const dispatch = useDispatch();

  const handleNewChat = () => {
    dispatch(setSelectConversation(null));
    dispatch(setMessages([]));
  };

  return (
    <div className="newChatWrapper">
      

      <Button
        className="newChatButton"
        onClick={handleNewChat}
        fullWidth
        disableElevation
      >
        <Plus size={18} />
        <span>New Chat</span>
      </Button>
    </div>
  );
};

// ===================================
// SIDEBAR BOTTOM - USER PROFILE
// ===================================

export const SideBarBottom = () => {
  const { userData } = useSelector((state) => state.user);

  return (
    <div className="profileWrapper">
      <div className="profileCard">
        <div className="profileAvatar">
          {userData?.avatar ? (
            <img
              src={userData.avatar}
              alt="Profile"
            />
          ) : (
            <span>
              {userData?.name?.charAt(0)?.toUpperCase() || "U"}
            </span>
          )}
        </div>

        <div className="profileDetails">
          <span className="profileName">
            {userData?.name || "Loading user..."}
          </span>

          <span className="profileEmail">
            {userData?.email || "AI Workspace"}
          </span>
        </div>

        <div className="logoutButton">
          <Logout />
        </div>
      </div>
    </div>
  );
};
