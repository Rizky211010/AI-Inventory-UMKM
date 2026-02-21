// AI Integration Service
// Menyediakan konteks cerdas untuk AI Chat dari semua modul

import { AIContext, ChatMessage } from '../store/types';
import { useNusantaraStore } from '../store/nusantara-store';

// ==================== AI PROMPT BUILDER ====================
// Membangun prompt dengan konteks dari seluruh ekosistem

export function buildAIPromptWithContext(
  userMessage: string, 
  context: AIContext
): string {
  const contextSummary = generateContextSummary(context);
  
  return `
Kamu adalah asisten AI untuk "Nusantara Vision", platform manajemen warung berbasis AI.
Kamu memiliki akses ke data real-time dari seluruh sistem.

=== KONTEKS TERKINI ===
${contextSummary}

=== KEMAMPUAN ===
- Menganalisis data penjualan dan memberikan insight
- Memprediksi kebutuhan stok berdasarkan tren
- Memberikan rekomendasi produk dan strategi
- Menjawab pertanyaan tentang transaksi dan stok
- Membantu troubleshooting sistem scanner

=== PESAN PENGGUNA ===
${userMessage}

Jawab dalam Bahasa Indonesia dengan singkat, informatif, dan actionable.
Gunakan data dari konteks untuk mendukung jawabanmu.
`;
}

// ==================== CONTEXT SUMMARY GENERATOR ====================
function generateContextSummary(context: AIContext): string {
  const parts: string[] = [];

  // Dashboard Stats
  if (context.dashboardStats) {
    const stats = context.dashboardStats;
    parts.push(`
📊 STATISTIK HARI INI:
- Penjualan: Rp ${stats.todaySales.toLocaleString('id-ID')}
- Transaksi: ${stats.todayTransactions} kali
- Keuntungan: Rp ${stats.todayProfit.toLocaleString('id-ID')}
- Produk terjual: ${stats.productsSold} item
- Pertumbuhan: ${stats.salesGrowth > 0 ? '+' : ''}${stats.salesGrowth.toFixed(1)}%
`);
  }

  // Low Stock Alerts
  if (context.lowStockAlerts && context.lowStockAlerts.length > 0) {
    const alerts = context.lowStockAlerts;
    const critical = alerts.filter(a => a.urgency === 'critical');
    const warning = alerts.filter(a => a.urgency === 'warning');
    
    parts.push(`
⚠️ PERINGATAN STOK:
- Stok kritis (habis): ${critical.length} produk
- Stok menipis: ${warning.length} produk
- Total perlu restock: ${alerts.length} produk
${critical.length > 0 ? `Produk habis: ${critical.map(a => a.name).join(', ')}` : ''}
`);
  }

  // Top Products
  if (context.topProducts && context.topProducts.length > 0) {
    const top3 = context.topProducts.slice(0, 3);
    parts.push(`
🏆 PRODUK TERLARIS MINGGU INI:
${top3.map((p, i) => `${i + 1}. ${p.name} - ${p.quantitySold} terjual (Rp ${p.revenue.toLocaleString('id-ID')})`).join('\n')}
`);
  }

  // Sales Trend
  if (context.salesTrend && context.salesTrend.length > 0) {
    const totalWeek = context.salesTrend.reduce((sum, d) => sum + d.sales, 0);
    const avgDaily = totalWeek / 7;
    const bestDay = context.salesTrend.reduce((best, curr) => 
      curr.sales > best.sales ? curr : best
    );
    
    parts.push(`
📈 TREN PENJUALAN 7 HARI:
- Total minggu ini: Rp ${totalWeek.toLocaleString('id-ID')}
- Rata-rata harian: Rp ${Math.round(avgDaily).toLocaleString('id-ID')}
- Hari terbaik: ${bestDay.day} (Rp ${bestDay.sales.toLocaleString('id-ID')})
`);
  }

  // Recent Scans
  if (context.recentScans && context.recentScans.length > 0) {
    const lastScan = context.recentScans[0];
    const scanCount = context.recentScans.length;
    
    parts.push(`
📷 AKTIVITAS SCANNER:
- Scan terbaru: ${lastScan.productName} (${(lastScan.confidence * 100).toFixed(0)}% akurasi)
- Total scan tercatat: ${scanCount} item
`);
  }

  // Stock Status
  if (context.totalProducts) {
    parts.push(`
📦 STATUS INVENTORI:
- Total produk: ${context.totalProducts} item
- Stok kritis: ${context.criticalStockCount || 0} produk
`);
  }

  // Recent Stock Movements
  if (context.recentStockMovements && context.recentStockMovements.length > 0) {
    const recentMoves = context.recentStockMovements.slice(0, 3);
    parts.push(`
🔄 PERGERAKAN STOK TERBARU:
${recentMoves.map(m => `- ${m.productName}: ${m.type === 'in' ? '+' : '-'}${m.quantity} (${m.source})`).join('\n')}
`);
  }

  // Recent Transactions
  if (context.recentTransactions && context.recentTransactions.length > 0) {
    const recentTx = context.recentTransactions.slice(0, 3);
    parts.push(`
💰 TRANSAKSI TERBARU:
${recentTx.map(t => `- Rp ${t.total.toLocaleString('id-ID')} (${t.items.length} item, ${t.source})`).join('\n')}
`);
  }

  parts.push(`\n⏱️ Data terakhir diperbarui: ${new Date(context.lastUpdated).toLocaleString('id-ID')}`);

  return parts.join('\n');
}

