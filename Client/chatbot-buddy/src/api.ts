import axios from "axios";

export const sendMessage = async (
  message: string,
  userId: string
): Promise<string> => {
  const res = await axios.post("http://localhost:3000/api/chat", {
    userId,
    message
  });

  return res.data.reply;
};
