
import React from 'react';

export const LoadingIndicator: React.FC = () => {
  return (
    <div className="flex items-end gap-2">
       <div className="w-8 h-8 rounded-full bg-red-400 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
          <i className="fas fa-heart-pulse"></i>
      </div>
      <div className="bg-gray-700 rounded-2xl px-5 py-3 shadow-md flex items-center space-x-2">
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
      </div>
    </div>
  );
};
