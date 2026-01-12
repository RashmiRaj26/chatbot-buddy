import { useState } from "react";
import { useUser } from "@clerk/clerk-react";
import ChatWindow from "./ChatWindow";
import "./chat.css"; // <- import the single CSS here (or import in main.tsx)

const ChatWidget = () => {
  const { user } = useUser();
  const [open, setOpen] = useState(false);

  if (!user) return null;

  return (
    <>
      {open && (
        <ChatWindow
          userId={user.id}
          userName={user.firstName || "User"}
          onClose={() => setOpen(false)}
        />
      )}

      <button
        onClick={() => setOpen(true)}
        className="chat-button"
        aria-label="Open chat"
      >
        💬
      </button>
    </>
  );
};

export default ChatWidget;
