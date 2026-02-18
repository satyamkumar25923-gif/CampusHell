import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, Sparkles, Loader2, BookOpen } from 'lucide-react';
import { getAcademicAssistance } from '../services/geminiService';
import { COURSES } from '../constants';

interface AiMessage {
  id: string;
  sender: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

const AiTutor: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<AiMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      content: "Hi Alex! I'm your AI Academic Assistant. I can help you understand complex topics, plan your study schedule, or check your academic status. What's on your mind?",
      timestamp: new Date()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: AiMessage = {
      id: Date.now().toString(),
      sender: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    // Prepare context about the user's courses
    const context = `
      User Courses: ${JSON.stringify(COURSES.map(c => ({ name: c.name, grade: c.grade, attendance: c.attendance.percentage })))}
    `;

    try {
      const responseText = await getAcademicAssistance(userMsg.content, context);
      
      const aiMsg: AiMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        content: responseText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      // Error handling is inside service, but safe fallback here
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden relative">
      {/* Header */}
      <div className="h-16 bg-gradient-to-r from-violet-600 to-indigo-600 flex items-center px-6 justify-between shrink-0">
        <div className="flex items-center text-white">
          <div className="p-2 bg-white/20 rounded-lg mr-3 backdrop-blur-sm">
            <Sparkles size={20} />
          </div>
          <div>
            <h2 className="font-bold text-lg">AI Academic Assistant</h2>
            <p className="text-xs text-indigo-200">Powered by Gemini 3 Flash</p>
          </div>
        </div>
        <div className="hidden md:flex items-center space-x-2 text-xs text-indigo-200 bg-indigo-800/30 px-3 py-1.5 rounded-full border border-indigo-400/30">
          <BookOpen size={14} />
          <span>Context Aware: Grades & Attendance</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex max-w-[80%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1 shadow-sm
                ${msg.sender === 'user' ? 'bg-blue-100 ml-3' : 'bg-violet-100 mr-3'}`}>
                {msg.sender === 'user' ? <User size={16} className="text-blue-600" /> : <Bot size={16} className="text-violet-600" />}
              </div>

              <div className={`p-4 rounded-2xl shadow-sm text-sm leading-relaxed whitespace-pre-line
                ${msg.sender === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-white text-slate-700 border border-slate-200 rounded-tl-none'}`}>
                {msg.content}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex max-w-[80%] flex-row">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-violet-100 mr-3 flex items-center justify-center mt-1">
                 <Bot size={16} className="text-violet-600" />
              </div>
              <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-slate-200 shadow-sm flex items-center space-x-2">
                <Loader2 size={16} className="animate-spin text-violet-500" />
                <span className="text-xs text-slate-500">Thinking...</span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-slate-200 shrink-0">
        <form onSubmit={handleSend} className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about your grades, assignments, or study topics..."
            className="w-full pl-5 pr-12 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:bg-white transition-all shadow-sm"
          />
          <button 
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-2 p-1.5 bg-violet-600 text-white rounded-lg hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={20} />
          </button>
        </form>
        <p className="text-center text-[10px] text-slate-400 mt-2">
          AI can make mistakes. Please verify important academic information.
        </p>
      </div>
    </div>
  );
};

export default AiTutor;