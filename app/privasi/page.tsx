"use client";

import Link from "next/link";
import { ArrowLeft, Shield, Eye, Lock, Database, Bell, Users } from "lucide-react";

export default function KebijakanPrivasiPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali</span>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold font-display text-white mb-4">
            Kebijakan Privasi
          </h1>
          <p className="text-slate-400">
            Terakhir diperbarui: 2 Desember 2025
          </p>
        </div>

        <div className="prose prose-invert prose-slate max-w-none">
          {/* Intro */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-primary-500/10 to-accent-500/10 border border-primary-500/20 mb-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-primary-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mt-0 mb-2">Komitmen Privasi Kami</h3>
                <p className="text-slate-300 m-0">
                  Di <strong className="text-primary-400">Pasar Tiban AI</strong>, kami berkomitmen untuk melindungi 
                  privasi dan keamanan data Anda. Kebijakan ini menjelaskan bagaimana kami mengumpulkan, 
                  menggunakan, dan melindungi informasi Anda.
                </p>
              </div>
            </div>
          </div>

          {/* Sections */}
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                <Database className="w-5 h-5 text-blue-400" />
              </div>
              <h2 className="text-xl font-bold text-white m-0">Informasi yang Kami Kumpulkan</h2>
            </div>
            <div className="pl-13 space-y-4 text-slate-300">
              <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                <h4 className="text-white font-semibold mb-2">Informasi Akun</h4>
                <ul className="list-disc pl-5 space-y-1 m-0">
                  <li>Nama lengkap dan nama bisnis</li>
                  <li>Alamat email</li>
                  <li>Nomor telepon (opsional)</li>
                  <li>Password (disimpan dalam bentuk terenkripsi)</li>
                </ul>
              </div>
              
              <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                <h4 className="text-white font-semibold mb-2">Data Penggunaan</h4>
                <ul className="list-disc pl-5 space-y-1 m-0">
                  <li>Log aktivitas di platform</li>
                  <li>Preferensi dan pengaturan</li>
                  <li>Data inventori dan stok (untuk fitur manajemen)</li>
                  <li>Riwayat pencarian</li>
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                <h4 className="text-white font-semibold mb-2">Data Teknis</h4>
                <ul className="list-disc pl-5 space-y-1 m-0">
                  <li>Alamat IP</li>
                  <li>Jenis browser dan perangkat</li>
                  <li>Sistem operasi</li>
                  <li>Cookies dan data sesi</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                <Eye className="w-5 h-5 text-emerald-400" />
              </div>
              <h2 className="text-xl font-bold text-white m-0">Bagaimana Kami Menggunakan Data</h2>
            </div>
            <div className="pl-13 space-y-3 text-slate-300">
              <p>Kami menggunakan informasi Anda untuk:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong className="text-white">Menyediakan Layanan:</strong> Mengoperasikan fitur-fitur platform seperti AI Scanner, manajemen stok, dan AI Chat.</li>
                <li><strong className="text-white">Personalisasi:</strong> Menyesuaikan pengalaman berdasarkan preferensi Anda.</li>
                <li><strong className="text-white">Komunikasi:</strong> Mengirim notifikasi penting, update, dan informasi promosi (dengan persetujuan).</li>
                <li><strong className="text-white">Peningkatan:</strong> Menganalisis penggunaan untuk meningkatkan kualitas layanan.</li>
                <li><strong className="text-white">Keamanan:</strong> Melindungi akun dan mendeteksi aktivitas mencurigakan.</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                <Lock className="w-5 h-5 text-purple-400" />
              </div>
              <h2 className="text-xl font-bold text-white m-0">Keamanan Data</h2>
            </div>
            <div className="pl-13 space-y-3 text-slate-300">
              <p>Kami menerapkan langkah-langkah keamanan untuk melindungi data Anda:</p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                  <h4 className="text-white font-semibold mb-2">🔐 Enkripsi</h4>
                  <p className="text-sm m-0">Data sensitif dienkripsi saat transit dan saat disimpan.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                  <h4 className="text-white font-semibold mb-2">🛡️ Akses Terbatas</h4>
                  <p className="text-sm m-0">Hanya personel yang berwenang dapat mengakses data.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                  <h4 className="text-white font-semibold mb-2">📊 Monitoring</h4>
                  <p className="text-sm m-0">Sistem dipantau 24/7 untuk mendeteksi ancaman.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                  <h4 className="text-white font-semibold mb-2">💾 Backup</h4>
                  <p className="text-sm m-0">Data dicadangkan secara berkala untuk pemulihan.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                <Users className="w-5 h-5 text-amber-400" />
              </div>
              <h2 className="text-xl font-bold text-white m-0">Berbagi Data dengan Pihak Ketiga</h2>
            </div>
            <div className="pl-13 space-y-3 text-slate-300">
              <p>Kami <strong className="text-white">TIDAK menjual</strong> data pribadi Anda. Data hanya dibagikan dalam kondisi berikut:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong className="text-white">Penyedia Layanan:</strong> Partner teknologi yang membantu mengoperasikan platform (dengan perjanjian kerahasiaan).</li>
                <li><strong className="text-white">Kewajiban Hukum:</strong> Jika diwajibkan oleh hukum atau proses hukum yang sah.</li>
                <li><strong className="text-white">Persetujuan Anda:</strong> Jika Anda secara eksplisit menyetujui pembagian data.</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                <Bell className="w-5 h-5 text-cyan-400" />
              </div>
              <h2 className="text-xl font-bold text-white m-0">Hak Anda</h2>
            </div>
            <div className="pl-13 space-y-3 text-slate-300">
              <p>Anda memiliki hak untuk:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong className="text-white">Mengakses:</strong> Meminta salinan data pribadi Anda yang kami simpan.</li>
                <li><strong className="text-white">Memperbaiki:</strong> Memperbarui atau mengoreksi data yang tidak akurat.</li>
                <li><strong className="text-white">Menghapus:</strong> Meminta penghapusan data Anda (dengan beberapa pengecualian).</li>
                <li><strong className="text-white">Membatasi:</strong> Meminta pembatasan pemrosesan data tertentu.</li>
                <li><strong className="text-white">Menarik Persetujuan:</strong> Menarik persetujuan yang sebelumnya diberikan.</li>
              </ul>
              <p>Untuk menggunakan hak-hak ini, hubungi kami di <a href="mailto:privacy@pasartiban.ai" className="text-primary-400 hover:text-primary-300">privacy@pasartiban.ai</a>.</p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-white mb-4">Cookies</h2>
            <div className="space-y-3 text-slate-300">
              <p>Kami menggunakan cookies untuk:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Menjaga sesi login Anda</li>
                <li>Mengingat preferensi Anda</li>
                <li>Menganalisis penggunaan platform</li>
              </ul>
              <p>Anda dapat mengatur browser untuk menolak cookies, namun beberapa fitur mungkin tidak berfungsi optimal.</p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-white mb-4">Perubahan Kebijakan</h2>
            <div className="space-y-3 text-slate-300">
              <p>Kami dapat memperbarui kebijakan privasi ini dari waktu ke waktu. Perubahan signifikan akan diumumkan melalui:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Banner notifikasi di platform</li>
                <li>Email ke pengguna terdaftar</li>
              </ul>
            </div>
          </section>

          {/* Contact */}
          <section className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
            <h2 className="text-xl font-bold text-white mb-4 mt-0">Hubungi Kami</h2>
            <p className="text-slate-300 mb-4">Jika ada pertanyaan tentang kebijakan privasi ini:</p>
            <div className="space-y-2">
              <p className="text-slate-300 m-0"><strong className="text-white">Email:</strong> privacy@pasartiban.ai</p>
              <p className="text-slate-300 m-0"><strong className="text-white">Telepon:</strong> +62 21 1234 5678</p>
              <p className="text-slate-300 m-0"><strong className="text-white">Alamat:</strong> Jakarta, Indonesia</p>
            </div>
          </section>
        </div>

        {/* Footer Links */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-wrap gap-4 justify-center">
          <Link href="/syarat" className="text-primary-400 hover:text-primary-300 transition-colors">
            Syarat & Ketentuan
          </Link>
          <span className="text-slate-600">•</span>
          <Link href="/" className="text-primary-400 hover:text-primary-300 transition-colors">
            Kembali ke Beranda
          </Link>
        </div>
      </main>
    </div>
  );
}
