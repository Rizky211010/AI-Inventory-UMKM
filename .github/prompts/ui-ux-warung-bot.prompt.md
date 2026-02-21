---
mode: agent
description: 'Prompt UI/UX profesional untuk Warung Bot Pintar - Chatbot AI untuk UMKM'
tools: ['create_file', 'replace_string_in_file', 'read_file']
---

# 🎨 UI/UX Design System - Warung Bot Pintar

## Project Identity

| Aspek | Detail |
|-------|--------|
| **Nama Produk** | Warung Bot Pintar |
| **Tagline** | "Asisten Digital untuk Warung Indonesia" |
| **Misi** | Membantu pedagang kecil mengelola usaha lewat WhatsApp & AI |
| **Hackathon** | IMPHNEN x Kolosal.ai - "AI Inklusif untuk Usaha Lokal" |

---

## 👥 User Personas

### Persona Utama: Pedagang Warung
```
Nama: Bu Lilis (52 tahun)
Pekerjaan: Pemilik warung kelontong
Lokasi: Pinggiran kota / desa
Device: HP Android mid-range + WhatsApp
Digital Skill: Pemula (hanya WhatsApp & YouTube)
Pain Points:
  - Lupa catat penjualan
  - Stok habis tidak sadar
  - Tidak bisa hitung untung rugi
Goals:
  - Usaha lebih teratur
  - Tahu kapan harus belanja stok
  - Tidak ribet pakai aplikasi
```

### Persona Sekunder: Pembeli Setia
```
Nama: Mas Andi (28 tahun)
Pekerjaan: Karyawan
Kebutuhan: Tahu ketersediaan barang sebelum ke warung
Goals: Hemat waktu, bisa pre-order via WhatsApp
```

### Persona Mitra: Pendamping UMKM
```
Nama: Pak Dedi (45 tahun)
Pekerjaan: Koordinator BUMDes / Koperasi
Kebutuhan: Distribusi tools ke banyak warung binaan
Goals: Digitalisasi UMKM di wilayahnya
```

---

## 🎨 Design Tokens

### Color Palette
```css
/* Primary - Hijau Kepercayaan */
--color-primary-50: #f0fdf4;
--color-primary-100: #dcfce7;
--color-primary-200: #bbf7d0;
--color-primary-300: #86efac;
--color-primary-400: #4ade80;
--color-primary-500: #22c55e;  /* Main */
--color-primary-600: #16a34a;
--color-primary-700: #15803d;
--color-primary-800: #166534;
--color-primary-900: #14532d;

/* Secondary - Kuning Kehangatan */
--color-secondary-50: #fefce8;
--color-secondary-100: #fef9c3;
--color-secondary-200: #fef08a;
--color-secondary-300: #fde047;
--color-secondary-400: #facc15;  /* Main */
--color-secondary-500: #eab308;
--color-secondary-600: #ca8a04;

/* Neutral - Abu Hangat */
--color-neutral-50: #fafafa;
--color-neutral-100: #f5f5f5;
--color-neutral-200: #e5e5e5;
--color-neutral-300: #d4d4d4;
--color-neutral-400: #a3a3a3;
--color-neutral-500: #737373;
--color-neutral-600: #525252;
--color-neutral-700: #404040;
--color-neutral-800: #262626;
--color-neutral-900: #171717;

/* Semantic */
--color-success: #22c55e;
--color-warning: #f59e0b;
--color-error: #ef4444;
--color-info: #3b82f6;

/* WhatsApp Brand */
--color-whatsapp: #25D366;
--color-whatsapp-dark: #128C7E;
```

### Typography
```css
/* Font Family */
--font-primary: 'Nunito', sans-serif;      /* Headings - ramah & jelas */
--font-secondary: 'Inter', sans-serif;      /* Body - mudah dibaca */

/* Font Sizes - Mobile First */
--text-xs: 0.75rem;    /* 12px */
--text-sm: 0.875rem;   /* 14px */
--text-base: 1rem;     /* 16px */
--text-lg: 1.125rem;   /* 18px */
--text-xl: 1.25rem;    /* 20px */
--text-2xl: 1.5rem;    /* 24px */
--text-3xl: 1.875rem;  /* 30px */
--text-4xl: 2.25rem;   /* 36px */
--text-5xl: 3rem;      /* 48px */

/* Font Weights */
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;

/* Line Heights */
--leading-tight: 1.25;
--leading-normal: 1.5;
--leading-relaxed: 1.625;
```

### Spacing System
```css
/* 4px base unit */
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-5: 1.25rem;   /* 20px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-10: 2.5rem;   /* 40px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
--space-20: 5rem;     /* 80px */
```

