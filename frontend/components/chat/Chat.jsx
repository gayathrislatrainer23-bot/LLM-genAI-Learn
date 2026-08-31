
import { useState } from "react";
import ReactMarkdown from "react-markdown";


function Chat() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();

    // Add user message
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: userMessage,
      },
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/chat/stream",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: userMessage,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to get AI response");
      }

      const data = await response.json();

      // Add AI response
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.message,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, something went wrong.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">

      {/* Header */}
      <header className="header">
        <h1>🤖 AI Chat</h1>
        <p>Gemini + React + Node.js</p>
      </header>

      {/* Chat messages */}
      <main className="chat-container">

        {messages.length === 0 && (
          <div className="welcome">
            <h2>How can I help you? 👋</h2>
            <p>
              Ask me anything and I'll try to help.
            </p>
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`message ${
              message.role === "user"
                ? "user-message"
                : "ai-message"
            }`}
          >
            <div className="message-name">
              {message.role === "user" ? "You" : "🤖 AI"}
            </div>

            <div className="message-content">
              {message.role === "assistant" ? (
                <ReactMarkdown>
                  {message.content}
                </ReactMarkdown>
              ) : (
                message.content
              )}
            </div>
          </div>
        ))}

        {/* Loading */}
        {loading && (
          <div className="message ai-message">
            <div className="message-name">🤖 AI</div>
            <div className="loading">
              Thinking...
            </div>
          </div>
        )}

      </main>

      {/* Input */}
      <div className="input-container">

        <input
          type="text"
          value={input}
          placeholder="Ask something..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
        />

        <button
          onClick={sendMessage}
          disabled={loading}
        >
          {loading ? "..." : "Send"}
        </button>

      </div>

    </div>
  );
}

export default Chat;
