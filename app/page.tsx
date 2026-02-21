"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/auth-context";
import { LogIn, UserPlus, Scan, BarChart3, MessageSquare, Package } from "lucide-react";
import Button from "@/components/ui/Button";

export default function Home() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();

  // Redirect ke halaman home (landing page utama) jika sudah login
  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push("/home");
    }
  }, [isAuthenticated, isLoading, router]);

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-success-500 to-success-600 flex items-center justify-center animate-pulse">
            <span className="text-3xl">🌿</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <div className="w-2 h-2 bg-success-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-2 h-2 bg-success-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-2 h-2 bg-success-500 rounded-full animate-bounce"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Background Image with Overlay */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("/begraund1.png")',
        }}
      >
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-[2px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 p-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-success-500 to-success-600 flex items-center justify-center shadow-lg shadow-success-500/25">
              <span className="text-xl">🌿</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-success-400 to-accent-400 bg-clip-text text-transparent">
              Nusantara Vision
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center p-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success-500/10 border border-success-500/30 text-success-400 text-sm mb-8">
            <span className="w-2 h-2 bg-success-400 rounded-full animate-pulse"></span>
            Platform AI Inventory untuk UMKM Indonesia
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            Kelola Bisnis Anda dengan{" "}
            <span className="bg-gradient-to-r from-success-400 via-success-500 to-accent-400 bg-clip-text text-transparent">
              AI Cerdas
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Scan produk dengan kamera, kelola stok otomatis, dan dapatkan insight bisnis 
            real-time. Semua dalam satu platform yang mudah digunakan.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href="/register" className="w-full sm:w-auto">
              <Button 
                size="xl" 
                fullWidth
                leftIcon={<UserPlus size={22} />}
                className="!bg-gradient-to-r !from-success-600 !to-success-500 hover:!from-success-500 hover:!to-success-400 !shadow-lg !shadow-success-500/25"
              >
                Daftar Gratis
              </Button>
            </Link>
            <Link href="/login" className="w-full sm:w-auto">
              <Button 
                variant="outline" 
                size="xl" 
                fullWidth
                leftIcon={<LogIn size={22} />}
                className="!border-slate-700 !text-slate-300 hover:!bg-slate-800 hover:!border-slate-600"
              >
                Masuk
              </Button>
            </Link>
          </div>

          {/* Features Preview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            <FeatureCard icon={<Scan size={24} />} label="AI Scanner" />
            <FeatureCard icon={<Package size={24} />} label="Stok Otomatis" />
            <FeatureCard icon={<BarChart3 size={24} />} label="Dashboard" />
            <FeatureCard icon={<MessageSquare size={24} />} label="AI Assistant" />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 p-6 text-center">
        <p className="text-slate-500 text-sm">
          © 2025 rizky mema. Dibuat dengan ❤️ untuk UMKM Indonesia
        </p>
      </footer>
    </div>
  );
}

// Komponen Feature Card
function FeatureCard({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50 backdrop-blur-sm hover:border-success-500/30 transition-all duration-300 group">
      <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-success-500/10 flex items-center justify-center text-success-400 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <p className="text-sm text-slate-300 font-medium">{label}</p>
    </div>
  );
}
