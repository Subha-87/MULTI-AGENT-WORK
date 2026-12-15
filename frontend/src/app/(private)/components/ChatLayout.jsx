import React from "react";
import "./custom.css";

import Navbar from "./Navbar";
import Main from "./Main";
import Footer from "./Footer";

const ChatLayout = () => {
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