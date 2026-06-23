import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, Check, Bookmark } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ChatMessage } from "../types";

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      role: "bot",
      text: "Hello! Welcome to Aptiora Career Support. I can help map your continuous learning roadmap, answer questions about our certifications, or check internship availability. How can I assist you today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const presetQuestions = [
    { text: "What internships are open?", tag: "Internships" },
    { text: "Do you offer web dev certificates?", tag: "Courses" },
    { text: "Is there placement support?", tag: "Careers" }
  ];

  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    try {
      // Map history for API
      const chatHistory = messages.map(m => ({
        role: m.role,
        text: m.text
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend, chatHistory })
      });

      const data = await response.json();
      
      const botMsg: ChatMessage = {
        id: Math.random().toString(),
        role: "bot",
        text: data.reply || "I am here to guide you. How else can we shape your career flow today?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error("Chat error:", err);
      // Fallback message
      const errorMsg: ChatMessage = {
        id: Math.random().toString(),
        role: "bot",
        text: "Apologies, my network wave is temporarily offline. We offer live placement, certified technology syllabi, and 3-month remote apprenticeships. Please try asking again shortly!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans" id="live-chat-panel">
      {/* Floating Action Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            id="chat-toggle-btn"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="flex items-center justify-center w-14 h-14 bg-brand-deep hover:bg-brand-electric text-white rounded-full shadow-lg shadow-brand-deep/30 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-electric relative border border-white/10"
          >
            <MessageSquare className="w-6 h-6" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white leading-none animate-pulse">
                {unreadCount}
              </span>
            )}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="chat-window"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="w-80 md:w-96 h-[500px] rounded-2xl glass-panel-glow shadow-2xl flex flex-col overflow-hidden border border-brand-electric/30"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-brand-deep to-brand-electric flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center border border-white/20 relative">
                  <Sparkles className="w-4 h-4 text-brand-silver animate-pulse" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-brand-deep" />
                </div>
                <div>
                  <h3 className="text-sm font-bold tracking-tight text-white flex items-center gap-1 font-display">
                    Counselor AI
                  </h3>
                  <p className="text-[10px] text-brand-silver font-medium">Continuous Career Advisor</p>
                </div>
              </div>
              <button
                id="close-chat-btn"
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-brand-dark/45 grid-bg">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${
                      m.role === "user"
                        ? "bg-brand-deep text-white rounded-br-none"
                        : "bg-white/10 border border-white/5 text-gray-200 rounded-bl-none"
                    }`}
                  >
                    <p className="whitespace-pre-line">{m.text}</p>
                    <div className="mt-1 flex items-center justify-end text-[9px] text-gray-400/80 gap-1 select-none">
                      <span>{m.timestamp}</span>
                      {m.role === "user" && <Check className="w-3 h-3 text-brand-silver" />}
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/10 border border-white/5 text-gray-400 rounded-2xl rounded-bl-none p-3 text-xs flex items-center gap-1.5">
                    <span>Advisor is planning</span>
                    <span className="flex gap-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-electric animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-electric animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-electric animate-bounce" style={{ animationDelay: '300ms' }} />
                    </span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Presets and Controls */}
            <div className="p-3 bg-brand-card/90 border-t border-white/5 space-y-2.5">
              {messages.length < 3 && (
                <div className="flex flex-wrap gap-1.5 max-h-20 overflow-y-auto">
                  {presetQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(q.text)}
                      className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-brand-deep/20 text-[10px] text-brand-silver hover:text-brand-electric border border-white/10 hover:border-brand-electric/30 transition-all font-medium flex items-center gap-1 shrink-0"
                    >
                      <Bookmark className="w-2.5 h-2.5 opacity-60" />
                      {q.tag}: "{q.text}"
                    </button>
                  ))}
                </div>
              )}

              {/* Text Input */}
              <form
                id="live-chat-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(inputValue);
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  id="chat-input"
                  name="chatInput"
                  aria-label="Chat support message"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask about courses, stipends, or resume filters..."
                  className="flex-1 bg-white/5 text-xs text-white placeholder-gray-400 px-3.5 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-brand-electric/50 focus:ring-1 focus:ring-brand-electric/50"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim()}
                  className="p-2.5 rounded-xl bg-brand-deep hover:bg-brand-electric disabled:bg-white/5 text-white disabled:text-gray-500 transition-colors flex items-center justify-center shrink-0 border border-white/5 hover:border-white/15"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
