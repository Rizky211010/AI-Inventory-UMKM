"use client";

// React Context Provider untuk integrasi ekosistem Nusantara Vision
// Menyediakan akses ke semua services dan real-time updates

import React, { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';
import { 
  useNusantaraStore,
  useProducts,
  useDashboardStats,
  useLowStockAlerts,
  useStoreAIContext,
  eventBus,
  scannerService,
  stockService,
  setupStockEventHandlers,
  setupDashboardEventHandlers,
  generateAIResponse,
  Product
} from '@/lib';
import type { SystemEvent, AIContext, ScanResult, DashboardStats, LowStockAlert } from '@/lib/store/types';
import { seedProducts, seedTransactions } from '@/lib/data/seed-data';

// ==================== CONTEXT TYPES ====================

interface IntegrationContextValue {
  // State
  isInitialized: boolean;
  isScanning: boolean;
  lastEvent: SystemEvent | null;
  
  // Scanner Actions
  startScanning: () => void;
  stopScanning: () => void;
  scanOnce: () => Promise<ScanResult | null>;
  
  // Stock Actions
  addStock: (productId: string, quantity: number, reason?: string) => void;
  reduceStock: (productId: string, quantity: number, reason?: string) => void;
  
  // Dashboard Actions
  refreshDashboard: () => void;
  getAIContext: () => AIContext;
  
  // AI Chat Actions
  askAI: (message: string) => Promise<string>;
  
  // Utility
  subscribeToEvents: (callback: (event: SystemEvent) => void) => () => void;
}

// ==================== CONTEXT ====================

const IntegrationContext = createContext<IntegrationContextValue | null>(null);

// ==================== PROVIDER ====================

interface IntegrationProviderProps {
  children: ReactNode;
}

export function IntegrationProvider({ children }: IntegrationProviderProps) {
  const [isInitialized, setIsInitialized] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [lastEvent, setLastEvent] = useState<SystemEvent | null>(null);

  // Use pre-defined hooks dari store
  const products = useProducts();
  
  // Get store instance untuk actions
  const store = useNusantaraStore.getState();

  // Initialize event handlers & load seed data
  useEffect(() => {
    console.log('[Integration] Initializing ecosystem...');
    
    // Load seed data jika belum ada produk
    const currentProducts = useNusantaraStore.getState().products;
    if (currentProducts.length === 0) {
      console.log('[Integration] Loading seed data...');
      
      // Load products
      seedProducts.forEach(product => {
        useNusantaraStore.getState().addProduct(product);
      });
      
      // Load transactions langsung ke state
      useNusantaraStore.setState({
        transactions: [...useNusantaraStore.getState().transactions, ...seedTransactions]
      });
      
      console.log(`[Integration] Loaded ${seedProducts.length} products, ${seedTransactions.length} transactions`);
    }
    
    // Setup event handlers untuk semua modul
    const cleanupStock = setupStockEventHandlers();
    const cleanupDashboard = setupDashboardEventHandlers();
    
    // Subscribe ke semua events untuk tracking
    const cleanupEvents = eventBus.onAll((event) => {
      setLastEvent(event);
    });

    // Initial dashboard refresh
    useNusantaraStore.getState().refreshDashboard();
    
    setIsInitialized(true);
    console.log('[Integration] Ecosystem initialized ✓');

    return () => {
      cleanupStock();
      cleanupDashboard();
      cleanupEvents();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ==================== SCANNER ACTIONS ====================
  
  const startScanning = useCallback(() => {
    scannerService.startContinuousScan(2000);
    setIsScanning(true);
    console.log('[Integration] Scanner started');
  }, []);

  const stopScanning = useCallback(() => {
    scannerService.stopContinuousScan();
    setIsScanning(false);
    console.log('[Integration] Scanner stopped');
  }, []);

  const scanOnce = useCallback(async () => {
    console.log('[Integration] Single scan initiated');
    return await scannerService.processSingleScan();
  }, []);

  // ==================== STOCK ACTIONS ====================

  const addStock = useCallback((productId: string, quantity: number, reason?: string) => {
    stockService.addStock(productId, quantity, reason);
    console.log(`[Integration] Stock added: ${productId} +${quantity}`);
  }, []);

  const reduceStock = useCallback((productId: string, quantity: number, reason?: string) => {
    stockService.reduceStock(productId, quantity, reason);
    console.log(`[Integration] Stock reduced: ${productId} -${quantity}`);
  }, []);

  // ==================== DASHBOARD ACTIONS ====================
  
  const refreshDashboard = useCallback(() => {
    useNusantaraStore.getState().refreshDashboard();
  }, []);

  const getAIContext = useCallback((): AIContext => {
    return useNusantaraStore.getState().getAIContext();
  }, []);

  // ==================== AI CHAT ACTIONS ====================

  const askAI = useCallback(async (message: string): Promise<string> => {
    const context = getAIContext();
    
    // Simulasi delay untuk feel more natural
    await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));
    
    const response = generateAIResponse(message, context);
    console.log('[Integration] AI query processed:', message.substring(0, 50));
    return response.answer;
  }, [getAIContext]);

  // ==================== UTILITY ====================

  const subscribeToEvents = useCallback((callback: (event: SystemEvent) => void) => {
    return eventBus.onAll(callback);
  }, []);

  // ==================== CONTEXT VALUE ====================

  const value: IntegrationContextValue = {
    isInitialized,
    isScanning,
    lastEvent,
    startScanning,
    stopScanning,
    scanOnce,
    addStock,
    reduceStock,
    refreshDashboard,
    getAIContext,
    askAI,
    subscribeToEvents
  };

  return (
    <IntegrationContext.Provider value={value}>
      {children}
    </IntegrationContext.Provider>
  );
}

// ==================== HOOK ====================

export function useIntegration() {
  const context = useContext(IntegrationContext);
  if (!context) {
    throw new Error('useIntegration must be used within IntegrationProvider');
  }
  return context;
}

// ==================== SPECIALIZED HOOKS ====================

// Hook untuk real-time dashboard stats
export function useRealtimeStats() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const dashboardStats = useDashboardStats();
  
  useEffect(() => {
    setStats(dashboardStats);
    
    const unsubscribe = eventBus.on('DASHBOARD_REFRESH', () => {
      setStats(useNusantaraStore.getState().dashboardStats);
    });
    
    return unsubscribe;
  }, [dashboardStats]);
  
  return stats;
}

// Hook untuk event stream
export function useEventStream(eventTypes?: SystemEvent['type'][]) {
  const [events, setEvents] = useState<SystemEvent[]>([]);
  
  useEffect(() => {
    const unsubscribe = eventBus.onAll((event) => {
      if (!eventTypes || eventTypes.includes(event.type)) {
        setEvents(prev => [event, ...prev].slice(0, 50));
      }
    });
    
    return unsubscribe;
  }, [eventTypes]);
  
  return events;
}

// Hook untuk low stock alerts dengan real-time updates
export function useRealtimeLowStock(): Product[] {
  const alerts = useLowStockAlerts();
  const allProducts = useProducts();
  const [lowStockProducts, setLowStockProducts] = useState<Product[]>([]);
  
  useEffect(() => {
    // Filter products yang ada di alerts
    const alertProductIds = alerts.map((a: LowStockAlert) => a.productId);
    const filtered = allProducts.filter((p: Product) => alertProductIds.includes(p.id));
    setLowStockProducts(filtered);
    
    const unsubscribe = eventBus.on('LOW_STOCK_ALERT', () => {
      const currentAlerts = useNusantaraStore.getState().lowStockAlerts as LowStockAlert[];
      const currentProducts = useNusantaraStore.getState().products as Product[];
      const ids = currentAlerts.map((a: LowStockAlert) => a.productId);
      setLowStockProducts(currentProducts.filter((p: Product) => ids.includes(p.id)));
    });
    
    return unsubscribe;
  }, [alerts, allProducts]);
  
  return lowStockProducts;
}

// Hook untuk AI context dengan auto-update
export function useRealtimeAIContext() {
  const context = useStoreAIContext();
  const [realtimeContext, setRealtimeContext] = useState(context);
  
  useEffect(() => {
    setRealtimeContext(context);
    
    const unsubscribe = eventBus.on('AI_CONTEXT_UPDATE', (event) => {
      setRealtimeContext(event.payload as AIContext);
    });
    
    return unsubscribe;
  }, [context]);
  
  return realtimeContext;
}
