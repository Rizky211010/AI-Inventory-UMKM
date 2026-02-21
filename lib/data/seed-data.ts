// Seed Data untuk Demo Nusantara Vision
// Berisi data produk, transaksi, dan scan results untuk demo

import { Product, Transaction, ScanResult, StockMovement, ProductCategory } from '@/lib/store/types';

// ==================== SEED PRODUCTS ====================

export const seedProducts: Product[] = [
  {
    id: 'prod-001',
    name: 'Indomie Goreng',
    category: 'makanan_instan' as ProductCategory,
    price: 3500,
    cost: 2800,
    stock: 45,
    minStock: 20,
    unit: 'pcs',
    barcode: '8996001600015',
    image: '/products/indomie-goreng.jpg',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date()
  },
  {
    id: 'prod-002',
    name: 'Aqua 600ml',
    category: 'minuman' as ProductCategory,
    price: 3000,
    cost: 2200,
    stock: 30,
    minStock: 24,
    unit: 'botol',
    barcode: '8994001000013',
    image: '/products/aqua-600ml.jpg',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date()
  },
  {
    id: 'prod-003',
    name: 'Teh Botol Sosro',
    category: 'minuman' as ProductCategory,
    price: 5000,
    cost: 3800,
    stock: 8,  // Low stock untuk demo
    minStock: 12,
    unit: 'botol',
    barcode: '8991001200013',
    image: '/products/teh-botol.jpg',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date()
  },
  {
    id: 'prod-004',
    name: 'Roti Tawar Sari Roti',
    category: 'roti' as ProductCategory,
    price: 15000,
    cost: 11000,
    stock: 5,  // Low stock untuk demo
    minStock: 8,
    unit: 'pcs',
    barcode: '8996001305011',
    image: '/products/roti-tawar.jpg',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date()
  },
  {
    id: 'prod-005',
    name: 'Pop Mie Ayam',
    category: 'makanan_instan' as ProductCategory,
    price: 5000,
    cost: 3500,
    stock: 35,
    minStock: 15,
    unit: 'pcs',
    barcode: '8996001350016',
    image: '/products/pop-mie.jpg',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date()
  },
  {
    id: 'prod-006',
    name: 'Sabun Lifebuoy',
    category: 'perawatan' as ProductCategory,
    price: 7000,
    cost: 5200,
    stock: 20,
    minStock: 10,
    unit: 'pcs',
    barcode: '8999999033118',
    image: '/products/lifebuoy.jpg',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date()
  },
  {
    id: 'prod-007',
    name: 'Gula Pasir 1kg',
    category: 'sembako' as ProductCategory,
    price: 16000,
    cost: 13000,
    stock: 6,  // Low stock untuk demo
    minStock: 10,
    unit: 'kg',
    barcode: '8998866200011',
    image: '/products/gula.jpg',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date()
  },
  {
    id: 'prod-008',
    name: 'Minyak Goreng Bimoli 1L',
    category: 'sembako' as ProductCategory,
    price: 18000,
    cost: 15000,
    stock: 15,
    minStock: 8,
    unit: 'botol',
    barcode: '8992753122016',
    image: '/products/bimoli.jpg',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date()
  }
];

// ==================== SEED TRANSACTIONS ====================

