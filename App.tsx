import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GenerateContentResponse } from "@google/genai";
import { Message, Role } from './types';
import { sendMessageStream, initializeChatSession, resetChatSession } from './services/geminiService';
import MessageBubble from './components/MessageBubble';
import WelcomeScreen from './components/WelcomeScreen';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize chat session on mount
  useEffect(() => {
    try {
      initializeChatSession();
    } catch (e) {
      console.error("Failed to init chat", e);
    }
  }, []);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (!inputValue.trim() || isTyping) return;

    const userText = inputValue.trim();
    setInputValue(''); // Clear input immediately
    
    // Add user message
    const newUserMessage: Message = {
      id: Date.now().toString(),
      role: Role.USER,
      text: userText,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, newUserMessage]);
    setIsTyping(true);

    try {
      // Create placeholder for AI message
      const aiMessageId = (Date.now() + 1).toString();
      const initialAiMessage: Message = {
        id: aiMessageId,
        role: Role.MODEL,
        text: '',
        timestamp: Date.now(),
        isStreaming: true
      };

      setMessages(prev => [...prev, initialAiMessage]);

      const stream = await sendMessageStream(userText);
      
      let fullText = '';

      for await (const chunk of stream) {
        const contentResponse = chunk as GenerateContentResponse;
        const textChunk = contentResponse.text || '';
        fullText += textChunk;

        setMessages(prev => 
          prev.map(msg => 
            msg.id === aiMessageId 
              ? { ...msg, text: fullText } 
              : msg
          )
        );
      }

      // Finalize message
      setMessages(prev => 
        prev.map(msg => 
          msg.id === aiMessageId 
            ? { ...msg, isStreaming: false } 
            : msg
        )
      );

    } catch (error) {
      console.error("Failed to send message", error);
      // Remove the empty placeholder if failed or add error message
       setMessages(prev => prev.filter(msg => !msg.isStreaming)); // Simple cleanup for demo
       alert("Something went wrong communicating with the Tutor. Please check your API key.");
    } finally {
      setIsTyping(false);
      // Focus input again for quick reply
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleClearChat = () => {
    if (window.confirm("Are you sure you want to start a new session?")) {
      setMessages([]);
      resetChatSession();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 relative">
      
      {/* Header */}
      <header className="flex-shrink-0 h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm z-10">
        <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-socratic-500 to-socratic-700 rounded-lg flex items-center justify-center text-white font-serif font-bold text-lg shadow-sm">
                S
            </div>
            <div>
                <h1 className="text-lg font-serif font-semibold text-slate-800 tracking-tight">The Socratic Tutor</h1>
                <p className="text-[10px] text-slate-500 font-medium uppercase tracking-widest">Guidance, Not Answers</p>
            </div>
        </div>
        <button 
            onClick={handleClearChat}
            className="text-slate-400 hover:text-socratic-600 transition-colors p-2 rounded-full hover:bg-socratic-50"
            title="Restart Session"
        >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
            </svg>
        </button>
      </header>

      {/* Main Chat Area */}
      <main className="flex-1 overflow-y-auto relative p-4 sm:p-6 md:p-8 scroll-smooth">
        <div className="max-w-3xl mx-auto h-full flex flex-col">
            {messages.length === 0 ? (
                <WelcomeScreen />
            ) : (
                <div className="flex flex-col pb-4">
                    {messages.map((msg) => (
                        <MessageBubble key={msg.id} message={msg} />
                    ))}
                    <div ref={messagesEndRef} className="h-4" />
                </div>
            )}
        </div>
      </main>

      {/* Input Area */}
      <footer className="flex-shrink-0 bg-white/80 backdrop-blur-md border-t border-slate-200 p-4 sm:p-6 z-20">
        <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSendMessage} className="relative flex items-center shadow-lg rounded-2xl ring-1 ring-slate-900/5 bg-white overflow-hidden transition-all focus-within:ring-socratic-400 focus-within:ring-2">
                <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Ask a question..."
                    disabled={isTyping}
                    className="w-full h-14 pl-6 pr-14 text-base bg-transparent border-none outline-none text-slate-800 placeholder-slate-400"
                />
                
                <button
                    type="submit"
                    disabled={!inputValue.trim() || isTyping}
                    className={`absolute right-2 p-2 rounded-xl transition-all duration-200
                        ${!inputValue.trim() || isTyping 
                            ? 'bg-slate-100 text-slate-300' 
                            : 'bg-socratic-600 text-white hover:bg-socratic-700 hover:shadow-md transform hover:-translate-y-0.5'
                        }`}
                >
                    {isTyping ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18" />
                        </svg>
                    )}
                </button>
            </form>
            <div className="text-center mt-3">
                <p className="text-[10px] text-slate-400">
                    AI can make mistakes. Check important info. The Socratic Tutor prioritizes learning over direct answers.
                </p>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
