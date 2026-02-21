import Link from "next/link";

// Data fitur-fitur utama dengan fokus YOLO AI Vision
const features = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "AI Camera Scanner",
    description:
      "Scan langsung dengan kamera atau upload foto produk. AI mengenali & mencatat penjualan otomatis dengan akurasi 98%.",
    gradient: "from-primary-500 to-accent-500",
    badges: ["Scan Live", "Upload Foto"],
    status: "active",
    href: "#demo",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Dashboard Real-time",
    description:
      "Pantau penjualan, stok, dan profit dalam satu layar. Data diupdate langsung setiap transaksi terjadi.",
    gradient: "from-primary-400 to-accent-400",
    status: "active",
    href: "/dashboard",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    title: "Manajemen Stok AI",
    description:
      "AI prediksi kapan stok habis dan otomatis ingatkan untuk restock. Tidak ada lagi kehabisan barang.",
    gradient: "from-accent-400 to-primary-500",
    status: "active",
    href: "/stok",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    title: "AI Chat Assistant",
    description:
      '"Produk apa paling laris minggu ini?" Tanya apapun tentang usahamu. AI langsung jawab dengan insight!',
    gradient: "from-primary-600 to-primary-400",
    status: "active",
    href: "/chat",
  },
];

export default function Features() {
  return (
    <section id="fitur" className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-transparent to-slate-950" />
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Header Section - improved spacing */}
        <div className="text-center mb-20">
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 glass px-5 py-2.5 rounded-full text-sm font-medium mb-8 border border-primary-500/30 shadow-lg shadow-primary-500/10">
            <svg className="w-4 h-4 text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="text-slate-300">Fitur Canggih</span>
          </div>

          {/* Judul */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-white mb-6">
            Teknologi AI untuk{" "}
            <span className="gradient-text">Warung Modern</span>
          </h2>

          {/* Deskripsi */}
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Dikembangkan khusus untuk kebutuhan UMKM Indonesia. 
            Mudah dipakai, canggih di dalamnya.
          </p>
        </div>

        {/* Grid Fitur - 2-2-1 Layout */}
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Row 1: 2 cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {features.slice(0, 2).map((feature, index) => (
              <FeatureCard key={index} feature={feature} />
            ))}
          </div>

          {/* Row 2: 2 cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {features.slice(2, 4).map((feature, index) => (
              <FeatureCard key={index + 2} feature={feature} />
            ))}
          </div>
        </div>

        {/* Bottom Stats - improved spacing */}
        <div className="mt-20 glass rounded-3xl p-10 border border-slate-700/50 max-w-4xl mx-auto shadow-xl shadow-black/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold gradient-text mb-2">98%</p>
              <p className="text-slate-400 text-sm">Akurasi Deteksi AI</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold gradient-text mb-2">500ms</p>
              <p className="text-slate-400 text-sm">Waktu Proses</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold gradient-text mb-2">1000+</p>
              <p className="text-slate-400 text-sm">Produk Terdeteksi</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold gradient-text mb-2">24/7</p>
              <p className="text-slate-400 text-sm">AI Selalu Aktif</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Component untuk Feature Card biasa
interface FeatureProps {
  feature: {
    icon: React.ReactNode;
    title: string;
    description: string;
    gradient: string;
    badges?: string[];
    status: string;
    href?: string;
    isFeatured?: boolean;
  };
}

function FeatureCard({ feature }: FeatureProps) {
  const cardClassName = `group relative glass rounded-2xl p-7 border transition-all duration-300 block h-full ${
    feature.status === "coming-soon" 
      ? "border-slate-700/30 opacity-75" 
      : "border-slate-700/50 hover:border-primary-500/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-500/10 cursor-pointer"
  }`;
  
  const CardContent = (
    <>
      {/* Active Badge */}
      {feature.status === "active" && (
        <div className="absolute top-5 right-5 z-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            Aktif
          </span>
        </div>
      )}

      {/* Gradient Background on Hover */}
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 ${feature.status === "active" ? "group-hover:opacity-5" : ""} transition-opacity`} />
      
      {/* Icon - larger and more prominent */}
      <div className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mb-6 shadow-lg ${feature.status === "active" ? "group-hover:scale-110 group-hover:shadow-xl" : ""} transition-all duration-300`}>
        {feature.icon}
      </div>

      {/* Content */}
      <h3 className={`text-xl font-bold mb-3 transition-colors ${
        feature.status === "coming-soon" ? "text-slate-300" : "text-white group-hover:gradient-text"
      }`}>
        {feature.title}
      </h3>
      <p className="text-slate-400 leading-relaxed mb-5">
        {feature.description}
      </p>

      {/* Feature Badges (jika ada) */}
      {feature.badges && (
        <div className="flex flex-wrap gap-2 mt-auto">
          {feature.badges.map((badge, badgeIndex) => (
            <span 
              key={badgeIndex}
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700"
            >
              {badgeIndex === 0 ? (
                <svg className="w-3.5 h-3.5 text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              ) : (
                <svg className="w-3.5 h-3.5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              )}
              {badge}
            </span>
          ))}
        </div>
      )}

      {/* Arrow on hover - only for active features with href */}
      {feature.status === "active" && feature.href && (
        <div className="absolute bottom-7 right-7 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1">
          <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      )}
    </>
  );
  
  // Jika ada href, gunakan Link
  if (feature.href) {
    return (
      <Link href={feature.href} className={cardClassName}>
        {CardContent}
      </Link>
    );
  }
  
  // Jika tidak ada href, gunakan div biasa
  return (
    <div className={cardClassName}>
      {CardContent}
    </div>
  );
}

// Component untuk Featured Card (full-width)
function FeaturedCard({ feature }: FeatureProps) {
  return (
    <div className="group relative glass rounded-2xl p-8 md:p-10 border border-slate-700/50 hover:border-primary-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/10">
      <div className="flex flex-col md:flex-row items-center gap-8">
        {/* Icon - larger for featured */}
        <div className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white shadow-xl flex-shrink-0 group-hover:scale-105 transition-transform duration-300`}>
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        </div>

        {/* Content */}
        <div className="flex-1 text-center md:text-left">
          <div className="flex items-center gap-3 justify-center md:justify-start mb-3">
            <h3 className="text-2xl font-bold text-white group-hover:gradient-text transition-colors">
              {feature.title}
            </h3>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-accent-500/20 text-accent-400 border border-accent-500/30">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
              Recommended
            </span>
          </div>
          <p className="text-slate-400 leading-relaxed text-lg max-w-2xl">
            {feature.description}
          </p>
        </div>
      </div>
    </div>
  );
}
