const MessageBubble = ({
  from,
  text,
}: {
  from: "user" | "bot";
  text: string;
}) => {
  return (
    <div className={`message-bubble ${from === "user" ? "user" : "bot"}`}>
      {text}
    </div>
  );
};

export default MessageBubble;
