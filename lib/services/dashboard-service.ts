// Dashboard Integration Service
// Menerima data dari Scanner dan Stok, mengirim konteks ke AI Chat

import { 
  DashboardStats, 
  DailySales, 
  TopProduct, 
  LowStockAlert,
  AIContext,
  Transaction,
  Product
} from '../store/types';
import { useNusantaraStore } from '../store/nusantara-store';
import { eventBus } from '../store/events';

// ==================== DASHBOARD SERVICE ====================

export class DashboardService {
  private refreshCallbacks: Set<() => void> = new Set();

  // Subscribe ke dashboard refresh
  onRefresh(callback: () => void): () => void {
    this.refreshCallbacks.add(callback);
    return () => this.refreshCallbacks.delete(callback);
  }

  // Manual trigger refresh
  refresh(): void {
    const store = useNusantaraStore.getState();
    store.refreshDashboard();
    
    // Notify all subscribers
    this.refreshCallbacks.forEach(cb => cb());
    
    console.log('[Dashboard] Refreshed with latest data');
  }

  // Get current stats
  getStats(): DashboardStats {
    return useNusantaraStore.getState().dashboardStats;
  }

  // Get daily sales data (untuk grafik)
  getDailySales(): DailySales[] {
    return useNusantaraStore.getState().dailySales;
  }

  // Get top products
  getTopProducts(): TopProduct[] {
    return useNusantaraStore.getState().topProducts;
  }

  // Get low stock alerts
  getLowStockAlerts(): LowStockAlert[] {
    return useNusantaraStore.getState().lowStockAlerts;
  }

  // Get comprehensive AI context
  getAIContext(): AIContext {
    return useNusantaraStore.getState().getAIContext();
  }

  // Calculate real-time metrics
  getRealTimeMetrics(): {
    salesPerHour: number;
    transactionsPerHour: number;
    avgTransactionValue: number;
    peakHour: number;
  } {
    const store = useNusantaraStore.getState();
    const transactions = store.transactions;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const todayTx = transactions.filter((t: Transaction) => new Date(t.timestamp) >= today);
    const currentHour = new Date().getHours();
    const hoursOpen = Math.max(1, currentHour - 6); // Assume buka jam 6 pagi
    
    const salesPerHour = todayTx.reduce((sum: number, t: Transaction) => sum + t.total, 0) / hoursOpen;
    const transactionsPerHour = todayTx.length / hoursOpen;
    const avgTransactionValue = todayTx.length > 0 
      ? todayTx.reduce((sum: number, t: Transaction) => sum + t.total, 0) / todayTx.length 
      : 0;

    // Find peak hour
    const hourCounts: Record<number, number> = {};
    todayTx.forEach((t: Transaction) => {
      const hour = new Date(t.timestamp).getHours();
      hourCounts[hour] = (hourCounts[hour] || 0) + 1;
    });
    
    const peakHour = Object.entries(hourCounts)
      .sort((a, b) => b[1] - a[1])[0]?.[0] || currentHour;

    return {
      salesPerHour: Math.round(salesPerHour),
      transactionsPerHour: Math.round(transactionsPerHour * 10) / 10,
      avgTransactionValue: Math.round(avgTransactionValue),
      peakHour: Number(peakHour)
    };
  }

  // Get business health score (0-100)
  getBusinessHealthScore(): {
    score: number;
    factors: { name: string; score: number; weight: number }[];
  } {
    const stats = this.getStats();
    const lowStock = this.getLowStockAlerts();
    const dailySales = this.getDailySales();
    
    const factors = [];
    
    // Factor 1: Sales Growth (30%)
    const salesGrowthScore = Math.min(100, Math.max(0, 50 + stats.salesGrowth * 2));
    factors.push({ name: 'Pertumbuhan Penjualan', score: salesGrowthScore, weight: 0.3 });
    
    // Factor 2: Stock Health (25%)
    const store = useNusantaraStore.getState();
    const totalProducts = store.products.length;
    const criticalCount = lowStock.filter(a => a.urgency === 'critical').length;
    const stockHealthScore = totalProducts > 0 
      ? ((totalProducts - criticalCount) / totalProducts) * 100 
      : 100;
    factors.push({ name: 'Kesehatan Stok', score: stockHealthScore, weight: 0.25 });
    
    // Factor 3: Transaction Volume (25%)
    const avgTransactions = dailySales.reduce((sum, d) => sum + d.transactions, 0) / Math.max(1, dailySales.length);
    const txVolumeScore = Math.min(100, (stats.todayTransactions / Math.max(1, avgTransactions)) * 100);
    factors.push({ name: 'Volume Transaksi', score: txVolumeScore, weight: 0.25 });
    
    // Factor 4: Profit Margin (20%)
    const profitMarginScore = stats.todaySales > 0 
      ? (stats.todayProfit / stats.todaySales) * 100 * 4 // Scale up (25% margin = 100 score)
      : 50;
    factors.push({ name: 'Margin Keuntungan', score: Math.min(100, profitMarginScore), weight: 0.2 });

    const totalScore = factors.reduce((sum, f) => sum + f.score * f.weight, 0);

    return {
      score: Math.round(totalScore),
      factors
    };
  }

