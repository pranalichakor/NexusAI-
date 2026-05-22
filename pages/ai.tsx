import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, Bot, User, Sparkles, Cpu, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";

const MOCK_CHAT = [
  { role: "ai", content: "NexusAI online. Systems nominal. How can we accelerate your workflow today?", id: "1" },
  { role: "user", content: "Summarize my notes on the new architecture design.", id: "2" },
  { role: "ai", content: "Based on your recent notes, the new architecture focuses on three pillars:\n\n1. **Edge Computing**: Moving the processing layer closer to the user to reduce latency by 40%.\n2. **Local-First Sync**: Utilizing CRDTs to ensure offline capability with optimistic UI updates.\n3. **AI Pipeline**: Streaming responses directly through websockets rather than polling.\n\nWould you like me to draft a technical spec based on these points?", id: "3" },
];

export default function AI() {
  const [messages, setMessages] = useState(MOCK_CHAT);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    const newMsg = { role: "user", content: input, id: Date.now().toString() };
    setMessages(prev => [...prev, newMsg]);
    setInput("");
    setIsTyping(true);
    
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { 
        role: "ai", 
        content: "I've analyzed that request. Here is a synthesized perspective on how to proceed. Let's break it down into actionable steps.", 
        id: (Date.now() + 1).toString() 
      }]);
    }, 1500);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-6">
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col glass rounded-2xl overflow-hidden border-white/10 bg-black/40">
        {/* Chat Header */}
        <div className="h-14 border-b border-white/10 px-6 flex items-center justify-between bg-white/5">
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-primary" />
            <span className="font-bold text-white">NexusAI Core</span>
            <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-widest bg-primary/20 text-primary border border-primary/30 ml-2">GPT-4.5-Turbo</span>
          </div>
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-white">
            <Settings className="w-5 h-5" />
          </Button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-auto p-6 space-y-6">
          {messages.map((msg, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={msg.id} 
              className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-white/10 border border-white/20' : 'bg-primary/20 border border-primary/50 text-primary shadow-[0_0_15px_rgba(139,92,246,0.3)]'}`}>
                {msg.role === 'user' ? <User className="w-4 h-4 text-white" /> : <Sparkles className="w-4 h-4" />}
              </div>
              <div className={`max-w-[80%] rounded-2xl p-4 ${msg.role === 'user' ? 'bg-white/10 text-white' : 'glass border-white/10 bg-black/60 text-gray-200'}`}>
                <div className="whitespace-pre-wrap leading-relaxed">{msg.content}</div>
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/50 text-primary flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                <Cpu className="w-4 h-4 animate-pulse" />
              </div>
              <div className="max-w-[80%] rounded-2xl p-4 glass border-white/10 bg-black/60 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "0.2s" }} />
                <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: "0.4s" }} />
              </div>
            </motion.div>
          )}
          <div ref={endRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white/5 border-t border-white/10">
          <form onSubmit={handleSend} className="relative flex items-center">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Command NexusAI..."
              className="w-full bg-black/50 border border-white/10 rounded-xl pl-4 pr-12 py-4 text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-lg"
            />
            <Button type="submit" size="icon" disabled={!input.trim() || isTyping} className="absolute right-2 bg-primary hover:bg-primary/90 text-white rounded-lg h-10 w-10 glow transition-all disabled:opacity-50">
              <Send className="w-4 h-4 ml-1" />
            </Button>
          </form>
          <div className="flex gap-2 mt-3 overflow-x-auto pb-1 hide-scrollbar">
            {["Draft email to investors", "Summarize week", "Generate React component", "Explain quantum computing"].map((suggestion, i) => (
              <button 
                key={i}
                onClick={() => setInput(suggestion)}
                className="text-xs font-medium px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-muted-foreground hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* History Sidebar */}
      <div className="w-80 hidden lg:flex flex-col glass rounded-2xl border-white/10 bg-black/40">
        <div className="p-4 border-b border-white/10 font-bold text-white flex items-center gap-2">
          History
        </div>
        <div className="flex-1 overflow-auto p-4 space-y-2">
          {[
            "Architecture Review Notes",
            "Marketing Copy Ideas",
            "Weekly Reflection",
            "Q3 Goals Setup",
            "Debugging Next.js Error"
          ].map((item, i) => (
            <div key={i} className="px-3 py-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors text-sm text-muted-foreground hover:text-white truncate">
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
