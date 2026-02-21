# Nusantara Vision - Integrated Ecosystem

## 🚀 Setup & Installation

### Prerequisites
- Node.js 18+
- npm atau yarn

### Install Dependencies

```bash
# Install all dependencies termasuk zustand
npm install

# Install zustand (jika belum ada di package.json)
npm install zustand
```

### Run Development Server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000)

---

## 🔄 Arsitektur Integrasi

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  AI Scanner │────▶│    Stok     │────▶│  Dashboard  │────▶│   AI Chat   │
│   (YOLO)    │     │ Management  │     │  Analytics  │     │  Assistant  │
└─────────────┘     └─────────────┘     └─────────────┘     └─────────────┘
       │                   │                   │                   │
       │                   │                   │                   │
       └───────────────────┴───────────────────┴───────────────────┘
                                   │
                         ┌─────────────────┐
                         │ Nusantara Store │
                         │   (Zustand)     │
                         └─────────────────┘
```

## 📁 Struktur File Baru

```
lib/
├── index.ts                    # Main exports
├── store/
│   ├── types.ts               # TypeScript interfaces
│   ├── events.ts              # Event bus system
│   └── nusantara-store.ts     # Zustand store
├── services/
│   ├── scanner-service.ts     # AI Scanner integration
│   ├── stock-service.ts       # Stock management
│   └── dashboard-service.ts   # Dashboard analytics
├── ai/
│   └── integration-service.ts # AI Chat context
├── providers/
│   └── integration-provider.tsx # React Context
└── data/
    └── seed-data.ts           # Demo data

components/
└── integration/
    └── IntegrationFlow.tsx    # Visual integration components

app/
├── dashboard/
│   ├── page.tsx               # Dashboard page (wrapper)
│   └── DashboardContent.tsx   # Integrated dashboard
└── chat/
    ├── page.tsx               # Chat page (wrapper)
    └── ChatContent.tsx        # Integrated AI chat
```

## 🔌 Alur Data Terintegrasi

### 1. Scanner → Stok
```typescript
// Scanner mendeteksi produk
const result = await scannerService.processSingleScan();

// Otomatis update stok via event
eventBus.emit('SCAN_COMPLETED', { payload: result });
```

### 2. Stok → Dashboard
```typescript
// Setiap perubahan stok
stockService.addStock(productId, quantity);

// Dashboard auto-refresh
eventBus.on('STOCK_UPDATED', () => dashboardService.refresh());
```

### 3. Dashboard → AI Chat
```typescript
// AI mendapat context terbaru
const context = useNusantaraStore.getState().getAIContext();

// Jawaban AI berdasarkan data real
const response = generateAIResponse(question, context);
```

## 🎮 Demo Live Integration

Kunjungi `/dashboard` dan gunakan panel "Demo Integrasi Live":

1. **📷 Scan Produk** - Simulasi AI scanner
2. **➕ Restock** - Tambah stok produk
3. **💰 Penjualan** - Kurangi stok (simulasi jual)

Perhatikan bagaimana:
- Stats dashboard berubah real-time
- Event log menunjukkan alur data
- AI Chat mendapat context terbaru

## 🛠️ Menggunakan Integration Hooks

```tsx
import { useIntegration } from '@/lib/providers/integration-provider';

function MyComponent() {
  const { 
    scanOnce,        // Scan sekali
    addStock,        // Tambah stok
    reduceStock,     // Kurangi stok
    askAI,           // Tanya AI
    refreshDashboard // Refresh dashboard
  } = useIntegration();
  
  // Gunakan sesuai kebutuhan
}
```

## 📊 Real-time Stats Hooks

```tsx
import { 
  useRealtimeStats,
  useRealtimeLowStock,
  useRealtimeAIContext,
  useEventStream 
} from '@/lib/providers/integration-provider';

function StatsComponent() {
  const stats = useRealtimeStats();
  const lowStock = useRealtimeLowStock();
  const events = useEventStream(['STOCK_UPDATED', 'TRANSACTION_CREATED']);
  
  // Auto-update saat ada perubahan
}
```

## 🔔 Event Types

| Event | Trigger | Data |
|-------|---------|------|
| `SCAN_COMPLETED` | Scan produk selesai | ScanResult |
| `STOCK_UPDATED` | Stok berubah | StockMovement |
| `TRANSACTION_CREATED` | Transaksi baru | Transaction |
| `LOW_STOCK_ALERT` | Stok menipis | LowStockAlert[] |
| `DASHBOARD_REFRESH` | Dashboard di-refresh | DashboardStats |
| `AI_CONTEXT_UPDATE` | AI context berubah | AIContext |

---

## 🏆 Untuk Hackathon

Fitur utama yang di-showcase:

1. **Integrasi Seamless** - Semua modul terhubung otomatis
2. **Real-time Updates** - Data sync tanpa refresh manual
3. **Event-Driven** - Arsitektur scalable
4. **AI Context-Aware** - Chat AI tahu semua data bisnis
5. **Visual Flow** - Diagram interaktif alur data

---

Made with ❤️ for IMPHNEN x Kolosal.ai Hackathon
