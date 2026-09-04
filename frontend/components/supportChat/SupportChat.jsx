import { useState } from "react";
import ReactMarkdown from "react-markdown";
function SupportChat() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]); // { role: "user" | "bot", text: "" }
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSend = async () => {
    if (!question.trim()) return;

    const userMessage = { role: "user", text: question };
    setMessages((prev) => [...prev, userMessage]);
    setQuestion("");
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/rag/support-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: userMessage.text }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      const botMessage = { role: "bot", text: data.answer };
      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
        
    <div style={styles.container}>
      <h2 style={styles.heading}>Support Assistant</h2>
      <div style={styles.chatBox}>
{/* <ReactMarkdown> */}
        {messages.length === 0 && (
          <p style={styles.placeholder}>Ask a question about our policies...</p>
        )}
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              ...styles.message,
              alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
              backgroundColor: msg.role === "user" ? "#DCF8C6" : "#F1F0F0",
            }}
          >
            {msg.text}
          </div>
        ))}
        {loading && <p style={styles.loading}>Thinking...</p>}
        {error && <p style={styles.error}>{error}</p>}
 {/* </ReactMarkdown> */}
      </div>
      <div style={styles.inputRow}>
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your question..."
          style={styles.input}
        />
        <button onClick={handleSend} disabled={loading} style={styles.button}>
          Send
        </button>
      </div>
    </div>
       
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "20px auto",
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "16px",
    fontFamily: "Arial, sans-serif",
  },
  heading: { textAlign: "center", marginBottom: "12px" },
  chatBox: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    minHeight: "300px",
    maxHeight: "400px",
    overflowY: "auto",
    padding: "8px",
    backgroundColor: "#fafafa",
    borderRadius: "6px",
    marginBottom: "12px",
  },
  message: {
    padding: "8px 12px",
    borderRadius: "12px",
    maxWidth: "80%",
    fontSize: "14px",
  },
  placeholder: { color: "#999", textAlign: "center", marginTop: "100px" },
  loading: { color: "#888", fontStyle: "italic" },
  error: { color: "red", fontSize: "13px" },
  inputRow: { display: "flex", gap: "8px" },
  input: {
    flex: 1,
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "8px 16px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#4CAF50",
    color: "white",
    cursor: "pointer",
  },
};

export default SupportChat;