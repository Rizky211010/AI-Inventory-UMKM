import { create, StateCreator } from 'zustand';
import { persist, PersistOptions } from 'zustand/middleware';
import { 
  Product, 
  StockMovement, 
  ScanResult, 
  Transaction,
  DashboardStats,
  DailySales,
  TopProduct,
  LowStockAlert,
  AIContext,
  ChatMessage,
  ScanSession,
  ProductCategory
} from './types';
import { 
  emitScanCompleted, 
  emitStockUpdated, 
  emitTransactionCreated,
  emitLowStockAlert,
  emitDashboardRefresh,
  emitAIContextUpdate
} from './events';

// ==================== INTERFACES ====================
interface NusantaraState {
  // Products & Stock
  products: Product[];
  stockMovements: StockMovement[];
  
  // Scan Data
  scanHistory: ScanResult[];
  currentScanSession: ScanSession | null;
  
  // Transactions
  transactions: Transaction[];
  
  // Dashboard
  dashboardStats: DashboardStats;
  dailySales: DailySales[];
  topProducts: TopProduct[];
  lowStockAlerts: LowStockAlert[];
  
  // AI Chat
  chatMessages: ChatMessage[];
  aiContext: AIContext;
  
  // Integration flags
  lastSyncTime: Date | null;
  isProcessing: boolean;
}

// Transaction Item type for internal use
interface TransactionItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  subtotal: number;
}

interface NusantaraActions {
  // ==================== SCANNER ACTIONS ====================
  // Scanner → Stok: Hasil scan otomatis dikirim ke modul stok
  processScanResult: (scan: Omit<ScanResult, 'id' | 'timestamp' | 'processed'>) => Promise<ScanResult>;
  startScanSession: () => void;
  endScanSession: () => void;
  
  // ==================== STOCK ACTIONS ====================
  // Mengelola produk dan stok
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => Product;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  updateStock: (productId: string, quantity: number, type: 'in' | 'out', source: 'scan' | 'manual') => void;
  checkLowStock: () => void;
  
  // ==================== TRANSACTION ACTIONS ====================
  // Stok → Dashboard: Setiap perubahan langsung sinkron
  createTransaction: (items: { productId: string; quantity: number }[], paymentMethod: 'cash' | 'qris' | 'transfer', source: 'scan' | 'manual') => Transaction;
  
  // ==================== DASHBOARD ACTIONS ====================
  // Menghitung dan memperbarui statistik dashboard
  refreshDashboard: () => void;
  calculateDashboardStats: () => void;
  calculateDailySales: () => void;
  calculateTopProducts: () => void;
  
  // ==================== AI CHAT ACTIONS ====================
  // Dashboard → AI Chat: Konteks terbaru dikirim ke AI
  addChatMessage: (role: 'user' | 'assistant', content: string) => void;
  updateAIContext: () => void;
  getAIContext: () => AIContext;
  clearChatHistory: () => void;
  
  // ==================== INTEGRATION HELPERS ====================
  // AI Chat → Semua Fitur: Akses data dari modul lain
  getProductById: (id: string) => Product | undefined;
  getRecentScans: (limit?: number) => ScanResult[];
  getRecentTransactions: (limit?: number) => Transaction[];
  getStockStatus: () => { total: number; critical: number; warning: number; healthy: number };
  
  // Reset functions
  resetStore: () => void;
}

// ==================== INITIAL STATE ====================
const initialState: NusantaraState = {
  products: [],
  stockMovements: [],
  scanHistory: [],
  currentScanSession: null,
  transactions: [],
  dashboardStats: {
    todaySales: 0,
    todayTransactions: 0,
    todayProfit: 0,
    productsSold: 0,
    salesGrowth: 0,
    transactionGrowth: 0
  },
  dailySales: [],
  topProducts: [],
  lowStockAlerts: [],
  chatMessages: [],
  aiContext: {
    lastUpdated: new Date()
  },
  lastSyncTime: null,
  isProcessing: false
};

