"use client";

import { useState, useEffect, useRef } from "react";

// Simulasi data produk yang terdeteksi
const demoProducts = [
  { id: 1, name: "Indomie Goreng", price: 3500, quantity: 2, confidence: 98 },
  { id: 2, name: "Aqua 600ml", price: 4000, quantity: 1, confidence: 95 },
  { id: 3, name: "Teh Botol Sosro", price: 5000, quantity: 3, confidence: 92 },
];

export default function DemoSection() {
  const [currentStep, setCurrentStep] = useState(0);
  const [detectedItems, setDetectedItems] = useState<typeof demoProducts>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [activeTab, setActiveTab] = useState<"scan" | "upload">("scan");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isProcessingUpload, setIsProcessingUpload] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Simulasi proses scanning
  useEffect(() => {
    if (isScanning && currentStep < demoProducts.length) {
      const timer = setTimeout(() => {
        setDetectedItems((prev) => [...prev, demoProducts[currentStep]]);
        setCurrentStep((prev) => prev + 1);
      }, 1500);
      return () => clearTimeout(timer);
    } else if (currentStep >= demoProducts.length) {
      setIsScanning(false);
    }
  }, [isScanning, currentStep]);

  const startDemo = () => {
    setIsScanning(true);
    setCurrentStep(0);
    setDetectedItems([]);
  };

  const resetDemo = () => {
    setIsScanning(false);
    setCurrentStep(0);
    setDetectedItems([]);
    setUploadedImage(null);
    setIsProcessingUpload(false);
  };

  // Handle file upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string);
        // Simulasi proses AI detection dari foto
        setIsProcessingUpload(true);
        setDetectedItems([]);
        setCurrentStep(0);
        
        // Simulasi delay processing
        setTimeout(() => {
          setIsProcessingUpload(false);
          // Simulasi hasil deteksi dari foto
          let step = 0;
          const interval = setInterval(() => {
            if (step < demoProducts.length) {
              setDetectedItems((prev) => [...prev, demoProducts[step]]);
              step++;
            } else {
              clearInterval(interval);
            }
          }, 800);
        }, 1500);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const totalPrice = detectedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section id="demo" className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-slate-950">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-transparent to-slate-900" />
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(59,130,246,0.5) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2.5 glass px-5 py-2.5 rounded-full text-sm font-medium mb-8 border border-primary-500/30 shadow-lg shadow-primary-500/10">
            <div className="w-2 h-2 bg-accent-400 rounded-full animate-pulse" />
            <span className="text-slate-300">Demo Interaktif</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-white mb-6">
            Lihat <span className="gradient-text">AI Scanner</span> Beraksi
          </h2>

          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Simulasi bagaimana AI mendeteksi produk dan mencatat penjualan secara otomatis
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          {/* Scanner Simulation */}
          <div className="relative">
            <div className="glass rounded-3xl p-6 border border-slate-700/50 shadow-2xl shadow-black/20 hover:shadow-primary-500/10 transition-shadow duration-500">
              {/* Powered by YOLO Label */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold px-3 py-1.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700/50 uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 bg-accent-400 rounded-full animate-pulse" />
                  Powered by YOLO Simulation
                </span>
              </div>
              {/* Tab Switcher */}
              <div className="flex gap-2 mb-4 p-1 bg-slate-800/50 rounded-xl">
                <button
                  onClick={() => { setActiveTab("scan"); resetDemo(); }}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    activeTab === "scan"
                      ? "bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Scan Live
                </button>
                <button
                  onClick={() => { setActiveTab("upload"); resetDemo(); }}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    activeTab === "upload"
                      ? "bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Upload Foto
                </button>
              </div>

              {/* Hidden file input */}
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="image/*"
                className="hidden"
              />

              {/* Scanner View */}
              <div className="relative aspect-video bg-slate-900 rounded-2xl overflow-hidden mb-4">
                {/* Scanner Grid */}
                <div 
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.5) 1px, transparent 1px),
                                     linear-gradient(90deg, rgba(59, 130, 246, 0.5) 1px, transparent 1px)`,
                    backgroundSize: '30px 30px'
                  }}
                />

                {/* Scanner Corners */}
                <div className="absolute inset-6">
                  <div className="scanner-corner top-0 left-0" />
                  <div className="scanner-corner top-0 right-0 rotate-90" />
                  <div className="scanner-corner bottom-0 right-0 rotate-180" />
                  <div className="scanner-corner bottom-0 left-0 -rotate-90" />
                </div>

                {/* Scanning Line - only for scan mode */}
                {isScanning && activeTab === "scan" && (
                  <div className="absolute inset-x-6 top-6 bottom-6 overflow-hidden">
                    <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent-400 to-transparent animate-scan shadow-[0_0_20px_rgba(6,182,212,0.5)]" />
                  </div>
                )}

                {/* Uploaded Image Preview */}
                {activeTab === "upload" && uploadedImage && (
                  <div className="absolute inset-0">
                    <img 
                      src={uploadedImage} 
                      alt="Uploaded" 
                      className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                  </div>
                )}

                {/* Processing overlay for upload */}
                {isProcessingUpload && (
                  <div className="absolute inset-0 bg-slate-900/50 flex items-center justify-center z-10">
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-3 rounded-full border-4 border-primary-500/30 border-t-primary-500 animate-spin" />
                      <p className="text-primary-400 font-medium">Menganalisis foto...</p>
                    </div>
                  </div>
                )}

                {/* Center Content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* SCAN TAB - Default state */}
                  {activeTab === "scan" && !isScanning && detectedItems.length === 0 && (
                    <div className="text-center">
                      <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-slate-800 flex items-center justify-center">
                        <svg className="w-10 h-10 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <p className="text-slate-500 text-sm">Klik "Mulai Scan" untuk demo</p>
                    </div>
                  )}

                  {/* UPLOAD TAB - Default state */}
                  {activeTab === "upload" && !uploadedImage && !isProcessingUpload && (
                    <div 
                      className="text-center cursor-pointer group"
                      onClick={triggerFileUpload}
                    >
                      <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-slate-800 flex items-center justify-center group-hover:bg-slate-700 transition-colors border-2 border-dashed border-slate-600 group-hover:border-primary-500">
                        <svg className="w-10 h-10 text-slate-500 group-hover:text-primary-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                      </div>
                      <p className="text-slate-500 text-sm group-hover:text-slate-300 transition-colors">
                        Klik untuk upload foto produk
                      </p>
                      <p className="text-slate-600 text-xs mt-1">JPG, PNG, atau WEBP</p>
                    </div>
                  )}

                  {/* Scanning state */}
                  {activeTab === "scan" && isScanning && (
                    <div className="text-center animate-pulse">
                      <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-primary-500/20 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-primary-500/30 flex items-center justify-center">
                          <div className="w-8 h-8 rounded-full bg-primary-500 animate-ping" />
                        </div>
                      </div>
                      <p className="text-primary-400 font-medium">Scanning...</p>
                    </div>
                  )}

                  {/* Completed state */}
                  {!isScanning && !isProcessingUpload && detectedItems.length > 0 && (
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-emerald-500/20 flex items-center justify-center">
                        <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-emerald-400 font-medium">
                        {activeTab === "upload" ? "Analisis Selesai!" : "Scan Selesai!"}
                      </p>
                    </div>
                  )}
                </div>

                {/* Detection Boxes */}
                {detectedItems.map((item, index) => (
                  <div
                    key={item.id}
                    className="absolute detection-box animate-detection-pop"
                    style={{
                      top: `${20 + index * 25}%`,
                      left: `${15 + index * 20}%`,
                      width: '120px',
                      height: '80px',
                    }}
                  >
                    <div className="detection-label">
                      {item.name}
                      <span className="ml-1 text-accent-400">{item.confidence}%</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Control Buttons */}
              <div className="flex gap-3">
                {activeTab === "scan" ? (
                  <button
                    onClick={startDemo}
                    disabled={isScanning}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold bg-gradient-to-r from-primary-500 to-accent-500 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-primary-500/25 transition-all"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    {isScanning ? "Scanning..." : "Mulai Scan"}
                  </button>
                ) : (
                  <button
                    onClick={triggerFileUpload}
                    disabled={isProcessingUpload}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold bg-gradient-to-r from-primary-500 to-accent-500 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-primary-500/25 transition-all"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    {isProcessingUpload ? "Memproses..." : uploadedImage ? "Upload Foto Lain" : "Upload Foto"}
                  </button>
                )}
                <button
                  onClick={resetDemo}
                  className="px-4 py-3 rounded-xl font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="space-y-6">
            {/* Hasil Deteksi */}
            <div className="glass rounded-2xl p-6 border border-slate-700/50">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                Hasil Deteksi
              </h3>

              {detectedItems.length > 0 ? (
                <div className="space-y-3">
                  {detectedItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 bg-slate-800/50 rounded-xl animate-detection-pop"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center text-primary-400 font-bold">
                          {item.quantity}x
                        </div>
                        <div>
                          <p className="font-medium text-white">{item.name}</p>
                          <p className="text-xs text-slate-500">
                            Akurasi: {item.confidence}%
                          </p>
                        </div>
                      </div>
                      <p className="font-semibold text-accent-400">
                        Rp {(item.price * item.quantity).toLocaleString("id-ID")}
                      </p>
                    </div>
                  ))}

                  {/* Total */}
                  <div className="flex items-center justify-between p-4 bg-gradient-to-r from-primary-500/10 to-accent-500/10 rounded-xl border border-primary-500/20 mt-4">
                    <span className="font-semibold text-white">Total</span>
                    <span className="text-xl font-bold gradient-text">
                      Rp {totalPrice.toLocaleString("id-ID")}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-slate-500">
                  <svg className="w-12 h-12 mx-auto mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                  <p>Belum ada produk terdeteksi</p>
                </div>
              )}
            </div>

            {/* AI Features */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "⚡", label: "Deteksi", value: "<0.5s" },
                { icon: "🎯", label: "Akurasi", value: "98%" },
                { icon: "📦", label: "Produk", value: "1000+" },
                { icon: "🔄", label: "Real-time", value: "Yes" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="glass rounded-xl p-4 border border-slate-700/50 text-center"
                >
                  <span className="text-2xl mb-1 block">{stat.icon}</span>
                  <p className="text-xs text-slate-500 mb-1">{stat.label}</p>
                  <p className="font-bold text-white">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
