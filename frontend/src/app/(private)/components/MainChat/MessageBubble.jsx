"use client";

import React, { useState } from "react";
import Markdown from "react-markdown";

const SmartMedia = ({ url, index }) => {
  const [isImage, setIsImage] = useState(true);

  if (!isImage) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="messageLinkCard"
      >
        <div className="linkIcon">↗</div>
        <div className="linkDetails">
          <span className="linkTitle">Open external link</span>
          <span className="linkUrl">{url}</span>
        </div>
        <span className="linkArrow">↗</span>
      </a>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="messageImageItem"
    >
      <img
        src={url}
        alt={`AI result ${index + 1}`}
        loading="lazy"
        onError={() => setIsImage(false)}
      />
      <div className="imageOverlay">
        <span>View image ↗</span>
      </div>
    </a>
  );
};

const MessageBubble = ({ role, content, images = [] }) => {
  const isUser = role === "user";

  return (
    <div className={`messageRow ${isUser ? "userMessage" : "aiMessage"}`}>
      <div className={`messageBubble ${isUser ? "userBubble" : "aiBubble"}`}>
        {content && (
          <div className="messageContent">
            <Markdown>{content}</Markdown>
          </div>
        )}

        {!isUser && Array.isArray(images) && images.length > 0 && (
          <div className="messageMediaGallery">
            {images.map((item, index) => {
              const url = typeof item === "string" ? item : item?.url;

              if (!url) return null;

              return (
                <SmartMedia
                  key={`${url}-${index}`}
                  url={url}
                  index={index}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;