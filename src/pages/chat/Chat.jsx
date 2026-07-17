import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";

import PageHeader from "../../components/ui/PageHeader";
import ChatWindow from "../../components/chat/ChatWindow";
import ChatInput from "../../components/chat/ChatInput";

import {
  sendMessage,
  loadHistory,
} from "../../store/actions/chatActions";

function Chat() {
  const dispatch = useDispatch();
  const location = useLocation();

  const {
    messages,
    loading,
  } = useSelector(
    (state) => state.chat
  );

  const documentId =
    location.state?.document?._id;

  useEffect(() => {
    dispatch(loadHistory());
  }, [dispatch]);

  const handleSend = (message) => {
    dispatch(
      sendMessage({
        question: message,
        documentId,
      })
    );
  };

  return (
    <div className="flex flex-col h-[calc(100vh-130px)]">
      <PageHeader
        title="AI Chat"
        subtitle="Ask questions about your uploaded documents."
      />

      <div className="flex-1 overflow-y-auto rounded-2xl border bg-slate-50 p-6">
        <ChatWindow
          messages={messages}
          loading={loading}
        />
      </div>

      <div className="mt-4">
        <ChatInput
          loading={loading}
          onSend={handleSend}
        />
      </div>
    </div>
  );
}

export default Chat;