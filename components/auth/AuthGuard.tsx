"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/auth-context";

interface AuthGuardProps {
  children: React.ReactNode;
}

// Komponen loading skeleton
function LoadingScreen() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        {/* Logo animasi */}
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-success-500 to-success-600 flex items-center justify-center animate-pulse">
          <span className="text-3xl">🌿</span>
        </div>
        
        {/* Loading spinner */}
        <div className="flex items-center justify-center gap-2">
          <div className="w-2 h-2 bg-success-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
          <div className="w-2 h-2 bg-success-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
          <div className="w-2 h-2 bg-success-500 rounded-full animate-bounce"></div>
        </div>
        
        <p className="mt-4 text-slate-400 text-sm">Memuat...</p>
      </div>
    </div>
  );
}

// AuthGuard untuk melindungi halaman yang memerlukan autentikasi
export default function AuthGuard({ children }: AuthGuardProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, isLoading, router]);

  // Tampilkan loading saat cek autentikasi
  if (isLoading) {
    return <LoadingScreen />;
  }

  // Redirect ke login jika belum autentikasi
  if (!isAuthenticated) {
    return <LoadingScreen />;
  }

  return <>{children}</>;
}
