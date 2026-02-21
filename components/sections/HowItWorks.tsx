import Link from "next/link";

// Data langkah-langkah penggunaan
const steps = [
  {
    stepNumber: 1,
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: "Buka Aplikasi",
    description:
      "Akses Nusantara Vision dari browser HP. Tidak perlu download atau install.",
  },
  {
    stepNumber: 2,
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Scan Produk",
    description:
      "Arahkan kamera ke produk. AI YOLO otomatis mendeteksi dan mengenali barang.",
  },
  {
    stepNumber: 3,
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Tercatat Otomatis",
    description:
      "Penjualan langsung tercatat. Stok terupdate, laporan terisi, semua otomatis!",
  },
];

// Tech stack yang digunakan
const techStack = [
  { name: "YOLO v8", description: "Object Detection" },
  { name: "Kolosal AI", description: "Natural Language" },
  { name: "Next.js 15", description: "Web Framework" },
  { name: "Real-time", description: "Data Sync" },
];

export default function HowItWorks() {
  return (
    <section
      id="cara-kerja"
      className="relative py-28 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900" />
      
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary-500/10 rounded-full blur-[150px]" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent-500/10 rounded-full blur-[150px]" />

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2.5 glass px-5 py-2.5 rounded-full text-sm font-medium mb-8 border border-accent-500/30 shadow-lg shadow-accent-500/10">
            <svg className="w-4 h-4 text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="text-slate-300">Mudah & Cepat</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-white mb-6">
            Hanya <span className="gradient-text">3 Langkah</span> Simpel
          </h2>

          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Tidak perlu training panjang. Langsung pakai dan rasakan kemudahannya!
          </p>
        </div>

        {/* Steps Timeline - Horizontal Layout */}
        <div className="relative max-w-5xl mx-auto mb-20">
          {/* Connection Line - Desktop */}
          <div className="absolute top-[88px] left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-primary-500/50 via-accent-500/50 to-primary-500/50 hidden md:block" />

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <div key={index} className="relative flex flex-col items-center">
                {/* Step Card */}
                <div className="glass rounded-3xl p-8 border border-slate-700/50 hover:border-primary-500/50 transition-all duration-300 group text-center w-full hover:shadow-xl hover:shadow-primary-500/10 hover:-translate-y-1">
                  {/* Step Number - floating */}
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary-500/30 z-10">
                    {step.stepNumber}
                  </div>

                  {/* Icon - larger */}
                  <div className="w-20 h-20 mx-auto mt-4 mb-6 rounded-2xl bg-slate-800/80 flex items-center justify-center text-primary-400 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-primary-500/20 group-hover:to-accent-500/20 group-hover:text-accent-400 transition-all duration-300">
                    {step.icon}
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:gradient-text transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Section */}
        <div className="glass rounded-3xl p-10 border border-slate-700/50 max-w-4xl mx-auto shadow-xl shadow-black/20">
          <h3 className="text-xl font-bold text-white mb-8 text-center">
            🛠️ Ditenagai Teknologi Terdepan
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className="text-center p-5 rounded-2xl bg-slate-800/50 hover:bg-slate-800 transition-all duration-300 hover:-translate-y-1"
              >
                <p className="font-mono text-accent-400 font-semibold mb-1 text-lg">
                  {tech.name}
                </p>
                <p className="text-xs text-slate-500">{tech.description}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-10 text-center">
            <Link
              href="#demo"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl font-semibold bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-xl shadow-primary-500/30 hover:shadow-primary-500/50 hover:scale-[1.02] transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Lihat Demo Interaktif</span>
            </Link>
            <p className="mt-4 text-sm text-slate-500">
              Tanpa registrasi. Langsung coba!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