// ==================== STORE ====================
const storeCreator: StateCreator<
  NusantaraState & NusantaraActions,
  [],
  [["zustand/persist", any]]
> = (set, get: any) => ({
  ...initialState,

  // ==================== SCANNER → STOK INTEGRATION ====================
  processScanResult: async (scanData: Omit<ScanResult, 'id' | 'timestamp' | 'processed'>) => {
        set({ isProcessing: true });
        
        const scan: ScanResult = {
          ...scanData,
          id: `scan_${Date.now()}`,
          timestamp: new Date(),
          processed: false
        };

        // Cari produk yang cocok berdasarkan nama
        const state = get();
        let matchedProduct = state.products.find(
          (p: Product) => p.name.toLowerCase().includes(scan.productName.toLowerCase()) ||
               scan.productName.toLowerCase().includes(p.name.toLowerCase())
        );

        // INTEGRASI: Scanner → Stok
        if (!matchedProduct) {
          // Jika produk belum ada → sistem membuat item baru
          matchedProduct = get().addProduct({
            name: scan.productName,
            category: scan.category,
            price: 0, // Akan diupdate manual
            cost: 0,
            stock: 1,
            minStock: 5,
            unit: 'pcs'
          });
          console.log(`[Integration] Scanner → Stok: Produk baru dibuat - ${scan.productName}`);
        } else {
          // Jika sudah ada → sistem memperbarui data stok
          get().updateStock(matchedProduct.id, 1, 'out', 'scan');
          console.log(`[Integration] Scanner → Stok: Stok diperbarui - ${scan.productName}`);
        }

        // Update scan dengan linked product
        const processedScan: ScanResult = {
          ...scan,
          processed: true,
          linkedProductId: matchedProduct.id
        };

        // Update scan history dan session
        set((state: NusantaraState) => ({
          scanHistory: [processedScan, ...state.scanHistory].slice(0, 100),
          currentScanSession: state.currentScanSession ? {
            ...state.currentScanSession,
            results: [...state.currentScanSession.results, processedScan],
            totalScanned: state.currentScanSession.totalScanned + 1,
            successRate: scan.confidence > 0.8 
              ? (state.currentScanSession.successRate + 100) / 2 
              : state.currentScanSession.successRate
          } : null,
          isProcessing: false
        }));

        // Emit event untuk modul lain
        emitScanCompleted(processedScan);
        
        // INTEGRASI: Trigger refresh dashboard
        get().refreshDashboard();

        return processedScan;
      },

      startScanSession: () => {
        const session: ScanSession = {
          id: `session_${Date.now()}`,
          startTime: new Date(),
          results: [],
          totalScanned: 0,
          successRate: 100
        };
        set({ currentScanSession: session });
      },

      endScanSession: () => {
        set((state: NusantaraState) => ({
          currentScanSession: state.currentScanSession ? {
            ...state.currentScanSession,
            endTime: new Date()
          } : null
        }));
      },

      // ==================== STOCK MANAGEMENT ====================
      addProduct: (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
        const product: Product = {
          ...productData,
          id: `prod_${Date.now()}`,
          createdAt: new Date(),
          updatedAt: new Date()
        };
        
        set((state: NusantaraState) => ({
          products: [...state.products, product]
        }));

        // Emit event
        emitStockUpdated({ type: 'product_added', product });
        
        // Check low stock
        get().checkLowStock();
        
        return product;
      },

      updateProduct: (id: string, updates: Partial<Product>) => {
        set((state: NusantaraState) => ({
          products: state.products.map((p: Product) =>
            p.id === id ? { ...p, ...updates, updatedAt: new Date() } : p
          )
        }));
        
        emitStockUpdated({ type: 'product_updated', productId: id, updates });
        get().checkLowStock();
      },

      updateStock: (productId: string, quantity: number, type: 'in' | 'out', source: 'scan' | 'manual') => {
        const state = get();
        const product = state.products.find((p: Product) => p.id === productId);
        if (!product) return;

        const previousStock = product.stock;
        const newStock = type === 'in' 
          ? previousStock + quantity 
          : Math.max(0, previousStock - quantity);

        // Update product stock
        set((state: NusantaraState) => ({
          products: state.products.map((p: Product) => 
            p.id === productId 
              ? { ...p, stock: newStock, updatedAt: new Date() } 
              : p
          )
        }));

        // Record movement
        const movement: StockMovement = {
          id: `mov_${Date.now()}`,
          productId,
          productName: product.name,
          type,
          quantity,
          previousStock,
          newStock,
          source,
          timestamp: new Date()
        };

        set((state: NusantaraState) => ({
          stockMovements: [movement, ...state.stockMovements].slice(0, 200)
        }));

        // INTEGRASI: Stok → Dashboard
        emitStockUpdated({ type: 'stock_changed', movement });
        console.log(`[Integration] Stok → Dashboard: Pergerakan stok tercatat - ${product.name} (${type} ${quantity})`);
        
        // Check dan emit low stock alert
        get().checkLowStock();
        
        // Refresh dashboard
        get().refreshDashboard();
      },

      checkLowStock: () => {
        const state = get();
        const alerts: LowStockAlert[] = [];

        state.products.forEach((product: Product) => {
          if (product.stock <= product.minStock) {
            const urgency: LowStockAlert['urgency'] = 
              product.stock === 0 ? 'critical' :
              product.stock <= product.minStock / 2 ? 'warning' : 'low';

            alerts.push({
              productId: product.id,
              name: product.name,
              currentStock: product.stock,
              minStock: product.minStock,
              urgency
            });
          }
        });

        set({ lowStockAlerts: alerts });

        // Emit alert jika ada perubahan
        if (alerts.length > 0) {
          emitLowStockAlert(alerts);
          console.log(`[Integration] Stok → Dashboard: ${alerts.length} produk stok rendah`);
        }
      },

      // ==================== TRANSACTION MANAGEMENT ====================
      createTransaction: (
        items: { productId: string; quantity: number }[], 
        paymentMethod: 'cash' | 'qris' | 'transfer', 
        source: 'scan' | 'manual'
      ) => {
        const state = get();
        const transactionItems: TransactionItem[] = items.map((item: { productId: string; quantity: number }) => {
          const product = state.products.find((p: Product) => p.id === item.productId);
          if (!product) throw new Error(`Product ${item.productId} not found`);
          
          return {
            productId: item.productId,
            productName: product.name,
            quantity: item.quantity,
            price: product.price,
            subtotal: product.price * item.quantity
          };
        });

        const total = transactionItems.reduce((sum: number, item: TransactionItem) => sum + item.subtotal, 0);
        const profit = transactionItems.reduce((sum: number, item: TransactionItem) => {
          const product = state.products.find((p: Product) => p.id === item.productId);
          return sum + ((product?.price ?? 0) - (product?.cost ?? 0)) * item.quantity;
        }, 0);

        const transaction: Transaction = {
          id: `trx_${Date.now()}`,
          items: transactionItems,
          total,
          profit,
          paymentMethod,
          source,
          timestamp: new Date()
        };

        set((state: NusantaraState) => ({
          transactions: [transaction, ...state.transactions].slice(0, 500)
        }));

        // Update stock untuk setiap item
        items.forEach((item: { productId: string; quantity: number }) => {
          get().updateStock(item.productId, item.quantity, 'out', source);
        });

        // INTEGRASI: Emit transaction event → Dashboard
        emitTransactionCreated(transaction);
        console.log(`[Integration] Transaksi → Dashboard: Rp ${total.toLocaleString()}`);

        // Refresh dashboard
        get().refreshDashboard();

        return transaction;
      },

      // ==================== DASHBOARD INTEGRATION ====================
      refreshDashboard: () => {
        get().calculateDashboardStats();
        get().calculateDailySales();
        get().calculateTopProducts();
        get().checkLowStock();
        
        // INTEGRASI: Dashboard → AI Chat
        get().updateAIContext();
        
        set({ lastSyncTime: new Date() });
        emitDashboardRefresh();
        
        console.log('[Integration] Dashboard → AI Chat: Konteks diperbarui');
      },

      calculateDashboardStats: () => {
        const state = get();
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        // Filter transaksi hari ini
        const todayTransactions = state.transactions.filter(
          (t: Transaction) => new Date(t.timestamp) >= today
        );
        
        // Filter transaksi kemarin
        const yesterdayTransactions = state.transactions.filter(
          (t: Transaction) => {
            const date = new Date(t.timestamp);
            return date >= yesterday && date < today;
          }
        );

        const todaySales = todayTransactions.reduce((sum: number, t: Transaction) => sum + t.total, 0);
        const todayProfit = todayTransactions.reduce((sum: number, t: Transaction) => sum + t.profit, 0);
        const productsSold = todayTransactions.reduce(
          (sum: number, t: Transaction) => sum + t.items.reduce((s: number, i: { quantity: number }) => s + i.quantity, 0), 0
        );

        const yesterdaySales = yesterdayTransactions.reduce((sum: number, t: Transaction) => sum + t.total, 0);
        const salesGrowth = yesterdaySales > 0 
          ? ((todaySales - yesterdaySales) / yesterdaySales) * 100 
          : 0;
        
        const transactionGrowth = yesterdayTransactions.length > 0
          ? todayTransactions.length - yesterdayTransactions.length
          : todayTransactions.length;

        set({
          dashboardStats: {
            todaySales,
            todayTransactions: todayTransactions.length,
            todayProfit,
            productsSold,
            salesGrowth,
            transactionGrowth
          }
        });
      },

      calculateDailySales: () => {
        const state = get();
        const days = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
        const dailySales: DailySales[] = [];

        for (let i = 6; i >= 0; i--) {
          const date = new Date();
          date.setDate(date.getDate() - i);
          date.setHours(0, 0, 0, 0);
          
          const nextDate = new Date(date);
          nextDate.setDate(nextDate.getDate() + 1);

          const dayTransactions = state.transactions.filter((t: Transaction) => {
            const tDate = new Date(t.timestamp);
            return tDate >= date && tDate < nextDate;
          });

          dailySales.push({
            date: date.toISOString().split('T')[0],
            day: days[date.getDay()],
            sales: dayTransactions.reduce((sum: number, t: Transaction) => sum + t.total, 0),
            transactions: dayTransactions.length,
            profit: dayTransactions.reduce((sum: number, t: Transaction) => sum + t.profit, 0)
          });
        }

        set({ dailySales });
      },

      calculateTopProducts: () => {
        const state = get();
        const productSales = new Map<string, { quantity: number; revenue: number }>();

        // Hitung dari transaksi 7 hari terakhir
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);

        state.transactions
          .filter((t: Transaction) => new Date(t.timestamp) >= weekAgo)
          .forEach((t: Transaction) => {
            t.items.forEach((item: { productId: string; quantity: number; subtotal: number }) => {
              const current = productSales.get(item.productId) || { quantity: 0, revenue: 0 };
              productSales.set(item.productId, {
                quantity: current.quantity + item.quantity,
                revenue: current.revenue + item.subtotal
              });
            });
          });

        const topProducts: TopProduct[] = Array.from(productSales.entries())
          .map(([productId, data]: [string, { quantity: number; revenue: number }]) => {
            const product = state.products.find((p: Product) => p.id === productId);
            return {
              productId,
              name: product?.name || 'Unknown',
              quantitySold: data.quantity,
              revenue: data.revenue,
              trend: 'stable' as const // Simplified for now
            };
          })
          .sort((a: TopProduct, b: TopProduct) => b.revenue - a.revenue)
          .slice(0, 10);

        set({ topProducts });
      },

      // ==================== AI CHAT INTEGRATION ====================
      addChatMessage: (role: 'user' | 'assistant', content: string) => {
        const message: ChatMessage = {
          id: `msg_${Date.now()}`,
          role,
          content,
          timestamp: new Date(),
          context: role === 'user' ? get().getAIContext() : undefined
        };

        set((state: NusantaraState) => ({
          chatMessages: [...state.chatMessages, message]
        }));
      },

      updateAIContext: () => {
        const state = get();
        
        // INTEGRASI: Dashboard → AI Chat
        // Mengirim konteks terbaru ke AI Chat
        const context: AIContext = {
          // Data dari Dashboard
          dashboardStats: state.dashboardStats,
          recentTransactions: state.transactions.slice(0, 10),
          lowStockAlerts: state.lowStockAlerts,
          topProducts: state.topProducts,
          salesTrend: state.dailySales,
          
          // Data dari Scanner
          lastScanSession: state.currentScanSession || undefined,
          recentScans: state.scanHistory.slice(0, 10),
          
          // Data dari Stok
          totalProducts: state.products.length,
          criticalStockCount: state.lowStockAlerts.filter((a: LowStockAlert) => a.urgency === 'critical').length,
          recentStockMovements: state.stockMovements.slice(0, 10),
          
          // Metadata
          lastUpdated: new Date()
        };

        set({ aiContext: context });
        emitAIContextUpdate(context);
      },

      getAIContext: () => {
        // Pastikan context selalu fresh
        get().updateAIContext();
        return get().aiContext;
      },

      clearChatHistory: () => {
        set({ chatMessages: [] });
      },

      // ==================== INTEGRATION HELPERS ====================
      // AI Chat → Semua Fitur: Akses data dari modul lain
      getProductById: (id: string) => {
        return get().products.find((p: Product) => p.id === id);
      },

      getRecentScans: (limit: number = 10) => {
        return get().scanHistory.slice(0, limit);
      },

      getRecentTransactions: (limit: number = 10) => {
        return get().transactions.slice(0, limit);
      },

      getStockStatus: () => {
        const state = get();
        const total = state.products.length;
        const critical = state.lowStockAlerts.filter((a: LowStockAlert) => a.urgency === 'critical').length;
        const warning = state.lowStockAlerts.filter((a: LowStockAlert) => a.urgency === 'warning').length;
        const low = state.lowStockAlerts.filter((a: LowStockAlert) => a.urgency === 'low').length;
        
        return {
          total,
          critical,
          warning,
          healthy: total - critical - warning - low
        };
      },

      resetStore: () => {
        set(initialState);
      }
});

