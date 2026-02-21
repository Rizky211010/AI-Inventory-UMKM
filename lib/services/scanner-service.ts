// Scanner Integration Service
// Integrasi AI Scanner → Manajemen Stok

import { ScanResult, ProductCategory } from '../store/types';
import { useNusantaraStore } from '../store/nusantara-store';

// ==================== MOCK YOLO DETECTION ====================
// Simulasi deteksi YOLO untuk demo

interface YOLODetection {
  class: string;
  confidence: number;
  bbox: [number, number, number, number]; // x, y, width, height
}

// Mapping YOLO classes ke kategori produk
const CLASS_TO_CATEGORY: Record<string, ProductCategory> = {
  'indomie': 'makanan',
  'mie_instant': 'makanan',
  'nasi': 'makanan',
  'roti': 'makanan',
  'aqua': 'minuman',
  'teh_botol': 'minuman',
  'coca_cola': 'minuman',
  'fanta': 'minuman',
  'sprite': 'minuman',
  'chitato': 'snack',
  'oreo': 'snack',
  'pocky': 'snack',
  'rokok': 'rokok',
  'marlboro': 'rokok',
  'surya': 'rokok',
  'sabun': 'toiletries',
  'shampo': 'toiletries',
  'pasta_gigi': 'toiletries',
  'garam': 'bumbu',
  'gula': 'bumbu',
  'minyak': 'bumbu'
};

// Nama produk yang readable
const CLASS_TO_NAME: Record<string, string> = {
  'indomie': 'Indomie Goreng',
  'mie_instant': 'Mie Instant',
  'aqua': 'Aqua 600ml',
  'teh_botol': 'Teh Botol Sosro',
  'coca_cola': 'Coca Cola 350ml',
  'fanta': 'Fanta Strawberry',
  'sprite': 'Sprite 350ml',
  'chitato': 'Chitato Original',
  'oreo': 'Oreo Original',
  'pocky': 'Pocky Chocolate',
  'rokok': 'Rokok Filter',
  'marlboro': 'Marlboro Red',
  'surya': 'Surya 16',
  'sabun': 'Sabun Lifebuoy',
  'shampo': 'Shampo Clear',
  'pasta_gigi': 'Pepsodent',
  'garam': 'Garam Kapal',
  'gula': 'Gula Pasir 1kg',
  'minyak': 'Minyak Goreng Bimoli'
};

// ==================== SCANNER SERVICE ====================

export class ScannerService {
  private isScanning: boolean = false;
  private scanInterval: NodeJS.Timeout | null = null;
  
  // Simulasi scan dengan data mock
  simulateScan(): YOLODetection[] {
    const products = Object.keys(CLASS_TO_NAME);
    const numDetections = Math.floor(Math.random() * 3) + 1; // 1-3 detections
    const detections: YOLODetection[] = [];

    for (let i = 0; i < numDetections; i++) {
      const randomProduct = products[Math.floor(Math.random() * products.length)];
      detections.push({
        class: randomProduct,
        confidence: 0.75 + Math.random() * 0.24, // 75% - 99%
        bbox: [
          Math.random() * 200, // x
          Math.random() * 200, // y
          100 + Math.random() * 100, // width
          100 + Math.random() * 100  // height
        ]
      });
    }

    return detections;
  }

  // Konversi YOLO detection ke ScanResult
  convertToScanResult(detection: YOLODetection): Omit<ScanResult, 'id' | 'timestamp' | 'processed'> {
    const productName = CLASS_TO_NAME[detection.class] || detection.class;
    const category = CLASS_TO_CATEGORY[detection.class] || 'lainnya';

    return {
      productName,
      category,
      confidence: detection.confidence,
      boundingBox: {
        x: detection.bbox[0],
        y: detection.bbox[1],
        width: detection.bbox[2],
        height: detection.bbox[3]
      }
    };
  }

