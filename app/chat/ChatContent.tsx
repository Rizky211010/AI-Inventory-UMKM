"use client";

// Integrated Chat Page Content
// AI Chat Assistant dengan akses penuh ke ekosistem Nusantara Vision

import React, { useState, useRef, useEffect } from 'react';
import { 
  useIntegration, 
  useRealtimeAIContext,
  useRealtimeStats,
  useRealtimeLowStock
} from '@/lib/providers/integration-provider';
import { IntegrationStatusBadge } from '@/components/integration/IntegrationFlow';
import { formatCurrency, formatNumber } from '@/lib/services/dashboard-service';

// ==================== TYPES ====================

interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  context?: string;
}

// ==================== MAIN CHAT CONTENT ====================

export default function ChatContent() {
  const { isInitialized, askAI, refreshDashboard } = useIntegration();
  const aiContext = useRealtimeAIContext();
  const stats = useRealtimeStats();
  const lowStockProducts = useRealtimeLowStock();
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Halo! 👋 Saya AI Assistant Nusantara Vision. Saya memiliki akses ke seluruh data ekosistem Anda - Scanner, Stok, dan Dashboard. Apa yang bisa saya bantu hari ini?',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Auto scroll ke bawah saat ada pesan baru
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  // Handle send message
  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);
    
    try {
      // Refresh context sebelum query
      refreshDashboard();
      
      // Proses dengan AI
      const response = await askAI(userMessage.content);
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
        context: aiContext ? `Konteks: ${aiContext.topProducts?.slice(0, 2).map(p => p.name).join(', ') || 'Loading...'}` : undefined
      };
      
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Maaf, terjadi kesalahan saat memproses pertanyaan Anda. Silakan coba lagi.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };
  
  // Handle enter key
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-12rem)]">
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col glass rounded-2xl border border-slate-700/50 overflow-hidden">
        {/* Chat Header */}
        <div className="p-4 border-b border-slate-700/50 flex items-center justify-between bg-gradient-to-r from-primary-500/10 to-accent-500/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <span className="text-xl">🤖</span>
            </div>
            <div>
              <h2 className="font-semibold text-white">Nusantara AI Assistant</h2>
              <p className="text-xs text-slate-400">Terintegrasi dengan seluruh ekosistem</p>
            </div>
          </div>
          <IntegrationStatusBadge />
        </div>
        
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          
          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center flex-shrink-0">
                <span className="text-sm">🤖</span>
              </div>
              <div className="glass rounded-2xl rounded-tl-md px-4 py-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
        
        {/* Quick Actions */}
        <div className="px-4 py-2 border-t border-slate-700/30">
          <div className="flex gap-2 overflow-x-auto pb-2">
            <QuickAction 
              label="📊 Status Stok" 
              onClick={() => setInput('Bagaimana status stok saat ini?')} 
            />
            <QuickAction 
              label="📈 Analisis Penjualan" 
              onClick={() => setInput('Analisis penjualan minggu ini')} 
            />
            <QuickAction 
              label="⚠️ Produk Low Stock" 
              onClick={() => setInput('Produk apa yang stoknya hampir habis?')} 
            />
            <QuickAction 
              label="💡 Rekomendasi" 
              onClick={() => setInput('Berikan rekomendasi untuk meningkatkan penjualan')} 
            />
          </div>
        </div>
        
        {/* Input Area */}
        <div className="p-4 border-t border-slate-700/50 bg-slate-900/50">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Tanya apa saja tentang bisnis Anda..."
                className="w-full px-4 py-3 pr-12 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-500 resize-none focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
                rows={1}
                disabled={isTyping || !isInitialized}
              />
            </div>
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping || !isInitialized}
              className="px-4 py-3 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl text-white font-medium hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {/* Sidebar - Context Panel */}
      <div className="lg:w-80 space-y-4">
        {/* AI Context Info */}
        <AIContextPanel context={aiContext} />
        
        {/* Quick Stats */}
        <QuickStatsPanel stats={stats} />
        
        {/* Alerts */}
        {lowStockProducts.length > 0 && (
          <AlertsPanel products={lowStockProducts} />
        )}
      </div>
    </div>
  );
}

