import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Bot,
  Minus,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { SUGGESTED_QUESTIONS } from "../data/siteData";
import {
  createSessionId,
  resetAlbertSession,
  sendMessageToAlbert,
} from "../services/chatService";

const WELCOME_TEXT =
  "Hi! I'm Albert, your EduBridge AI assistant. How can I help you today?";

function formatTime(date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function createWelcomeMessage() {
  return {
    id: `welcome-${Date.now()}`,
    role: "assistant",
    content: WELCOME_TEXT,
    timestamp: formatTime(new Date()),
  };
}

/**
 * Lightweight, XSS-safe inline formatter for **bold** segments.
 */
function renderInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

/**
 * Renders assistant text cleanly with paragraph breaks and bullet/numbered lists.
 */
function FormattedMessage({ content }) {
  const lines = content.split("\n");
  const blocks = [];
  let listItems = [];

  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push({ type: "list", items: listItems });
      listItems = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushList();
      continue;
    }
    if (/^([-*•]|\d+\.)\s+/.test(line)) {
      listItems.push(line.replace(/^([-*•]|\d+\.)\s+/, ""));
    } else {
      flushList();
      blocks.push({ type: "paragraph", text: line });
    }
  }
  flushList();

  return (
    <div className="space-y-2">
      {blocks.map((block, idx) =>
        block.type === "list" ? (
          <ul key={idx} className="ml-4 list-disc space-y-1">
            {block.items.map((item, itemIdx) => (
              <li key={itemIdx}>{renderInline(item)}</li>
            ))}
          </ul>
        ) : (
          <p key={idx}>{renderInline(block.text)}</p>
        )
      )}
    </div>
  );
}

