"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, Lock, AlertCircle, CheckCircle2, ArrowLeft } from "lucide-react";
import { useAuth } from "@/lib/auth/auth-context";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

// Komponen form terpisah untuk menangani useSearchParams
function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, isAuthenticated, isLoading: authLoading } = useAuth();
  
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [globalError, setGlobalError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  // Cek jika baru selesai register
  useEffect(() => {
    if (searchParams.get("registered") === "true") {
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 5000);
    }
  }, [searchParams]);

  // Redirect jika sudah login
  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      router.push("/home");
    }
  }, [isAuthenticated, authLoading, router]);

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setGlobalError("");
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Validasi form
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.email) {
      newErrors.email = "Email wajib diisi";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Format email tidak valid";
    }
    
    if (!formData.password) {
      newErrors.password = "Password wajib diisi";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Isi otomatis akun demo
  const handleDemoLogin = () => {
    setFormData({ email: "demo@nusantara.id", password: "demo1234" });
    setErrors({});
    setGlobalError("");
  };

  // Handle submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGlobalError("");
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    const result = await login(formData.email, formData.password);
    
    if (!result.success) {
      setGlobalError(result.error || "Email atau password salah");
    }
    
    setIsLoading(false);
  };

  // Loading state
  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-success-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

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
          <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <span className="text-xl">🌿</span>
            </div>
            <span className="text-xl font-bold">Nusantara Vision</span>
          </Link>
          
          {/* Ilustrasi utama */}
          <div className="max-w-lg text-center">
            <div className="w-40 h-40 mx-auto mb-8 rounded-3xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
              <span className="text-7xl">📊</span>
            </div>
            
            <h2 className="text-3xl xl:text-4xl font-bold mb-4">
              Selamat Datang Kembali
            </h2>
            <p className="text-lg xl:text-xl text-white/80 leading-relaxed">
              Kelola bisnis Anda dengan AI yang cerdas dan terintegrasi.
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
        <div className="lg:hidden p-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
            <ArrowLeft size={20} />
            <span className="text-sm">Kembali</span>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-success-500/20 flex items-center justify-center">
              <span className="text-lg">🌿</span>
            </div>
            <span className="text-sm font-semibold text-success-400">Nusantara Vision</span>
          </div>
        </div>
        
        {/* Form container */}
        <div className="flex-1 flex items-center justify-center p-6 sm:p-8 lg:p-12">
          <div className="w-full max-w-md">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                Masuk ke Akun
              </h1>
              <p className="text-slate-400">
                Masukkan email dan password Anda untuk melanjutkan
              </p>
            </div>
            
            {/* Success message */}
            {showSuccess && (
              <div className="mb-6 p-4 bg-success-500/10 border border-success-500/30 rounded-xl flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-success-400 flex-shrink-0" />
                <p className="text-sm text-success-300">
                  Akun berhasil dibuat! Silakan masuk dengan email dan password Anda.
                </p>
              </div>
            )}
            
            {/* Global error */}
            {globalError && (
              <div className="mb-6 p-4 bg-error-500/10 border border-error-500/30 rounded-xl flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-error-400 flex-shrink-0" />
                <p className="text-sm text-error-300">{globalError}</p>
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <Input
                label="Email"
                type="email"
                name="email"
                placeholder="nama@email.com"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
                leftIcon={<Mail size={20} />}
              />
              
              {/* Password */}
              <Input
                label="Password"
                type="password"
                name="password"
                placeholder="Masukkan password"
                value={formData.password}
                onChange={handleChange}
                error={errors.password}
                leftIcon={<Lock size={20} />}
              />
              
              {/* Lupa password */}
              <div className="text-right">
                <Link 
                  href="/forgot-password" 
                  className="text-sm text-success-400 hover:text-success-300 transition-colors"
                >
                  Lupa password?
                </Link>
              </div>
              
              {/* Tombol Masuk */}
              <Button
                type="submit"
                fullWidth
                size="lg"
                isLoading={isLoading}
                className="!bg-gradient-to-r !from-success-600 !to-success-500 hover:!from-success-500 hover:!to-success-400 !shadow-success-500/25"
              >
                Masuk
              </Button>

              {/* Divider */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-slate-700" />
                <span className="text-xs text-slate-500">atau</span>
                <div className="flex-1 h-px bg-slate-700" />
              </div>

              {/* Tombol Demo */}
              <button
                type="button"
                onClick={handleDemoLogin}
                className="w-full py-3 px-4 rounded-xl border border-dashed border-slate-600 text-slate-400 hover:border-success-500/60 hover:text-success-400 hover:bg-success-500/5 transition-all text-sm flex items-center justify-center gap-2"
              >
                <span>🧪</span>
                <span>Gunakan Akun Demo</span>
                <span className="ml-1 text-xs text-slate-500">(demo@nusantara.id / demo1234)</span>
              </button>
              
              {/* Demo account info */}
              <div className="p-4 bg-slate-800/50 border border-slate-700/50 rounded-xl">
                <p className="text-xs text-slate-400 mb-2">💡 Akun Demo:</p>
                <p className="text-xs text-slate-300 font-mono">demo@nusantara.id</p>
                <p className="text-xs text-slate-300 font-mono">Demo123!</p>
              </div>
              
              {/* Link ke registrasi */}
              <p className="text-center text-slate-400 mt-6">
                Belum punya akun?{" "}
                <Link 
                  href="/register" 
                  className="text-success-400 hover:text-success-300 font-medium transition-colors"
                >
                  Daftar
                </Link>
              </p>
            </form>
          </div>
        </div>
        
        {/* Footer */}
        <div className="p-6 text-center text-slate-500 text-sm">
          © 2025 Nusantara Vision. All rights reserved.
        </div>
      </div>
    </div>
  );
}

// Komponen utama dengan Suspense wrapper
export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-success-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}
