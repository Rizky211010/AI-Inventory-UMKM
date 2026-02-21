"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth/auth-context";
import { ArrowLeft, Save, Camera, AlertCircle } from "lucide-react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function ProfileSettingsPage() {
  const { user, updateProfile } = useAuth();
  const [formData, setFormData] = useState({
    fullName: "",
    businessName: "",
    email: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  // Load user data ke form
  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.fullName || "",
        businessName: user.businessName || "",
        email: user.email || "",
      });
    }
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
    setSuccess("");
    setHasChanges(true);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Nama lengkap wajib diisi";
    }
    if (!formData.businessName.trim()) {
      newErrors.businessName = "Nama bisnis wajib diisi";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email wajib diisi";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Format email tidak valid";
    }

    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);

    try {
      // Update profile via Supabase
      const result = await updateProfile({
        fullName: formData.fullName,
        businessName: formData.businessName,
      });

      if (result.success) {
        setSuccess("Profil berhasil diperbarui!");
        setHasChanges(false);
        // Hapus success message setelah 3 detik
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setErrors({ submit: result.error || "Gagal menyimpan perubahan" });
      }
    } catch (error) {
      setErrors({ submit: "Gagal menyimpan perubahan" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Link 
            href="/dashboard"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Dashboard</span>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="glass rounded-2xl p-6 border border-slate-800 sticky top-24">
              {/* Avatar */}
              <div className="mb-6">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto text-white text-3xl font-bold mb-4">
                  {user?.fullName?.charAt(0).toUpperCase() || "U"}
                </div>
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-colors text-sm font-medium">
                  <Camera className="w-4 h-4" />
                  Ubah Avatar
                </button>
              </div>

              {/* Status */}
              <div className="space-y-3 border-t border-slate-700 pt-4">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Email</p>
                  <p className="text-sm text-slate-300 break-all">{user?.email}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Bisnis</p>
                  <p className="text-sm text-slate-300">{user?.businessName}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Main Form */}
          <div className="md:col-span-2">
            <div className="glass rounded-2xl p-8 border border-slate-800">
              <h1 className="text-2xl font-bold font-display text-white mb-2">
                Pengaturan Profil
              </h1>
              <p className="text-slate-400 mb-8">
                Kelola informasi akun dan bisnis Anda
              </p>

              {/* Success Alert */}
              {success && (
                <div className="mb-6 p-4 rounded-lg bg-success-500/10 border border-success-500/30 flex items-start gap-3">
                  <div className="text-success-400 flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-success-400 text-sm">{success}</p>
                </div>
              )}

              {/* Error Alert */}
              {errors.submit && (
                <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/30 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-red-400 text-sm">{errors.submit}</p>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Nama Lengkap */}
                <Input
                  label="Nama Lengkap"
                  type="text"
                  name="fullName"
                  placeholder="Nama lengkap Anda"
                  value={formData.fullName}
                  onChange={handleChange}
                  error={errors.fullName}
                />

                {/* Nama Bisnis */}
                <Input
                  label="Nama Bisnis / Toko"
                  type="text"
                  name="businessName"
                  placeholder="Nama bisnis Anda"
                  value={formData.businessName}
                  onChange={handleChange}
                  error={errors.businessName}
                />

                {/* Email */}
                <Input
                  label="Email"
                  type="email"
                  name="email"
                  placeholder="email@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                />

                {/* Info Box */}
                <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/30">
                  <p className="text-sm text-blue-400">
                    <strong>Catatan:</strong> Untuk mengubah password, silakan gunakan fitur "Lupa Password" di halaman login.
                  </p>
                </div>

                {/* Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isLoading || !hasChanges}
                    className="flex-1"
                  >
                    {isLoading ? (
                      <>
                        <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        <span>Menyimpan...</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-5 h-5" />
                        <span>Simpan Perubahan</span>
                      </>
                    )}
                  </Button>
                  <Link href="/dashboard">
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                    >
                      Batal
                    </Button>
                  </Link>
                </div>
              </form>
            </div>

            {/* Additional Sections */}
            <div className="grid grid-cols-1 gap-6 mt-8">
              {/* Security Section */}
              <div className="glass rounded-2xl p-6 border border-slate-800">
                <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  Keamanan
                </h2>
                <div className="space-y-3">
                  <Link href="/forgot-password">
                    <Button
                      variant="ghost"
                      size="md"
                      className="w-full justify-between text-left"
                    >
                      <span>Ubah Password</span>
                      <span className="text-slate-500">→</span>
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Account Status */}
              <div className="glass rounded-2xl p-6 border border-slate-800">
                <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Status Akun
                </h2>
                <div className="space-y-2 text-sm text-slate-400">
                  <div className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg">
                    <span>Status</span>
                    <span className="inline-flex items-center gap-2 px-2 py-1 rounded bg-success-500/20 text-success-400">
                      <span className="w-2 h-2 rounded-full bg-success-400" />
                      Aktif
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg">
                    <span>Verifikasi Email</span>
                    <span className="inline-flex items-center gap-2 px-2 py-1 rounded bg-success-500/20 text-success-400">
                      <span className="w-2 h-2 rounded-full bg-success-400" />
                      Terverifikasi
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
