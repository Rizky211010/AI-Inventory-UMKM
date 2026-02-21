"use client";

import { ReactNode } from "react";
import Link from "next/link";

// Layout bersama untuk halaman autentikasi
interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
}

export default function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-background flex">
      {/* Bagian kiri - Ilustrasi (hidden di mobile) */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-[55%] bg-gradient-to-br from-success-600 via-success-500 to-accent-500 relative overflow-hidden">
        {/* Pattern background */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        
        {/* Floating shapes */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-40 right-20 w-48 h-48 bg-white/10 rounded-full blur-2xl animate-pulse delay-700" />
        <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-white/10 rounded-full blur-lg animate-pulse delay-1000" />
        
        {/* Konten ilustrasi */}
        <div className="relative z-10 flex flex-col justify-center items-center w-full p-12 text-white">
          {/* Logo/Brand */}
          <Link href="/" className="absolute top-8 left-8 flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <span className="text-xl">🌿</span>
            </div>
            <span className="text-xl font-bold">Nusantara Vision</span>
          </Link>
          
          {/* Ilustrasi utama */}
          <div className="max-w-lg text-center">
            {/* Icon besar */}
            <div className="w-40 h-40 mx-auto mb-8 rounded-3xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
              <span className="text-7xl">📊</span>
            </div>
            
            <h2 className="text-3xl xl:text-4xl font-bold mb-4">
              Kelola Bisnis UMKM Anda dengan Cerdas
            </h2>
            <p className="text-lg xl:text-xl text-white/80 leading-relaxed">
              Gunakan kekuatan AI untuk mengelola stok, memantau penjualan, 
              dan mendapatkan insight bisnis real-time.
            </p>
            
            {/* Stats kecil */}
            <div className="flex justify-center gap-8 mt-10">
              <div className="text-center">
                <div className="text-3xl font-bold">10K+</div>
                <div className="text-white/70 text-sm">UMKM Aktif</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">98%</div>
                <div className="text-white/70 text-sm">Akurasi AI</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">24/7</div>
                <div className="text-white/70 text-sm">Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bagian kanan - Form */}
      <div className="w-full lg:w-1/2 xl:w-[45%] flex flex-col">
        {/* Header mobile */}
        <div className="lg:hidden p-6 bg-gradient-to-r from-success-600 to-success-500">
          <Link href="/" className="flex items-center gap-2 text-white">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
              <span className="text-lg">🌿</span>
            </div>
            <span className="text-lg font-bold">Nusantara Vision</span>
          </Link>
        </div>
        
        {/* Form container */}
        <div className="flex-1 flex items-center justify-center p-6 sm:p-8 lg:p-12">
          <div className="w-full max-w-md">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                {title}
              </h1>
              <p className="text-slate-400">
                {subtitle}
              </p>
            </div>
            
            {/* Form content */}
            {children}
          </div>
        </div>
        
        {/* Footer */}
        <div className="p-6 text-center text-slate-500 text-sm">
          © 2025 rizky mema. All rights reserved.
        </div>
      </div>
    </div>
  );
}