### Border Radius
```css
--radius-sm: 0.375rem;   /* 6px - buttons kecil */
--radius-md: 0.5rem;     /* 8px - cards */
--radius-lg: 0.75rem;    /* 12px - modals */
--radius-xl: 1rem;       /* 16px - hero sections */
--radius-2xl: 1.5rem;    /* 24px - featured cards */
--radius-full: 9999px;   /* Pills & avatars */
```

### Shadows
```css
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
--shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1);
```

---

## 🧩 Component Library

### 1. Buttons

```tsx
// Primary Button - Aksi utama
<button className="
  bg-primary-500 hover:bg-primary-600 
  text-white font-semibold
  px-6 py-3 rounded-xl
  shadow-md hover:shadow-lg
  transition-all duration-200
  text-lg
">
  Mulai Sekarang
</button>

// WhatsApp Button - CTA utama
<button className="
  bg-[#25D366] hover:bg-[#128C7E]
  text-white font-semibold
  px-8 py-4 rounded-full
  shadow-lg hover:shadow-xl
  transition-all duration-200
  flex items-center gap-3
  text-lg
">
  <WhatsAppIcon className="w-6 h-6" />
  Chat via WhatsApp
</button>

// Secondary Button
<button className="
  border-2 border-primary-500 
  text-primary-600 hover:bg-primary-50
  font-semibold
  px-6 py-3 rounded-xl
  transition-all duration-200
">
  Pelajari Lebih
</button>
```

### 2. Cards

```tsx
// Feature Card
<div className="
  bg-white rounded-2xl p-6
  shadow-md hover:shadow-xl
  border border-neutral-100
  transition-all duration-300
  hover:-translate-y-1
">
  <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
    <Icon className="w-7 h-7 text-primary-600" />
  </div>
  <h3 className="text-xl font-bold text-neutral-800 mb-2">
    Judul Fitur
  </h3>
  <p className="text-neutral-600 leading-relaxed">
    Deskripsi fitur yang mudah dipahami
  </p>
</div>

// Testimoni Card
<div className="
  bg-gradient-to-br from-primary-50 to-white
  rounded-2xl p-6
  border border-primary-100
">
  <div className="flex items-center gap-4 mb-4">
    <img src="/avatar.jpg" className="w-12 h-12 rounded-full" />
    <div>
      <p className="font-semibold text-neutral-800">Bu Lilis</p>
      <p className="text-sm text-neutral-500">Warung Berkah, Bandung</p>
    </div>
  </div>
  <p className="text-neutral-700 italic leading-relaxed">
    "Sekarang lebih gampang ingat stok. Tinggal chat aja!"
  </p>
</div>
```

### 3. Chat Bubble (Demo)

```tsx
// User Message
<div className="flex justify-end mb-3">
  <div className="bg-primary-500 text-white px-4 py-2 rounded-2xl rounded-br-md max-w-[80%]">
    Hari ini jual 5 mie goreng, 2 teh botol
  </div>
</div>

// Bot Response
<div className="flex justify-start mb-3">
  <div className="bg-neutral-100 text-neutral-800 px-4 py-2 rounded-2xl rounded-bl-md max-w-[80%]">
    ✅ Sudah dicatat!
    
    📝 Penjualan hari ini:
    • Mie Goreng: 5 pcs (Rp 15.000)
    • Teh Botol: 2 pcs (Rp 10.000)
    
    💰 Total: Rp 25.000
  </div>
</div>
```

---

## 📱 Page Layouts

### 1. Beranda (Homepage)

