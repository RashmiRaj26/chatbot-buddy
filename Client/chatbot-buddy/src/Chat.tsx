import { useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { sendMessage } from "./api";

type Message = {
  from: "user" | "bot";
  text: string;
};

const Chat = () => {
  const { user } = useUser(); // 🔑 Clerk user
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Safety check (should not happen because of <SignedIn />)
  if (!user) return null;

  const send = async () => {
    if (!input.trim()) return;

    const userInput = input;

    setMessages(prev => [...prev, { from: "user", text: userInput }]);
    setInput("");
    setLoading(true);

    try {
      const reply = await sendMessage(userInput, user.id); // ✅ correct call
      setMessages(prev => [...prev, { from: "bot", text: reply }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [
        ...prev,
        { from: "bot", text: "Something went wrong." }
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="chat-box">
      <div className="messages">
        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.from}`}>
            {m.text}
          </div>
        ))}
        {loading && <div className="msg bot">Typing...</div>}
      </div>

      <div className="input-area">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder={`Message as ${user.firstName || "User"}`}
          onKeyDown={e => e.key === "Enter" && send()}
        />
        <button onClick={send}>Send</button>
      </div>
    </div>
  );
};

export default Chat;
