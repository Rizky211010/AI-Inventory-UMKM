"use client";

// Integrated Dashboard Page
// Dashboard dengan data real-time dari ekosistem terintegrasi

import React, { useEffect, useState } from 'react';
import { 
  useIntegration, 
  useRealtimeStats, 
  useRealtimeLowStock,
  useEventStream 
} from '@/lib/providers/integration-provider';
import { DashboardService, formatCurrency, formatNumber } from '@/lib/services/dashboard-service';
import { 
  IntegrationFlowDiagram, 
  IntegrationStatusBadge,
  DataFlowIndicator 
} from '@/components/integration/IntegrationFlow';
import { Product } from '@/lib/store/types';

// ==================== MAIN DASHBOARD CONTENT ====================

// Extended stats type
interface ExtendedStats {
  todaySales: number;
  todayTransactions: number;
  todayProfit: number;
  productsSold: number;
  salesGrowth: number;
  transactionGrowth: number;
  totalProducts: number;
  totalStock: number;
  totalValue: number;
  lowStockCount: number;
}

export default function DashboardContent() {
  const { isInitialized, refreshDashboard, lastEvent } = useIntegration();
  const rawStats = useRealtimeStats();
  const lowStockProducts = useRealtimeLowStock();
  const events = useEventStream();
  
  // Local state for additional data
  const [healthScore, setHealthScore] = useState(0);
  const [insights, setInsights] = useState<string[]>([]);
  const [stats, setStats] = useState<ExtendedStats | null>(null);
  
  // Refresh on mount and periodically
  useEffect(() => {
    if (isInitialized) {
      refreshDashboard();
      
      // Update health score and insights
      const updateData = () => {
        setHealthScore(DashboardService.calculateBusinessHealth());
        setInsights(DashboardService.generateInsights().slice(0, 3));
        setStats(DashboardService.getStats());
      };
      
      updateData();
      const interval = setInterval(updateData, 5000);
      
      return () => clearInterval(interval);
    }
  }, [isInitialized, refreshDashboard]);
  
  // Update health score when events happen
  useEffect(() => {
    if (lastEvent) {
      setHealthScore(DashboardService.calculateBusinessHealth());
      setInsights(DashboardService.generateInsights().slice(0, 3));
      setStats(DashboardService.getStats());
    }
  }, [lastEvent]);

  return (
    <div className="space-y-8">
      {/* Header dengan Status Integrasi */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard Real-time</h1>
          <p className="text-slate-400">Monitoring terintegrasi seluruh ekosistem</p>
        </div>
        <div className="flex items-center gap-4">
          <DataFlowIndicator />
          <IntegrationStatusBadge />
        </div>
      </div>
      
      {/* Health Score & Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Health Score Card */}
        <div className="lg:col-span-1">
          <HealthScoreCard score={healthScore} />
        </div>
        
        {/* Quick Stats */}
        <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            title="Total Produk"
            value={stats?.totalProducts || 0}
            icon="📦"
            trend="+5%"
            color="primary"
          />
          <StatCard
            title="Total Stok"
            value={formatNumber(stats?.totalStock || 0)}
            icon="🏷️"
            color="emerald"
          />
          <StatCard
            title="Nilai Inventori"
            value={formatCurrency(stats?.totalValue || 0)}
            icon="💰"
            color="amber"
          />
          <StatCard
            title="Stok Rendah"
            value={stats?.lowStockCount || 0}
            icon="⚠️"
            trend={stats?.lowStockCount && stats.lowStockCount > 3 ? "Perlu Restock!" : undefined}
            trendNegative={true}
            color="red"
          />
        </div>
      </div>
      
      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Integration Flow Diagram */}
        <div className="lg:col-span-2">
          <IntegrationFlowDiagram />
        </div>
        
        {/* AI Insights */}
        <div className="lg:col-span-1">
          <AIInsightsCard insights={insights} />
        </div>
      </div>
      
      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Low Stock Alerts */}
        <LowStockAlerts products={lowStockProducts} />
        
        {/* Recent Activity */}
        <RecentActivityCard events={events} />
      </div>
      
      {/* Live Demo Section */}
      <LiveDemoPanel />
    </div>
  );
}

// ==================== HEALTH SCORE CARD ====================

function HealthScoreCard({ score }: { score: number }) {
  const getScoreColor = () => {
    if (score >= 80) return 'text-emerald-500';
    if (score >= 60) return 'text-amber-500';
    return 'text-red-500';
  };
  
  const getScoreLabel = () => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Needs Attention';
    return 'Critical';
  };

  return (
    <div className="glass rounded-2xl p-6 border border-slate-700/50 h-full flex flex-col justify-center">
      <h3 className="text-sm font-medium text-slate-400 mb-4">Business Health</h3>
      <div className="text-center">
        <div className={`text-5xl font-bold ${getScoreColor()}`}>{score}</div>
        <div className="text-sm text-slate-500 mt-1">{getScoreLabel()}</div>
      </div>
      {/* Progress ring visual */}
      <div className="mt-4 relative h-2 bg-slate-800 rounded-full overflow-hidden">
        <div 
          className={`absolute left-0 top-0 h-full rounded-full transition-all duration-500 ${
            score >= 80 ? 'bg-emerald-500' : score >= 60 ? 'bg-amber-500' : 'bg-red-500'
          }`}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}

