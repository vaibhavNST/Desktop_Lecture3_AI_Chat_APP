import { useEffect, useRef } from "react";
import ChatBubble from "./ChatBubble";

export default function ConversationArea({ messages }) {
  const bottomRef = useRef(null);

  // Auto-scroll to the latest message whenever messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="conversation-area">
      {messages.length === 0 && (
        <div className="empty-state">
          <p>Start a conversation</p>
        </div>
      )}

      {messages.map((message, i) => (
        <ChatBubble key={i} text={message.content} role={message.role} />
      ))}

      {/* Invisible anchor — scroll target */}
      <div ref={bottomRef} />
    </div>
  );
}