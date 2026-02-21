// Exports untuk semua store dan services
// Entry point untuk integrasi ekosistem Nusantara Vision

// ==================== STORE ====================
export * from './store/types';
export * from './store/events';
export { 
  useNusantaraStore,
  useProducts,
  useDashboardStats,
  useLowStockAlerts,
  useTopProducts,
  useDailySales,
  useChatMessages,
  useStoreAIContext,
  useScanHistory,
  useTransactions
} from './store/nusantara-store';

// ==================== SERVICES ====================
export { scannerService, analyzeScanSession } from './services/scanner-service';
export { stockService, setupStockEventHandlers, formatStockStatus } from './services/stock-service';
export { 
  dashboardService, 
  setupDashboardEventHandlers,
  formatCurrency,
  formatGrowth,
  formatNumber 
} from './services/dashboard-service';

// ==================== AI ====================
export { 
  buildAIPromptWithContext,
  generateAIResponse,
  handleStockQuery,
  handleSalesQuery,
  handleProductQuery,
  handleRecommendation
} from './ai/integration-service';
