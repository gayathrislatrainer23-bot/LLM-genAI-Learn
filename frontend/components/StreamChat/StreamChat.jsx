
import { useState } from "react";
import ReactMarkdown from "react-markdown";

function StreamChat() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();

    // 1. Add user message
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
      // 2. Call streaming API
      const response = await fetch(
        "http://localhost:5000/api/chats/stream",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "text/event-stream",
          },
          body: JSON.stringify({
            message: userMessage,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to get AI response");
      }

      if (!response.body) {
        throw new Error("Streaming is not supported");
      }

      // 3. Get stream reader
      const reader = response.body.getReader();

      // 4. Convert bytes to text
      const decoder = new TextDecoder();

      // 5. Add empty AI message
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "",
        },
      ]);

      let aiResponse = "";

      // 6. Read stream
      while (true) {
        const { value, done } = await reader.read();

        if (done) {
          break;
        }

        // Convert received bytes to text
        const chunk = decoder.decode(value, {
          stream: true,
        });

        console.log("Received chunk:", chunk);

        // 7. SSE can contain multiple lines
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (!line.startsWith("data:")) {
            continue;
          }

          const data = line.replace("data:", "").trim();

          if (!data) {
            continue;
          }

          try {
            const parsed = JSON.parse(data);

            // Stream finished
            if (parsed.done) {
              continue;
            }

            // Add AI chunk
            if (parsed.content) {
              aiResponse += parsed.content;

              // Update last AI message
              setMessages((prev) => {
                const updated = [...prev];

                updated[updated.length - 1] = {
                  role: "assistant",
                  content: aiResponse,
                };

                return updated;
              });
            }
          } catch (error) {
            console.log("Invalid SSE data:", data);
          }
        }
      }
    } catch (error) {
      console.error("Chat error:", error);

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
        <p>Gemini + LangChain + React + SSE</p>
      </header>

      {/* Chat */}
      <main className="chat-container">

        {/* Welcome */}
        {messages.length === 0 && (
          <div className="welcome">
            <h2>How can I help you? 👋</h2>
            <p>
              Ask me anything and I'll try to help.
            </p>
          </div>
        )}

        {/* Messages */}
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
              {message.role === "user"
                ? "You"
                : "🤖 AI"}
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
            <div className="message-name">
              🤖 AI
            </div>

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
          disabled={loading}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
        />

        <button
          onClick={sendMessage}
          disabled={loading || !input.trim()}
        >
          {loading ? "Generating..." : "Send"}
        </button>

      </div>

    </div>
  );
}

export default StreamChat;
