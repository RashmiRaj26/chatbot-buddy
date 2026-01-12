import { useState } from "react";
import { sendMessage } from "../api";
import MessageBubble from "./MessageBubble";

type Props = {
  userId: string;
  userName: string;
  onClose: () => void;
};

const ChatWindow = ({ userId, userName, onClose }: Props) => {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const send = async () => {
    if (!input.trim()) return;

    setMessages((m) => [...m, { from: "user", text: input }]);
    setTyping(true);

    try {
      const reply = await sendMessage(input, userId);
      setMessages((m) => [...m, { from: "bot", text: reply }]);
    } catch (err) {
      console.error(err);
      setMessages((m) => [...m, { from: "bot", text: "Something went wrong." }]);
    }

    setTyping(false);
    setInput("");
  };

  return (
    <div className="chat-window" role="dialog" aria-label="Chat window">
      {/* Header */}
      <div className="chat-header">
        <div className="chat-header-left">
          <div className="chat-title">Chat-Buddy</div>
          <div className="chat-status">● Online</div>
        </div>
        <button className="chat-close" onClick={onClose} aria-label="Close">
          ✕
        </button>
      </div>

      {/* Messages */}
      <div className="chat-body" id="chat-body">
        {messages.map((m, i) => (
          <MessageBubble key={i} from={m.from} text={m.text} />
        ))}
        {typing && <div className="typing-indicator">Chat-Buddy is typing…</div>}
      </div>

      {/* Input */}
      <div className="chat-input">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Message as ${userName}`}
          className="chat-input-field"
          onKeyDown={(e) => e.key === "Enter" && send()}
        />
        <button onClick={send} className="chat-send-button" aria-label="Send">
          ➤
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;