// ==================== STAT CARD ====================

interface StatCardProps {
  title: string;
  value: string | number;
  icon: string;
  trend?: string;
  trendNegative?: boolean;
  color: 'primary' | 'emerald' | 'amber' | 'red';
}

function StatCard({ title, value, icon, trend, trendNegative, color }: StatCardProps) {
  const bgColors = {
    primary: 'from-primary-500/20 to-primary-600/10',
    emerald: 'from-emerald-500/20 to-emerald-600/10',
    amber: 'from-amber-500/20 to-amber-600/10',
    red: 'from-red-500/20 to-red-600/10'
  };

  return (
    <div className={`glass rounded-xl p-4 border border-slate-700/50 bg-gradient-to-br ${bgColors[color]}`}>
      <div className="flex items-start justify-between mb-2">
        <span className="text-2xl">{icon}</span>
        {trend && (
          <span className={`text-xs px-2 py-0.5 rounded ${
            trendNegative ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'
          }`}>
            {trend}
          </span>
        )}
      </div>
      <div className="text-xl font-bold text-white">{value}</div>
      <div className="text-xs text-slate-400">{title}</div>
    </div>
  );
}

// ==================== AI INSIGHTS CARD ====================

function AIInsightsCard({ insights }: { insights: string[] }) {
  return (
    <div className="glass rounded-2xl p-6 border border-slate-700/50 h-full">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <span className="text-xl">🤖</span>
        AI Insights
      </h3>
      <div className="space-y-3">
        {insights.length > 0 ? (
          insights.map((insight, i) => (
            <div 
              key={i}
              className="p-3 rounded-lg bg-gradient-to-r from-purple-500/10 to-primary-500/10 border border-purple-500/20"
            >
              <p className="text-sm text-slate-300">{insight}</p>
            </div>
          ))
        ) : (
          <div className="text-sm text-slate-500 text-center py-4">
            Menunggu data untuk analisis...
          </div>
        )}
      </div>
      <a 
        href="/chat" 
        className="mt-4 block text-center text-sm text-primary-400 hover:text-primary-300 transition-colors"
      >
        Tanya AI lebih lanjut →
      </a>
    </div>
  );
}

// ==================== LOW STOCK ALERTS ====================

