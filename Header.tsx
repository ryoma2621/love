
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-800 p-4 shadow-lg flex items-center justify-center sticky top-0 z-10">
      <i className="fas fa-heart-pulse text-2xl text-red-400 mr-3"></i>
      <h1 className="text-xl font-bold text-gray-100 tracking-wider">本質の恋愛マスターAI</h1>
    </header>
  );
};
