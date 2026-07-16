import { useState } from "react";

import {
  Bot,
  User,
  Copy,
  Check,
  Clock,
  Cpu,
} from "lucide-react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function ChatMessage({ message }) {
  const [copied, setCopied] =
    useState(false);

  const isUser =
    message.role === "user";

  const copyMessage = async () => {
    await navigator.clipboard.writeText(
      message.content
    );

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div
      className={`flex gap-4 mb-8 ${
        isUser
          ? "justify-end"
          : "justify-start"
      }`}
    >
      {!isUser && (
        <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white shrink-0">
          <Bot size={20} />
        </div>
      )}

      <div
        className={`max-w-4xl rounded-2xl px-5 py-4 shadow-sm ${
          isUser
            ? "bg-blue-600 text-white"
            : "bg-white border"
        }`}
      >
        <div
          className={`prose max-w-none ${
            isUser
              ? "prose-invert"
              : ""
          }`}
        >
          <ReactMarkdown
            remarkPlugins={[
              remarkGfm,
            ]}
          >
            {message.content}
          </ReactMarkdown>
        </div>

        {!isUser && (
          <>
            {/* Metadata */}

            <div className="flex flex-wrap gap-4 mt-5 text-xs text-slate-500">

              {message.model && (
                <div className="flex items-center gap-1">
                  <Cpu size={14} />
                  {message.model}
                </div>
              )}

              {message.latency > 0 && (
                <div className="flex items-center gap-1">
                  <Clock size={14} />
                  {message.latency} ms
                </div>
              )}

              {message.tokensUsed > 0 && (
                <div>
                  Tokens :
                  {" "}
                  {message.tokensUsed}
                </div>
              )}

            </div>

            {/* Sources */}

            {message.sources?.length >
              0 && (
              <div className="mt-5">
                <h4 className="font-semibold mb-2">
                  Sources
                </h4>

                <ul className="list-disc ml-5 text-sm text-slate-600">
                  {message.sources.map(
                    (
                      source,
                      index
                    ) => (
                      <li
                        key={
                          index
                        }
                      >
                        {
                          source
                        }
                      </li>
                    )
                  )}
                </ul>
              </div>
            )}

            {/* Copy */}

            <div className="mt-5 flex justify-end">
              <button
                onClick={
                  copyMessage
                }
                className="rounded-lg p-2 hover:bg-slate-100 transition"
              >
                {copied ? (
                  <Check
                    size={18}
                  />
                ) : (
                  <Copy
                    size={18}
                  />
                )}
              </button>
            </div>
          </>
        )}
      </div>

      {isUser && (
        <div className="h-10 w-10 rounded-full bg-slate-900 flex items-center justify-center text-white shrink-0">
          <User size={20} />
        </div>
      )}
    </div>
  );
}

export default ChatMessage;