import React from "react";
import "../custom.css";
import { useSelector } from "react-redux";
import MessageBubble from "./MessageBubble";
import { Button } from "@mui/material";

const Main = () => {
  const { selectedConversation } = useSelector((state) => state.conversation);

  const { messages = [] } = useSelector((state) => state.message);

  const prePrompt = [
    "Build A PDF File",
    "Make Company PowerPoint",
    "Generate Excel Report",
  ];
  //console.log("selected Conversation status:",selectedConversation)
  const showWelcome = !selectedConversation && messages.length === 0;
  //console.log("Pre Check Status:",showWelcome)

  return (
    <main className="chatMain">
      <section className="chatMessages">
        {showWelcome ? (
          <div className="emptyChat">
            <h1>ADRIYAN AI 2.0</h1>

            <p>
              How can I help you today?
              <br />
              Create PDFs, Excel reports, presentations and access real-time
              information.
            </p>

            <div className="promptList">
              {prePrompt.map((prompt) => (
                <Button
                  key={prompt}
                  className="promptButton"
                  variant="outlined"
                >
                  {prompt}
                </Button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg, i) => (
            <MessageBubble
              key={msg._id || `${msg.role}-${i}`}
              role={msg.role}
              content={msg.content}
              images={msg.images || []}
            />
          ))
        )}
      </section>
    </main>
  );
};

export default Main;
