# Fz AI — Platform AI Mode Affiliate & Peniaga Online

**"Bersama Fz Menuju Masa Depan Lebih Baik"** — *Inovasi • Kreativiti • Kejayaan*

## Ciri-Ciri Utama Yang Telah Siap Dibina
1. **Kesemua 10 Modul AI Mode** untuk menyelesaikan 10 masalah utama affiliate barangan (TikTok Shop, Shopee, FB/Threads) & peniaga produk fizikal.
2. **Pembukaan Bertahap Mengikut Pelan Langganan (*Feature Gating*):**
   - **Trial 7 Hari (Percuma):** 1 Modul Teras (#3) + 10 kredit + pratonton kabur (*blurred teaser*) 9 modul lain.
   - **Starter (RM39/bln):** 4 Modul Konten & Anti-Ban (#2, #3, #4, #5) + 100 kredit.
   - **Pro (RM99/bln) ⭐:** 8 Modul (#1–#6, #8, #9) + 400 kredit.
   - **Brand / Agency (RM249/bln):** Semua 10 Modul + 1,200 kredit + hingga 5 ahli pasukan.
3. **6 Strategi UI Promosi Naik Taraf:** *Trial 48h Urgency Banner*, *Blurred Teaser Lock Screen*, *Price Anchoring (Pro Highlight)*, *Annual Save 20%*, *Smart Credit Meter Nudge*, dan *Contextual In-Flow Upsell*.
4. **Dwibahasa (🇲🇾 Bahasa Malaysia & 🇬🇧 English):** Suis tukar bahasa antaramuka di *header* + 3 gaya output AI (*BM Santai Malaysia*, *Manglish*, *English*).
5. **Simulator Modal & Untung Bersih (Lean Bootstrap):** Kiraan langsung MRR, kos Gemini API, yuran FPX ToyyibPay/Billplz, titik pulang modal, dan untung bersih bulanan/tahunan.
6. **Sedia Produksi:** API Gemini (`gemini-2.5-flash`), API Checkout FPX ToyyibPay (`/api/billing/checkout`), dan skema pangkalan data Supabase (`supabase/schema.sql`).

## Cara Jalankan Secara Tempatan (Local)
```bash
cd fz_ai_saas
npm install
npm run dev
```
Buka `http://localhost:3000` di pelayar web anda.

## Cara Aktifkan Mod Live (Gemini API + ToyyibPay FPX)
1. Salin `.env.example` kepada `.env.local`.
2. Masukkan `GEMINI_API_KEY` daripada [Google AI Studio](https://aistudio.google.com/apikey) untuk aktifkan janaan **Gemini 2.5 Flash Live**. *(Tanpa kunci API, aplikasi tetap berjalan penuh dengan Smart Demo Engine.)*
3. Masukkan `TOYYIBPAY_SECRET_KEY` dan `TOYYIBPAY_CATEGORY_CODE` untuk aktifkan pembayaran FPX/DuitNow sebenar.
4. Jalankan `supabase/schema.sql` di Supabase SQL Editor untuk pangkalan data pengguna & langganan.
