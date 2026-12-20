import { useState, useEffect, useRef } from "react";
import { Sparkle, Send, RefreshCw, X, CornerDownLeft } from "lucide-react";
import { localAnswer } from "../lib/localAnswer";
import "./Chatbot.css";

// Proxy that holds the AI key (see worker/README.md). No key belongs in this file.
const CHAT_API_URL = import.meta.env.VITE_CHAT_API_URL;

const askAssistant = async (history) => {
  if (!CHAT_API_URL) throw new Error("No chat service configured");
  const response = await fetch(CHAT_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages: history.slice(-8) }),
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const { reply } = await response.json();
  if (!reply) throw new Error("Empty response");
  return reply;
};

export const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hi there! 👋 I'm Mostafizur's AI Assistant. Ask me anything about his professional experience, skills, and projects! If you want to get in touch with him directly, feel free to reach out via email (fahim.dcc2017@gmail.com) or phone (+88 01631451275)."
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Flag scrolling so the closed pill turns more transparent; clears 250ms after scroll stops
  useEffect(() => {
    let timer;
    const onScroll = () => {
      setIsScrolling(true);
      clearTimeout(timer);
      timer = setTimeout(() => setIsScrolling(false), 250);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
  }, []);

  // Auto-scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      // Auto-focus input when the chat drawer opens
      // We wrap it in a brief setTimeout to allow the layout transitions to finish
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [messages, isOpen, isLoading]);

  const handleWrapperClick = () => {
    if (!isOpen) {
      setIsOpen(true);
    }
  };

  const sendMessage = async (textToSend) => {
    const userMessage = textToSend.trim();
    if (!userMessage) return;

    const updatedMessages = [...messages, { role: "user", content: userMessage }];
    setMessages(updatedMessages);
    setInputValue("");
    setIsLoading(true);

    let reply;
    try {
      reply = await askAssistant(updatedMessages);
    } catch (error) {
      console.warn("Chat service unavailable, answering locally:", error.message);
      reply = localAnswer(userMessage);
    }

    setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    setIsLoading(false);
  };

  const handleSuggestionClick = (query) => {
    sendMessage(query);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  const handleResetChat = () => {
    if (window.confirm("Clear conversation history?")) {
      setMessages([
        {
          role: "assistant",
          content: "Hi! I'm Mostafizur's AI Assistant. Ask me anything about his experience, projects, skills, or achievements!"
        }
      ]);
    }
  };

  // Helper function to render text with basic Markdown parsing (bold and lists)
  const formatMessageContent = (text) => {
    if (!text) return null;

    const lines = text.split("\n");
    const formattedElements = [];
    let inList = false;
    let listType = null; // "ul" or "ol"
    let currentListItems = [];

    const flushList = (key) => {
      if (currentListItems.length > 0) {
        if (listType === "ul") {
          formattedElements.push(
            <ul key={`list-${key}`} style={{ listStyleType: "disc", margin: "8px 0 8px 20px" }}>
              {currentListItems}
            </ul>
          );
        } else if (listType === "ol") {
          formattedElements.push(
            <ol key={`list-${key}`} style={{ listStyleType: "decimal", margin: "8px 0 8px 20px" }}>
              {currentListItems}
            </ol>
          );
        }
        currentListItems = [];
      }
      inList = false;
      listType = null;
    };

    const renderInline = (inlineText) => {
      const parts = inlineText.split(/(\*\*.*?\*\*)/g);
      return parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={index} style={{ fontWeight: "700" }}>{part.slice(2, -2)}</strong>;
        }
        return part;
      });
    };

    lines.forEach((line, index) => {
      const trimmed = line.trim();

      if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        if (inList && listType !== "ul") {
          flushList(index);
        }
        inList = true;
        listType = "ul";
        currentListItems.push(
          <li key={`li-${index}`} style={{ marginBottom: "2px" }}>
            {renderInline(trimmed.substring(2))}
          </li>
        );
      } else if (/^\d+\.\s/.test(trimmed)) {
        if (inList && listType !== "ol") {
          flushList(index);
        }
        inList = true;
        listType = "ol";
        const content = trimmed.replace(/^\d+\.\s/, "");
        currentListItems.push(
          <li key={`li-${index}`} style={{ marginBottom: "2px" }}>
            {renderInline(content)}
          </li>
        );
      } else if (trimmed === "") {
        if (inList) {
          flushList(index);
        }
        formattedElements.push(<div key={`empty-${index}`} style={{ height: "6px" }} />);
      } else {
        if (inList) {
          flushList(index);
        }
        formattedElements.push(
          <p key={`p-${index}`} style={{ marginBottom: "6px" }}>
            {renderInline(line)}
          </p>
        );
      }
    });

    if (inList) {
      flushList(lines.length);
    }

    return formattedElements;
  };

  return (
    <div 
      className={`chatbot-wrapper ${isOpen ? "open" : "closed"}${isScrolling ? " scrolling" : ""}`}
      onClick={handleWrapperClick}
    >
      {/* CLOSED PILL VIEW */}
      {!isOpen && (
        <div className="chatbot-pill-trigger">
          <Sparkle className="chatbot-pill-icon-spark" size={18} />
          <span className="chatbot-pill-text">Ask anything about me...</span>
        </div>
      )}

      {/* OPEN CHAT WINDOW VIEW */}
      {isOpen && (
        <div className="chatbot-window">
          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-title-group">
              <Sparkle size={14} className="chatbot-header-icon" />
              <span>AI Assistant</span>
            </div>
            <div className="chatbot-header-actions">
              <button 
                className="chatbot-control-btn" 
                onClick={handleResetChat} 
                title="Clear Chat History"
              >
                <RefreshCw size={14} />
              </button>
              <button 
                className="chatbot-control-btn" 
                onClick={(e) => {
                  e.stopPropagation(); // Stop click from reopening
                  setIsOpen(false);
                }} 
                title="Minimize"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {/* Messages scroll content */}
          <div className="chatbot-messages-feed">
            {messages.map((msg, index) => (
              <div key={index} className={`chatbot-msg-row ${msg.role}`}>
                {msg.role === "assistant" && (
                  <div className="chatbot-msg-avatar bot-avatar">
                    <Sparkle size={14} />
                  </div>
                )}
                <div className="chatbot-msg-bubble">
                  {formatMessageContent(msg.content)}
                </div>
              </div>
            ))}

            {messages.length === 1 && !isLoading && (
              <div className="chatbot-suggestions-container">
                <p className="chatbot-suggestions-title">Quick suggestions:</p>
                <div className="chatbot-suggestions-grid">
                  <button 
                    type="button" 
                    className="chatbot-suggestion-chip"
                    onClick={() => handleSuggestionClick("What is his tech stack?")}
                  >
                    🛠️ Tech Stack
                  </button>
                  <button 
                    type="button" 
                    className="chatbot-suggestion-chip"
                    onClick={() => handleSuggestionClick("Tell me about Alfred SMS")}
                  >
                    💬 Alfred SMS Project
                  </button>
                  <button 
                    type="button" 
                    className="chatbot-suggestion-chip"
                    onClick={() => handleSuggestionClick("What did he do at Wafi Solutions?")}
                  >
                    💼 Wafi Solutions
                  </button>
                  <button 
                    type="button" 
                    className="chatbot-suggestion-chip"
                    onClick={() => handleSuggestionClick("How can I contact him?")}
                  >
                    📞 Contact Ways
                  </button>
                </div>
              </div>
            )}
            
            {isLoading && (
              <div className="chatbot-msg-row bot">
                <div className="chatbot-msg-avatar bot-avatar">
                  <Sparkle size={14} />
                </div>
                <div className="chatbot-msg-bubble" style={{ padding: "6px 12px" }}>
                  <div className="chatbot-typing-loader">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Footer Input Area with Ash form */}
          <div className="chatbot-footer-section" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleSubmit} className="chatbot-input-form">
              <input
                ref={inputRef}
                type="text"
                className="chatbot-text-area"
                placeholder="Ask me anything..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                disabled={isLoading}
              />
              <button
                type="submit"
                className="chatbot-action-send-btn"
                disabled={!inputValue.trim() || isLoading}
                title="Send Prompt"
              >
                <Send size={14} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
