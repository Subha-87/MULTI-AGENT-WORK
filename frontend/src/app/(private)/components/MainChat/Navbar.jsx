
import React from "react";
import { MessageSquare } from "lucide-react";
import "../custom.css";
import { useSelector } from "react-redux";

const Navbar = () => {
  const { selectedConversation } = useSelector(
    (state) => state.conversation
  );

  const { messages = [] } = useSelector(
    (state) => state.message
  );

  return (
    <nav className="chatNavbar">
      <div className="navbarTitle">
        <MessageSquare size={19} className="navbarIcon" />

        <span>
          {selectedConversation?.title || "New Conversation"}
        </span>
      </div>

      <div className="navbarCount">
        {messages.length} Messages
      </div>
    </nav>
  );
};

export default Navbar;
