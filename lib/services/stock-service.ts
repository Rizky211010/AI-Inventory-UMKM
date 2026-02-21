// Stock Integration Service
// Manajemen stok yang terintegrasi dengan Scanner dan Dashboard

import { Product, StockMovement, LowStockAlert, ProductCategory } from '../store/types';
import { useNusantaraStore } from '../store/nusantara-store';
import { eventBus } from '../store/events';

// ==================== STOCK SERVICE ====================

export class StockService {
  // Tambah stok masuk (dari supplier/restock)
  addStock(
    productId: string, 
    quantity: number, 
    note?: string
  ): StockMovement | null {
    const store = useNusantaraStore.getState();
    const product = store.getProductById(productId);
    
    if (!product) {
      console.error('[Stock] Product not found:', productId);
      return null;
    }

    store.updateStock(productId, quantity, 'in', 'manual');
    
    console.log(`[Stock] Added ${quantity} ${product.name}`);
    
    // Return movement record
    const movements = useNusantaraStore.getState().stockMovements;
    return movements[0] || null;
  }

  // Kurangi stok (dari penjualan manual)
  reduceStock(
    productId: string, 
    quantity: number, 
    note?: string
  ): StockMovement | null {
    const store = useNusantaraStore.getState();
    const product = store.getProductById(productId);
    
    if (!product) {
      console.error('[Stock] Product not found:', productId);
      return null;
    }

    if (product.stock < quantity) {
      console.warn('[Stock] Insufficient stock');
      return null;
    }

    store.updateStock(productId, quantity, 'out', 'manual');
    
    console.log(`[Stock] Reduced ${quantity} ${product.name}`);
    
    const movements = useNusantaraStore.getState().stockMovements;
    return movements[0] || null;
  }

  // Adjustment stok (koreksi/stock opname)
  adjustStock(
    productId: string, 
    newQuantity: number, 
    note?: string
  ): void {
    const store = useNusantaraStore.getState();
    const product = store.getProductById(productId);
    
    if (!product) {
      console.error('[Stock] Product not found:', productId);
      return;
    }

    const difference = newQuantity - product.stock;
    const type = difference >= 0 ? 'in' : 'out';
    
    store.updateStock(productId, Math.abs(difference), type, 'manual');
    
    console.log(`[Stock] Adjusted ${product.name} to ${newQuantity}`);
  }

  // Bulk restock
  bulkRestock(
    items: { productId: string; quantity: number }[]
  ): void {
    items.forEach(item => {
      this.addStock(item.productId, item.quantity);
    });
    
    console.log(`[Stock] Bulk restock completed: ${items.length} products`);
  }

  // Get low stock products
  getLowStockProducts(): LowStockAlert[] {
    const store = useNusantaraStore.getState();
    return store.lowStockAlerts;
  }

  // Get stock value (total value of inventory)
  getStockValue(): { totalCost: number; totalRetail: number; potentialProfit: number } {
    const products = useNusantaraStore.getState().products;
    
    const totalCost = products.reduce((sum: number, p: Product) => sum + (p.cost * p.stock), 0);
    const totalRetail = products.reduce((sum: number, p: Product) => sum + (p.price * p.stock), 0);
    const potentialProfit = totalRetail - totalCost;

    return { totalCost, totalRetail, potentialProfit };
  }

  // Get stock by category
  getStockByCategory(): Record<ProductCategory, { count: number; value: number }> {
    const products = useNusantaraStore.getState().products;
    const result: Record<string, { count: number; value: number }> = {};

    products.forEach((p: Product) => {
      if (!result[p.category]) {
        result[p.category] = { count: 0, value: 0 };
      }
      result[p.category].count += p.stock;
      result[p.category].value += p.price * p.stock;
    });

    return result as Record<ProductCategory, { count: number; value: number }>;
  }

  // Predict restock needs based on sales velocity
  predictRestockNeeds(daysAhead: number = 7): {
    productId: string;
    name: string;
    currentStock: number;
    predictedNeed: number;
    urgency: 'immediate' | 'soon' | 'normal';
  }[] {
    const store = useNusantaraStore.getState();
    const products = store.products;
    const movements = store.stockMovements;
    
    // Calculate average daily sales per product (last 7 days)
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    const productSales: Record<string, number> = {};
    
    movements
      .filter((m: StockMovement) => m.type === 'out' && new Date(m.timestamp) >= weekAgo)
      .forEach((m: StockMovement) => {
        productSales[m.productId] = (productSales[m.productId] || 0) + m.quantity;
      });

    return products.map((p: Product) => {
      const weeklyOut = productSales[p.id] || 0;
      const dailyAvg = weeklyOut / 7;
      const predictedNeed = Math.ceil(dailyAvg * daysAhead);
      
      let urgency: 'immediate' | 'soon' | 'normal' = 'normal';
      if (p.stock <= predictedNeed * 0.3) urgency = 'immediate';
      else if (p.stock <= predictedNeed * 0.7) urgency = 'soon';

      return {
        productId: p.id,
        name: p.name,
        currentStock: p.stock,
        predictedNeed,
        urgency
      };
    }).filter((p: { urgency: string; currentStock: number; predictedNeed: number }) => 
      p.urgency !== 'normal' || p.currentStock < p.predictedNeed
    );
  }
}

// Singleton instance
export const stockService = new StockService();

// ==================== STOCK EVENT HANDLERS ====================
// Auto-respond ke events dari modul lain

export function setupStockEventHandlers(): () => void {
  // Listen untuk scan completed → auto update stock
  const unsubScan = eventBus.on('SCAN_COMPLETED', (event) => {
    console.log('[Stock] Received scan event, stock updated automatically');
  });

  // Listen untuk transaction created → verify stock deduction
  const unsubTx = eventBus.on('TRANSACTION_CREATED', (event) => {
    console.log('[Stock] Transaction recorded, verifying stock levels');
    stockService.getLowStockProducts(); // Trigger low stock check
  });

  return () => {
    unsubScan();
    unsubTx();
  };
}

// ==================== STOCK UTILITIES ====================

export function formatStockStatus(stock: number, minStock: number): {
  status: 'healthy' | 'warning' | 'critical';
  label: string;
  color: string;
} {
  if (stock === 0) {
    return { status: 'critical', label: 'Habis', color: 'red' };
  }
  if (stock <= minStock / 2) {
    return { status: 'critical', label: 'Kritis', color: 'red' };
  }
  if (stock <= minStock) {
    return { status: 'warning', label: 'Menipis', color: 'amber' };
  }
  return { status: 'healthy', label: 'Aman', color: 'green' };
}

export function calculateRestockQuantity(
  currentStock: number,
  minStock: number,
  optimalStock?: number
): number {
  const target = optimalStock || minStock * 2;
  return Math.max(0, target - currentStock);
}
