"use client";

import { useState, useEffect, useRef } from "react";
import { RotateCcw, Check, Plus, Package, Loader2, AlertCircle, Upload, Zap, Cloud, Cpu } from "lucide-react";
import { getKolosalService } from "@/lib/services/kolosal-service";
import { getYOLOv8Service } from "@/lib/services/yolov8-service";
import type { YOLOv8Options } from "@/lib/services/yolov8-service";

interface DetectedProduct {
  id: string;
  name: string;
  category: string;
  quantity: number;
  price: number;
  confidence: number;
}

// Utility untuk generate unique ID (bukan hanya timestamp)
function generateUniqueId(): string {
  const id = `prod_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  return id;
}

export default function ScannerPage() {
  const [detectedItems, setDetectedItems] = useState<DetectedProduct[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [activeTab, setActiveTab] = useState<"scan" | "upload">("scan");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isProcessingUpload, setIsProcessingUpload] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [addedToStock, setAddedToStock] = useState<string[]>([]);
  const [aiMode, setAiMode] = useState<"yolov8" | "kolosal">("yolov8");
  const [inferenceMode, setInferenceMode] = useState<"auto" | "local" | "cloud">("auto");
  const [modelSize, setModelSize] = useState<"n" | "s" | "m" | "l" | "x">("n");
  const [processingTime, setProcessingTime] = useState<number>(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Initialize webcam
  useEffect(() => {
    // Only initialize webcam when on scan tab AND no image is uploaded
    if (activeTab === "scan" && !uploadedImage) {
      initWebcam();
    } else {
      // Stop webcam when switching tabs or uploading image
      stopWebcam();
    }
    
    // Cleanup on unmount or dependency change
    return () => {
      stopWebcam();
    };
  }, [activeTab, uploadedImage]);

  const initWebcam = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      setError("Tidak bisa mengakses kamera. Gunakan fitur Upload Foto.");
      console.error("Webcam error:", err);
    }
  };

  const stopWebcam = () => {
    try {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        const tracks = stream.getTracks();
        tracks.forEach((track) => {
          track.stop();
        });
        videoRef.current.srcObject = null;
      }
    } catch (err) {
      console.error("Error stopping webcam:", err);
    }
  };

  const captureFromWebcam = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    const context = canvasRef.current.getContext("2d");
    if (context) {
      context.drawImage(videoRef.current, 0, 0);
      const base64Image = canvasRef.current.toDataURL("image/jpeg");
      await processImageWithKolosal(base64Image);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setSuccess(null);
    setIsProcessingUpload(true);

    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64Image = reader.result as string;
        setUploadedImage(base64Image);
        await processImageWithKolosal(base64Image);
      };
      reader.readAsDataURL(file);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal memproses file gambar"
      );
      setIsProcessingUpload(false);
    }
  };

  const processImageWithKolosal = async (base64Image: string) => {
    setIsScanning(true);
    setError(null);
    setSuccess(null);
    setProcessingTime(0);

    try {
      // Use YOLOv8 or Kolosal based on selected mode
      if (aiMode === "yolov8") {
        await processWithYOLOv8(base64Image);
      } else {
        await processWithKolosal(base64Image);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal melakukan deteksi. Cek API key Kolosal.ai atau YOLOv8"
      );
      setDetectedItems([]);
    } finally {
      setIsScanning(false);
      setIsProcessingUpload(false);
    }
  };

  // Process dengan YOLOv8
  const processWithYOLOv8 = async (base64Image: string) => {
    const yolov8Service = getYOLOv8Service();

    const result = await yolov8Service.detect(base64Image, {
      confidence: 0.25,
      iou: 0.45,
      max_detections: 20,
      model_size: modelSize,
      inference_mode: inferenceMode,
    });

    if (!result.success) {
      throw new Error(result.error || "Gagal YOLOv8 detection");
    }

    setProcessingTime(result.processing_time_ms);

    const products = yolov8Service.convertDetectionsToProducts(result.detections);

    const formattedProducts: DetectedProduct[] = products.map((product) => ({
      id: product.id,
      name: product.name,
      category: product.category,
      quantity: product.quantity,
      price: product.price,
      confidence: product.confidence,
    }));

    setDetectedItems(formattedProducts);

    if (formattedProducts.length === 0) {
      setSuccess("Tidak ada produk terdeteksi. Coba foto lain atau sesuaikan cahaya.");
    } else {
      setSuccess(
        `✓ YOLOv8 berhasil mendeteksi ${formattedProducts.length} produk (${result.processing_time_ms}ms, ${result.inference_type})`
      );
    }
  };

  // Process dengan Kolosal
  const processWithKolosal = async (base64Image: string) => {
    const kolosalService = getKolosalService();
    const startTime = Date.now();

    const result = await kolosalService.detectFromBase64(base64Image, {
      confidence: 0.25,
    });

    if (!result.success || !result.data) {
      throw new Error(result.error || "Gagal melakukan deteksi produk");
    }

    const processingMs = Date.now() - startTime;
    setProcessingTime(processingMs);

    const detections = result.data.detections || [];
    const products = kolosalService.parseDetectionsToProducts(detections);

    const formattedProducts: DetectedProduct[] = products.map(
      (product) => ({
        id: generateUniqueId(),
        name: product.name,
        category: product.category,
        quantity: product.quantity,
        price: product.price,
        confidence: Math.round(product.confidence * 100),
      })
    );

    setDetectedItems(formattedProducts);

    if (formattedProducts.length === 0) {
      setSuccess("Tidak ada produk terdeteksi. Coba foto lain atau sesuaikan cahaya.");
    } else {
      setSuccess(
        `✓ Kolosal.ai berhasil mendeteksi ${formattedProducts.length} produk (${processingMs}ms)`
      );
    }
  };

  const handleAddToStock = (productId: string) => {
    if (!addedToStock.includes(productId)) {
      setAddedToStock((prev) => [...prev, productId]);
      setSuccess(`Produk berhasil ditambahkan ke stok!`);
      setTimeout(() => setSuccess(null), 2000);
    }
  };

  const handleReset = () => {
    setDetectedItems([]);
    setUploadedImage(null);
    setAddedToStock([]);
    setError(null);
    setSuccess(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const totalPrice = detectedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            AI Scanner dengan Kolosal.ai
          </h1>
          <p className="text-slate-400 mt-1">
            Deteksi produk secara real-time menggunakan teknologi YOLO AI
          </p>
        </div>
        
        {addedToStock.length > 0 && (
          <div className="px-4 py-2 rounded-xl bg-success-500/10 border border-success-500/30 text-success-400">
            <span className="font-medium">{addedToStock.length}</span> produk ditambahkan
          </div>
        )}
      </div>

      {/* Alerts */}
      {error && (
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      {success && (
        <div className="p-4 rounded-lg bg-success-500/10 border border-success-500/30 flex items-start gap-3">
          <Check className="w-5 h-5 text-success-400 flex-shrink-0 mt-0.5" />
          <p className="text-success-400 text-sm">{success}</p>
        </div>
      )}

      {/* AI Engine & Settings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* AI Engine Selector */}
        <div className="glass rounded-xl p-4 border border-slate-800">
          <label className="text-sm font-semibold text-slate-300 mb-3 block">
            🤖 AI Engine
          </label>
          <div className="flex gap-2">
            <button
              onClick={() => setAiMode("yolov8")}
              className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                aiMode === "yolov8"
                  ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                  : "bg-slate-800/50 text-slate-400 hover:text-white"
              }`}
            >
              <Cpu className="w-4 h-4" />
              YOLOv8
            </button>
            <button
              onClick={() => setAiMode("kolosal")}
              className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                aiMode === "kolosal"
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                  : "bg-slate-800/50 text-slate-400 hover:text-white"
              }`}
            >
              <Cloud className="w-4 h-4" />
              Kolosal
            </button>
          </div>
        </div>

        {/* YOLOv8 Settings */}
        {aiMode === "yolov8" && (
          <>
            <div className="glass rounded-xl p-4 border border-slate-800">
              <label className="text-sm font-semibold text-slate-300 mb-2 block">
                📦 Model Size
              </label>
              <select
                value={modelSize}
                onChange={(e) => setModelSize(e.target.value as any)}
                className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white text-sm hover:border-primary-500 transition-colors focus:outline-none focus:border-primary-500"
              >
                <option value="n">Nano (6.2MB, Fastest)</option>
                <option value="s">Small (22.5MB, Fast)</option>
                <option value="m">Medium (49.7MB, Balanced)</option>
                <option value="l">Large (84.0MB, Accurate)</option>
                <option value="x">XLarge (130.5MB, Most Accurate)</option>
              </select>
            </div>

            <div className="glass rounded-xl p-4 border border-slate-800">
              <label className="text-sm font-semibold text-slate-300 mb-2 block">
                ⚡ Inference Mode
              </label>
              <select
                value={inferenceMode}
                onChange={(e) => setInferenceMode(e.target.value as any)}
                className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white text-sm hover:border-primary-500 transition-colors focus:outline-none focus:border-primary-500"
              >
                <option value="auto">Auto (Local → Cloud Fallback)</option>
                <option value="local">Local Only (Offline)</option>
                <option value="cloud">Cloud Only</option>
              </select>
            </div>
          </>
        )}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Scanner Section */}
        <div className="lg:col-span-2">
          <div className="glass rounded-2xl p-6 border border-slate-800">
            {/* Tab Switcher */}
            <div className="flex gap-2 mb-6 p-1 bg-slate-800/50 rounded-lg border border-slate-700">
              <button
                onClick={() => {
                  setActiveTab("scan");
                  setUploadedImage(null);
                }}
                className={`flex-1 px-4 py-2 rounded-md font-medium transition-all ${
                  activeTab === "scan"
                    ? "bg-primary-500 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                📷 Scan Live
              </button>
              <button
                onClick={() => setActiveTab("upload")}
                className={`flex-1 px-4 py-2 rounded-md font-medium transition-all ${
                  activeTab === "upload"
                    ? "bg-primary-500 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                📤 Upload Foto
              </button>
            </div>

            {/* Scanner View */}
            {activeTab === "scan" && !uploadedImage ? (
              <div className="space-y-4">
                <div className="relative w-full bg-black rounded-xl overflow-hidden">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-full h-96 object-cover"
                  />
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 left-0 w-6 h-6 border-2 border-primary-400" />
                    <div className="absolute top-0 right-0 w-6 h-6 border-2 border-primary-400 border-l-0 border-b-0" />
                    <div className="absolute bottom-0 left-0 w-6 h-6 border-2 border-primary-400 border-t-0 border-r-0" />
                    <div className="absolute bottom-0 right-0 w-6 h-6 border-2 border-primary-400 border-t-0 border-l-0" />
                    <div className="absolute inset-x-0 top-1/3 h-0.5 bg-gradient-to-r from-transparent via-primary-400 to-transparent animate-scan" />
                  </div>
                </div>

                <canvas
                  ref={canvasRef}
                  width={640}
                  height={480}
                  className="hidden"
                />

                <button
                  onClick={captureFromWebcam}
                  disabled={isScanning}
                  className="w-full py-3 rounded-lg bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium hover:shadow-lg hover:shadow-primary-500/25 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isScanning ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Sedang Scanning...</span>
                    </>
                  ) : (
                    <>
                      <span>📸</span>
                      <span>Mulai Scan</span>
                    </>
                  )}
                </button>

                <button
                  onClick={stopWebcam}
                  className="w-full py-2 rounded-lg bg-slate-700 text-slate-200 font-medium hover:bg-slate-600 transition-all text-sm"
                >
                  ⏹️ Matikan Kamera
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {uploadedImage ? (
                  <div>
                    <img
                      src={uploadedImage}
                      alt="Uploaded"
                      className="w-full rounded-lg"
                    />
                    {isProcessingUpload && (
                      <div className="mt-4 flex items-center justify-center gap-2 p-4 bg-slate-800/50 rounded-lg">
                        <Loader2 className="w-5 h-5 animate-spin text-primary-400" />
                        <span className="text-slate-300">Sedang menganalisis...</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-slate-700 rounded-lg p-8 text-center cursor-pointer hover:border-primary-500 hover:bg-slate-800/30 transition-all"
                  >
                    <Upload className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                    <p className="text-slate-300 font-medium">Klik untuk upload foto</p>
                    <p className="text-slate-500 text-sm">atau drag & drop</p>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />

                {uploadedImage && (
                  <button
                    onClick={() => {
                      setUploadedImage(null);
                      setDetectedItems([]);
                      setAddedToStock([]);
                    }}
                    className="w-full py-2 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-colors"
                  >
                    Ganti Foto
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Results Panel */}
        <div className="glass rounded-2xl p-6 border border-slate-800 h-fit">
          <div className="flex items-start justify-between mb-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Package className="w-5 h-5 text-primary-400" />
              Hasil Deteksi
            </h3>
            {processingTime > 0 && (
              <span className="text-xs px-2 py-1 rounded-full bg-accent-500/20 text-accent-400 flex items-center gap-1">
                <Zap className="w-3 h-3" />
                {processingTime}ms
              </span>
            )}
          </div>

          {detectedItems.length > 0 ? (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {detectedItems.map((product) => {
                const isAdded = addedToStock.includes(product.id);
                return (
                  <div
                    key={product.id}
                    className="p-3 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-primary-500/50 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="font-medium text-white text-sm">
                          {product.name}
                        </h4>
                        <p className="text-xs text-slate-400">
                          {product.category}
                        </p>
                      </div>
                      <span className="text-xs px-2 py-1 rounded bg-primary-500/20 text-primary-400">
                        {product.confidence}%
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-sm mb-3">
                      <div>
                        <p className="text-slate-400">
                          Qty: <span className="text-white font-medium">{product.quantity}</span>
                        </p>
                        <p className="text-slate-400">
                          Rp <span className="text-white font-medium">{product.price.toLocaleString('id-ID')}</span>
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleAddToStock(product.id)}
                      disabled={isAdded}
                      className={`w-full py-2 rounded-lg font-medium text-sm transition-all flex items-center justify-center gap-2 ${
                        isAdded
                          ? "bg-success-500/20 text-success-400 cursor-default"
                          : "bg-primary-500/20 text-primary-400 hover:bg-primary-500/30"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          Sudah Ditambah
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" />
                          Tambah ke Stok
                        </>
                      )}
                    </button>
                  </div>
                );
              })}

              <div className="mt-4 p-3 bg-gradient-to-r from-primary-500/10 to-accent-500/10 rounded-lg border border-primary-500/20">
                <p className="text-slate-400 text-sm">Total: <span className="text-white font-semibold">Rp {totalPrice.toLocaleString('id-ID')}</span></p>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-slate-500">
              <Package className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">
                {isScanning || isProcessingUpload
                  ? "Sedang menganalisis gambar..."
                  : "Hasil deteksi akan tampil di sini"}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Control Buttons */}
      {detectedItems.length > 0 && (
        <div className="flex gap-3">
          <button
            onClick={() => {
              setAddedToStock(detectedItems.map((p) => p.id));
              setSuccess("Semua produk ditambahkan ke stok!");
            }}
            disabled={addedToStock.length === detectedItems.length}
            className="flex-1 py-3 rounded-lg bg-gradient-to-r from-success-500 to-success-600 text-white font-medium hover:shadow-lg disabled:opacity-50 transition-all flex items-center justify-center gap-2"
          >
            <Check className="w-5 h-5" />
            Tambahkan Semua ke Stok
          </button>
          <button
            onClick={handleReset}
            className="px-6 py-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-colors font-medium flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>
      )}

      {/* Info Box */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
          <p className="text-sm text-blue-400 mb-2">
            <strong>🚀 YOLOv8:</strong> Local/Cloud AI detection dengan 5 ukuran model (Nano hingga XLarge)
          </p>
          <p className="text-xs text-blue-400/80">
            Mode Auto fallback ke cloud jika local gagal. Cocok untuk real-time detection.
          </p>
        </div>
        
        <div className="p-4 bg-purple-500/10 border border-purple-500/30 rounded-lg">
          <p className="text-sm text-purple-400 mb-2">
            <strong>☁️ Kolosal.ai:</strong> Cloud-based AI untuk akurasi tinggi
          </p>
          <p className="text-xs text-purple-400/80">
            Pastikan KOLOSAL_API_KEY sudah dikonfigurasi di .env.local
          </p>
        </div>
      </div>
    </div>
  );
}
