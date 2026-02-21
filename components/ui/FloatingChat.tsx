"use client";

import { useState } from "react";
import Link from "next/link";

export default function FloatingChat() {
  const [isHovered, setIsHovered] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);

  // Hide tooltip after 5 seconds
  useState(() => {
    const timer = setTimeout(() => setShowTooltip(false), 5000);
    return () => clearTimeout(timer);
  });

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Tooltip */}
      {(showTooltip || isHovered) && (
        <div className="absolute bottom-full right-0 mb-3 animate-fade-in">
          <div className="glass rounded-xl px-4 py-2 border border-slate-700/50 shadow-xl whitespace-nowrap">
            <p className="text-sm text-white font-medium">💬 Tanya AI Assistant</p>
            <p className="text-xs text-slate-400">Bantuan 24/7 untuk warung Anda</p>
          </div>
          {/* Arrow */}
          <div className="absolute -bottom-2 right-6 w-4 h-4 glass border-r border-b border-slate-700/50 transform rotate-45" />
        </div>
      )}

      {/* Floating Button */}
      <Link
        href="/chat"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 hover:scale-110 transition-all duration-300"
      >
        {/* Pulse ring animation */}
        <span className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 animate-ping opacity-30" />
        
        {/* Icon */}
        <svg 
          className="w-6 h-6 text-white relative z-10 group-hover:scale-110 transition-transform" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" 
          />
        </svg>

        {/* Online indicator */}
        <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-emerald-400 border-2 border-slate-950 rounded-full" />
      </Link>
    </div>
  );
}