// ==================== MESSAGE BUBBLE ====================

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === 'user';
  
  return (
    <div className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
        isUser 
          ? 'bg-gradient-to-br from-emerald-500 to-emerald-600' 
          : 'bg-gradient-to-br from-primary-500 to-accent-500'
      }`}>
        <span className="text-sm">{isUser ? '👤' : '🤖'}</span>
      </div>
      
      {/* Message Content */}
      <div className={`max-w-[80%] ${isUser ? 'items-end' : 'items-start'}`}>
        <div className={`rounded-2xl px-4 py-3 ${
          isUser 
            ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-tr-md' 
            : 'glass border border-slate-700/50 text-slate-200 rounded-tl-md'
        }`}>
          <p className="text-sm whitespace-pre-wrap">{message.content}</p>
        </div>
        
        {/* Timestamp & Context */}
        <div className={`flex items-center gap-2 mt-1 text-xs text-slate-500 ${isUser ? 'justify-end' : ''}`}>
          <span>{message.timestamp.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</span>
          {message.context && (
            <>
              <span>•</span>
              <span className="text-primary-400/70">{message.context}</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ==================== QUICK ACTION ====================

function QuickAction({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex-shrink-0 px-3 py-1.5 text-xs font-medium text-slate-300 bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 rounded-lg transition-colors whitespace-nowrap"
    >
      {label}
    </button>
  );
}

// ==================== AI CONTEXT PANEL ====================

function AIContextPanel({ context }: { context: any }) {
  return (
    <div className="glass rounded-2xl p-4 border border-slate-700/50">
      <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
        <span>🧠</span>
        AI Context
      </h3>
      
      {context ? (
        <div className="space-y-3">
          <div className="text-xs text-slate-400">
            <span className="text-slate-500">Last Update:</span>{' '}
            {new Date(context.lastUpdated).toLocaleTimeString('id-ID')}
          </div>
          
          <div>
            <span className="text-xs text-slate-500">Data Tersedia:</span>
            <div className="flex flex-wrap gap-1 mt-1">
              <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                {context.productCount} Produk
              </span>
              <span className="text-xs px-2 py-0.5 rounded bg-primary-500/20 text-primary-400">
                {context.scanCount} Scan
              </span>
              <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-400">
                {context.transactionCount} Transaksi
              </span>
            </div>
          </div>
          
          {context.insights && context.insights.length > 0 && (
            <div>
              <span className="text-xs text-slate-500">Active Insights:</span>
              <div className="mt-1 space-y-1">
                {context.insights.slice(0, 2).map((insight: string, i: number) => (
                  <p key={i} className="text-xs text-slate-400 line-clamp-2">
                    • {insight}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <p className="text-xs text-slate-500">Loading context...</p>
      )}
    </div>
  );
}

// ==================== QUICK STATS PANEL ====================

function QuickStatsPanel({ stats }: { stats: any }) {
  if (!stats) return null;
  
  return (
    <div className="glass rounded-2xl p-4 border border-slate-700/50">
      <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
        <span>📊</span>
        Quick Stats
      </h3>
      
      <div className="grid grid-cols-2 gap-3">
        <div className="text-center p-3 rounded-lg bg-slate-800/50">
          <div className="text-lg font-bold text-white">{stats.totalProducts}</div>
          <div className="text-xs text-slate-400">Produk</div>
        </div>
        <div className="text-center p-3 rounded-lg bg-slate-800/50">
          <div className="text-lg font-bold text-emerald-400">
            {formatNumber(stats.totalStock || 0)}
          </div>
          <div className="text-xs text-slate-400">Total Stok</div>
        </div>
        <div className="text-center p-3 rounded-lg bg-slate-800/50 col-span-2">
          <div className="text-lg font-bold text-amber-400">
            {formatCurrency(stats.totalValue || 0)}
          </div>
          <div className="text-xs text-slate-400">Nilai Inventori</div>
        </div>
      </div>
    </div>
  );
}

// ==================== ALERTS PANEL ====================

function AlertsPanel({ products }: { products: any[] }) {
  return (
    <div className="glass rounded-2xl p-4 border border-red-500/30 bg-red-500/5">
      <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
        <span>⚠️</span>
        Alert: Low Stock
        <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-red-500/20 text-red-400">
          {products.length}
        </span>
      </h3>
      
      <div className="space-y-2">
        {products.slice(0, 3).map((product) => (
          <div 
            key={product.id}
            className="flex items-center justify-between p-2 rounded-lg bg-slate-800/50"
          >
            <span className="text-xs text-slate-300 truncate">{product.name}</span>
            <span className="text-xs font-medium text-red-400">
              {product.stock}/{product.minStock}
            </span>
          </div>
        ))}
        {products.length > 3 && (
          <p className="text-xs text-slate-500 text-center">
            +{products.length - 3} lainnya
          </p>
        )}
      </div>
    </div>
  );
}
