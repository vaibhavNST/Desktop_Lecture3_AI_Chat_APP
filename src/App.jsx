import { useState } from "react";

import AppTitle from "./Components/AppTitle";
import InputBox from "./Components/InputBox";
import SendButton from "./Components/SendButton";
import ConversationArea from "./Components/ConversationArea";
import LoadingBox from "./Components/LoadingBox";
import ErrorBox from "./Components/ErrorBox";

import { main } from "./client/groq";

import "./App.css";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function sendMessage() {
    const content = input.trim();
    if (!content || loading) return;

    const updatedMessages = [
      ...messages,
      { role: "user", content },
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const response = await main(updatedMessages);

      if (!response) {
        setError("No response received from the AI. Please try again.");
        return;
      }

      setMessages([
        ...updatedMessages,
        { role: "assistant", content: response },
      ]);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-wrapper">
      <div className="container">
        <AppTitle />

        <ConversationArea messages={messages} loading={loading} />

        {error && <ErrorBox message={error} onDismiss={() => setError(null)} />}

        <div className="input-bar">
          <InputBox
            input={input}
            setInput={setInput}
            disabled={loading}
            enterAction={sendMessage}
          />
          <SendButton disabled={loading} clickAction={sendMessage} />
        </div>

        {loading && <LoadingBox />}
      </div>
    </div>
  );
}

export default App;