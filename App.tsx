
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Message } from './types';
import { getLoveAdvice } from './services/geminiService';
import { Header } from './components/Header';
import { ChatWindow } from './components/ChatWindow';
import { ChatInput } from './components/ChatInput';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      text: 'こんにちは。私はあなたの恋愛をサポートする「本質の恋愛マスターAI」です。どんなことでも気軽に話してください。',
      sender: 'ai',
    },
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const chatHistoryRef = useRef<string[]>([]);

  useEffect(() => {
    chatHistoryRef.current = messages.map(m => `${m.sender}: ${m.text}`);
  }, [messages]);

  const handleSendMessage = useCallback(async (inputText: string) => {
    if (!inputText.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const aiResponseText = await getLoveAdvice(inputText, chatHistoryRef.current);
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponseText,
        sender: 'ai',
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (err) {
      const errorMessage = '申し訳ありません、エラーが発生しました。しばらくしてからもう一度お試しください。';
      setError(errorMessage);
      setMessages(prev => [...prev, { id: 'error', text: errorMessage, sender: 'ai' }]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);


  return (
    <div className="flex flex-col h-screen bg-gray-900 text-gray-100 font-sans">
      <Header />
      <ChatWindow messages={messages} isLoading={isLoading} />
      <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      {error && <p className="text-red-500 text-center text-sm p-2">{error}</p>}
    </div>
  );
};

export default App;
