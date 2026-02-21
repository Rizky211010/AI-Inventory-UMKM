"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, CheckCircle, Loader2 } from "lucide-react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { supabase } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validasi email
    if (!email.trim()) {
      setError("Email wajib diisi");
      return;
    }

    if (!validateEmail(email)) {
      setError("Format email tidak valid");
      return;
    }

    setIsLoading(true);

    try {
      // Kirim email reset password via Supabase
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (resetError) {
        console.error("[ForgotPassword] Error:", resetError);
        setError(resetError.message);
        setIsLoading(false);
        return;
      }

      setIsSuccess(true);
    } catch (err) {
      console.error("[ForgotPassword] Exception:", err);
      setError("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Left Side - Decorative */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 via-slate-900 to-accent-600/20" />
        
        {/* Decorative elements */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
        
        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-12 xl:px-20">
          <div className="mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mb-6">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl xl:text-5xl font-bold font-display text-white mb-4">
              Reset Password
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed">
              Jangan khawatir! Kami akan membantu Anda mengakses akun kembali.
            </p>
          </div>

          {/* Steps */}
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/30 border border-slate-700/50">
              <div className="w-8 h-8 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-400 font-bold text-sm flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="text-white font-medium mb-1">Masukkan Email</h3>
                <p className="text-slate-400 text-sm">Email yang terdaftar di akun Anda</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/30 border border-slate-700/50">
              <div className="w-8 h-8 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-400 font-bold text-sm flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="text-white font-medium mb-1">Cek Email Anda</h3>
                <p className="text-slate-400 text-sm">Link reset akan dikirim dalam beberapa menit</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/30 border border-slate-700/50">
              <div className="w-8 h-8 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-400 font-bold text-sm flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="text-white font-medium mb-1">Buat Password Baru</h3>
                <p className="text-slate-400 text-sm">Pilih password yang kuat dan mudah diingat</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-8">
        <div className="w-full max-w-md">
          {/* Back button */}
          <Link 
            href="/login"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Login</span>
          </Link>

          {/* Mobile header */}
          <div className="lg:hidden mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mb-4">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold font-display text-white mb-2">
              Lupa Password?
            </h1>
            <p className="text-slate-400">
              Masukkan email Anda untuk mereset password
            </p>
          </div>

          {/* Desktop header */}
          <div className="hidden lg:block mb-8">
            <h2 className="text-2xl font-bold font-display text-white mb-2">
              Lupa Password?
            </h2>
            <p className="text-slate-400">
              Masukkan email yang terdaftar dan kami akan mengirimkan link untuk mereset password Anda.
            </p>
          </div>

          {!isSuccess ? (
            /* Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                label="Email"
                type="email"
                name="email"
                placeholder="nama@email.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                error={error}
                leftIcon={<Mail size={20} />}
                autoFocus
              />

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Mengirim...</span>
                  </>
                ) : (
                  "Kirim Link Reset"
                )}
              </Button>

              {/* Info */}
              <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
                <p className="text-sm text-slate-400">
                  <strong className="text-slate-300">Catatan:</strong> Pastikan email yang Anda masukkan 
                  adalah email yang terdaftar. Link reset password akan kedaluwarsa dalam 24 jam.
                </p>
              </div>
            </form>
          ) : (
            /* Success State */
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-success-500/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-success-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Email Terkirim!
              </h3>
              <p className="text-slate-400 mb-6">
                Kami telah mengirimkan link reset password ke <strong className="text-white">{email}</strong>. 
                Silakan cek inbox atau folder spam Anda.
              </p>

              <div className="space-y-3">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full"
                  onClick={() => {
                    setIsSuccess(false);
                    setEmail("");
                  }}
                >
                  Kirim Ulang ke Email Lain
                </Button>
                <Link href="/login">
                  <Button
                    variant="ghost"
                    size="lg"
                    className="w-full"
                  >
                    Kembali ke Login
                  </Button>
                </Link>
              </div>

              {/* Tips */}
              <div className="mt-8 p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 text-left">
                <h4 className="text-sm font-semibold text-white mb-2">Tidak menerima email?</h4>
                <ul className="text-sm text-slate-400 space-y-1">
                  <li>• Cek folder spam atau junk mail</li>
                  <li>• Pastikan email yang dimasukkan benar</li>
                  <li>• Tunggu beberapa menit dan coba lagi</li>
                </ul>
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-slate-500 text-sm">
              Ingat password Anda?{" "}
              <Link href="/login" className="text-primary-400 hover:text-primary-300 font-medium">
                Masuk sekarang
              </Link>
            </p>
          </div>

          {/* Divider */}
          <div className="mt-8 pt-8 border-t border-slate-800">
            <p className="text-slate-500 text-sm text-center">
              Belum punya akun?{" "}
              <Link href="/register" className="text-primary-400 hover:text-primary-300 font-medium">
                Daftar gratis
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