export default function AlbertChatbot({
  isOpen,
  onOpen,
  onClose,
  queuedPrompt,
  onConsumeQueuedPrompt,
}) {
  const [sessionId, setSessionId] = useState(() => createSessionId());
  const [messages, setMessages] = useState(() => [createWelcomeMessage()]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const isSendingRef = useRef(false);
  const sessionIdRef = useRef(sessionId);

  useEffect(() => {
    sessionIdRef.current = sessionId;
  }, [sessionId]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      inputRef.current?.focus();
    }
  }, [isOpen, messages, isLoading]);

  const sendMessage = useCallback(async (rawText) => {
    const trimmed = rawText.trim();
    if (!trimmed || isSendingRef.current) return;

    isSendingRef.current = true;
    setError(null);
    setInput("");

    const activeSessionId = sessionIdRef.current;

    const userMsg = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      role: "user",
      content: trimmed,
      timestamp: formatTime(new Date()),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const answer = await sendMessageToAlbert(trimmed, activeSessionId);

      // Ignore stale replies if the user cleared the conversation mid-request
      if (sessionIdRef.current !== activeSessionId) return;

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          role: "assistant",
          content: answer,
          timestamp: formatTime(new Date()),
        },
      ]);
    } catch (err) {
      if (sessionIdRef.current !== activeSessionId) return;
      const errMsg =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.";
      setError(errMsg);
    } finally {
      if (sessionIdRef.current === activeSessionId) {
        setIsLoading(false);
      }
      isSendingRef.current = false;
    }
  }, []);

  // Handle prompts triggered from elsewhere on the website (e.g., course modal)
  useEffect(() => {
    if (isOpen && queuedPrompt) {
      const promptToSend = queuedPrompt;
      onConsumeQueuedPrompt();
      sendMessage(promptToSend);
    }
  }, [isOpen, queuedPrompt, onConsumeQueuedPrompt, sendMessage]);

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleClearConversation = () => {
    const previousSessionId = sessionIdRef.current;
    resetAlbertSession(previousSessionId);

    const freshSessionId = createSessionId();
    sessionIdRef.current = freshSessionId;
    setSessionId(freshSessionId);
    setMessages([createWelcomeMessage()]);
    setError(null);
    setIsLoading(false);
    isSendingRef.current = false;
    setInput("");
    inputRef.current?.focus();
  };

  const showSuggestions = messages.length === 1 && !isLoading;

  return (
    <>
      {/* Chat Window */}
      {isOpen && (
        <section
          aria-label="Albert AI Chatbot"
          className="animate-chat-pop fixed inset-x-3 bottom-3 z-50 flex h-[min(82dvh,600px)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/20 sm:inset-x-auto sm:bottom-24 sm:right-6 sm:h-[550px] sm:w-[380px]"
        >
          {/* Header */}
          <header className="flex shrink-0 items-center justify-between bg-gradient-to-r from-blue-600 to-indigo-700 px-4 py-3.5 text-white">
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/25 backdrop-blur-xs">
                <Bot className="h-5 w-5 text-white" />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-blue-700 bg-emerald-400" />
              </div>
              <div>
                <h2 className="font-display text-sm font-bold leading-tight">
                  Albert
                </h2>
                <div className="flex items-center gap-1.5 text-[11px] text-blue-100">
                  <span>EduBridge AI Assistant</span>
                  <span className="opacity-60">•</span>
                  <span className="inline-flex items-center gap-1 font-medium text-emerald-200">
                    Online
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleClearConversation}
                title="Clear conversation"
                aria-label="Clear conversation"
                className="rounded-lg p-1.5 text-blue-100 transition-colors hover:bg-white/15 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                title="Minimise chat"
                aria-label="Minimise chat"
                className="rounded-lg p-1.5 text-blue-100 transition-colors hover:bg-white/15 hover:text-white"
              >
                <Minus className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                title="Close chat"
                aria-label="Close chat"
                className="rounded-lg p-1.5 text-blue-100 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </header>

          {/* Message List */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50 px-4 py-4">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2 ${
                    isUser ? "justify-end" : "justify-start"
                  }`}
                >
                  {!isUser && (
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                      <Sparkles className="h-3.5 w-3.5" />
                    </span>
                  )}
                  <div
                    className={`max-w-[82%] ${
                      isUser ? "items-end" : "items-start"
                    } flex flex-col`}
                  >
                    <div
                      className={`rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed shadow-xs ${
                        isUser
                          ? "rounded-br-sm bg-blue-600 text-white"
                          : "rounded-bl-sm border border-slate-200 bg-white text-slate-700"
                      }`}
                    >
                      {isUser ? (
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                      ) : (
                        <FormattedMessage content={msg.content} />
                      )}
                    </div>
                    <span className="mt-1 px-1 text-[10px] text-slate-400">
                      {isUser ? "You" : "Albert"} · {msg.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Suggested Questions */}
            {showSuggestions && (
              <div className="space-y-2 pt-1">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Suggested questions
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_QUESTIONS.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => sendMessage(question)}
                      disabled={isLoading}
                      className="rounded-full border border-blue-200 bg-white px-3 py-1.5 text-left text-xs font-medium text-blue-700 shadow-xs transition-all hover:border-blue-400 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Typing Indicator */}
            {isLoading && (
              <div className="flex items-end gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-4 py-3 shadow-xs">
                  <span className="typing-dot h-2 w-2 rounded-full bg-blue-500" />
                  <span className="typing-dot h-2 w-2 rounded-full bg-blue-500" />
                  <span className="typing-dot h-2 w-2 rounded-full bg-blue-500" />
                  <span className="ml-1.5 text-xs text-slate-400">
                    Albert is thinking...
                  </span>
                </div>
              </div>
            )}

            {/* Error Banner */}
            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs text-rose-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <p>{error}</p>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="shrink-0 border-t border-slate-200 bg-white px-3.5 py-3"
          >
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 focus-within:border-blue-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/20">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage(input);
                  }
                }}
                disabled={isLoading}
                placeholder="Ask Albert about EduBridge..."
                className="flex-1 bg-transparent py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send message"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-1.5 flex items-center justify-between px-1 text-[10px] text-slate-400">
              <span>Answers grounded in EduBridge docs</span>
              <button
                type="button"
                onClick={handleClearConversation}
                className="font-medium text-slate-500 hover:text-blue-600"
              >
                New chat
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Floating Launcher Button */}
      <div className="group fixed bottom-5 right-5 z-50 flex items-center gap-3 sm:bottom-6 sm:right-6">
        {!isOpen && (
          <div className="pointer-events-none hidden translate-x-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
            Need help? Chat with Albert
          </div>
        )}

        <button
          type="button"
          onClick={() => (isOpen ? onClose() : onOpen())}
          aria-label={isOpen ? "Close Albert chatbot" : "Need help? Chat with Albert"}
          title="Need help? Chat with Albert"
          className={`flex items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-xl shadow-blue-700/30 transition-all duration-200 hover:scale-[1.03] hover:shadow-2xl active:scale-95 ${
            isOpen
              ? "hidden h-13 w-13 items-center justify-center sm:flex"
              : "h-14 px-5"
          }`}
        >
          {isOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <>
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
                <Bot className="h-5 w-5" />
                <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-indigo-700 bg-emerald-400" />
                </span>
              </span>
              <span className="font-display text-sm font-bold tracking-tight">
                Albert
              </span>
            </>
          )}
        </button>
      </div>
    </>
  );
}
