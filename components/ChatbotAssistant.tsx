
import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Sparkles, MessageSquare } from 'lucide-react';
import { ChatMessage } from '../types';
import { getAIResponse } from '../services/geminiService';

interface ChatbotAssistantProps {
  dashboardState: any;
}

const ChatbotAssistant: React.FC<ChatbotAssistantProps> = ({ dashboardState }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'assistant', content: 'Greeting, Officer. System ready. How can I assist with Nilgiris tourist flow management today?', timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const responseText = await getAIResponse(input, dashboardState);

    const assistantMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: responseText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, assistantMsg]);
    setIsLoading(false);
  };

  return (
    <div className="fixed right-0 top-16 bottom-0 w-80 bg-slate-950 border-l border-slate-800 flex flex-col shadow-2xl z-20">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400">
            <Sparkles size={18} />
          </div>
          <h2 className="font-semibold text-slate-200">AI Officer Assistant</h2>
        </div>
        <div className="flex gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-[10px] text-slate-500 font-bold uppercase">Online</span>
        </div>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-grow overflow-y-auto p-4 space-y-4 scroll-smooth"
      >
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div className={`flex items-center gap-2 mb-1 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`p-1 rounded-full ${msg.role === 'user' ? 'bg-slate-800' : 'bg-blue-600/20 text-blue-400'}`}>
                {msg.role === 'user' ? <User size={12} /> : <Bot size={12} />}
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
                {msg.role === 'user' ? 'Duty Officer' : 'System AI'}
              </span>
            </div>
            <div className={`max-w-[85%] px-3 py-2 rounded-2xl text-sm leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-none' 
                : 'bg-slate-900 border border-slate-800 text-slate-300 rounded-tl-none'
            }`}>
              {msg.content}
            </div>
            <span className="text-[10px] text-slate-600 mt-1">
              {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        ))}
        {isLoading && (
          <div className="flex items-start gap-2">
            <div className="p-1 rounded-full bg-blue-600/20 text-blue-400">
              <Bot size={12} />
            </div>
            <div className="bg-slate-900 border border-slate-800 px-3 py-2 rounded-2xl rounded-tl-none">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-slate-800 bg-slate-900/30">
        <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 focus-within:border-blue-500 transition-all">
          <input 
            type="text" 
            placeholder="Type command..."
            className="flex-grow bg-transparent border-none text-sm text-slate-200 placeholder:text-slate-600 focus:ring-0 outline-none"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className={`p-1.5 rounded-lg transition-colors ${
              input.trim() && !isLoading ? 'bg-blue-600 text-white hover:bg-blue-700' : 'text-slate-700'
            }`}
          >
            <Send size={16} />
          </button>
        </div>
        <p className="text-[9px] text-center text-slate-600 mt-3 font-mono tracking-tighter uppercase">
          Secure Encrypted Uplink Active
        </p>
      </div>
    </div>
  );
};

export default ChatbotAssistant;