function LowStockAlerts({ products }: { products: Product[] }) {
  // Hapus duplikat berdasarkan ID untuk menghindari error React key
  const uniqueProducts = products.filter(
    (product, index, self) => index === self.findIndex((p) => p.id === product.id)
  );

  return (
    <div className="glass rounded-2xl p-6 border border-slate-700/50">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <span className="text-xl">⚠️</span>
        Peringatan Stok Rendah
        {uniqueProducts.length > 0 && (
          <span className="ml-auto text-xs px-2 py-1 rounded-full bg-red-500/20 text-red-400">
            {uniqueProducts.length} item
          </span>
        )}
      </h3>
      
      {uniqueProducts.length > 0 ? (
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {uniqueProducts.map((product) => (
            <div 
              key={product.id}
              className="flex items-center gap-4 p-3 rounded-lg bg-red-500/5 border border-red-500/20"
            >
              <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-lg">
                📦
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-medium text-white">{product.name}</h4>
                <p className="text-xs text-slate-400">{product.category}</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-red-400">{product.stock}</div>
                <div className="text-xs text-slate-500">/ {product.minStock} min</div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-slate-500">
          <span className="text-3xl block mb-2">✅</span>
          <p className="text-sm">Semua stok dalam kondisi aman</p>
        </div>
      )}
    </div>
  );
}

// ==================== RECENT ACTIVITY ====================

function RecentActivityCard({ events }: { events: any[] }) {
  const eventConfig: Record<string, { icon: string; color: string; label: string }> = {
    'SCAN_COMPLETED': { icon: '📷', color: 'text-primary-400', label: 'Scan selesai' },
    'STOCK_UPDATED': { icon: '📦', color: 'text-emerald-400', label: 'Stok diperbarui' },
    'TRANSACTION_CREATED': { icon: '💰', color: 'text-amber-400', label: 'Transaksi baru' },
    'LOW_STOCK_ALERT': { icon: '⚠️', color: 'text-red-400', label: 'Peringatan stok' },
    'DASHBOARD_REFRESH': { icon: '📊', color: 'text-cyan-400', label: 'Dashboard refresh' },
    'AI_CONTEXT_UPDATE': { icon: '🤖', color: 'text-purple-400', label: 'AI context update' }
  };

  return (
    <div className="glass rounded-2xl p-6 border border-slate-700/50">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <span className="text-xl">📋</span>
        Aktivitas Terbaru
      </h3>
      
      {events.length > 0 ? (
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {events.slice(0, 10).map((event, i) => {
            const config = eventConfig[event.type] || { icon: '📡', color: 'text-slate-400', label: event.type };
            const time = new Date(event.timestamp).toLocaleTimeString('id-ID');
            
            return (
              <div 
                key={i}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800/50 transition-colors"
              >
                <span className="text-lg">{config.icon}</span>
                <div className="flex-1">
                  <span className={`text-sm font-medium ${config.color}`}>{config.label}</span>
                  {event.payload?.productName && (
                    <span className="text-xs text-slate-500 ml-2">
                      - {event.payload.productName}
                    </span>
                  )}
                </div>
                <span className="text-xs text-slate-500">{time}</span>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-8 text-slate-500">
          <span className="text-3xl block mb-2">📭</span>
          <p className="text-sm">Belum ada aktivitas</p>
        </div>
      )}
    </div>
  );
}

// ==================== LIVE DEMO PANEL ====================

function LiveDemoPanel() {
  const { scanOnce, addStock, reduceStock, refreshDashboard, isScanning } = useIntegration();
  const [demoLog, setDemoLog] = useState<string[]>([]);
  
  const addLog = (message: string) => {
    setDemoLog(prev => [...prev.slice(-4), `[${new Date().toLocaleTimeString()}] ${message}`]);
  };
  
  const handleDemoScan = async () => {
    addLog('🔄 Memulai scan produk...');
    const result = await scanOnce();
    if (result) {
      addLog(`✅ Terdeteksi: ${result.productName} (${(result.confidence * 100).toFixed(0)}%)`);
    }
  };
  
  const handleDemoAddStock = () => {
    // Simulasi add stock ke produk pertama
    const demoProductId = 'demo-product-1';
    addStock(demoProductId, 10, 'Demo restock');
    addLog('📦 +10 stok ditambahkan');
    refreshDashboard();
  };
  
  const handleDemoSale = () => {
    const demoProductId = 'demo-product-1';
    reduceStock(demoProductId, 3, 'Demo penjualan');
    addLog('💰 -3 stok (penjualan)');
    refreshDashboard();
  };

  return (
    <div className="glass rounded-2xl p-6 border border-slate-700/50">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <span className="text-xl">🎮</span>
        Demo Integrasi Live
        <span className="text-xs px-2 py-1 rounded-full bg-accent-500/20 text-accent-400 ml-2">
          Interactive
        </span>
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Action Buttons */}
        <div className="space-y-3">
          <p className="text-sm text-slate-400 mb-4">
            Klik tombol untuk melihat bagaimana data mengalir antar modul:
          </p>
          
          <button
            onClick={handleDemoScan}
            disabled={isScanning}
            className="w-full flex items-center gap-3 p-3 rounded-xl bg-primary-500/20 hover:bg-primary-500/30 border border-primary-500/30 transition-colors disabled:opacity-50"
          >
            <span className="text-xl">📷</span>
            <div className="text-left">
              <div className="text-sm font-medium text-white">Scan Produk</div>
              <div className="text-xs text-slate-400">Scanner → Stok → Dashboard</div>
            </div>
          </button>
          
          <button
            onClick={handleDemoAddStock}
            className="w-full flex items-center gap-3 p-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 transition-colors"
          >
            <span className="text-xl">➕</span>
            <div className="text-left">
              <div className="text-sm font-medium text-white">Restock Produk</div>
              <div className="text-xs text-slate-400">Stok → Dashboard → AI</div>
            </div>
          </button>
          
          <button
            onClick={handleDemoSale}
            className="w-full flex items-center gap-3 p-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/30 transition-colors"
          >
            <span className="text-xl">💰</span>
            <div className="text-left">
              <div className="text-sm font-medium text-white">Simulasi Penjualan</div>
              <div className="text-xs text-slate-400">Stok → Transaksi → Dashboard</div>
            </div>
          </button>
        </div>
        
        {/* Demo Log */}
        <div className="bg-slate-900/50 rounded-xl p-4 font-mono text-xs">
          <div className="text-slate-500 mb-2">// Demo Log</div>
          <div className="space-y-1">
            {demoLog.length > 0 ? (
              demoLog.map((log, i) => (
                <div key={i} className="text-slate-300">{log}</div>
              ))
            ) : (
              <div className="text-slate-600">Klik tombol untuk memulai demo...</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
