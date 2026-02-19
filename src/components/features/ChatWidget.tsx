"use client";

import { useState, useRef, useEffect } from "react";

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ text: string; isBot: boolean }[]>([
    { text: "Greetings. I am Megi — a voice between the stars and your soul. What do you seek?", isBot: true },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const toggleChat = () => setIsOpen(!isOpen);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping) return;

    const userMessage = inputValue.trim();
    setMessages((prev) => [...prev, { text: userMessage, isBot: false }]);
    setInputValue("");
    setIsTyping(true);

    // Add an empty bot message we'll stream into
    setMessages((prev) => [...prev, { text: "", isBot: true }]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });

      if (!response.ok || !response.body) {
        throw new Error("Bad response");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });

        // Stream each chunk into the last (bot) message
        setMessages((prev) => {
          const updated = [...prev];
          const last = updated[updated.length - 1];
          if (last.isBot) {
            updated[updated.length - 1] = { ...last, text: last.text + chunk };
          }
          return updated;
        });
      }
    } catch (error) {
      console.error("Chat error:", error);
      // Replace the empty bot message with the error
      setMessages((prev) => {
        const updated = [...prev];
        const last = updated[updated.length - 1];
        if (last.isBot && last.text === "") {
          updated[updated.length - 1] = {
            ...last,
            text: "The currents are unsettled. Return shortly.",
          };
        }
        return updated;
      });
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50 flex flex-col items-end gap-4">
      {/* Chat Window */}
      {isOpen && (
        <div className="w-[90vw] sm:w-[350px] h-[500px] mb-4 ultra-glass rounded-3xl border border-primary/20 flex flex-col overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] animate-chat-open">
          {/* Header */}
          <div className="p-4 border-b border-white/5 bg-white/5 flex justify-between items-center backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                <span className="material-symbols-outlined text-primary text-sm">
                  auto_awesome
                </span>
              </div>
              <div>
                <h3 className="text-white font-display text-sm tracking-widest font-bold uppercase">
                  Megi AI
                </h3>
                <span className="flex items-center gap-1 text-[10px] text-green-400 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                  ONLINE
                </span>
              </div>
            </div>
            <button
              onClick={toggleChat}
              className="text-slate-400 hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
            {messages.map((msg, idx) => (
  (msg.text.length > 0 || !msg.isBot) && (
  <div
    key={idx}
    className={`flex ${msg.isBot ? "justify-start" : "justify-end"}`}
  >
    <div
      className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
                    msg.isBot
                      ? "bg-white/5 border border-white/10 text-slate-300 rounded-tl-sm"
                      : "bg-primary/20 border border-primary/20 text-white rounded-tr-sm"
                  }`}
                >
                  {msg.text}
                  {/* Blinking cursor on the last bot message while streaming */}
                  {msg.isBot && isTyping && idx === messages.length - 1 && msg.text.length > 0 && (
  <span className="inline-block w-[2px] h-[13px] bg-primary ml-0.5 align-middle animate-pulse" />
)}
                </div>
              </div>
  )
            ))}

            {/* Typing dots — only shown before first chunk arrives */}
            {isTyping && messages[messages.length - 1]?.text === "" && (
              <div className="flex justify-start -mt-2">
                <div className="bg-white/5 border border-white/10 px-4 py-3 rounded-2xl rounded-tl-sm flex gap-1 items-center">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:100ms]" />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:200ms]" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSendMessage}
            className="p-3 border-t border-white/5 bg-white/[0.02]"
          >
            <div className="relative flex items-center">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask the Megi AI..."
                className="w-full bg-black/40 border border-white/10 rounded-full pl-5 pr-12 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-primary/50 transition-colors"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                className="absolute right-1.5 p-2 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-black transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="material-symbols-outlined text-lg">
                  arrow_upward
                </span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Floating Button */}
      <button onClick={toggleChat} className="group relative cursor-pointer">
        <div className="absolute inset-0 bg-primary/30 rounded-full blur-[10px] animate-pulse group-hover:blur-[15px] transition-all" />
        <div className="relative w-14 h-14 bg-[#0B1221] border border-primary/40 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:scale-110 transition-all duration-300">
          <span className="material-symbols-outlined text-primary text-2xl group-hover:rotate-12 transition-transform">
            {isOpen ? "keyboard_arrow_down" : "smart_toy"}
          </span>
        </div>
      </button>
    </div>
  );
}
