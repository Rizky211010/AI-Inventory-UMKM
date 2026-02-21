# 🚀 Panduan Setup Supabase - Nusantara Vision

## Langkah 1: Install Package

Jalankan perintah ini di terminal:

```bash
npm install @supabase/supabase-js
```

## Langkah 2: Setup Project Supabase

1. Buka [Supabase Dashboard](https://supabase.com/dashboard)
2. Klik **New Project**
3. Isi nama project: `nusantara-vision`
4. Pilih region terdekat (Singapore)
5. Buat password database (simpan dengan aman!)
6. Tunggu project selesai dibuat (~2 menit)

## Langkah 3: Dapatkan API Keys

1. Di dashboard project, klik **Settings** (ikon gear) → **API**
2. Copy nilai berikut:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Langkah 4: Update .env.local

Edit file `.env.local` dan ganti placeholder:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...YOUR_ANON_KEY
```

## Langkah 5: Jalankan SQL Schema

1. Di Supabase Dashboard, klik **SQL Editor** (di sidebar)
2. Klik **New Query**
3. Copy isi file `lib/supabase/schema.sql`
4. Paste ke editor dan klik **Run**
5. Pastikan semua tabel berhasil dibuat

## Langkah 6: Konfigurasi Auth

1. Klik **Authentication** → **Providers**
2. Pastikan **Email** provider enabled
3. Di **Authentication** → **URL Configuration**:
   - Site URL: `http://localhost:3000`
   - Redirect URLs: Tambahkan `http://localhost:3000/**`

## Langkah 7: Test!

1. Restart dev server:
   ```bash
   npm run dev
   ```

2. Buka http://localhost:3000/register
3. Daftar dengan email baru
4. Cek email untuk konfirmasi (jika enabled)
5. Login dan test fitur!

---

## 🔧 Troubleshooting

### Error: "Email not confirmed"
- Buka **Authentication** → **Email Templates** → **Confirm signup**
- Atau disable email confirmation di **Providers** → **Email**

### Error: "Invalid API Key"
- Pastikan copy key dengan benar (tanpa spasi tambahan)
- Gunakan **anon** key, bukan **service_role**

### Error: "Network Error"
- Pastikan URL project benar
- Cek koneksi internet

---

## ✅ Checklist

- [ ] Package @supabase/supabase-js terinstall
- [ ] Project Supabase dibuat
- [ ] API keys di-copy ke .env.local
- [ ] SQL schema sudah dijalankan
- [ ] Email provider dikonfigurasi
- [ ] Register/Login berhasil ditest