export const useNusantaraStore = create<NusantaraState & NusantaraActions>()(
  persist(storeCreator, {
    name: 'nusantara-vision-store',
    partialize: (state: NusantaraState) => ({
      products: state.products,
      stockMovements: state.stockMovements,
      scanHistory: state.scanHistory,
      transactions: state.transactions,
      chatMessages: state.chatMessages
    })
  })
);

// Type for store
type NusantaraStore = NusantaraState & NusantaraActions;

// ==================== SELECTOR HOOKS ====================
// Untuk optimasi re-render

export const useProducts = () => useNusantaraStore((state: NusantaraStore) => state.products);
export const useDashboardStats = () => useNusantaraStore((state: NusantaraStore) => state.dashboardStats);
export const useLowStockAlerts = () => useNusantaraStore((state: NusantaraStore) => state.lowStockAlerts);
export const useTopProducts = () => useNusantaraStore((state: NusantaraStore) => state.topProducts);
export const useDailySales = () => useNusantaraStore((state: NusantaraStore) => state.dailySales);
export const useChatMessages = () => useNusantaraStore((state: NusantaraStore) => state.chatMessages);
export const useStoreAIContext = () => useNusantaraStore((state: NusantaraStore) => state.aiContext);
export const useScanHistory = () => useNusantaraStore((state: NusantaraStore) => state.scanHistory);
export const useTransactions = () => useNusantaraStore((state: NusantaraStore) => state.transactions);
