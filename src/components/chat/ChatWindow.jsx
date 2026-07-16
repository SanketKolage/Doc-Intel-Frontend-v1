import { useEffect, useRef } from "react";

import ChatMessage from "./ChatMessage";
import Loader from "../ui/Loader";
import EmptyState from "../ui/EmptyState";

function ChatWindow({
  messages = [],
  loading = false,
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  if (messages.length === 0) {
    return (
      <EmptyState
        title="Start a conversation"
        description="Upload a document and ask your first question."
      />
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {messages.map((message, index) => (
  <ChatMessage
    key={message._id || index}
    message={message}
  />
))}

      {loading && (
        <div className="flex items-center gap-4 mb-8">
          <Loader
            size="sm"
            text="AI is thinking..."
          />
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}

export default ChatWindow;