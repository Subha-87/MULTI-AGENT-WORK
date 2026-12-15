import React from "react";
import "./custom.css";

const Main = () => {
  return (
    <main className="chatMain">

      {/* Conversation Topbar */}
      <header className="chatTopbar">
        <h3>Current Conversation Title</h3>
      </header>

      {/* Chat Messages */}
      <section className="chatMessages">
        {/* User and AI messages will appear here */}
      </section>

    </main>
  );
};

export default Main;
