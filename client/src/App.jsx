import { useState } from "react";
import axios from "axios";

import ChatBox from "./components/ChatBox";
import PromptBox from "./components/PromptBox";

function App() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (prompt) => {
    // Add user's message immediately
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: prompt,
      },
    ]);

    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:5000/api/chat",
        { prompt }
      );
      setLoading(false);  

      // Add AI response
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: res.data.answer,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Something went wrong.",
        },
      ]);
      console.error(err);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
      }}
    >
      <ChatBox messages={messages} loading={loading} />

      <PromptBox onSend={sendMessage} />
    </div>
  );
}

export default App;