  // Process single scan - INTEGRASI ke Store
  async processSingleScan(): Promise<ScanResult | null> {
    const detections = this.simulateScan();
    
    if (detections.length === 0) return null;

    // Ambil deteksi dengan confidence tertinggi
    const bestDetection = detections.reduce((best, curr) => 
      curr.confidence > best.confidence ? curr : best
    );

    const scanData = this.convertToScanResult(bestDetection);
    
    // INTEGRASI: Scanner → Store → Stok
    const store = useNusantaraStore.getState();
    const result = await store.processScanResult(scanData);
    
    console.log('[Scanner] Scan processed:', result.productName);
    
    return result;
  }

  // Process multiple scans (batch)
  async processBatchScan(count: number = 5): Promise<ScanResult[]> {
    const results: ScanResult[] = [];
    
    for (let i = 0; i < count; i++) {
      const result = await this.processSingleScan();
      if (result) results.push(result);
      await new Promise(resolve => setTimeout(resolve, 300)); // Delay between scans
    }

    return results;
  }

  // Start continuous scanning
  startContinuousScan(intervalMs: number = 2000): void {
    if (this.isScanning) return;
    
    this.isScanning = true;
    const store = useNusantaraStore.getState();
    store.startScanSession();

    this.scanInterval = setInterval(async () => {
      await this.processSingleScan();
    }, intervalMs);

    console.log('[Scanner] Continuous scan started');
  }

  // Stop continuous scanning
  stopContinuousScan(): void {
    if (!this.isScanning) return;

    this.isScanning = false;
    if (this.scanInterval) {
      clearInterval(this.scanInterval);
      this.scanInterval = null;
    }

    const store = useNusantaraStore.getState();
    store.endScanSession();

    console.log('[Scanner] Continuous scan stopped');
  }

  // Check if scanning
  getIsScanning(): boolean {
    return this.isScanning;
  }
}

// Singleton instance
export const scannerService = new ScannerService();

// ==================== PRODUCT MATCHING ====================
// Logika untuk mencocokkan hasil scan dengan produk existing

export function findMatchingProduct(
  scanName: string, 
  products: { id: string; name: string }[]
): { id: string; name: string } | null {
  const normalizedScan = scanName.toLowerCase().trim();

  // Exact match
  const exactMatch = products.find(
    p => p.name.toLowerCase() === normalizedScan
  );
  if (exactMatch) return exactMatch;

  // Partial match
  const partialMatch = products.find(
    p => p.name.toLowerCase().includes(normalizedScan) ||
         normalizedScan.includes(p.name.toLowerCase())
  );
  if (partialMatch) return partialMatch;

  // Fuzzy match (simple)
  const fuzzyMatch = products.find(p => {
    const pWords = p.name.toLowerCase().split(' ');
    const scanWords = normalizedScan.split(' ');
    return pWords.some(pw => scanWords.some(sw => 
      pw.includes(sw) || sw.includes(pw)
    ));
  });
  
  return fuzzyMatch || null;
}

// ==================== SCAN ANALYTICS ====================
// Analisis data scan

export function analyzeScanSession(results: ScanResult[]): {
  totalScans: number;
  avgConfidence: number;
  categoryBreakdown: Record<string, number>;
  topScannedProducts: { name: string; count: number }[];
} {
  if (results.length === 0) {
    return {
      totalScans: 0,
      avgConfidence: 0,
      categoryBreakdown: {},
      topScannedProducts: []
    };
  }

  const totalScans = results.length;
  const avgConfidence = results.reduce((sum, r) => sum + r.confidence, 0) / totalScans;

  // Category breakdown
  const categoryBreakdown: Record<string, number> = {};
  results.forEach(r => {
    categoryBreakdown[r.category] = (categoryBreakdown[r.category] || 0) + 1;
  });

  // Top scanned products
  const productCounts: Record<string, number> = {};
  results.forEach(r => {
    productCounts[r.productName] = (productCounts[r.productName] || 0) + 1;
  });

  const topScannedProducts = Object.entries(productCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return {
    totalScans,
    avgConfidence,
    categoryBreakdown,
    topScannedProducts
  };
}
