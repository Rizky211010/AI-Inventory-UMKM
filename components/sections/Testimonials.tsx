"use client";

import { useState, useEffect } from "react";

// Data testimoni pengguna
const testimonials = [
  {
    name: "Bu Lilis",
    role: "Warung Berkah, Bandung",
    avatar: "👩",
    quote:
      "Dulu sering lupa catat jualan, sekarang tinggal scan aja. AI-nya canggih tapi tetap mudah dipakai!",
    rating: 5,
  },
  {
    name: "Pak Joko",
    role: "Toko Kelontong Makmur, Semarang",
    avatar: "👨",
    quote:
      "Deteksi produknya cepat banget, kurang dari 1 detik sudah tercatat. Hemat waktu banyak!",
    rating: 5,
  },
  {
    name: "Bu Siti",
    role: "Warung Makan Sederhana, Surabaya",
    avatar: "🧕",
    quote:
      "Dashboard-nya membantu banget. Jadi tahu menu apa yang paling laris setiap harinya.",
    rating: 5,
  },
  {
    name: "Pak Hendra",
    role: "Kios Sembako, Medan",
    avatar: "👴",
    quote:
      "Umur sudah 60 tahun tapi bisa pakai ini. Memang dibuat untuk orang awam seperti saya.",
    rating: 5,
  },
  {
    name: "Mbak Dewi",
    role: "Warung Kopi, Yogyakarta",
    avatar: "👩",
    quote:
      "Fitur voice command-nya keren! Tinggal bilang 'catat 3 kopi susu' langsung masuk sistem.",
    rating: 5,
  },
  {
    name: "Pak Agus",
    role: "Toko Bangunan, Bekasi",
    avatar: "👨",
    quote:
      "Stok otomatis berkurang pas scan jualan. Tidak perlu update manual lagi!",
    rating: 5,
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto scroll testimonials
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  return (
    <section id="testimoni" className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />
      
      {/* Decorative Elements */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary-500/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent-500/10 rounded-full blur-[150px]" />

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2.5 glass px-5 py-2.5 rounded-full text-sm font-medium mb-8 border border-primary-500/30 shadow-lg shadow-primary-500/10">
            <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-slate-300">Testimoni Pengguna</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-white mb-6">
            Dipercaya <span className="gradient-text">Pedagang Indonesia</span>
          </h2>

          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Lihat bagaimana Nusantara Vision membantu pedagang dari berbagai daerah
          </p>
        </div>

        {/* Featured Testimonial - with ambient shadow */}
        <div 
          className="max-w-4xl mx-auto mb-16"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="glass rounded-3xl p-10 md:p-14 border border-slate-700/50 relative shadow-2xl shadow-black/30 hover:shadow-primary-500/10 transition-shadow duration-500">
            {/* Quote Icon */}
            <div className="absolute -top-7 left-10 w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-xl shadow-primary-500/30">
              <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>

            {/* Testimonial Content */}
            <div className="text-center pt-4">
              {/* Avatar */}
              <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center text-5xl border-2 border-primary-500/30 shadow-lg">
                {testimonials[activeIndex].avatar}
              </div>

              {/* Quote */}
              <p className="text-xl md:text-2xl text-white mb-8 leading-relaxed font-medium max-w-2xl mx-auto">
                &ldquo;{testimonials[activeIndex].quote}&rdquo;
              </p>

              {/* Author Info */}
              <div className="mb-6">
                <p className="font-bold text-white text-lg">
                  {testimonials[activeIndex].name}
                </p>
                <p className="text-slate-400">
                  {testimonials[activeIndex].role}
                </p>
              </div>

              {/* Rating */}
              <div className="flex justify-center gap-1.5">
                {Array.from({ length: testimonials[activeIndex].rating }).map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-2.5 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? "w-10 bg-gradient-to-r from-primary-500 to-accent-500"
                    : "w-2.5 bg-slate-700 hover:bg-slate-600"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Testimonial Cards Grid - Desktop */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <div
              key={index}
              className="glass rounded-2xl p-7 border border-slate-700/50 hover:border-primary-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/10 hover:-translate-y-1"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center text-3xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
