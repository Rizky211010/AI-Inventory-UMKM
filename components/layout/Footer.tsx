import Link from "next/link";

// Data link footer
const footerLinks = {
  produk: [
    { name: "Fitur", href: "#fitur" },
    { name: "Demo Scanner", href: "#demo" },
    { name: "Cara Kerja", href: "#cara-kerja" },
    { name: "Teknologi AI", href: "#teknologi" },
  ],
  developer: [
    { name: "API Documentation", href: "#api" },
    { name: "GitHub Repository", href: "https://github.com" },
    { name: "Kolosal AI", href: "https://kolosal.ai" },
    { name: "YOLO Model", href: "#yolo" },
  ],
  legal: [
    { name: "Kebijakan Privasi", href: "/privasi" },
    { name: "Syarat & Ketentuan", href: "/syarat" },
  ],
};

// Data sosial media
const socialLinks = [
  { 
    name: "GitHub", 
    href: "https://github.com",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
      </svg>
    )
  },
  { 
    name: "Twitter/X", 
    href: "https://twitter.com",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    )
  },
  { 
    name: "Instagram", 
    href: "https://instagram.com",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    )
  },
  { 
    name: "LinkedIn", 
    href: "https://linkedin.com",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    )
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/50">
      {/* Main Footer - 3 Column Structure */}
      <div className="container mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-12">
          
          {/* Column 1: Brand */}
          <div className="lg:pr-8">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/25">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                </svg>
              </div>
              <div>
                <span className="text-xl font-bold font-display gradient-text">
                  Nusantara Vision
                </span>
                <span className="block text-[10px] text-slate-500 tracking-wider uppercase">
                  AI-Powered Inventory
                </span>
              </div>
            </div>

            {/* Deskripsi */}
            <p className="text-slate-400 mb-8 leading-relaxed">
              Platform AI Vision pertama untuk modernisasi warung Indonesia. 
              Scan produk dengan kamera, catat penjualan otomatis dengan teknologi YOLO AI.
            </p>

            {/* Badge Hackathon */}
            <div className="inline-flex items-center gap-3 glass px-5 py-3 rounded-xl text-sm border border-slate-700/50 shadow-lg">
              <span className="text-2xl">🏆</span>
              <div>
                <p className="text-slate-300 font-medium">IMPHNEN x Kolosal.ai</p>
                <p className="text-slate-500 text-xs">Hackathon 2025</p>
              </div>
            </div>
          </div>

          {/* Column 2: Links */}
          <div className="grid grid-cols-2 gap-10">
            {/* Produk Links */}
            <div>
              <h4 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">Produk</h4>
              <ul className="space-y-4">
                {footerLinks.produk.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-primary-400 transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Developer Links */}
            <div>
              <h4 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">Developer</h4>
              <ul className="space-y-4">
                {footerLinks.developer.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-primary-400 transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: Connect & Tech */}
          <div className="lg:pl-8">
            <h4 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">Connect</h4>
            
            {/* Social Links - Aligned */}
            <div className="flex gap-3 mb-8">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl glass border border-slate-700/50 flex items-center justify-center text-slate-400 hover:text-white hover:border-primary-500/50 hover:bg-primary-500/10 transition-all duration-300"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Tech Badge */}
            <div className="glass rounded-xl p-5 border border-slate-700/50">
              <p className="text-xs text-slate-500 mb-3 uppercase tracking-wider">Powered by</p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs font-mono text-accent-400 bg-slate-800/50 px-3 py-1.5 rounded-lg border border-slate-700/50">YOLO v8</span>
                <span className="text-xs font-mono text-primary-400 bg-slate-800/50 px-3 py-1.5 rounded-lg border border-slate-700/50">Next.js 15</span>
                <span className="text-xs font-mono text-emerald-400 bg-slate-800/50 px-3 py-1.5 rounded-lg border border-slate-700/50">Kolosal AI</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-slate-800/50">
        <div className="container mx-auto px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Copyright */}
            <p className="text-slate-500 text-sm text-center md:text-left">
              © 2025 rizky mema. Dibuat dengan ❤️ untuk UMKM Indonesia.
            </p>

            {/* Legal Links */}
            <div className="flex gap-8">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-slate-500 hover:text-slate-300 text-sm transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
