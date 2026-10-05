import { useState, useEffect, useRef } from "react";
import { Sparkle, Send, RefreshCw, X, CornerDownLeft } from "lucide-react";
import { CHATBOT_SYSTEM_PROMPT } from "../lib/userProfile";
import "./Chatbot.css";

// Fallback order: when one model is rate-limited/busy/removed, the next is tried.
// Chat models available on Groq as of 2026-10 (check: GET https://api.groq.com/openai/v1/models).
const GROQ_MODELS = [
  "openai/gpt-oss-120b",
  "qwen/qwen3.8-27b",
  "openai/gpt-oss-20b",
  "allam-2-7b",
];

// Optional extra keys (comma-separated) so a second account takes over when the first runs out.
const EXTRA_KEYS = (import.meta.env.VITE_GROQ_API_KEYS || "").split(",").map((k) => k.trim());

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
  const [showConfig, setShowConfig] = useState(false);
  const [tempKey, setTempKey] = useState("");

  // API key state: check environment variables first, then localStorage
  const [apiKey, setApiKey] = useState(() => {
    return import.meta.env.VITE_GROQ_API_KEY || localStorage.getItem("groq_api_key") || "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";
  });

  const [isScrolling, setIsScrolling] = useState(false);
  const lastWorkingRef = useRef(0);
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

  // If no API key is configured, automatically open the settings overlay when opening the chat
  useEffect(() => {
    if (isOpen && !apiKey) {
      setShowConfig(true);
    }
  }, [isOpen, apiKey]);

  const handleWrapperClick = () => {
    if (!isOpen) {
      setIsOpen(true);
    }
  };

  const handleSaveKey = (e) => {
    e.preventDefault();
    if (tempKey.trim()) {
      localStorage.setItem("groq_api_key", tempKey.trim());
      setApiKey(tempKey.trim());
      setShowConfig(false);
      setTempKey("");
    }
  };

  const handleClearKey = () => {
    localStorage.removeItem("groq_api_key");
    setApiKey("");
    setShowConfig(true);
  };

  // Try every key × model combo, starting from the last one that worked, until one answers.
  const askGroq = async (apiMessages) => {
    const keys = [...new Set([apiKey, ...EXTRA_KEYS].filter(Boolean))];
    const combos = keys.flatMap((key) => GROQ_MODELS.map((model) => ({ key, model })));
    let lastError;

    for (let i = 0; i < combos.length; i++) {
      const idx = (lastWorkingRef.current + i) % combos.length;
      const { key, model } = combos[idx];
      try {
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${key}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            model,
            messages: apiMessages,
            temperature: 0.3,
            max_tokens: 800,
          }),
          signal: AbortSignal.timeout(20000), // busy model → move on
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData?.error?.message || `HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        const reply = data?.choices?.[0]?.message?.content?.trim();
        if (!reply) throw new Error("Empty response");

        lastWorkingRef.current = idx;
        return reply;
      } catch (error) {
        console.warn(`Groq ${model} failed, trying next:`, error.message);
        lastError = error;
      }
    }
    throw lastError;
  };

  const sendMessage = async (textToSend) => {
    const userMessage = textToSend.trim();
    if (!userMessage) return;

    // Check API Key
    if (!apiKey) {
      setShowConfig(true);
      return;
    }

    const updatedMessages = [...messages, { role: "user", content: userMessage }];
    setMessages(updatedMessages);
    setInputValue("");
    setIsLoading(true);

    try {
      // Build API messages payload
      const apiMessages = [
        { role: "system", content: CHATBOT_SYSTEM_PROMPT },
        ...updatedMessages.map((msg) => ({
          role: msg.role === "user" ? "user" : "assistant",
          content: msg.content
        }))
      ];

      const assistantReply = await askGroq(apiMessages);

      setMessages((prev) => [...prev, { role: "assistant", content: assistantReply }]);
    } catch (error) {
      console.error("Error communicating with Groq API:", error);
      
      const isRateLimit = error.message?.toLowerCase().includes("rate limit") || 
                          error.message?.includes("429") || 
                          error.message?.toLowerCase().includes("too many requests");
                          
      const fallbackContent = isRateLimit
        ? "Oops! It looks like my AI model is experiencing a temporary rate limit due to high volume. Please wait a few seconds and try sending your message again, or feel free to contact Mostafizur directly via email (fahim.dcc2017@gmail.com) or phone (+88 01631451275)!"
        : "Oops! I encountered a temporary connection issue. Please try sending your message again in a few moments, or feel free to contact Mostafizur directly via email (fahim.dcc2017@gmail.com) or phone (+88 01631451275)!";

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: fallbackContent
        }
      ]);
    } finally {
      setIsLoading(false);
    }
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

          {/* Settings overlay panel */}
          {showConfig && (
            <div className="chatbot-settings-panel">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="chatbot-settings-title">Groq Configuration</span>
                <button className="chatbot-control-btn" onClick={() => setShowConfig(false)}>
                  <X size={14} />
                </button>
              </div>
              <p className="chatbot-settings-desc">
                Please add your <strong>Groq API Key</strong> below to chat. It is securely saved in your browser local storage.
              </p>
              
              <form onSubmit={handleSaveKey} className="chatbot-key-form">
                <input
                  type="password"
                  className="chatbot-key-input"
                  placeholder={apiKey ? "••••••••••••••••" : "gsk_..."}
                  value={tempKey}
                  onChange={(e) => setTempKey(e.target.value)}
                  required
                />
                
                <div className="chatbot-key-actions">
                  <button type="submit" className="chatbot-key-btn">
                    Save Key
                  </button>
                  {apiKey && (
                    <button 
                      type="button" 
                      onClick={handleClearKey} 
                      className="chatbot-key-btn clear"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}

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
                disabled={isLoading || showConfig}
              />
              <button
                type="submit"
                className="chatbot-action-send-btn"
                disabled={!inputValue.trim() || isLoading || showConfig}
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
