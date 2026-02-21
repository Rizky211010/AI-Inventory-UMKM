// Event Emitter untuk komunikasi antar modul
// Memungkinkan modul saling berkomunikasi tanpa tightly coupled

import { EventType, SystemEvent } from './types';

type EventCallback = (event: SystemEvent) => void;

class EventEmitter {
  private listeners: Map<EventType, Set<EventCallback>> = new Map();
  private eventLog: SystemEvent[] = [];
  private maxLogSize = 100;

  // Subscribe ke event tertentu
  on(eventType: EventType, callback: EventCallback): () => void {
    if (!this.listeners.has(eventType)) {
      this.listeners.set(eventType, new Set());
    }
    this.listeners.get(eventType)!.add(callback);

    // Return unsubscribe function
    return () => {
      this.listeners.get(eventType)?.delete(callback);
    };
  }

  // Subscribe ke semua event
  onAll(callback: EventCallback): () => void {
    const unsubscribes: (() => void)[] = [];
    const allEvents: EventType[] = [
      'SCAN_COMPLETED',
      'STOCK_UPDATED',
      'TRANSACTION_CREATED',
      'LOW_STOCK_ALERT',
      'DASHBOARD_REFRESH',
      'AI_CONTEXT_UPDATE'
    ];

    allEvents.forEach(eventType => {
      unsubscribes.push(this.on(eventType, callback));
    });

    return () => {
      unsubscribes.forEach(unsub => unsub());
    };
  }

  // Emit event ke semua listener
  emit(
    type: EventType, 
    payload: unknown, 
    source: SystemEvent['source']
  ): void {
    const event: SystemEvent = {
      type,
      payload,
      timestamp: new Date(),
      source
    };

    // Log event
    this.eventLog.unshift(event);
    if (this.eventLog.length > this.maxLogSize) {
      this.eventLog.pop();
    }

    // Notify listeners
    const callbacks = this.listeners.get(type);
    if (callbacks) {
      callbacks.forEach(callback => {
        try {
          callback(event);
        } catch (error) {
          console.error(`Error in event listener for ${type}:`, error);
        }
      });
    }

    // Debug log
    console.log(`[Event] ${type} from ${source}:`, payload);
  }

  // Get recent events
  getRecentEvents(limit = 10): SystemEvent[] {
    return this.eventLog.slice(0, limit);
  }

  // Get events by type
  getEventsByType(type: EventType, limit = 10): SystemEvent[] {
    return this.eventLog
      .filter(e => e.type === type)
      .slice(0, limit);
  }

  // Clear all listeners
  clear(): void {
    this.listeners.clear();
  }
}

// Singleton instance untuk digunakan di seluruh aplikasi
export const eventBus = new EventEmitter();

// Helper functions untuk emit event spesifik
export const emitScanCompleted = (scanResult: unknown) => {
  eventBus.emit('SCAN_COMPLETED', scanResult, 'scanner');
};

export const emitStockUpdated = (stockData: unknown) => {
  eventBus.emit('STOCK_UPDATED', stockData, 'stock');
};

export const emitTransactionCreated = (transaction: unknown) => {
  eventBus.emit('TRANSACTION_CREATED', transaction, 'stock');
};

export const emitLowStockAlert = (alert: unknown) => {
  eventBus.emit('LOW_STOCK_ALERT', alert, 'stock');
};

export const emitDashboardRefresh = () => {
  eventBus.emit('DASHBOARD_REFRESH', null, 'dashboard');
};

export const emitAIContextUpdate = (context: unknown) => {
  eventBus.emit('AI_CONTEXT_UPDATE', context, 'chat');
};
