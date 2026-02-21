# Copilot Instructions - Pasar Tiban AI (UMKM Project)

## Project Overview
Platform **Pasar Tiban AI** - mendigitalisasi pedagang keliling Indonesia dengan AI inklusif. Next.js 15 + TypeScript + Tailwind CSS v4.

## Tech Stack & Versions
- **Framework**: Next.js 15.3.2 dengan App Router (Turbopack enabled)
- **React**: v19 (gunakan Hooks & Functional Components)
- **Styling**: Tailwind CSS v4 (import syntax: `@import "tailwindcss"`)
- **TypeScript**: Strict mode enabled
- **Path Alias**: `@/*` → root directory

## Struktur Folder
```
app/                 # Next.js App Router (semua routes di sini)
├── layout.tsx       # Root layout dengan font Geist
├── page.tsx         # Halaman utama
├── globals.css      # Global styles + CSS variables
components/          # Komponen reusable (buat jika belum ada)
public/              # Static assets
```

## Coding Conventions

### Bahasa
- **Komentar kode**: Bahasa Indonesia
- **Penjelasan**: Bahasa Indonesia
- **Variabel/fungsi**: English (camelCase)

### Components
```tsx
// Server Component (default) - tanpa 'use client'
export default function ServerComp() { ... }

// Client Component - HANYA jika butuh state/interactivity
"use client";
export default function ClientComp() { ... }
```

### TypeScript
- Wajib definisikan `interface` atau `type` untuk props
- Hindari `any` - gunakan proper typing
- Contoh:
```tsx
interface ProductProps {
  id: number;
  name: string;
  price: number;
}
```

### Tailwind CSS v4
- Import: `@import "tailwindcss"` (bukan @tailwind directives)
- CSS Variables di `:root` dan `@theme inline`
- Mobile-first responsive design
- Dark mode via `prefers-color-scheme`

## Commands
```bash
npm run dev      # Development dengan Turbopack
npm run build    # Production build
npm run start    # Production server
npm run lint     # ESLint check
```

## Best Practices
1. Gunakan `next/image` untuk semua gambar (optimized)
2. Gunakan `next/link` untuk navigasi internal
3. Export `metadata` untuk SEO di setiap page
4. Pisahkan logic kompleks ke custom hooks di `lib/` atau `hooks/`
5. Komponen reusable masuk ke `components/`

## AI Integration

### API yang Digunakan
- **Kolosal.ai** - AI provider utama untuk fitur-fitur AI lokal Indonesia
- **OpenAI API** - Alternatif untuk GPT models (jika diperlukan)

### Struktur AI Services
```
lib/
├── ai/
│   ├── kolosal.ts      # Kolosal.ai client & helper functions
│   ├── openai.ts       # OpenAI client (optional)
│   └── prompts.ts      # Prompt templates untuk berbagai fitur
```

### Contoh Implementasi Kolosal.ai
```tsx
// lib/ai/kolosal.ts
const KOLOSAL_API_URL = process.env.KOLOSAL_API_URL;
const KOLOSAL_API_KEY = process.env.KOLOSAL_API_KEY;

export async function chatWithKolosal(message: string) {
  const response = await fetch(`${KOLOSAL_API_URL}/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${KOLOSAL_API_KEY}`,
    },
    body: JSON.stringify({ message }),
  });
  return response.json();
}
```

### Environment Variables
```env
# .env.local (JANGAN commit ke git!)
KOLOSAL_API_URL=https://api.kolosal.ai
KOLOSAL_API_KEY=your_api_key_here
OPENAI_API_KEY=your_openai_key_here  # optional
```

### Fitur AI yang Diimplementasikan
| Fitur | Deskripsi | API |
|-------|-----------|-----|
| Voice-to-Text | Konversi suara pedagang ke teks | Kolosal.ai |
| Smart Notification | AI prediksi waktu & lokasi optimal | Kolosal.ai |
| Chatbot | Asisten untuk pedagang & pembeli | Kolosal.ai |
| Location Prediction | Heatmap prediksi pembeli | Custom ML |

### Best Practices AI
1. **Server-side only** - Panggil AI API dari Server Components atau API Routes
2. **Rate limiting** - Implementasi throttle untuk mencegah abuse
3. **Error handling** - Selalu handle API errors dengan graceful fallback
4. **Caching** - Cache response yang sering digunakan dengan `unstable_cache`
5. **Streaming** - Gunakan streaming untuk response panjang (chat)

### Contoh Server Action dengan AI
```tsx
// app/actions/ai.ts
"use server";

import { chatWithKolosal } from "@/lib/ai/kolosal";

export async function askAI(question: string) {
  try {
    const response = await chatWithKolosal(question);
    return { success: true, data: response };
  } catch (error) {
    return { success: false, error: "Gagal menghubungi AI" };
  }
}
```

## Project Context
Project ini untuk hackathon IMPHNEN x Kolosal.ai dengan tema "Inovasi AI: Mendorong Usaha Lokal dengan AI Inklusif". Target pengguna adalah pedagang keliling dan pembeli di Indonesia.