```
┌─────────────────────────────────────────┐
│ [Logo]              [Menu] [🟢 WhatsApp]│  ← Navbar sticky
├─────────────────────────────────────────┤
│                                         │
│  🏪 Warung Bot Pintar                   │
│  ════════════════════                   │
│  Asisten Digital untuk                  │
│  Warung Indonesia                       │
│                                         │
│  "Catat jualan, pantau stok,            │
│   jawab pelanggan — semua              │
│   lewat WhatsApp!"                      │
│                                         │
│  [🟢 Mulai dengan WhatsApp]             │  ← CTA utama
│  [▶ Lihat Demo]                         │
│                                         │
│  👥 500+ warung sudah pakai             │  ← Social proof
│                                         │
├─────────────────────────────────────────┤
│  ═══ Kenapa Warung Bot Pintar? ═══      │
│                                         │
│  ┌─────┐  ┌─────┐  ┌─────┐              │
│  │ 📝  │  │ 📦  │  │ 🤖  │              │
│  │Catat│  │Stok │  │Auto │              │
│  │Mudah│  │Aman │  │Reply│              │
│  └─────┘  └─────┘  └─────┘              │
│                                         │
├─────────────────────────────────────────┤
│  ═══ Lihat Cara Kerjanya ═══            │
│                                         │
│  ┌─────────────────────────────┐        │
│  │  📱 Simulasi Chat Demo      │        │  ← Interactive demo
│  │  ┌──────────────────────┐   │        │
│  │  │ User: Jual 3 kopi    │   │        │
│  │  │ Bot: ✅ Dicatat!     │   │        │
│  │  └──────────────────────┘   │        │
│  └─────────────────────────────┘        │
│                                         │
├─────────────────────────────────────────┤
│  ═══ Kata Mereka ═══                    │
│                                         │
│  ┌─────────┐  ┌─────────┐               │
│  │Bu Lilis │  │Pak Joko │               │  ← Testimoni
│  │ ⭐⭐⭐⭐⭐│  │ ⭐⭐⭐⭐⭐│               │
│  └─────────┘  └─────────┘               │
│                                         │
├─────────────────────────────────────────┤
│  ═══ Mulai Sekarang ═══                 │
│                                         │
│  Gratis untuk warung pertama!           │
│                                         │
│  [🟢 Chat WhatsApp Sekarang]            │  ← Final CTA
│  [📲 Scan QR Code]                      │
│                                         │
├─────────────────────────────────────────┤
│  Footer: Links | Kontak | © 2025        │
└─────────────────────────────────────────┘
```

### 2. Cara Kerja

```
┌─────────────────────────────────────────┐
│  ═══ 3 Langkah Mudah ═══                │
│                                         │
│  ┌─────────────────────────────────┐    │
│  │  1️⃣                             │    │
│  │  [Ilustrasi HP + WhatsApp]      │    │
│  │                                  │    │
│  │  Klik Tombol WhatsApp           │    │
│  │  Langsung terhubung ke bot      │    │
│  └─────────────────────────────────┘    │
│           │                             │
│           ▼                             │
│  ┌─────────────────────────────────┐    │
│  │  2️⃣                             │    │
│  │  [Ilustrasi Chat]               │    │
│  │                                  │    │
│  │  Chat Seperti Biasa             │    │
│  │  "Jual 5 mie, 3 kopi"           │    │
│  └─────────────────────────────────┘    │
│           │                             │
│           ▼                             │
│  ┌─────────────────────────────────┐    │
│  │  3️⃣                             │    │
│  │  [Ilustrasi Laporan]            │    │
│  │                                  │    │
│  │  Dapat Laporan Otomatis         │    │
│  │  Harian & mingguan              │    │
│  └─────────────────────────────────┘    │
│                                         │
│  [🟢 Coba Sekarang - Gratis!]           │
└─────────────────────────────────────────┘
```

### 3. Dashboard (Opsional - Web App)

```
┌─────────────────────────────────────────┐
│ [🏪] Warung Bu Lilis    [🔔] [👤]       │
├───────────┬─────────────────────────────┤
│           │                             │
│  📊 Home  │  Selamat Pagi, Bu Lilis! ☀️│
│  📝 Catat │                             │
│  📦 Stok  │  ┌───────────────────────┐  │
│  📈 Lapor │  │ Penjualan Hari Ini    │  │
│  ⚙️ Seting│  │ Rp 250.000 ↑15%       │  │
│           │  └───────────────────────┘  │
│           │                             │
│           │  ┌───────────────────────┐  │
│           │  │ ⚠️ Stok Menipis       │  │
│           │  │ • Mie Goreng: 5 sisa  │  │
│           │  │ • Gula: 2 kg sisa     │  │
│           │  │ [Belanja Sekarang]    │  │
│           │  └───────────────────────┘  │
│           │                             │
│           │  ┌───────────────────────┐  │
│           │  │ Transaksi Terakhir    │  │
│           │  │ • 10:30 - Rp 15.000   │  │
│           │  │ • 09:45 - Rp 8.000    │  │
│           │  └───────────────────────┘  │
└───────────┴─────────────────────────────┘
```

---

## ✍️ Copywriting Guidelines

### Tone of Voice
- **Ramah** seperti tetangga yang baik
- **Sederhana** tanpa jargon teknis
- **Mendorong** tanpa memaksa
- **Lokal** dengan sentuhan Indonesia

### Do's ✅
```
✅ "Yuk mulai catat jualanmu"
✅ "Barangnya tinggal dikit, stok lagi yuk"
✅ "Sudah dicatat! Ini laporanmu hari ini"
✅ "Butuh bantuan? Chat aja!"
✅ "Gratis untuk warung pertama"
```

