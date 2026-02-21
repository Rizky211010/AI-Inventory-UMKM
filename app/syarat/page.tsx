"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function SyaratKetentuanPage() {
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
            Syarat & Ketentuan
          </h1>
          <p className="text-slate-400">
            Terakhir diperbarui: 2 Desember 2025
          </p>
        </div>

        <div className="prose prose-invert prose-slate max-w-none">
          {/* Intro */}
          <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 mb-8">
            <p className="text-slate-300 leading-relaxed m-0">
              Selamat datang di <strong className="text-primary-400">Pasar Tiban AI</strong>. 
              Dengan menggunakan layanan kami, Anda menyetujui syarat dan ketentuan berikut. 
              Harap baca dengan seksama sebelum menggunakan platform kami.
            </p>
          </div>

          {/* Sections */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-primary-500/20 flex items-center justify-center text-primary-400 text-sm font-bold">1</span>
              Definisi
            </h2>
            <div className="pl-11 space-y-3 text-slate-300">
              <p><strong className="text-white">"Platform"</strong> merujuk pada aplikasi web Pasar Tiban AI beserta seluruh fitur dan layanannya.</p>
              <p><strong className="text-white">"Pengguna"</strong> adalah setiap individu atau badan usaha yang menggunakan platform, baik sebagai pedagang maupun pembeli.</p>
              <p><strong className="text-white">"Pedagang"</strong> adalah pengguna yang mendaftarkan usahanya untuk berjualan melalui platform.</p>
              <p><strong className="text-white">"Pembeli"</strong> adalah pengguna yang menggunakan platform untuk menemukan dan membeli produk dari pedagang.</p>
              <p><strong className="text-white">"AI"</strong> merujuk pada teknologi kecerdasan buatan yang digunakan dalam fitur-fitur platform.</p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-primary-500/20 flex items-center justify-center text-primary-400 text-sm font-bold">2</span>
              Pendaftaran Akun
            </h2>
            <div className="pl-11 space-y-3 text-slate-300">
              <p>Untuk menggunakan fitur lengkap platform, Anda harus mendaftarkan akun dengan informasi yang akurat dan lengkap.</p>
              <p>Anda bertanggung jawab untuk:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Menjaga kerahasiaan kredensial akun Anda</li>
                <li>Memperbarui informasi akun jika ada perubahan</li>
                <li>Segera melaporkan jika ada aktivitas mencurigakan pada akun Anda</li>
                <li>Tidak membagikan akun kepada pihak lain</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-primary-500/20 flex items-center justify-center text-primary-400 text-sm font-bold">3</span>
              Penggunaan Layanan
            </h2>
            <div className="pl-11 space-y-3 text-slate-300">
              <p>Dengan menggunakan platform, Anda setuju untuk:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Menggunakan platform sesuai dengan hukum yang berlaku di Indonesia</li>
                <li>Tidak menyalahgunakan fitur AI untuk tujuan yang melanggar hukum</li>
                <li>Tidak mengunggah konten yang melanggar hak cipta atau hak kekayaan intelektual</li>
                <li>Tidak melakukan tindakan yang dapat merusak atau mengganggu sistem platform</li>
                <li>Tidak menggunakan bot atau automated tools tanpa izin</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-primary-500/20 flex items-center justify-center text-primary-400 text-sm font-bold">4</span>
              Fitur AI Scanner
            </h2>
            <div className="pl-11 space-y-3 text-slate-300">
              <p>Fitur AI Scanner menggunakan teknologi pengenalan gambar untuk membantu pedagang mendata produk. Ketentuan penggunaan:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Hasil deteksi AI bersifat membantu dan perlu verifikasi manual oleh pengguna</li>
                <li>Kami tidak bertanggung jawab atas kesalahan deteksi yang mungkin terjadi</li>
                <li>Gambar yang diunggah akan diproses secara lokal dan tidak disimpan di server kami</li>
                <li>Fitur ini hanya untuk produk yang legal dan tidak melanggar hukum</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-primary-500/20 flex items-center justify-center text-primary-400 text-sm font-bold">5</span>
              Hak Kekayaan Intelektual
            </h2>
            <div className="pl-11 space-y-3 text-slate-300">
              <p>Seluruh konten platform termasuk logo, desain, teks, grafis, dan kode merupakan milik Pasar Tiban AI dan dilindungi hukum.</p>
              <p>Pengguna dilarang:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Menyalin atau memodifikasi bagian apapun dari platform</li>
                <li>Menggunakan merek atau logo kami tanpa izin tertulis</li>
                <li>Melakukan reverse engineering pada sistem kami</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-primary-500/20 flex items-center justify-center text-primary-400 text-sm font-bold">6</span>
              Batasan Tanggung Jawab
            </h2>
            <div className="pl-11 space-y-3 text-slate-300">
              <p>Pasar Tiban AI menyediakan platform "sebagaimana adanya" (as is). Kami tidak bertanggung jawab atas:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Kerugian yang timbul dari penggunaan atau ketidakmampuan menggunakan platform</li>
                <li>Kesalahan atau ketidakakuratan dalam hasil AI</li>
                <li>Transaksi antara pedagang dan pembeli</li>
                <li>Gangguan layanan yang disebabkan oleh faktor di luar kendali kami</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-primary-500/20 flex items-center justify-center text-primary-400 text-sm font-bold">7</span>
              Perubahan Ketentuan
            </h2>
            <div className="pl-11 space-y-3 text-slate-300">
              <p>Kami berhak mengubah syarat dan ketentuan ini sewaktu-waktu. Perubahan akan diumumkan melalui:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Notifikasi di platform</li>
                <li>Email ke pengguna terdaftar</li>
                <li>Pembaruan tanggal "terakhir diperbarui" di halaman ini</li>
              </ul>
              <p>Penggunaan berkelanjutan setelah perubahan berarti Anda menyetujui ketentuan yang diperbarui.</p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-primary-500/20 flex items-center justify-center text-primary-400 text-sm font-bold">8</span>
              Kontak
            </h2>
            <div className="pl-11 space-y-3 text-slate-300">
              <p>Jika Anda memiliki pertanyaan mengenai syarat dan ketentuan ini, silakan hubungi kami:</p>
              <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700">
                <p className="mb-2"><strong className="text-white">Email:</strong> legal@pasartiban.ai</p>
                <p className="mb-2"><strong className="text-white">Telepon:</strong> +62 21 1234 5678</p>
                <p className="m-0"><strong className="text-white">Alamat:</strong> Jakarta, Indonesia</p>
              </div>
            </div>
          </section>
        </div>

        {/* Footer Links */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-wrap gap-4 justify-center">
          <Link href="/privasi" className="text-primary-400 hover:text-primary-300 transition-colors">
            Kebijakan Privasi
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
