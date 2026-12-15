"use client";
import Logout from "@/app/components/Logout";
import SideBarCon from "./SideBarCon";
import { Button } from "@mui/material";
import { createConversation } from "@/app/features/ConversationService";
import { useSelector } from "react-redux";
import { addConversation } from "@/redux/conversationSlice";
import { useDispatch } from "react-redux";

const Sidebar = () => {
 
  const dispatch = useDispatch()
  const handleCreateConversation = async () => {
    const data = await createConversation();
    console.log(data);
    //addConversation() inserts one new conversation object into the existing array.
    dispatch(addConversation(data)); // Create one conversation
  };

  const { userData } = useSelector((state) => state.user); //work on this 
  console.log(userData);
  return (
    <>
      {/* 20% - New Chat */}
      <div className="border-b border-gray-700 p-4">
        <Button
          variant="contained"
          color="secondary"
          onClick={handleCreateConversation}
        >
          New Chat
        </Button>
      </div>

      {/* 50% - Chat History */}
      <div
        className="min-h-0 overflow-y-auto p-4"
        style={{ border: "2px solid blue" }}
      >
        <SideBarCon />
      </div>

      {/* 30% - Logout */}
      <div className="p-4">
        {userData?.userId?(<div>{userData.name}</div>):("No Name")}<Logout />
      </div>
    </>
  );
};

export default Sidebar;
