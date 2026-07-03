import React, { useState, useRef, useEffect } from "react";
import axios from "axios";

export default function Copilot() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [history, setHistory] = useState([]);
  const [currentChatId, setCurrentChatId] =
    useState(null);
  const [loading, setLoading] =
    useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    loadHistory();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const loadHistory = async () => {
    try {
      const res = await axios.get(
        "http://localhost:4000/api/copilot/history"
      );

      setHistory(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const askAI = async () => {
    if (!question.trim()) return;

    try {
      setLoading(true);

      const userQuestion = question;

      setQuestion("");

      const res = await axios.post(
        "http://localhost:4000/api/copilot",
        {
          question: userQuestion,
          chatId: currentChatId,
        }
      );

      if (!currentChatId) {
        setCurrentChatId(res.data.chatId);
      }

      setMessages((prev) => [
        ...prev,
        {
          question: userQuestion,
          answer: res.data.answer,
        },
      ]);

      loadHistory();
    } catch (err) {
      console.log(err);

      setMessages((prev) => [
        ...prev,
        {
          question: question,
          answer: "Error connecting to AI",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const newChat = () => {
    setQuestion("");
    setMessages([]);
    setCurrentChatId(null);
  };

  const openChat = (chat) => {
    setCurrentChatId(chat._id);
    setMessages(chat.messages || []);
  };

  const deleteChat = async (id) => {
    try {
      await axios.delete(
        `http://localhost:4000/api/copilot/${id}`
      );

      if (currentChatId === id) {
        setCurrentChatId(null);
        setMessages([]);
      }

      loadHistory();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
      }}
    >
      <div
        style={{
          width: "250px",
          background: "#f5f5f5",
          padding: "15px",
          overflowY: "auto",
        }}
      >
        <h2>History</h2>

        <button
          onClick={newChat}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
          }}
        >
          + New Chat
        </button>

        {history.map((chat) => (
          <div
            key={chat._id}
            onClick={() =>
              openChat(chat)
            }
            style={{
              background:
                currentChatId ===
                chat._id
                  ? "#dbeafe"
                  : "white",

              padding: "10px",
              marginBottom: "10px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                fontWeight: "bold",
                marginBottom: "10px",
                overflow: "hidden",
                whiteSpace: "nowrap",
                textOverflow:
                  "ellipsis",
              }}
            >
              {chat.title}
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                deleteChat(chat._id);
              }}
            >
              🗑️
            </button>
          </div>
        ))}
      </div>

      <div
        style={{
          flex: 1,
          padding: "20px",
          maxWidth: "900px",
          margin: "auto",
        }}
      >
        <h1>
          🤖 Placement Copilot
        </h1>

        <textarea
          rows="5"
          value={question}
          onChange={(e) =>
            setQuestion(
              e.target.value
            )
          }
          placeholder="Ask anything about placements..."
          onKeyDown={(e) => {
            if (
              e.key ===
                "Enter" &&
              !e.shiftKey
            ) {
              e.preventDefault();
              askAI();
            }
          }}
          style={{
            width: "100%",
            padding: "10px",
            fontSize: "16px",
          }}
        />

        <br />
        <br />

        <button
          onClick={askAI}
          disabled={loading}
        >
          {loading
            ? "Thinking..."
            : "Ask AI"}
        </button>

        <br />
        <br />

        <h2>Conversation</h2>

        {messages.map(
          (msg, index) => (
            <div
              key={index}
              style={{
                marginBottom:
                  "20px",
              }}
            >
              <div
                style={{
                  background:
                    "#007bff",
                  color: "white",
                  padding:
                    "10px",
                  borderRadius:
                    "10px",
                  marginBottom:
                    "10px",
                }}
              >
                👤{" "}
                {msg.question}
              </div>

              <div
                style={{
                  background:
                    "#f5f5f5",
                  color: "#000",
                  padding:
                    "10px",
                  borderRadius:
                    "10px",
                  whiteSpace:
                    "pre-wrap",
                }}
              >
                🤖 {msg.answer}
              </div>
            </div>
          )
        )}

        {loading && (
          <div
            style={{
              background:
                "#f5f5f5",
              padding: "15px",
              borderRadius:
                "10px",
            }}
          >
            🤖 AI is thinking...
          </div>
        )}

        <div ref={bottomRef}></div>
      </div>
    </div>
  );
}