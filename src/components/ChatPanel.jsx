import { useEffect, useRef, useState } from "react";
import { Bot, Send, User } from "lucide-react";
import { askQuestion, getErrorMessage } from "../services/api";

const SUGGESTIONS = [
  "Give me a quick summary of this dataset",
  "Are there any missing values or duplicates?",
  "Which columns are most strongly correlated?",
  "What qualifies as a high-value customer?",
];

function ChatPanel({ datasetId }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const endRef = useRef(null);

  // Start a fresh conversation when a different dataset is opened.
  useEffect(() => {
    setMessages([]);
    setError("");
  }, [datasetId]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const question = text.trim();

    if (!question || loading) {
      return;
    }

    const history = messages;

    setMessages([...history, { role: "user", content: question }]);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const data = await askQuestion(datasetId, question, history);

      setMessages((current) => [
        ...current,
        { role: "assistant", content: data.answer },
      ]);
    } catch (err) {
      console.error(err);
      setError(getErrorMessage(err, "The analyst could not answer. Try again."));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(input);
  };

  return (
    <section id="chat" className="panel chat-panel">
      <h2>Ask the AI Analyst</h2>

      <div className="chat-messages">
        {messages.length === 0 && (
          <div className="chat-suggestions">
            <p>Ask anything about your data, for example:</p>
            {SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => sendMessage(suggestion)}
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}

        {messages.map((message, index) => (
          <div key={index} className={`chat-message ${message.role}`}>
            <span className="chat-avatar">
              {message.role === "user" ? <User size={16} /> : <Bot size={16} />}
            </span>
            <p>{message.content}</p>
          </div>
        ))}

        {loading && (
          <div className="chat-message assistant">
            <span className="chat-avatar">
              <Bot size={16} />
            </span>
            <p className="chat-thinking">Analyzing...</p>
          </div>
        )}

        <div ref={endRef} />
      </div>

      {error && <p className="chat-error">{error}</p>}

      <form className="chat-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="e.g. Which region has the highest revenue?"
          disabled={loading}
        />
        <button type="submit" disabled={loading || !input.trim()}>
          <Send size={16} />
          Send
        </button>
      </form>
    </section>
  );
}

export default ChatPanel;
