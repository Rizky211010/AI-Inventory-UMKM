/**
 * Kolosal.ai Scanner Service
 * Integrasi dengan API Kolosal.ai untuk deteksi produk real-time
 * Menggunakan endpoint: https://api.kolosal.ai/v1/chat/completions
 */

interface DetectionBox {
  x: number;
  y: number;
  width: number;
  height: number;
  confidence: number;
}

interface DetectionResult {
  label: string;
  confidence: number;
  box: DetectionBox;
}

interface KolosalResponse {
  success: boolean;
  data?: {
    detections: DetectionResult[];
    image_width: number;
    image_height: number;
    processing_time_ms: number;
  };
  error?: string;
}

interface KolosalChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

class KolosalScannerService {
  private apiUrl: string;
  private apiKey: string;
  private model: string = 'Claude Sonnet 4.5';

  constructor() {
    // Use NEXT_PUBLIC_ prefixed env vars for client-side access
    this.apiUrl = 
      (typeof window !== 'undefined' 
        ? process.env.NEXT_PUBLIC_KOLOSAL_API_URL 
        : process.env.KOLOSAL_API_URL) || 
      'https://api.kolosal.ai/v1';
    
    this.apiKey = 
      (typeof window !== 'undefined' 
        ? process.env.NEXT_PUBLIC_KOLOSAL_API_KEY 
        : process.env.KOLOSAL_API_KEY) || 
      '';
  }

