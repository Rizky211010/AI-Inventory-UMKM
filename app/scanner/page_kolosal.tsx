"use client";

import { useState, useEffect, useRef } from "react";
import { RotateCcw, Check, Plus, Package, Loader2, AlertCircle, Upload } from "lucide-react";
import { getKolosalService, type DetectionResult } from "@/lib/services/kolosal-service";

interface DetectedProduct {
  id: string;
  name: string;
  category: string;
  quantity: number;
  price: number;
  confidence: number;
}

export default function ScannerPage() {
  const [activeTab, setActiveTab] = useState<"scan" | "upload">("scan");
  const [detectedItems, setDetectedItems] = useState<DetectedProduct[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [isProcessingUpload, setIsProcessingUpload] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [addedToStock, setAddedToStock] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Initialize webcam
  useEffect(() => {
    if (activeTab === "scan" && !uploadedImage) {
      initWebcam();
    }
    return () => {
      stopWebcam();
    };
  }, [activeTab]);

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
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach((track) => track.stop());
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
      // Convert file to base64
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

    try {
      const kolosalService = getKolosalService();

      // Panggil Kolosal.ai API untuk deteksi
      const result = await kolosalService.detectFromBase64(base64Image, {
        confidence: 0.25
      });

      if (!result.success || !result.data) {
        throw new Error(result.error || "Gagal melakukan deteksi produk");
      }

      // Parse deteksi ke format produk
      const detections = result.data.detections || [];
      const products = kolosalService.parseDetectionsToProducts(detections);

      // Konversi ke format UI
      const formattedProducts: DetectedProduct[] = products.map(
        (product, idx) => ({
          id: `prod_${Date.now()}_${idx}`,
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
          `Berhasil mendeteksi ${formattedProducts.length} jenis produk!`
        );
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal melakukan deteksi. Cek API key Kolosal.ai"
      );
      setDetectedItems([]);
    } finally {
      setIsScanning(false);
      setIsProcessingUpload(false);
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
    setCurrentStep(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const [currentStep, setCurrentStep] = useState(0);

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold font-display text-white">
              AI Scanner
            </h1>
            {detectedItems.length > 0 && (
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Alert Messages */}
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
                  {/* Video Stream */}
                  <div className="relative w-full bg-black rounded-xl overflow-hidden">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      className="w-full h-96 object-cover"
                    />
                    {/* Grid & Corners */}
                    <div className="absolute inset-0 pointer-events-none">
                      {/* Corner markers */}
                      <div className="absolute top-0 left-0 w-6 h-6 border-2 border-primary-400" />
                      <div className="absolute top-0 right-0 w-6 h-6 border-2 border-primary-400 border-l-0 border-b-0" />
                      <div className="absolute bottom-0 left-0 w-6 h-6 border-2 border-primary-400 border-t-0 border-r-0" />
                      <div className="absolute bottom-0 right-0 w-6 h-6 border-2 border-primary-400 border-t-0 border-l-0" />

                      {/* Scanning line animation */}
                      <div className="absolute inset-x-0 top-1/3 h-0.5 bg-gradient-to-r from-transparent via-primary-400 to-transparent animate-scan" />
                    </div>
                  </div>

                  {/* Hidden Canvas */}
                  <canvas
                    ref={canvasRef}
                    width={640}
                    height={480}
                    className="hidden"
                  />

                  {/* Control Buttons */}
                  <button
                    onClick={captureFromWebcam}
                    disabled={isScanning}
                    className="w-full py-3 rounded-lg bg-gradient-to-r from-primary-500 to-accent-500 text-white font-medium hover:shadow-lg hover:shadow-primary-500/25 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isScanning ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sedang Scanning...
                      </>
                    ) : (
                      <>
                        <span>📸</span>
                        Mulai Scan
                      </>
                    )}
                  </button>
                </div>
              ) : (
                /* Upload Section */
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
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Package className="w-5 h-5 text-primary-400" />
              Hasil Deteksi
            </h3>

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
      </main>
    </div>
  );
}
