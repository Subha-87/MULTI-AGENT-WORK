import React from "react";
import "./custom.css";

const Footer = () => {
  return (
    <footer className="chatFooter">

      <div className="chatInput">
        <input
          type="text"
          placeholder="Ask Jarvis anything..."
        />

        <button>
          Send ↑
        </button>
      </div>

    </footer>
  );
};

export default Footer;