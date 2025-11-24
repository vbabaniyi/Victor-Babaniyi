import React from 'react';
import { Message, Role } from '../types';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === Role.USER;

  // Simple formatter to handle basic newlines and code blocks visually if markdown isn't fully parsed
  // In a real app, use react-markdown. Here we simulate basic formatting.
  const formatText = (text: string) => {
    return text.split('\n').map((line, i) => (
      <React.Fragment key={i}>
        {line}
        <br />
      </React.Fragment>
    ));
  };

  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} mb-6 group`}>
      <div className={`flex max-w-[85%] md:max-w-[75%] ${isUser ? 'flex-row-reverse' : 'flex-row'} items-end gap-3`}>
        
        {/* Avatar */}
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-sm text-sm font-bold
          ${isUser 
            ? 'bg-slate-800 text-white' 
            : 'bg-socratic-600 text-white'
          }`}>
          {isUser ? 'You' : 'Owl'}
        </div>

        {/* Bubble */}
        <div
          className={`relative px-5 py-3.5 text-sm md:text-base leading-relaxed shadow-sm rounded-2xl
            ${isUser
              ? 'bg-white text-slate-800 border border-slate-200 rounded-br-none'
              : 'bg-socratic-50 text-slate-800 border border-socratic-100 rounded-bl-none'
            }
          `}
        >
          {/* Label for role (optional aesthetic touch) */}
          <span className={`block text-[10px] uppercase tracking-wider font-semibold mb-1 opacity-50
             ${isUser ? 'text-right' : 'text-left'}`}>
             {isUser ? 'Student' : 'Socratic Tutor'}
          </span>

          <div className="whitespace-pre-wrap font-sans">
             {message.text}
             {message.isStreaming && (
                <span className="inline-block w-1.5 h-4 ml-1 align-middle bg-socratic-500 animate-pulse"></span>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