  /**
   * Chat dengan Kolosal AI untuk analisis gambar/produk
   * Menggunakan endpoint: /v1/chat/completions
   */
  async chatWithKolosal(
    messages: KolosalChatMessage[],
    imageBase64?: string
  ): Promise<{
    success: boolean;
    content?: string;
    error?: string;
  }> {
    try {
      if (!this.apiKey || this.apiKey === 'your_kolosal_api_key_here') {
        throw new Error(
          'KOLOSAL_API_KEY tidak dikonfigurasi. ' +
          'Tambahkan API key Kolosal.ai Anda ke .env.local. ' +
          'Gunakan YOLOv8 sebagai alternatif (tidak perlu API key).'
        );
      }

      // Jika ada image, tambahkan ke message pertama
      const updatedMessages = [...messages];
      if (imageBase64 && updatedMessages.length > 0) {
        updatedMessages[0].content += `\n\nImage: ${imageBase64}`;
      }

      const payload = {
        model: this.model,
        messages: updatedMessages,
      };

      const response = await fetch(`${this.apiUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.error?.message || 
          errorData.error || 
          `API Error: ${response.status} ${response.statusText}`
        );
      }

      const data = await response.json();
      
      // Extract content dari response
      const content = data.choices?.[0]?.message?.content || 
                     data.content || 
                     'No content received';

      return {
        success: true,
        content,
      };
    } catch (error) {
      console.error('Kolosal Chat API Error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      };
    }
  }

  /**
   * Deteksi produk dari image base64 menggunakan AI Chat
   * Gunakan chat/completions untuk analisis produk
   */
  async detectFromBase64(
    imageBase64: string,
    options?: {
      confidence?: number;
      prompt?: string;
    }
  ): Promise<KolosalResponse> {
    try {
      if (!this.apiKey || this.apiKey === 'your_kolosal_api_key_here') {
        throw new Error(
          'KOLOSAL_API_KEY tidak dikonfigurasi.\n\n' +
          'Ada 2 pilihan:\n' +
          '1. Tambahkan API key Kolosal.ai ke .env.local\n' +
          '2. Gunakan YOLOv8 (gratis, tidak perlu API key)\n\n' +
          'Instruksi:\n' +
          '• Get Kolosal key: https://kolosal.ai\n' +
          '• Add to .env.local: KOLOSAL_API_KEY=your_key\n' +
          '• Restart dev server: npm run dev'
        );
      }

      const startTime = Date.now();

      // Buat prompt untuk deteksi produk
      const prompt = options?.prompt || `Analisis gambar ini dan identifikasi semua produk/barang yang terlihat. 
Untuk setiap produk, berikan:
1. Nama produk
2. Jenis/kategori
3. Jumlah yang terlihat
4. Kepercayaan deteksi (0-1)

Format response sebagai JSON dengan struktur:
{
  "detections": [
    {
      "label": "nama produk",
      "confidence": 0.95,
      "category": "kategori"
    }
  ]
}`;

      const response = await this.chatWithKolosal(
        [
          {
            role: 'user',
            content: prompt,
          },
        ],
        imageBase64
      );

      if (!response.success) {
        throw new Error(response.error || 'Deteksi gagal');
      }

      const processingTime = Date.now() - startTime;

      // Parse response dari AI
      let detections: DetectionResult[] = [];
      try {
        const jsonMatch = response.content?.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          detections = (parsed.detections || []).map((d: any) => ({
            label: d.label || 'Unknown',
            confidence: d.confidence || 0.5,
            box: {
              x: 0,
              y: 0,
              width: 100,
              height: 100,
              confidence: d.confidence || 0.5,
            },
          }));
        }
      } catch (parseError) {
        console.warn('Error parsing AI response:', parseError);
      }

      return {
        success: true,
        data: {
          detections,
          image_width: 640,
          image_height: 480,
          processing_time_ms: processingTime,
        },
      };
    } catch (error) {
      console.error('Kolosal Detection Error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      };
    }
  }

  /**
   * Deteksi produk dari file form-data
   * Konversi ke base64 dan gunakan chat/completions
   */
  async detectFromFile(
    file: File,
    options?: {
      confidence?: number;
      prompt?: string;
    }
  ): Promise<KolosalResponse> {
    try {
      if (!this.apiKey) {
        throw new Error('KOLOSAL_API_KEY tidak dikonfigurasi. Tambahkan ke .env.local');
      }

      // Konversi file ke base64
      const base64 = await this.fileToBase64(file);
      
      // Gunakan detectFromBase64
      return await this.detectFromBase64(base64, options);
    } catch (error) {
      console.error('Kolosal File Detection Error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      };
    }
  }

  /**
   * Convert image file ke base64
   */
  async fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        resolve(result);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  /**
   * Capture dari canvas/webcam dan convert ke base64
   */
  canvasToBase64(canvas: HTMLCanvasElement, type = 'image/jpeg'): string {
    return canvas.toDataURL(type, 0.8);
  }

  /**
   * Convert deteksi API ke format produk yang bisa disimpan
   */
  parseDetectionsToProducts(
    detections: DetectionResult[],
    categoryMap?: Record<string, string>
  ): Array<{
    name: string;
    category: string;
    quantity: number;
    minStock: number;
    price: number;
    confidence: number;
  }> {
    const productMap = new Map<
      string,
      {
        name: string;
        category: string;
        quantity: number;
        confidence: number;
      }
    >();

    // Grouping detections by label
    detections.forEach((detection) => {
      const key = detection.label.toLowerCase();

      if (productMap.has(key)) {
        const existing = productMap.get(key)!;
        existing.quantity += 1;
        existing.confidence = Math.max(existing.confidence, detection.confidence);
      } else {
        productMap.set(key, {
          name: detection.label,
          category: categoryMap?.[key] || this.mapLabelToCategory(key),
          quantity: 1,
          confidence: detection.confidence,
        });
      }
    });

    // Convert ke array produk
    return Array.from(productMap.values()).map((product) => ({
      ...product,
      minStock: 5,
      price: Math.floor(Math.random() * 100000) + 10000, // Demo: harga random
    }));
  }

  /**
   * Map label deteksi ke kategori produk
   */
  private mapLabelToCategory(label: string): string {
    const categoryMap: Record<string, string> = {
      person: 'Orang',
      car: 'Kendaraan',
      produk: 'Barang Dagangan',
      barang: 'Barang Dagangan',
      dagangan: 'Barang Dagangan',
      kemasan: 'Kemasan',
      box: 'Kardus',
      tas: 'Tas',
      pakaian: 'Pakaian',
      minuman: 'Minuman',
      makanan: 'Makanan',
      elektronik: 'Elektronik',
    };

    return categoryMap[label.toLowerCase()] || 'Lainnya';
  }
}

// Singleton instance
let kolosalService: KolosalScannerService | null = null;

export function getKolosalService(): KolosalScannerService {
  if (!kolosalService) {
    kolosalService = new KolosalScannerService();
  }
  return kolosalService;
}

export type { DetectionResult, DetectionBox, KolosalResponse, KolosalChatMessage };
