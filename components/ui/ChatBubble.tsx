"use client";

import { useState, useEffect } from "react";

// Tipe untuk pesan chat
type MessageType = "user" | "bot";

interface Message {
  id: number;
  type: MessageType;
  text: string;
  timestamp?: string;
}

interface ChatBubbleProps {
  type: MessageType;
  text: string;
  isTyping?: boolean;
  delay?: number;
}

// Komponen bubble chat tunggal (Dark Theme)
export default function ChatBubble({
  type,
  text,
  isTyping = false,
}: ChatBubbleProps) {
  const isUser = type === "user";

  return (
    <div
      className={`
        flex mb-3 animate-slide-up
        ${isUser ? "justify-end" : "justify-start"}
      `}
    >
      {/* Avatar bot */}
      {!isUser && (
        <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center mr-2 flex-shrink-0">
          <span className="text-white text-sm">🤖</span>
        </div>
      )}

      {/* Bubble */}
      <div
        className={`
          px-4 py-3 max-w-[80%]
          ${
            isUser
              ? "bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-2xl rounded-br-md"
              : "bg-slate-800 text-slate-200 rounded-2xl rounded-bl-md border border-slate-700"
          }
        `}
      >
        {isTyping ? (
          // Animasi typing
          <div className="flex gap-1">
            <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
            <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
            <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
        ) : (
          // Teks pesan dengan format
          <div className="whitespace-pre-line text-sm leading-relaxed">
            {text}
          </div>
        )}
      </div>

      {/* Avatar user */}
      {isUser && (
        <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center ml-2 flex-shrink-0 border border-slate-600">
          <span className="text-sm">👤</span>
        </div>
      )}
    </div>
  );
}

// Komponen demo chat lengkap
interface ChatDemoProps {
  autoPlay?: boolean;
  messages?: Message[];
}

// Data pesan default untuk demo
const defaultMessages: Message[] = [
  {
    id: 1,
    type: "user",
    text: "Hari ini jual 5 mie goreng, 2 teh botol",
  },
  {
    id: 2,
    type: "bot",
    text: `✅ Sudah dicatat!

📝 Penjualan hari ini:
• Mie Goreng: 5 pcs (Rp 15.000)
• Teh Botol: 2 pcs (Rp 10.000)

💰 Total: Rp 25.000`,
  },
  {
    id: 3,
    type: "user",
    text: "Stok mie goreng tinggal berapa?",
  },
  {
    id: 4,
    type: "bot",
    text: `📦 Stok Mie Goreng:

Sisa: 10 pcs
⚠️ Stok menipis!

💡 Mau diingatkan saat stok habis?`,
  },
];

export function ChatDemo({
  autoPlay = true,
  messages = defaultMessages,
}: ChatDemoProps) {
  const [visibleMessages, setVisibleMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!autoPlay || currentIndex >= messages.length) return;

    const message = messages[currentIndex];
    const delay = message.type === "bot" ? 1500 : 1000;

    // Tampilkan typing indicator untuk bot
    if (message.type === "bot") {
      setIsTyping(true);
      const typingTimer = setTimeout(() => {
        setIsTyping(false);
        setVisibleMessages((prev) => [...prev, message]);
        setCurrentIndex((prev) => prev + 1);
      }, delay);
      return () => clearTimeout(typingTimer);
    } else {
      // Langsung tampilkan pesan user
      const timer = setTimeout(() => {
        setVisibleMessages((prev) => [...prev, message]);
        setCurrentIndex((prev) => prev + 1);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, autoPlay, messages]);

  // Reset dan mulai ulang
  const handleRestart = () => {
    setVisibleMessages([]);
    setCurrentIndex(0);
    setIsTyping(false);
  };

  return (
    <div className="glass rounded-2xl overflow-hidden max-w-md mx-auto border border-slate-700/50">
      {/* Header chat */}
      <div className="bg-gradient-to-r from-primary-500 to-accent-500 text-white px-4 py-3 flex items-center gap-3">
        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
          🤖
        </div>
        <div>
          <p className="font-semibold">Warung Pintar AI</p>
          <p className="text-xs text-white/70">● Online - Siap membantu</p>
        </div>
      </div>

      {/* Area chat */}
      <div className="h-80 overflow-y-auto p-4 bg-slate-900/50">
        {/* Pesan selamat datang */}
        {visibleMessages.length === 0 && !isTyping && (
          <div className="text-center text-slate-500 text-sm py-8">
            <p>👋 Halo! Demo chat akan dimulai...</p>
          </div>
        )}

        {/* Daftar pesan */}
        {visibleMessages.map((msg) => (
          <ChatBubble key={msg.id} type={msg.type} text={msg.text} />
        ))}

        {/* Typing indicator */}
        {isTyping && <ChatBubble type="bot" text="" isTyping />}
      </div>

      {/* Footer dengan tombol restart */}
      <div className="px-4 py-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
        <input
          type="text"
          placeholder="Ketik pesan..."
          className="flex-1 px-4 py-2 bg-slate-800 border border-slate-700 rounded-full text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
          disabled
        />
        <button
          onClick={handleRestart}
          className="p-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-full hover:shadow-lg hover:shadow-primary-500/25 transition-all"
          title="Mulai ulang demo"
        >
          🔄
        </button>
      </div>
    </div>
  );
}