### Don'ts ❌
```
❌ "Login ke sistem manajemen inventory"
❌ "Stock depleted - refill required"
❌ "Error: Invalid input format"
❌ "Subscribe to premium plan"
❌ "Integrate with POS system"
```

### Microcopy Examples
```
Button CTA:
- "Mulai Gratis" bukan "Sign Up"
- "Chat Sekarang" bukan "Contact Us"
- "Lihat Caranya" bukan "Learn More"

Error Messages:
- "Hmm, ada yang salah. Coba lagi ya!" bukan "Error 500"
- "Koneksi terputus. Cek internet dulu" bukan "Network Error"

Success Messages:
- "Mantap! Sudah dicatat ✅" bukan "Record saved successfully"
- "Stok diperbarui! 👍" bukan "Inventory updated"

Empty States:
- "Belum ada catatan hari ini. Yuk mulai jualan!" 
- "Stoknya masih kosong. Tambah barang dulu yuk"
```

---

## 📐 Responsive Breakpoints

```css
/* Mobile First Approach */
/* Default: Mobile (< 640px) */

/* Small: sm (≥ 640px) - HP landscape / tablet kecil */
@media (min-width: 640px) { }

/* Medium: md (≥ 768px) - Tablet */
@media (min-width: 768px) { }

/* Large: lg (≥ 1024px) - Laptop */
@media (min-width: 1024px) { }

/* Extra Large: xl (≥ 1280px) - Desktop */
@media (min-width: 1280px) { }
```

---

## 🎭 Ilustrasi & Imagery

### Style Guide
- **Flat illustration** dengan sentuhan hand-drawn
- **Warna hangat** sesuai palette
- **Karakter lokal**: Orang Indonesia, warung tradisional
- **Situasi nyata**: Transaksi tunai, barang dagangan, suasana pasar

### Ilustrasi yang Dibutuhkan
1. Hero: Pedagang warung + HP + chat bubble
2. Fitur 1: Tangan mengetik chat + catatan otomatis
3. Fitur 2: Rak barang + notifikasi stok
4. Fitur 3: Robot ramah + jam 24 jam
5. Langkah 1: HP dengan logo WhatsApp
6. Langkah 2: Chat bubble dengan contoh pesan
7. Langkah 3: Grafik/laporan sederhana
8. Empty state: Warung kosong dengan ajakan

### Hindari ❌
- Gambar terlalu "futuristik" / sci-fi
- Robot yang menakutkan
- Ilustrasi generic stock photo orang barat
- Grafik kompleks yang membingungkan

---

## ⚡ Interaction & Animation

### Micro-interactions
```css
/* Button Hover */
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(34, 197, 94, 0.2);
}

/* Card Hover */
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

/* Chat Bubble Appear */
.chat-bubble {
  animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### Loading States
```tsx
// Skeleton untuk loading
<div className="animate-pulse">
  <div className="h-4 bg-neutral-200 rounded w-3/4 mb-2"></div>
  <div className="h-4 bg-neutral-200 rounded w-1/2"></div>
</div>

// Spinner untuk submit
<div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
```

---

## 🔧 Implementation Notes

### Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React atau Heroicons
- **Fonts**: Google Fonts (Nunito + Inter)
- **Animation**: Framer Motion (optional)

### Folder Structure
```
components/
├── ui/
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Input.tsx
│   └── ChatBubble.tsx
├── sections/
│   ├── Hero.tsx
│   ├── Features.tsx
│   ├── HowItWorks.tsx
│   ├── Testimonials.tsx
│   └── CTA.tsx
├── layout/
│   ├── Navbar.tsx
│   └── Footer.tsx
└── demo/
    └── ChatDemo.tsx
```

### Accessibility Checklist
- [ ] Color contrast ratio ≥ 4.5:1
- [ ] Focus states visible
- [ ] Alt text untuk semua gambar
- [ ] Keyboard navigation works
- [ ] Screen reader friendly
- [ ] Touch target ≥ 44px
- [ ] Reduced motion support

---

## 🚀 Quick Start

Generate komponen dengan instruksi ini:

```
"Buatkan [nama komponen] untuk Warung Bot Pintar 
dengan gaya visual yang ramah, warna hijau-kuning, 
font Nunito, dan copywriting bahasa Indonesia yang hangat.
Target pengguna adalah pedagang warung yang pemula digital."
```

Contoh:
```
"Buatkan Hero section untuk Warung Bot Pintar 
dengan ilustrasi pedagang warung, tombol WhatsApp hijau besar,
dan tagline yang mengundang pedagang untuk mencoba gratis."
```
