// Types untuk ekosistem Nusantara Vision
// Semua tipe data yang digunakan di seluruh aplikasi

// ==================== Product & Stock Types ====================
export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  cost: number;
  stock: number;
  minStock: number;
  unit: string;
  barcode?: string;
  image?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type ProductCategory = 
  | 'makanan'
  | 'minuman'
  | 'snack'
  | 'rokok'
  | 'toiletries'
  | 'bumbu'
  | 'sembako'
  | 'perawatan'
  | 'roti'
  | 'makanan_instan'
  | 'lainnya';

export interface StockMovement {
  id: string;
  productId: string;
  productName: string;
  type: 'in' | 'out' | 'adjustment';
  quantity: number;
  previousStock: number;
  newStock: number;
  source: 'scan' | 'manual' | 'system';
  reason?: string;
  note?: string;
  timestamp: Date;
}

// ==================== Scan Types ====================
export interface ScanResult {
  id: string;
  productName: string;
  category: ProductCategory;
  confidence: number;
  boundingBox: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  imageUrl?: string;
  timestamp: Date;
  processed: boolean;
  linkedProductId?: string;
}

export interface ScanSession {
  id: string;
  startTime: Date;
  endTime?: Date;
  results: ScanResult[];
  totalScanned: number;
  successRate: number;
}

// ==================== Transaction Types ====================
export interface Transaction {
  id: string;
  items: TransactionItem[];
  total: number;
  profit: number;
  paymentMethod: 'cash' | 'qris' | 'transfer';
  source: 'scan' | 'manual';
  timestamp: Date;
}

export interface TransactionItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  subtotal: number;
}

// ==================== Dashboard Types ====================
export interface DashboardStats {
  todaySales: number;
  todayTransactions: number;
  todayProfit: number;
  productsSold: number;
  salesGrowth: number;
  transactionGrowth: number;
}

export interface DailySales {
  date: string;
  day: string;
  sales: number;
  transactions: number;
  profit: number;
}

export interface TopProduct {
  productId: string;
  name: string;
  quantitySold: number;
  revenue: number;
  trend: 'up' | 'down' | 'stable';
}

export interface LowStockAlert {
  productId: string;
  name: string;
  currentStock: number;
  minStock: number;
  urgency: 'critical' | 'warning' | 'low';
}

// ==================== AI Chat Types ====================
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  context?: AIContext;
}

export interface AIContext {
  // Data dari Dashboard
  dashboardStats?: DashboardStats;
  recentTransactions?: Transaction[];
  lowStockAlerts?: LowStockAlert[];
  topProducts?: TopProduct[];
  salesTrend?: DailySales[];
  
  // Data dari Scanner
  lastScanSession?: ScanSession;
  recentScans?: ScanResult[];
  
  // Data dari Stok
  totalProducts?: number;
  criticalStockCount?: number;
  recentStockMovements?: StockMovement[];
  
  // Metadata
  lastUpdated: Date;
}

// ==================== Event Types ====================
export type EventType = 
  | 'SCAN_COMPLETED'
  | 'STOCK_UPDATED'
  | 'TRANSACTION_CREATED'
  | 'LOW_STOCK_ALERT'
  | 'DASHBOARD_REFRESH'
  | 'AI_CONTEXT_UPDATE';

export interface SystemEvent {
  type: EventType;
  payload: unknown;
  timestamp: Date;
  source: 'scanner' | 'stock' | 'dashboard' | 'chat' | 'system';
}

// ==================== Integration Flow Types ====================
export interface IntegrationLog {
  id: string;
  from: 'scanner' | 'stock' | 'dashboard' | 'chat';
  to: 'scanner' | 'stock' | 'dashboard' | 'chat';
  action: string;
  data: unknown;
  success: boolean;
  timestamp: Date;
}
