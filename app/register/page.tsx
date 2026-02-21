"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, User, Store, AlertCircle, ArrowLeft } from "lucide-react";
import { useAuth } from "@/lib/auth/auth-context";
import Input from "@/components/ui/Input";
import Checkbox from "@/components/ui/Checkbox";
import Button from "@/components/ui/Button";

export default function RegisterPage() {
  const router = useRouter();
  const { register, isAuthenticated, isLoading: authLoading } = useAuth();
  
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    businessName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [globalError, setGlobalError] = useState("");

  // Redirect jika sudah login
  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      router.push("/dashboard");
    }
  }, [isAuthenticated, authLoading, router]);

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setGlobalError("");
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Validasi form
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Nama lengkap wajib diisi";
    } else if (formData.fullName.length < 3) {
      newErrors.fullName = "Nama minimal 3 karakter";
    }
    
    if (!formData.businessName.trim()) {
      newErrors.businessName = "Nama usaha wajib diisi";
    }
    
    if (!formData.email) {
      newErrors.email = "Email wajib diisi";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Format email tidak valid";
    }
    
    if (!formData.password) {
      newErrors.password = "Password wajib diisi";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password minimal 8 karakter";
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = "Password harus mengandung huruf besar, huruf kecil, dan angka";
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Konfirmasi password wajib diisi";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Password tidak cocok";
    }
    
    if (!formData.agreeTerms) {
      newErrors.agreeTerms = "Anda harus menyetujui syarat & ketentuan";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGlobalError("");
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    const result = await register({
      fullName: formData.fullName,
      businessName: formData.businessName,
      email: formData.email,
      password: formData.password,
    });
    
    if (result.success) {
      router.push("/login?registered=true");
    } else {
      setGlobalError(result.error || "Terjadi kesalahan. Silakan coba lagi.");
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
              <pattern id="grid2" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid2)" />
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
              <span className="text-7xl">🚀</span>
            </div>
            
            <h2 className="text-3xl xl:text-4xl font-bold mb-4">
              Mulai Perjalanan Digital Anda
            </h2>
            <p className="text-lg xl:text-xl text-white/80 leading-relaxed">
              Bergabung dengan ribuan UMKM yang telah merasakan kemudahan 
              mengelola bisnis dengan AI.
            </p>
            
            {/* Features */}
            <div className="mt-10 space-y-4 text-left max-w-sm mx-auto">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                  <span>📸</span>
                </div>
                <span className="text-white/90">Scan produk dengan AI Vision</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                  <span>📊</span>
                </div>
                <span className="text-white/90">Dashboard analitik real-time</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                  <span>🤖</span>
                </div>
                <span className="text-white/90">Asisten AI 24/7</span>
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
        <div className="flex-1 flex items-center justify-center p-6 sm:p-8 lg:p-12 overflow-y-auto">
          <div className="w-full max-w-md">
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                Buat Akun Baru
              </h1>
              <p className="text-slate-400">
                Mulai perjalanan digitalisasi bisnis Anda
              </p>
            </div>
            
            {/* Global error */}
            {globalError && (
              <div className="mb-6 p-4 bg-error-500/10 border border-error-500/30 rounded-xl flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-error-400 flex-shrink-0" />
                <p className="text-sm text-error-300">{globalError}</p>
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Nama Lengkap */}
              <Input
                label="Nama Lengkap"
                type="text"
                name="fullName"
                placeholder="Masukkan nama lengkap"
                value={formData.fullName}
                onChange={handleChange}
                error={errors.fullName}
                leftIcon={<User size={20} />}
              />
              
              {/* Nama Usaha */}
              <Input
                label="Nama Usaha"
                type="text"
                name="businessName"
                placeholder="Contoh: Warung Makan Barokah"
                value={formData.businessName}
                onChange={handleChange}
                error={errors.businessName}
                leftIcon={<Store size={20} />}
              />
              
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
                placeholder="Minimal 8 karakter"
                value={formData.password}
                onChange={handleChange}
                error={errors.password}
                helperText={!errors.password ? "Kombinasi huruf besar, kecil, dan angka" : undefined}
                leftIcon={<Lock size={20} />}
              />
              
              {/* Konfirmasi Password */}
              <Input
                label="Konfirmasi Password"
                type="password"
                name="confirmPassword"
                placeholder="Ulangi password"
                value={formData.confirmPassword}
                onChange={handleChange}
                error={errors.confirmPassword}
                leftIcon={<Lock size={20} />}
              />
              
              {/* Checkbox Syarat & Ketentuan */}
              <Checkbox
                name="agreeTerms"
                checked={formData.agreeTerms}
                onChange={handleChange}
                error={errors.agreeTerms}
                label={
                  <span>
                    Saya menyetujui{" "}
                    <Link 
                      href="/syarat" 
                      className="text-success-400 hover:text-success-300 underline"
                    >
                      Syarat & Ketentuan
                    </Link>
                    {" "}dan{" "}
                    <Link 
                      href="/privasi" 
                      className="text-success-400 hover:text-success-300 underline"
                    >
                      Kebijakan Privasi
                    </Link>
                  </span>
                }
              />
              
              {/* Tombol Buat Akun */}
              <Button
                type="submit"
                fullWidth
                size="lg"
                isLoading={isLoading}
                className="!bg-gradient-to-r !from-success-600 !to-success-500 hover:!from-success-500 hover:!to-success-400 !shadow-success-500/25 mt-6"
              >
                Buat Akun
              </Button>
              
              {/* Link ke login */}
              <p className="text-center text-slate-400 mt-6">
                Sudah punya akun?{" "}
                <Link 
                  href="/login" 
                  className="text-success-400 hover:text-success-300 font-medium transition-colors"
                >
                  Masuk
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