  // Get insights for AI
  generateInsights(): string[] {
    const insights: string[] = [];
    const stats = this.getStats();
    const lowStock = this.getLowStockAlerts();
    const topProducts = this.getTopProducts();
    const health = this.getBusinessHealthScore();

    // Sales insights
    if (stats.salesGrowth > 10) {
      insights.push(`📈 Penjualan naik ${stats.salesGrowth.toFixed(1)}% dari kemarin - momentum bagus!`);
    } else if (stats.salesGrowth < -10) {
      insights.push(`📉 Penjualan turun ${Math.abs(stats.salesGrowth).toFixed(1)}% - perlu strategi promosi`);
    }

    // Stock insights
    const criticalStock = lowStock.filter(a => a.urgency === 'critical');
    if (criticalStock.length > 0) {
      insights.push(`🚨 ${criticalStock.length} produk habis stok: ${criticalStock.map(s => s.name).slice(0, 3).join(', ')}`);
    }

    // Top product insight
    if (topProducts.length > 0) {
      insights.push(`⭐ Best seller: ${topProducts[0].name} (${topProducts[0].quantitySold} terjual)`);
    }

    // Health score insight
    if (health.score >= 80) {
      insights.push(`✅ Skor kesehatan bisnis: ${health.score}/100 - Excellent!`);
    } else if (health.score >= 60) {
      insights.push(`👍 Skor kesehatan bisnis: ${health.score}/100 - Good`);
    } else {
      insights.push(`⚠️ Skor kesehatan bisnis: ${health.score}/100 - Perlu perhatian`);
    }

    return insights;
  }
}

// Singleton instance
export const dashboardService = new DashboardService();

// ==================== STATIC HELPER METHODS ====================
// Untuk akses cepat dari komponen

export namespace DashboardService {
  export function formatCurrency(value: number): string {
    return `Rp ${value.toLocaleString('id-ID')}`;
  }

  export function formatNumber(value: number): string {
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(1)}M`;
    }
    if (value >= 1000) {
      return `${(value / 1000).toFixed(1)}K`;
    }
    return value.toString();
  }

  export function formatGrowth(value: number): string {
    const sign = value >= 0 ? '+' : '';
    return `${sign}${value.toFixed(1)}%`;
  }

  export function calculateBusinessHealth(): number {
    return dashboardService.getBusinessHealthScore().score;
  }

  export function generateInsights(): string[] {
    return dashboardService.generateInsights();
  }

  export function getStats() {
    const store = useNusantaraStore.getState();
    const products = store.products;
    const lowStockAlerts = store.lowStockAlerts;
    
    return {
      ...store.dashboardStats,
      totalProducts: products.length,
      totalStock: products.reduce((sum: number, p: Product) => sum + p.stock, 0),
      totalValue: products.reduce((sum: number, p: Product) => sum + (p.stock * p.price), 0),
      lowStockCount: lowStockAlerts.length
    };
  }
}

// ==================== DASHBOARD EVENT HANDLERS ====================
// Auto-update saat ada event dari modul lain

export function setupDashboardEventHandlers(): () => void {
  // Listen untuk semua stock updates
  const unsubStock = eventBus.on('STOCK_UPDATED', () => {
    console.log('[Dashboard] Stock updated, refreshing...');
    dashboardService.refresh();
  });

  // Listen untuk transaction created
  const unsubTx = eventBus.on('TRANSACTION_CREATED', () => {
    console.log('[Dashboard] New transaction, refreshing...');
    dashboardService.refresh();
  });

  // Listen untuk scan completed
  const unsubScan = eventBus.on('SCAN_COMPLETED', () => {
    console.log('[Dashboard] Scan completed, refreshing...');
    dashboardService.refresh();
  });

  return () => {
    unsubStock();
    unsubTx();
    unsubScan();
  };
}

// ==================== DASHBOARD FORMATTERS ====================

export function formatCurrency(value: number): string {
  return `Rp ${value.toLocaleString('id-ID')}`;
}

export function formatGrowth(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}%`;
}

export function formatNumber(value: number): string {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}K`;
  }
  return value.toString();
}
