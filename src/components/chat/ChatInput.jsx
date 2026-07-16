import { useState, useRef } from "react";
import { Send, Paperclip } from "lucide-react";

import Button from "../ui/Button";

function ChatInput({
  onSend,
  loading = false,
  placeholder = "Ask anything...",
  maxLength = 4000,
}) {
  const [message, setMessage] =
    useState("");

  const textareaRef = useRef(null);

  const handleChange = (e) => {
    const value = e.target.value;

    setMessage(value);

    textareaRef.current.style.height =
      "auto";

    textareaRef.current.style.height =
      `${textareaRef.current.scrollHeight}px`;
  };

  const handleSend = () => {
    const text = message.trim();

    if (!text || loading) return;

    onSend(text);

    setMessage("");

    textareaRef.current.style.height =
      "auto";
  };

  const handleKeyDown = (e) => {
    if (
      e.key === "Enter" &&
      !e.shiftKey
    ) {
      e.preventDefault();

      handleSend();
    }
  };

  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm">
      <textarea
        ref={textareaRef}
        rows={1}
        value={message}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        maxLength={maxLength}
        placeholder={placeholder}
        className="w-full resize-none border-0 outline-none bg-transparent text-slate-700 placeholder:text-slate-400 max-h-52 overflow-y-auto"
      />

      <div className="mt-4 flex items-center justify-between">
        <button
          type="button"
          className="rounded-lg p-2 hover:bg-slate-100 transition"
        >
          <Paperclip size={20} />
        </button>

        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-400">
            {message.length}/{maxLength}
          </span>

          <Button
            loading={loading}
            disabled={!message.trim()}
            onClick={handleSend}
            leftIcon={Send}
          >
            Send
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ChatInput;