// ==================== AI QUERY HANDLERS ====================
// Handler untuk berbagai jenis pertanyaan

export interface AIQueryResult {
  answer: string;
  data?: unknown;
  suggestions?: string[];
}

export function handleStockQuery(context: AIContext): AIQueryResult {
  const alerts = context.lowStockAlerts || [];
  const critical = alerts.filter(a => a.urgency === 'critical');
  const warning = alerts.filter(a => a.urgency === 'warning');

  let answer = '';
  
  if (critical.length > 0) {
    answer = `⚠️ Ada ${critical.length} produk yang stoknya habis dan perlu segera di-restock:\n`;
    answer += critical.map(a => `• ${a.name} (sisa: ${a.currentStock})`).join('\n');
  } else if (warning.length > 0) {
    answer = `Stok Anda dalam kondisi cukup baik, tapi ada ${warning.length} produk yang perlu diperhatikan:\n`;
    answer += warning.map(a => `• ${a.name} (sisa: ${a.currentStock}/${a.minStock})`).join('\n');
  } else {
    answer = '✅ Semua stok dalam kondisi baik! Tidak ada produk yang perlu di-restock saat ini.';
  }

  return {
    answer,
    data: { critical, warning, total: alerts.length },
    suggestions: [
      'Lihat semua stok',
      'Prediksi kebutuhan restock',
      'Produk paling sering habis'
    ]
  };
}

export function handleSalesQuery(context: AIContext): AIQueryResult {
  const stats = context.dashboardStats;
  const trend = context.salesTrend || [];
  
  if (!stats) {
    return { answer: 'Data penjualan belum tersedia.' };
  }

  const totalWeek = trend.reduce((sum, d) => sum + d.sales, 0);
  const avgDaily = totalWeek / Math.max(trend.length, 1);
  
  let trendAnalysis = '';
  if (stats.salesGrowth > 10) {
    trendAnalysis = '📈 Penjualan meningkat signifikan! Pertahankan momentum ini.';
  } else if (stats.salesGrowth > 0) {
    trendAnalysis = '📈 Penjualan sedikit meningkat dari kemarin.';
  } else if (stats.salesGrowth < -10) {
    trendAnalysis = '📉 Penjualan menurun cukup signifikan. Mungkin perlu strategi promosi.';
  } else {
    trendAnalysis = '➡️ Penjualan relatif stabil.';
  }

  const answer = `
💰 **Ringkasan Penjualan**

Hari ini:
• Total: Rp ${stats.todaySales.toLocaleString('id-ID')}
• Transaksi: ${stats.todayTransactions} kali
• Keuntungan: Rp ${stats.todayProfit.toLocaleString('id-ID')}

Minggu ini:
• Total: Rp ${totalWeek.toLocaleString('id-ID')}
• Rata-rata harian: Rp ${Math.round(avgDaily).toLocaleString('id-ID')}

${trendAnalysis}
`;

  return {
    answer,
    data: { stats, trend, totalWeek, avgDaily },
    suggestions: [
      'Produk terlaris',
      'Jam ramai penjualan',
      'Prediksi minggu depan'
    ]
  };
}