const generateTransactions = (): Transaction[] => {
  const transactions: Transaction[] = [];
  const now = new Date();
  
  // Generate 20 transaksi dalam 7 hari terakhir
  for (let i = 0; i < 20; i++) {
    const daysAgo = Math.floor(Math.random() * 7);
    const date = new Date(now);
    date.setDate(date.getDate() - daysAgo);
    date.setHours(Math.floor(Math.random() * 12) + 7); // 7:00 - 19:00
    
    const itemCount = Math.floor(Math.random() * 3) + 1;
    const items = [];
    let total = 0;
    let profit = 0;
    
    for (let j = 0; j < itemCount; j++) {
      const product = seedProducts[Math.floor(Math.random() * seedProducts.length)];
      const quantity = Math.floor(Math.random() * 5) + 1;
      const subtotal = product.price * quantity;
      const itemProfit = (product.price - product.cost) * quantity;
      
      items.push({
        productId: product.id,
        productName: product.name,
        quantity,
        price: product.price,
        subtotal
      });
      
      total += subtotal;
      profit += itemProfit;
    }
    
    transactions.push({
      id: `txn-${String(i + 1).padStart(5, '0')}`,
      items,
      total,
      profit,
      paymentMethod: Math.random() > 0.3 ? 'cash' : 'qris',
      timestamp: date,
      source: Math.random() > 0.5 ? 'scan' : 'manual'
    });
  }
  
  return transactions.sort((a: Transaction, b: Transaction) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
};

export const seedTransactions: Transaction[] = generateTransactions();

// ==================== SEED SCAN RESULTS ====================

export const seedScanResults: ScanResult[] = [
  {
    id: 'scan-001',
    productName: 'Indomie Goreng',
    category: 'makanan_instan' as ProductCategory,
    confidence: 0.95,
    boundingBox: { x: 100, y: 150, width: 200, height: 180 },
    timestamp: new Date(),
    processed: true,
    linkedProductId: 'prod-001'
  },
  {
    id: 'scan-002',
    productName: 'Aqua 600ml',
    category: 'minuman' as ProductCategory,
    confidence: 0.89,
    boundingBox: { x: 350, y: 120, width: 150, height: 250 },
    timestamp: new Date(),
    processed: true,
    linkedProductId: 'prod-002'
  },
  {
    id: 'scan-003',
    productName: 'Teh Botol Sosro',
    category: 'minuman' as ProductCategory,
    confidence: 0.92,
    boundingBox: { x: 200, y: 200, width: 140, height: 280 },
    timestamp: new Date(),
    processed: true,
    linkedProductId: 'prod-003'
  }
];

// ==================== SEED STOCK MOVEMENTS ====================

export const seedStockMovements: StockMovement[] = [
  {
    id: 'mov-001',
    productId: 'prod-001',
    productName: 'Indomie Goreng',
    type: 'in',
    quantity: 50,
    previousStock: 0,
    newStock: 50,
    source: 'manual',
    reason: 'Restock dari supplier',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
  },
  {
    id: 'mov-002',
    productId: 'prod-001',
    productName: 'Indomie Goreng',
    type: 'out',
    quantity: 5,
    previousStock: 50,
    newStock: 45,
    source: 'scan',
    reason: 'Penjualan',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
  },
  {
    id: 'mov-003',
    productId: 'prod-003',
    productName: 'Teh Botol Sosro',
    type: 'out',
    quantity: 4,
    previousStock: 12,
    newStock: 8,
    source: 'scan',
    reason: 'Penjualan',
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
  }
];

// ==================== HELPER: Load Seed Data ====================

interface StoreState {
  products: Product[];
  transactions: Transaction[];
}

export function loadSeedData() {
  // Import store dynamically to avoid circular deps
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { useNusantaraStore } = require('@/lib/store/nusantara-store');
  const store = useNusantaraStore.getState();
  
  // Check if data already exists
  if (store.products.length > 0) {
    console.log('📦 Seed data already loaded');
    return;
  }
  
  console.log('🌱 Loading seed data...');
  
  // Load products
  seedProducts.forEach((product: Product) => {
    store.addProduct(product);
  });
  
  // Load transactions
  seedTransactions.forEach((tx: Transaction) => {
    // Langsung set ke state tanpa trigger side effects
    useNusantaraStore.setState((state: StoreState) => ({
      transactions: [...state.transactions, tx]
    }));
  });
  
  // Refresh dashboard
  store.refreshDashboard();
  
  console.log(`✅ Loaded ${seedProducts.length} products, ${seedTransactions.length} transactions`);
}

// ==================== DEMO PRODUCT CLASS MAPPING ====================

// Mapping class name dari YOLO ke product ID
export const productClassMapping: Record<string, string> = {
  'Indomie Goreng': 'prod-001',
  'Indomie': 'prod-001',
  'Aqua 600ml': 'prod-002',
  'Aqua': 'prod-002',
  'Air Mineral': 'prod-002',
  'Teh Botol Sosro': 'prod-003',
  'Teh Botol': 'prod-003',
  'Roti Tawar': 'prod-004',
  'Sari Roti': 'prod-004',
  'Pop Mie': 'prod-005',
  'Pop Mie Ayam': 'prod-005',
  'Sabun Lifebuoy': 'prod-006',
  'Lifebuoy': 'prod-006',
  'Gula Pasir': 'prod-007',
  'Gula': 'prod-007',
  'Minyak Goreng': 'prod-008',
  'Bimoli': 'prod-008'
};
