"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// Data produk yang terdeteksi (simulasi hasil YOLO)
const detectedProducts = [
  { name: "Indomie Goreng", price: 3500, confidence: 98 },
  { name: "Aqua 600ml", price: 4000, confidence: 95 },
  { name: "Chitato", price: 12000, confidence: 92 },
];

export default function Hero() {
  const [scanningIndex, setScanningIndex] = useState(0);
  const [showDetection, setShowDetection] = useState(false);

  // Simulasi animasi scanning produk
  useEffect(() => {
    const interval = setInterval(() => {
      setShowDetection(true);
      setTimeout(() => {
        setScanningIndex((prev) => (prev + 1) % detectedProducts.length);
        setShowDetection(false);
      }, 2000);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="beranda"
      className="relative min-h-screen pt-28 pb-20 overflow-hidden"
    >
      {/* Background dengan gradient dan grid */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        {/* Grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%233b82f6' fill-opacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        {/* Gradient orbs - softer */}
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-primary-500/15 rounded-full blur-[150px] animate-float" />
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-accent-500/15 rounded-full blur-[150px] animate-float" style={{ animationDelay: "-2s" }} />
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center min-h-[calc(100vh-8rem)]">
          {/* Konten Teks - Kiri */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 glass px-5 py-2.5 rounded-full text-sm font-medium mb-8 border border-primary-500/30 shadow-lg shadow-primary-500/10">
              <span className="w-2 h-2 bg-accent-400 rounded-full animate-pulse" />
              <span className="text-slate-300">
                Powered by <span className="text-accent-400 font-semibold">YOLO AI</span>
              </span>
            </div>

            {/* Judul Utama */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold font-display text-white mb-8 leading-[1.1]">
              <span className="gradient-text">Scan.</span>{" "}
              <span className="text-white">Catat.</span>{" "}
              <br className="hidden sm:block" />
              <span className="gradient-text">Untung.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-slate-400 mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Platform <strong className="text-white">AI Vision</strong> pertama untuk warung Indonesia. 
              Arahkan kamera, biarkan AI mengenali produk & mencatat penjualan otomatis.
            </p>

            {/* Stats mini - with better spacing */}
            <div className="flex flex-wrap gap-8 justify-center lg:justify-start mb-10">
              <div className="text-center lg:text-left">
                <p className="text-3xl md:text-4xl font-bold gradient-text">98%</p>
                <p className="text-sm text-slate-500 mt-1">Akurasi Deteksi</p>
              </div>
              <div className="w-px bg-slate-700/50 hidden sm:block" />
              <div className="text-center lg:text-left">
                <p className="text-3xl md:text-4xl font-bold gradient-text">&lt;0.5s</p>
                <p className="text-sm text-slate-500 mt-1">Waktu Proses</p>
              </div>
              <div className="w-px bg-slate-700/50 hidden sm:block" />
              <div className="text-center lg:text-left">
                <p className="text-3xl md:text-4xl font-bold gradient-text">1000+</p>
                <p className="text-sm text-slate-500 mt-1">Produk UMKM</p>
              </div>
            </div>

            {/* Tombol CTA - improved spacing */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="#demo"
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-semibold text-lg overflow-hidden bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-xl shadow-primary-500/30 hover:shadow-primary-500/50 hover:scale-[1.02] transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Coba Demo Scanner</span>
              </Link>
              <Link
                href="#cara-kerja"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl border border-slate-700 text-slate-300 font-semibold text-lg hover:bg-slate-800/50 hover:border-slate-600 hover:text-white transition-all duration-300"
              >
                <span>Pelajari Lebih Lanjut</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Scanner Preview / iPhone 15 Pro Mockup - Kanan */}
          <div className="relative flex justify-center lg:justify-end order-1 lg:order-2">
            {/* Glow effect - softer and more diffused */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500/15 to-accent-500/15 blur-[80px] scale-125" />

            {/* iPhone 15 Pro Frame with enhanced shadow */}
            <div className="relative z-10 w-[280px] md:w-[300px] lg:w-[320px]">
              {/* Outer Frame - Titanium with premium shadow */}
              <div className="relative bg-gradient-to-b from-[#3a3a3c] via-[#48484a] to-[#3a3a3c] rounded-[55px] p-[3px] shadow-2xl shadow-black/60 hover:shadow-primary-500/20 transition-shadow duration-500">
                {/* Side Buttons - Left */}
                <div className="absolute -left-[2px] top-[100px] w-[3px] h-[30px] bg-gradient-to-b from-[#48484a] to-[#3a3a3c] rounded-l-sm" />
                <div className="absolute -left-[2px] top-[150px] w-[3px] h-[60px] bg-gradient-to-b from-[#48484a] to-[#3a3a3c] rounded-l-sm" />
                <div className="absolute -left-[2px] top-[220px] w-[3px] h-[60px] bg-gradient-to-b from-[#48484a] to-[#3a3a3c] rounded-l-sm" />
                {/* Side Button - Right */}
                <div className="absolute -right-[2px] top-[160px] w-[3px] h-[80px] bg-gradient-to-b from-[#48484a] to-[#3a3a3c] rounded-r-sm" />
                
                {/* Inner Frame */}
                <div className="relative bg-black rounded-[52px] overflow-hidden">
                  {/* Screen Container */}
                  <div className="relative">
                    {/* Dynamic Island */}
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 z-30">
                      <div className="relative flex items-center justify-center bg-black rounded-full px-6 py-[10px] min-w-[120px]">
                        {/* Camera & Sensors */}
                        <div className="absolute left-4 w-3 h-3 rounded-full bg-[#1a1a1a] ring-1 ring-[#2a2a2a]">
                          <div className="absolute inset-[3px] rounded-full bg-[#0d4f6e]" />
                        </div>
                        <div className="absolute right-5 w-2 h-2 rounded-full bg-[#1a1a1a]" />
                      </div>
                    </div>

                    {/* Status Bar */}
                    <div className="relative z-20 bg-slate-900/80 backdrop-blur-sm px-8 pt-4 pb-2 flex justify-between items-center text-white text-sm font-semibold">
                      <span className="w-14">9:41</span>
                      <div className="flex-1" />
                      <div className="flex items-center gap-1.5">
                        {/* Cellular */}
                        <svg className="w-4 h-4" viewBox="0 0 18 12" fill="currentColor">
                          <rect x="0" y="8" width="3" height="4" rx="0.5" fillOpacity="0.3"/>
                          <rect x="4" y="5" width="3" height="7" rx="0.5" fillOpacity="0.5"/>
                          <rect x="8" y="3" width="3" height="9" rx="0.5" fillOpacity="0.7"/>
                          <rect x="12" y="0" width="3" height="12" rx="0.5"/>
                        </svg>
                        {/* WiFi */}
                        <svg className="w-4 h-4" viewBox="0 0 16 12" fill="currentColor">
                          <path d="M8 9.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM8 6c-2.2 0-4 1.3-4 2.8l1.3.8c.4-.9 1.5-1.6 2.7-1.6s2.3.7 2.7 1.6l1.3-.8C12 7.3 10.2 6 8 6zm0-4C4.5 2 1.5 4 0 6.5l1.3.8C2.5 5.1 5 3.5 8 3.5s5.5 1.6 6.7 3.8L16 6.5C14.5 4 11.5 2 8 2z"/>
                        </svg>
                        {/* Battery */}
                        <div className="flex items-center gap-0.5">
                          <div className="w-6 h-3 rounded-[3px] border border-white/30 p-[2px]">
                            <div className="h-full w-full rounded-[1px] bg-white" />
                          </div>
                          <div className="w-[2px] h-1.5 bg-white/30 rounded-r-sm" />
                        </div>
                      </div>
                    </div>

                    {/* Scanner View - Main Screen Content */}
                    <div className="relative aspect-[9/19.5] bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
                      {/* Scanner Grid Background */}
                      <div 
                        className="absolute inset-0 opacity-20"
                        style={{
                          backgroundImage: `linear-gradient(rgba(6, 182, 212, 0.3) 1px, transparent 1px),
                                           linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)`,
                          backgroundSize: '24px 24px'
                        }}
                      />

                      {/* Scanner Frame Corners */}
                      <div className="absolute top-8 left-6 right-6 bottom-36">
                        {/* Top Left Corner */}
                        <div className="absolute top-0 left-0 w-8 h-8">
                          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-400 to-transparent rounded-full" />
                          <div className="absolute top-0 left-0 h-full w-1 bg-gradient-to-b from-primary-400 to-transparent rounded-full" />
                        </div>
                        {/* Top Right Corner */}
                        <div className="absolute top-0 right-0 w-8 h-8">
                          <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-l from-primary-400 to-transparent rounded-full" />
                          <div className="absolute top-0 right-0 h-full w-1 bg-gradient-to-b from-primary-400 to-transparent rounded-full" />
                        </div>
                        {/* Bottom Left Corner */}
                        <div className="absolute bottom-0 left-0 w-8 h-8">
                          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary-400 to-transparent rounded-full" />
                          <div className="absolute bottom-0 left-0 h-full w-1 bg-gradient-to-t from-primary-400 to-transparent rounded-full" />
                        </div>
                        {/* Bottom Right Corner */}
                        <div className="absolute bottom-0 right-0 w-8 h-8">
                          <div className="absolute bottom-0 right-0 w-full h-1 bg-gradient-to-l from-primary-400 to-transparent rounded-full" />
                          <div className="absolute bottom-0 right-0 h-full w-1 bg-gradient-to-t from-primary-400 to-transparent rounded-full" />
                        </div>
                      </div>

                      {/* Scanning Line Animation */}
                      <div className="absolute top-8 left-6 right-6 bottom-36 overflow-hidden">
                        <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent-400 to-transparent animate-scan shadow-[0_0_15px_rgba(6,182,212,0.8)]" />
                      </div>

                      {/* Product Simulation */}
                      <div className="absolute top-8 left-6 right-6 bottom-36 flex items-center justify-center">
                        <div className="relative">
                          {/* Product Box */}
                          <div className="w-24 h-28 bg-gradient-to-br from-slate-700/80 to-slate-800/80 rounded-xl flex items-center justify-center text-4xl backdrop-blur-sm border border-slate-600/30 shadow-lg">
                            📦
                          </div>

                          {/* Detection Box */}
                          {showDetection && (
                            <div className="absolute -inset-3 border-2 border-accent-400 rounded-xl animate-detection-pop">
                              {/* Detection Label */}
                              <div className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-accent-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">
                                {detectedProducts[scanningIndex].name}
                                <span className="ml-1.5 text-accent-200">
                                  {detectedProducts[scanningIndex].confidence}%
                                </span>
                              </div>
                              {/* Corner dots */}
                              <div className="absolute -top-1 -left-1 w-2 h-2 bg-accent-400 rounded-full" />
                              <div className="absolute -top-1 -right-1 w-2 h-2 bg-accent-400 rounded-full" />
                              <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-accent-400 rounded-full" />
                              <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-accent-400 rounded-full" />
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Bottom Info Panel */}
                      <div className="absolute bottom-20 inset-x-0 mx-4">
                        <div className="bg-slate-800/90 backdrop-blur-xl rounded-2xl p-4 border border-slate-700/50">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-slate-500 text-[10px] uppercase tracking-wider">Terdeteksi</p>
                              <p className="text-white font-semibold text-sm mt-0.5">
                                {showDetection ? detectedProducts[scanningIndex].name : "Scanning..."}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-slate-500 text-[10px] uppercase tracking-wider">Harga</p>
                              <p className="text-accent-400 font-bold text-sm mt-0.5">
                                {showDetection 
                                  ? `Rp ${detectedProducts[scanningIndex].price.toLocaleString('id-ID')}`
                                  : "-"
                                }
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Bottom Action Bar */}
                      <div className="absolute bottom-0 inset-x-0 bg-slate-900/95 backdrop-blur-xl pt-3 pb-2 px-4">
                        <div className="flex items-center justify-around">
                          <button className="w-11 h-11 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-slate-700 transition-colors">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                          </button>
                          <button className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white shadow-lg shadow-primary-500/40 hover:scale-105 transition-transform ring-4 ring-slate-900">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                            </svg>
                          </button>
                          <button className="w-11 h-11 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-slate-700 transition-colors">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                            </svg>
                          </button>
                        </div>
                        {/* Home Indicator */}
                        <div className="mt-2 mx-auto w-32 h-1 bg-white/20 rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Cards - improved positioning and shadows */}
              <div className="absolute -right-6 md:-right-10 top-24 glass px-4 py-3 rounded-2xl border border-slate-700/50 animate-float shadow-xl shadow-black/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                    <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider">Tercatat</p>
                    <p className="text-sm font-bold text-white">+Rp 45.500</p>
                  </div>
                </div>
              </div>

              <div className="absolute -left-6 md:-left-10 bottom-36 glass px-4 py-3 rounded-2xl border border-slate-700/50 animate-float shadow-xl shadow-black/30" style={{ animationDelay: "-1.5s" }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent-500/20 flex items-center justify-center">
                    <svg className="w-5 h-5 text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider">Deteksi</p>
                    <p className="text-sm font-bold text-white">&lt;0.5 detik</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator - repositioned */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500">
        <span className="text-xs uppercase tracking-widest font-medium">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-slate-700/50 flex justify-center pt-2">
          <div className="w-1 h-2 bg-slate-500 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
