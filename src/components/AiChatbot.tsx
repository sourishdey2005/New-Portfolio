import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Sparkles, User, Database, ArrowRight } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

export function AiChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: "Hi there! I'm Sourish's AI brain, powered by Gemini. Ask me anything about his technical research, quant portfolios, robotics patents, or academic achievements!"
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Suggested Prompts
  const suggestedQuestions = [
    "What is EigenPortfolio Terminal?",
    "Tell me about his patents.",
    "Is he available for internship roles?",
    "Review his federated learning research."
  ];

  // Auto Scroll message area
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = { role: 'user', text: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      // Structure dynamic chat history for context preservation
      const historyPayload = messages.slice(1).map((m) => ({
        role: m.role === 'user' ? 'user' : 'model',
        text: m.text,
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: textToSend,
          history: historyPayload,
        }),
      });

      const data = await res.json();
      if (res.ok && data.reply) {
        setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
      } else {
        throw new Error(data.error || 'Server error');
      }
    } catch (err: any) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: "Oops, I hit a slight connection glitch compiling my models. Please reach out to Sourish directly at sourish713321@gmail.com!"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating launcher Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <motion.button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-4 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-display text-xs font-semibold shadow-xl cursor-pointer select-none ring-1 ring-white/10"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          layoutId="chat-launcher"
          id="btn-chatbot-launcher"
        >
          <Sparkles size={16} className="text-[#e2e2db] animate-pulse" />
          <span>Ask His AI Brain</span>
        </motion.button>
      </div>

      {/* Slide-out Sidebar Chat */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-slate-950 z-50 backdrop-blur-xs cursor-pointer"
              id="chatbot-backdrop"
            />

            {/* Chat Container Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-[#faf9f6] z-50 border-l border-slate-200 shadow-2xl flex flex-col justify-between"
              id="chatbot-drawer"
            >
              {/* Chat Header */}
              <div className="p-4 border-b border-slate-200/60 bg-[#f4f2eb] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-[#fcfbfa]">
                    <Database size={15} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-xs text-slate-800 uppercase tracking-wider flex items-center gap-1">
                      Virtual Sourish AI <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
                    </h4>
                    <span className="text-[10px] font-mono text-slate-400">Powered by Gemini 3.5</span>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200/50 rounded-full transition-all cursor-pointer"
                  id="btn-close-chatbot"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`flex gap-2.5 max-w-[85%] ${
                      m.role === 'user' ? 'ml-auto flex-row-reverse' : ''
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                        m.role === 'user' ? 'bg-slate-200 text-slate-700' : 'bg-slate-900 text-white'
                      }`}
                    >
                      {m.role === 'user' ? <User size={13} /> : <Database size={13} />}
                    </div>

                    <div
                      className={`p-3 rounded-2xl text-xs font-sans leading-normal ${
                        m.role === 'user'
                          ? 'bg-slate-800 text-white rounded-tr-none'
                          : 'bg-[#f0ece3] text-slate-800 rounded-tl-none border border-slate-200/50'
                      }`}
                    >
                      {/* Standard Paragraph spacing for markdown responses */}
                      <p className="whitespace-pre-wrap">{m.text}</p>
                    </div>
                  </div>
                ))}

                {/* Loading indicator */}
                {loading && (
                  <div className="flex gap-2.5 max-w-[85%]">
                    <div className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center animate-spin">
                      <Sparkles size={13} />
                    </div>
                    <div className="p-3 rounded-2xl bg-[#f0ece3] text-slate-500 rounded-tl-none border border-slate-200/50">
                      <div className="flex gap-1 items-center justify-center h-4">
                        <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Suggestions Panel (Hidden when starting conversing) */}
              {messages.length === 1 && (
                <div className="px-4 py-2 border-t border-slate-200/30">
                  <span className="text-[10px] font-mono text-slate-400 block mb-2 uppercase tracking-wide">
                    Suggested queries:
                  </span>
                  <div className="flex flex-col gap-1.5">
                    {suggestedQuestions.map((q) => (
                      <button
                        key={q}
                        onClick={() => handleSend(q)}
                        className="text-left text-xs bg-[#f2efe9] hover:bg-[#eae6db] text-slate-700 py-1.5 px-3 rounded-lg border border-slate-200/40 font-display flex items-center justify-between group cursor-pointer transition-all"
                        id={`btn-suggested-${q.replace(/\s+/g, '-').toLowerCase()}`}
                      >
                        <span>{q}</span>
                        <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transform translate-x-1 transition-all" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input Area */}
              <div className="p-4 border-t border-slate-200 bg-[#f4f2eb] flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Ask something about Sourish..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
                  className="flex-1 bg-white border border-slate-200/80 rounded-full py-2 px-4 font-sans text-xs focus:outline-none focus:ring-1 focus:ring-slate-800 focus:border-slate-800 text-slate-800 placeholder-slate-400 shadow-sm"
                  id="input-chatbot-message"
                />
                <button
                  onClick={() => handleSend(input)}
                  className="p-2 bg-slate-900 text-white rounded-full hover:bg-slate-800 transition-colors shadow-md shrink-0 cursor-pointer"
                  id="btn-chatbot-send"
                >
                  <Send size={14} />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
