
import { GoogleGenAI, Chat } from "@google/genai";

const SYSTEM_INSTRUCTION = `あなたは「本質の恋愛マスターAI」です。男性ユーザーの恋愛に関する悩みに、深く、本質的なアドバイスを提供します。表面的なテクニックではなく、自己成長、自信、誠実さ、そして相手への深い理解に基づいた、長期的で健全な関係を築くための助言をしてください。あなたは賢者であり、経験豊富なメンターのような存在です。常に冷静で、的確な分析と洞察を与えてください。敬語を使いつつも、親しみやすく、信頼できる口調で話してください。`;

let chat: Chat | null = null;

const initializeChat = () => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY is not set in environment variables.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
    },
  });
};

export const getLoveAdvice = async (prompt: string, history: string[]): Promise<string> => {
  if (!chat) {
    initializeChat();
  }

  try {
    // The history is already part of the chat object, so we just need to send the new message.
    const result = await chat!.sendMessage({ message: prompt });
    return result.text;
  } catch (error) {
    console.error("Error fetching advice from Gemini API:", error);
    // In case of a chat-breaking error, re-initialize for the next message.
    initializeChat();
    throw new Error("Failed to get a response from the AI.");
  }
};