export function handleProductQuery(context: AIContext): AIQueryResult {
  const topProducts = context.topProducts || [];
  
  if (topProducts.length === 0) {
    return { answer: 'Belum ada data produk terlaris.' };
  }

  const top5 = topProducts.slice(0, 5);
  const totalRevenue = top5.reduce((sum, p) => sum + p.revenue, 0);

  const answer = `
🏆 **5 Produk Terlaris Minggu Ini**

${top5.map((p, i) => {
  const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}.`;
  return `${medal} ${p.name}\n   ${p.quantitySold} terjual • Rp ${p.revenue.toLocaleString('id-ID')}`;
}).join('\n\n')}

Total kontribusi: Rp ${totalRevenue.toLocaleString('id-ID')}
`;

  return {
    answer,
    data: { topProducts: top5, totalRevenue },
    suggestions: [
      'Produk kurang laku',
      'Rekomendasi promo',
      'Analisis margin'
    ]
  };
}

export function handleRecommendation(context: AIContext): AIQueryResult {
  const recommendations: string[] = [];

  // Berdasarkan stok
  const criticalStock = context.lowStockAlerts?.filter(a => a.urgency === 'critical') || [];
  if (criticalStock.length > 0) {
    recommendations.push(`🚨 **Restock Segera**: ${criticalStock.map(s => s.name).join(', ')} sudah habis!`);
  }

  // Berdasarkan sales trend
  const stats = context.dashboardStats;
  if (stats && stats.salesGrowth < -5) {
    recommendations.push('📢 **Promosi Disarankan**: Penjualan menurun, coba buat promo menarik.');
  }

  // Berdasarkan top products
  const topProducts = context.topProducts || [];
  if (topProducts.length > 0) {
    const topProduct = topProducts[0];
    recommendations.push(`⭐ **Tambah Stok Best Seller**: ${topProduct.name} sangat laris, pastikan stok cukup.`);
  }

  // Default recommendations
  if (recommendations.length === 0) {
    recommendations.push('✅ Bisnis berjalan baik! Tetap monitor stok dan penjualan.');
  }

  return {
    answer: `
💡 **Rekomendasi untuk Warung Anda**

${recommendations.join('\n\n')}
`,
    suggestions: [
      'Analisis lebih detail',
      'Prediksi minggu depan',
      'Tips tingkatkan penjualan'
    ]
  };
}

// ==================== AI RESPONSE GENERATOR ====================
// Menentukan handler yang tepat berdasarkan intent

export function generateAIResponse(
  userMessage: string, 
  context: AIContext
): AIQueryResult {
  const message = userMessage.toLowerCase();

  // Intent detection
  if (message.includes('stok') || message.includes('stock') || message.includes('restock')) {
    return handleStockQuery(context);
  }
  
  if (message.includes('penjualan') || message.includes('sales') || message.includes('jual')) {
    return handleSalesQuery(context);
  }
  
  if (message.includes('produk') || message.includes('laris') || message.includes('terlaris')) {
    return handleProductQuery(context);
  }
  
  if (message.includes('rekomendasi') || message.includes('saran') || message.includes('tips')) {
    return handleRecommendation(context);
  }

  // Default: general summary
  return {
    answer: `
Halo! Saya asisten AI Nusantara Vision. Saya dapat membantu Anda dengan:

📊 **Penjualan** - "Bagaimana penjualan hari ini?"
📦 **Stok** - "Produk apa yang perlu restock?"
🏆 **Produk** - "Apa produk terlaris?"
💡 **Rekomendasi** - "Beri saran untuk warung saya"

Silakan tanyakan apa saja tentang warung Anda!
`,
    suggestions: [
      'Bagaimana penjualan hari ini?',
      'Stok apa yang menipis?',
      'Produk terlaris minggu ini'
    ]
  };
}
