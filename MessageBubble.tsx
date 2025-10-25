
import React from 'react';
import { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
}

const UserIcon = () => (
    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
        <i className="fas fa-user"></i>
    </div>
);

const AiIcon = () => (
    <div className="w-8 h-8 rounded-full bg-red-400 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
        <i className="fas fa-heart-pulse"></i>
    </div>
);

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.sender === 'user';

  const bubbleClasses = isUser
    ? 'bg-blue-600 text-white self-end'
    : 'bg-gray-700 text-gray-200 self-start';
  
  const containerClasses = isUser
    ? 'flex items-end justify-end gap-2'
    : 'flex items-end gap-2';

  return (
    <div className={containerClasses}>
      {!isUser && <AiIcon />}
      <div
        className={`max-w-md lg:max-w-2xl rounded-2xl px-5 py-3 shadow-md transition-all duration-300 ${bubbleClasses}`}
      >
        <p className="whitespace-pre-wrap">{message.text}</p>
      </div>
       {isUser && <UserIcon />}
    </div>
  );
};
