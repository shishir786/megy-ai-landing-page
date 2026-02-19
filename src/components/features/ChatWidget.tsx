"use client";

import { useState, useRef, useEffect } from "react";

// ─── Types ─────────────────────────────────────────────────────────────────────
type Message = { text: string; isBot: boolean };

type Language = {
  code: string;
  label: string;
  flag: string;
  greeting: string;
};

// ─── Supported Languages ───────────────────────────────────────────────────────
const LANGUAGES: Language[] = [
  {
    code: "English",
    label: "English",
    flag: "🇬🇧",
    greeting: "Greetings. I am Megy — a voice between the stars and your soul. What do you seek?",
  },
  {
    code: "Slovenian",
    label: "Slovenščina",
    flag: "🇸🇮",
    greeting: "Pozdravljen. Sem Megy — glas med zvezdami in tvojo dušo. Kaj iščeš?",
  },
  {
    code: "German",
    label: "Deutsch",
    flag: "🇩🇪",
    greeting: "Sei gegrüßt. Ich bin Megy — eine Stimme zwischen den Sternen und deiner Seele. Was suchst du?",
  },
];

// ─── Component ─────────────────────────────────────────────────────────────────
export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const toggleChat = () => setIsOpen((prev) => !prev);

  // ── Auto-scroll to bottom ───────────────────────────────────────────────────
  useEffect(() => {
    if (!isOpen || !scrollAreaRef.current) return;

    const scrollContainer = scrollAreaRef.current;
    const isAtBottom =
      scrollContainer.scrollHeight - scrollContainer.scrollTop <= scrollContainer.clientHeight + 100;

    if (isAtBottom) {
      scrollContainer.scrollTo({
        top: scrollContainer.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isOpen]);

  // ── Language selection ────────────────────────────────────────────────────────
  const handleSelectLanguage = (lang: Language) => {
    setSelectedLanguage(lang);
    setMessages([{ text: lang.greeting, isBot: true }]);
  };

  // ── Send message ──────────────────────────────────────────────────────────────
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping || !selectedLanguage) return;

    const userMessage = inputValue.trim();
    setMessages((prev) => [...prev, { text: userMessage, isBot: false }]);
    setInputValue("");
    setIsTyping(true);

    // Add empty bot bubble — will be filled by stream
    setMessages((prev) => [...prev, { text: "", isBot: true }]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          language: selectedLanguage.code, // always sent — never re-detected
        }),
      });

      if (!response.ok || !response.body) throw new Error("Bad response");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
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

  // ─── Render ───────────────────────────────────────────────────────────────────
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50 flex flex-col items-end gap-4">

      {/* ── Chat Window ── */}
      {isOpen && (
        <div className="w-[90vw] sm:w-[350px] h-[500px] mb-4 ultra-glass rounded-3xl border border-primary/20 flex flex-col overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] animate-chat-open">

          {/* Header */}
          <div className="p-4 border-b border-white/5 bg-white/5 flex justify-between items-center backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                <span className="material-symbols-outlined text-primary text-sm">auto_awesome</span>
              </div>
              <div>
                <h3 className="text-white font-display text-sm tracking-widest font-bold uppercase">
                  Megy AI
                </h3>
                <span className="flex items-center gap-1 text-[10px] text-green-400 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  ONLINE
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {/* Flag button — click to change language */}
              {selectedLanguage && (
                <button
                  onClick={() => {
                    setSelectedLanguage(null);
                    setMessages([]);
                  }}
                  title="Change language"
                  className="text-lg opacity-60 hover:opacity-100 transition-opacity"
                >
                  {selectedLanguage.flag}
                </button>
              )}
              <button
                onClick={toggleChat}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
          </div>

          {/* ── Language Picker ── */}
          {!selectedLanguage ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-5 p-6">
              <div className="text-center">
                <p className="text-primary text-xs tracking-[0.2em] uppercase font-mono mb-1">
                  Source Energy
                </p>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Choose your language to begin
                </p>
              </div>
              <div className="flex flex-col gap-2 w-full">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleSelectLanguage(lang)}
                    className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-primary/40 hover:bg-primary/10 transition-all text-left group w-full"
                  >
                    <span className="text-2xl">{lang.flag}</span>
                    <div className="flex-1">
                      <p className="text-white text-sm font-semibold group-hover:text-primary transition-colors">{lang.label}</p>
                      <p className="text-slate-500 text-xs">{lang.code === "English" ? "Default language" : lang.label}</p>
                    </div>
                    <span className="text-slate-600 group-hover:text-primary transition-colors text-lg">›</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* ── Messages ── */}
              <div
                ref={scrollAreaRef}
                data-lenis-prevent
                className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent scroll-smooth"
              >
                {messages.map((msg, idx) =>
                  msg.text.length > 0 || !msg.isBot ? (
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
                        {/* Blinking cursor while streaming */}
                        {msg.isBot &&
                          isTyping &&
                          idx === messages.length - 1 &&
                          msg.text.length > 0 && (
                            <span className="inline-block w-[2px] h-[13px] bg-primary ml-0.5 align-middle animate-pulse" />
                          )}
                      </div>
                    </div>
                  ) : null
                )}

                {/* Bouncing dots — only before first chunk arrives */}
                {isTyping && messages[messages.length - 1]?.text === "" && (
                  <div className="flex justify-start">
                    <div className="bg-white/5 border border-white/10 px-4 py-3 rounded-2xl rounded-tl-sm flex gap-1 items-center">
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:100ms]" />
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:200ms]" />
                    </div>
                  </div>
                )}

              </div>

              {/* ── Input ── */}
              <form
                onSubmit={handleSendMessage}
                className="p-3 border-t border-white/5 bg-white/[0.02]"
              >
                <div className="relative flex items-center">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Ask the Megy AI..."
                    className="w-full bg-black/40 border border-white/10 rounded-full pl-5 pr-12 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-primary/50 transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={!inputValue.trim() || isTyping}
                    className="absolute right-1.5 p-2 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-black transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="material-symbols-outlined text-lg">arrow_upward</span>
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      )}

      {/* ── Floating Button ── */}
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
