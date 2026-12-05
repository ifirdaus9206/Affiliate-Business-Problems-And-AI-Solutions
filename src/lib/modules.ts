import { PlanId, UiLang } from "./plans";

export interface ModuleField {
  key: string;
  label: Record<UiLang, string>;
  placeholder: Record<UiLang, string>;
  type: "text" | "textarea" | "number" | "select";
  options?: { value: string; label: Record<UiLang, string> }[];
  defaultValue?: string;
}

export type ModuleCategory = "content" | "product" | "finance" | "customer" | "agency";

export const MODULE_CATEGORIES: { id: ModuleCategory | "all"; label: Record<UiLang, string> }[] = [
  { id: "all", label: { bm: "Semua (18)", en: "All (18)" } },
  { id: "content", label: { bm: "Konten & Keselamatan", en: "Content & Safety" } },
  { id: "product", label: { bm: "Produk, SEO & Stok", en: "Product, SEO & Stock" } },
  { id: "finance", label: { bm: "Untung, Ads & e-Invoice", en: "Profit, Ads & Tax" } },
  { id: "customer", label: { bm: "Live & Pelanggan", en: "Live & Repeat Buyers" } },
  { id: "agency", label: { bm: "Creator & Agensi", en: "Creators & Agency" } },
];

export interface AiModuleConfig {
  id: number;
  slug: string;
  minPlan: PlanId;
  creditCost: number;
  category: ModuleCategory;
  iconName: string;
  title: Record<UiLang, string>;
  shortTitle: Record<UiLang, string>;
  problemSolved: Record<UiLang, string>;
  description: Record<UiLang, string>;
  upsellTeaser: Record<UiLang, string>;
  blurredPreview: Record<UiLang, string>;
  nextSuggestedModuleId?: number;
  nextUpsellPrompt?: Record<UiLang, string>;
  sampleInput: Record<string, string>;
  fields: ModuleField[];
}

export const PRODUCT_CATEGORY_PRESETS: { id: string; bm: string; en: string }[] = [
  { id: "bath_care", bm: "Penjagaan Diri & Mandian (Gel, Sabun, Syampu)", en: "Personal Care & Bath (Shower Gel, Soap, Shampoo)" },
  { id: "beauty", bm: "Kecantikan & Skincare (Serum, Pencuci Muka)", en: "Beauty & Skincare (Serums, Cleansers)" },
  { id: "health", bm: "Kesihatan, Suplemen & Herba", en: "Health, Supplements & Herbal" },
  { id: "home_kitchen", bm: "Dapur & Perkakas Rumah", en: "Home & Kitchen Appliances" },
  { id: "fashion", bm: "Fesyen, Tudung & Pakaian Muslimah", en: "Fashion, Scarves & Modest Wear" },
  { id: "food_bev", bm: "Makanan, Minuman, Kopi & Snek", en: "Food, Beverages, Coffee & Snacks" },
  { id: "gadget", bm: "Gajet, Elektronik & Aksesori Telefon", en: "Gadgets, Electronics & Phone Accessories" },
  { id: "auto", bm: "Kereta, Motosikal & Penjagaan Kenderaan", en: "Car, Motorcycle & Auto Care" },
  { id: "mom_baby", bm: "Ibu, Bayi & Kanak-Kanak", en: "Mom, Baby & Kids" },
  { id: "pets", bm: "Haiwan Peliharaan & Kucing", en: "Pets & Cat Care" },
  { id: "decor", bm: "Dekorasi Rumah, Lampu & Bilik", en: "Home Decor, Lighting & Storage" },
  { id: "sports", bm: "Sukan, Fitness & Outdoor", en: "Sports, Fitness & Outdoor" },
];

export const TARGET_AUDIENCE_PRESETS: { id: string; bm: string; en: string }[] = [
  { id: "housewife", bm: "Suri Rumah & Ibu Moden", en: "Homemakers & Modern Moms" },
  { id: "office", bm: "Pekerja Pejabat / Orang Sibuk", en: "Busy Office Workers" },
  { id: "student", bm: "Pelajar Kolej & Universiti", en: "College & University Students" },
  { id: "renter", bm: "Penyewa Rumah / Bilik Kecil", en: "Home / Small Room Renters" },
  { id: "car", bm: "Pemilik Kereta & Motosikal", en: "Car & Motorcycle Owners" },
  { id: "beauty", bm: "Peminat Skincare & Kecantikan", en: "Skincare & Beauty Enthusiasts" },
  { id: "gadget", bm: "Pencinta Gajet & Teknologi", en: "Gadget & Tech Lovers" },
  { id: "pet", bm: "Pemilik Kucing & Haiwan Peliharaan", en: "Cat & Pet Owners" },
  { id: "fitness", bm: "Geng Diet, Kesihatan & Fitness", en: "Diet, Health & Fitness Seekers" },
  { id: "fashion", bm: "Peminat Fesyen & Tudung Muslimah", en: "Fashion & Modest Wear Shoppers" },
  { id: "sme", bm: "Peniaga Online & Usahawan SME", en: "Online Sellers & SME Owners" },
  { id: "gift", bm: "Pembeli Hadiah & Dekorasi Rumah", en: "Gift & Home Decor Shoppers" },
];

export const AI_MODULES: AiModuleConfig[] = [
  {
    id: 3,
    slug: "viral-hook-scriptwriter",
    minPlan: "trial",
    creditCost: 2,
    category: "content",
    iconName: "Zap",
    title: {
      bm: "AI Viral Hook & Local Scriptwriter",
      en: "AI Viral Hook & Local Scriptwriter",
    },
    shortTitle: { bm: "3. Viral Hook & Skrip", en: "3. Viral Hook & Script" },
    problemSolved: {
      bm: "Masalah #3: Hook 3 saat pertama lemah & skrip video kaku",
      en: "Problem #3: Weak 3-second hook & robotic video scripts",
    },
    description: {
      bm: "Jana 5 hook berhenti-scroll dan skrip video 30–45 saat (Hook → Problem → Demo → CTA) gaya bahasa tempatan.",
      en: "Generate 5 scroll-stopping hooks and a 30–45s video script (Hook → Problem → Demo → CTA) in natural local tone.",
    },
    upsellTeaser: {
      bm: "Tersedia percuma dalam Trial 7 Hari!",
      en: "Available free in 7-Day Trial!",
    },
    blurredPreview: {
      bm: "Hook #1: Sumpah menyesal baru jumpa benda RM15 ni...",
      en: "Hook #1: I regret not finding this RM15 lifesaver earlier...",
    },
    nextSuggestedModuleId: 9,
    nextUpsellPrompt: {
      bm: "Nak tahu skor kekuatan iklan skrip ini sebelum bakar duit TikTok Ads?",
      en: "Want to score this script's ad-readiness before spending on TikTok Ads?",
    },
    sampleInput: {
      productName: "Penyembur Pencuci Kerak Mozek & Kuali Ajaib 500ml",
      price: "RM15.90",
      targetAudience: "Suri rumah, penyewa rumah, orang sibuk kerja",
      mainBenefit: "Tanggal kerak kuning tandas & kuali hitam dalam 2 minit tanpa sental kuat",
    },
    fields: [
      {
        key: "productName",
        label: { bm: "Nama Produk", en: "Product Name" },
        placeholder: { bm: "Cth: Pencuci Kerak Mozek 500ml", en: "e.g., Magic Tile Stain Remover 500ml" },
        type: "text",
      },
      {
        key: "price",
        label: { bm: "Harga Jualan", en: "Selling Price" },
        placeholder: { bm: "Cth: RM15.90", en: "e.g., RM15.90" },
        type: "text",
      },
      {
        key: "targetAudience",
        label: { bm: "Sasaran Pembeli", en: "Target Audience" },
        placeholder: { bm: "Cth: Suri rumah, pelajar kolej, pemilik kereta", en: "e.g., Homemakers, students, car owners" },
        type: "text",
      },
      {
        key: "mainBenefit",
        label: { bm: "Kelebihan Utama / Masalah Diselesaikan", en: "Main Benefit / Pain Point Solved" },
        placeholder: { bm: "Ceritakan hasil paling wow dalam 1-2 ayat...", en: "Describe the biggest transformation in 1-2 sentences..." },
        type: "textarea",
      },
    ],
  },
  {
    id: 2,
    slug: "angle-content-calendar",
    minPlan: "starter",
    creditCost: 3,
    category: "content",
    iconName: "CalendarDays",
    title: {
      bm: "AI Angle & Content Calendar (30 Hari)",
      en: "AI Angle & 30-Day Content Calendar",
    },
    shortTitle: { bm: "2. 30 Angle Konten", en: "2. 30 Content Angles" },
    problemSolved: {
      bm: "Masalah #2: Kelesuan konten (Content Fatigue) & burnout buat 2–3 video sehari",
      en: "Problem #2: Content fatigue & burnout posting 2–3 videos daily",
    },
    description: {
      bm: "Pecahkan 1 produk fizikal kepada 15–30 sudut konten berbeza (POV, Review Jujur, Perbandingan, Demo, Storytelling) supaya tak pernah kehabisan idea.",
      en: "Break 1 physical product into 15–30 unique content angles (POV, Honest Review, Comparison, Demo, Storytelling) so you never run out of ideas.",
    },
    upsellTeaser: {
      bm: "Buka 30 sudut konten unik daripada 1 produk supaya tak lagi burnout — Naik taraf ke Starter (RM39)!",
      en: "Unlock 30 unique content angles from 1 product to stop burnout — Upgrade to Starter (RM39)!",
    },
    blurredPreview: {
      bm: "Hari 1 (POV): Bila mak mertua datang mengejut...\nHari 2 (Ujian Ekstrem): Cuba pada kuali 5 tahun...\nHari 3 (Perbandingan): RM15 vs Servis Cuci RM150...",
      en: "Day 1 (POV): When guests arrive unannounced...\nDay 2 (Extreme Test): Testing on a 5-year-old pan...\nDay 3 (Comparison): RM15 vs RM150 cleaning service...",
    },
    nextSuggestedModuleId: 1,
    nextUpsellPrompt: {
      bm: "Pastikan produk ini benar-benar 'Winning Product' sebelum rakam 30 video!",
      en: "Verify this is truly a 'Winning Product' before filming 30 videos!",
    },
    sampleInput: {
      productName: "Mini Vacuum Cordless 12000Pa Kereta & Sofa",
      platform: "TikTok Shop & Reels",
      daysCount: "14",
      productNotes: "Kecil, cas Type-C, sedutan kuat untuk habuk celah seat kereta & bulu kucing",
    },
    fields: [
      {
        key: "productName",
        label: { bm: "Nama Produk", en: "Product Name" },
        placeholder: { bm: "Cth: Mini Vacuum Cordless Kereta", en: "e.g., Mini Cordless Car Vacuum" },
        type: "text",
      },
      {
        key: "platform",
        label: { bm: "Platform Utama", en: "Primary Platform" },
        placeholder: { bm: "TikTok Shop / Shopee Video / Reels", en: "TikTok Shop / Shopee Video / Reels" },
        type: "text",
      },
      {
        key: "daysCount",
        label: { bm: "Bilangan Idea / Hari", en: "Number of Angles / Days" },
        placeholder: { bm: "14 atau 30", en: "14 or 30" },
        type: "select",
        options: [
          { value: "7", label: { bm: "7 Hari (Pecutan Minggu)", en: "7 Days (Weekly Sprint)" } },
          { value: "14", label: { bm: "14 Hari (2 Minggu)", en: "14 Days (2 Weeks)" } },
          { value: "30", label: { bm: "30 Hari (Penuh Sebulan)", en: "30 Days (Full Month)" } },
        ],
      },
      {
        key: "productNotes",
        label: { bm: "Ciri-Ciri Produk", en: "Key Product Features" },
        placeholder: { bm: "Nyatakan 2-3 ciri unik produk...", en: "List 2-3 unique features..." },
        type: "textarea",
      },
    ],
  },
  {
    id: 4,
    slug: "policy-anti-ban-guard",
    minPlan: "starter",
    creditCost: 2,
    category: "content",
    iconName: "ShieldAlert",
    title: {
      bm: "AI Policy & Anti-Ban Guard",
      en: "AI Policy & Anti-Ban Guard",
    },
    shortTitle: { bm: "4. Anti-Ban Guard", en: "4. Anti-Ban Guard" },
    problemSolved: {
      bm: "Masalah #4: Akaun kena violation, shadowban & beg kuning disekat kerana overclaim",
      en: "Problem #4: Account violations, shadowbans & yellow-basket restrictions from overclaims",
    },
    description: {
      bm: "Imbas skrip, kapsyen, dan tuntutan produk sebelum siaran. Kesan perkataan terlarang TikTok Shop / Shopee dan gantikan dengan ayat selamat yang tetap menjual.",
      en: "Scan scripts, captions, and product claims before posting. Detect restricted TikTok Shop / Shopee words and replace them with safe, high-converting wording.",
    },
    upsellTeaser: {
      bm: "Lindungi akaun affiliate & kedai anda daripada violation & shadowban — Buka di Pelan Starter (RM39)!",
      en: "Protect your affiliate & seller account from violations & shadowbans — Unlock in Starter (RM39)!",
    },
    blurredPreview: {
      bm: "⚠️ RISIKO TINGGI DITEMUI: 'Sembuh 100%', 'Kurus dalam 3 hari', 'Dijamin putih kekal'\n✅ AYAT SELAMAT: 'Membantu menyokong rutin harian anda secara konsisten...'",
      en: "⚠️ HIGH RISK FOUND: '100% cure', 'Lose weight in 3 days', 'Guaranteed permanent whitening'\n✅ SAFE REWRITE: 'Helps support your daily routine consistently...'",
    },
    sampleInput: {
      platform: "TikTok Shop Malaysia",
      category: "Kesihatan / Kecantikan / Suplemen",
      draftText: "Korang wajib cuba serum ni! Dijamin 100% hilangkan jerawat kronik dalam 3 hari dan putihkan kulit kekal. Klik link Shopee kat bio kalau nak murah lagi!",
    },
    fields: [
      {
        key: "platform",
        label: { bm: "Platform Sasaran", en: "Target Platform" },
        placeholder: { bm: "TikTok Shop / Shopee / Facebook", en: "TikTok Shop / Shopee / Facebook" },
        type: "select",
        options: [
          { value: "TikTok Shop Malaysia", label: { bm: "TikTok Shop Malaysia", en: "TikTok Shop Malaysia" } },
          { value: "Shopee Affiliate / Video", label: { bm: "Shopee Affiliate / Video", en: "Shopee Affiliate / Video" } },
          { value: "Facebook / Instagram Ads", label: { bm: "Facebook / Instagram", en: "Facebook / Instagram" } },
        ],
      },
      {
        key: "category",
        label: { bm: "Kategori Produk", en: "Product Category" },
        placeholder: { bm: "Cth: Kecantikan, Kesihatan, Gajet, Fesyen", en: "e.g., Beauty, Health, Gadgets, Fashion" },
        type: "text",
      },
      {
        key: "draftText",
        label: { bm: "Tampal Draf Skrip / Kapsyen Anda", en: "Paste Your Draft Script / Caption" },
        placeholder: { bm: "Tampal teks yang mahu disemak sebelum post...", en: "Paste the text you want to audit before posting..." },
        type: "textarea",
      },
    ],
  },
  {
    id: 5,
    slug: "multi-platform-repurposer",
    minPlan: "starter",
    creditCost: 3,
    category: "content",
    iconName: "Share2",
    title: {
      bm: "AI Multi-Platform Storytelling Repurposer",
      en: "AI Multi-Platform Storytelling Repurposer",
    },
    shortTitle: { bm: "5. Multi-Platform Post", en: "5. Multi-Platform Post" },
    problemSolved: {
      bm: "Masalah #5: Salah cara promosi (spam link di FB/Threads) menyebabkan dibenci & tiada trust",
      en: "Problem #5: Spamming links on FB/Threads causes blocks & zero buyer trust",
    },
    description: {
      bm: "Tukar 1 info produk kepada 4 format penceritaan (soft-sell) berbeza: Facebook Story, Threads Hook, Telegram Channel Broadcast & Kapsyen TikTok.",
      en: "Turn 1 product brief into 4 authentic soft-sell formats: Facebook Story, Threads Hook, Telegram Channel Broadcast & TikTok Caption.",
    },
    upsellTeaser: {
      bm: "Berhenti spam link! Jana posting storytelling untuk FB, Threads & Telegram sekali klik — Pelan Starter (RM39).",
      en: "Stop spamming links! Generate storytelling posts for FB, Threads & Telegram in 1 click — Starter (RM39).",
    },
    blurredPreview: {
      bm: "[FACEBOOK STORYTELLING]\nJujur cakap, dulu aku antara orang paling skeptikal...\n[THREADS HOOK]\nUnpopular opinion: Barang RM19 ni lagi berguna dari...",
      en: "[FACEBOOK STORYTELLING]\nHonestly, I used to be the most skeptical person...\n[THREADS HOOK]\nUnpopular opinion: This RM19 find beats...",
    },
    sampleInput: {
      productName: "Rak Rempah Magnetik Tepi Peti Ais",
      price: "RM24.50",
      personalAngle: "Dapur rumah sewa kecil sangat, meja penuh botol kicap sampai tak ada ruang potong bawang",
    },
    fields: [
      {
        key: "productName",
        label: { bm: "Nama Produk", en: "Product Name" },
        placeholder: { bm: "Cth: Rak Rempah Magnetik", en: "e.g., Magnetic Fridge Spice Rack" },
        type: "text",
      },
      {
        key: "price",
        label: { bm: "Harga Produk", en: "Product Price" },
        placeholder: { bm: "Cth: RM24.50", en: "e.g., RM24.50" },
        type: "text",
      },
      {
        key: "personalAngle",
        label: { bm: "Situasi / Pengalaman Sebenar", en: "Real-Life Situation / Experience" },
        placeholder: { bm: "Ceritakan situasi harian yang dekat dengan pembeli...", en: "Share a relatable daily struggle..." },
        type: "textarea",
      },
    ],
  },
  {
    id: 1,
    slug: "winning-product-radar",
    minPlan: "pro",
    creditCost: 4,
    category: "product",
    iconName: "Radar",
    title: {
      bm: "AI Winning Product Radar",
      en: "AI Winning Product Radar",
    },
    shortTitle: { bm: "1. Winning Product Radar", en: "1. Winning Product Radar" },
    problemSolved: {
      bm: "Masalah #1: Salah pilih produk, pasaran tepu (oversaturated) & komisen tak berbaloi",
      en: "Problem #1: Picking wrong/saturated products with low commission ROI",
    },
    description: {
      bm: "Nilai skor potensi produk (0–100) berdasarkan kekuatan pain-point, visual demo, margin komisen, tahap persaingan, dan cadangan sudut pembezaan.",
      en: "Score any product's winning potential (0–100) across pain-point urgency, visual demo appeal, commission margin, saturation, and differentiation angle.",
    },
    upsellTeaser: {
      bm: "Jangan bazir masa buat video untuk produk mati! Imbas skor 'Winning Product' sebelum promosi — Eksklusif Pelan Pro (RM99).",
      en: "Stop filming videos for dead products! Score winning potential before promoting — Exclusive to Pro (RM99).",
    },
    blurredPreview: {
      bm: "🎯 SKOR WINNING PRODUCT: 88 / 100 (SANGAT DISYORKAN)\n• Tahap Persaingan: Sederhana\n• Kekuatan Visual Demo: 9.5/10\n• Strategi Menang: Fokus sudut 'Penyewa Rumah & Bilik Kecil'...",
      en: "🎯 WINNING PRODUCT SCORE: 88 / 100 (HIGHLY RECOMMENDED)\n• Competition Level: Moderate\n• Visual Demo Power: 9.5/10\n• Winning Strategy: Target 'Small Apartment Renters'...",
    },
    sampleInput: {
      productName: "Lampu Sensor Gerakan USB Tanpa Wayar (Bawah Kabinet)",
      price: "RM18.90",
      commissionRate: "15%",
      niche: "Dekorasi Rumah & Dapur",
      competitorInfo: "Banyak seller jual RM15-RM25, rating 4.8 bintang, terjual 3,000+ unit",
    },
    fields: [
      {
        key: "productName",
        label: { bm: "Nama Produk Yang Ingin Dinilai", en: "Product Name to Evaluate" },
        placeholder: { bm: "Cth: Lampu Sensor Gerakan USB", en: "e.g., USB Motion Sensor Cabinet Light" },
        type: "text",
      },
      {
        key: "price",
        label: { bm: "Harga Jualan", en: "Selling Price" },
        placeholder: { bm: "Cth: RM18.90", en: "e.g., RM18.90" },
        type: "text",
      },
      {
        key: "commissionRate",
        label: { bm: "Kadar Komisen / Margin", en: "Commission / Margin Rate" },
        placeholder: { bm: "Cth: 15% atau RM3.50/unit", en: "e.g., 15% or RM3.50/unit" },
        type: "text",
      },
      {
        key: "niche",
        label: { bm: "Kategori / Niche", en: "Category / Niche" },
        placeholder: { bm: "Cth: Rumah & Dapur, Gajet, Kecantikan", en: "e.g., Home & Kitchen, Gadgets, Beauty" },
        type: "text",
      },
      {
        key: "competitorInfo",
        label: { bm: "Pemerhatian Persaingan / Rating", en: "Competition & Rating Notes" },
        placeholder: { bm: "Cth: Rating 4.8, ramai creator dah buat tapi video semua sama...", en: "e.g., 4.8 rating, many creators but repetitive videos..." },
        type: "textarea",
      },
    ],
  },
  {
    id: 6,
    slug: "net-profit-pricing-simulator",
    minPlan: "pro",
    creditCost: 4,
    category: "finance",
    iconName: "Calculator",
    title: {
      bm: "AI Net-Profit & Pricing Simulator",
      en: "AI Net-Profit & Pricing Simulator",
    },
    shortTitle: { bm: "6. Kira Untung Bersih", en: "6. Net-Profit Simulator" },
    problemSolved: {
      bm: "Masalah #6: Perang harga & 'Black Box Profitability' — GMV tinggi tapi duit dalam bank bocor",
      en: "Problem #6: Price wars & Black Box Profitability — high GMV but losing net cash",
    },
    description: {
      bm: "Kira untung bersih sebenar selepas caj platform TikTok/Shopee, komisen affiliate, baucar, kos pos & bajet iklan + nasihat harga optimum daripada AI.",
      en: "Calculate true net profit after TikTok/Shopee fees, affiliate commissions, vouchers, shipping & ad spend + AI pricing optimization advice.",
    },
    upsellTeaser: {
      bm: "Ramai peniaga jual ratusan unit tapi rugi senyap! Kira untung bersih & harga selamat di Pelan Pro (RM99).",
      en: "Many sellers move hundreds of units at a hidden loss! Calculate true net profit in Pro (RM99).",
    },
    blurredPreview: {
      bm: "💰 UNTUNG BERSIH SEUNIT: RM8.45 (Margin 21.7%)\n⚠️ AMARAN: Jika bagi baucar RM5 + Ads 15%, anda RUGI RM2.35 seunit!\n✅ CADANGAN HARGA SELAMAT: RM44.90 (Bundle 2 unit RM79)",
      en: "💰 NET PROFIT PER UNIT: RM8.45 (21.7% Margin)\n⚠️ WARNING: Adding RM5 voucher + 15% Ads puts you at -RM2.35 LOSS!\n✅ SAFE PRICE: RM44.90 (Bundle 2 for RM79)",
    },
    sampleInput: {
      productName: "Serum Vitamin C Glowing 30ml",
      sellingPrice: "39.90",
      productCost: "11.00",
      platformFeePct: "10",
      affiliateCommPct: "15",
      adCostPerOrder: "5.50",
      shippingVoucherCost: "3.00",
    },
    fields: [
      {
        key: "productName",
        label: { bm: "Nama Produk", en: "Product Name" },
        placeholder: { bm: "Cth: Serum Vitamin C 30ml", en: "e.g., Vitamin C Serum 30ml" },
        type: "text",
      },
      {
        key: "sellingPrice",
        label: { bm: "Harga Jualan (RM)", en: "Selling Price (RM)" },
        placeholder: { bm: "39.90", en: "39.90" },
        type: "number",
      },
      {
        key: "productCost",
        label: { bm: "Kos Modal Produk + Pembungkusan (RM)", en: "COGS + Packaging (RM)" },
        placeholder: { bm: "11.00", en: "11.00" },
        type: "number",
      },
      {
        key: "platformFeePct",
        label: { bm: "Caj Platform TikTok/Shopee (%)", en: "Platform Fee (%)" },
        placeholder: { bm: "10", en: "10" },
        type: "number",
      },
      {
        key: "affiliateCommPct",
        label: { bm: "Komisen Affiliate (%)", en: "Affiliate Commission (%)" },
        placeholder: { bm: "15", en: "15" },
        type: "number",
      },
      {
        key: "adCostPerOrder",
        label: { bm: "Kos Iklan / GMV Max Per Order (RM)", en: "Ad Spend / GMV Max Per Order (RM)" },
        placeholder: { bm: "5.50", en: "5.50" },
        type: "number",
      },
      {
        key: "shippingVoucherCost",
        label: { bm: "Tanggungan Baucar / Free Shipping (RM)", en: "Voucher / Shipping Subsidy (RM)" },
        placeholder: { bm: "3.00", en: "3.00" },
        type: "number",
      },
    ],
  },
  {
    id: 8,
    slug: "live-copilot-teleprompter",
    minPlan: "pro",
    creditCost: 4,
    category: "customer",
    iconName: "Radio",
    title: {
      bm: "AI Live Co-Pilot & Teleprompter",
      en: "AI Live Co-Pilot & Teleprompter",
    },
    shortTitle: { bm: "8. Live Co-Pilot", en: "8. Live Co-Pilot" },
    problemSolved: {
      bm: "Masalah #8: Susah konsisten Live Selling, kehabisan modal bercakap & gagal tutup jualan",
      en: "Problem #8: Struggling to stay consistent on Live Selling & running out of talking points",
    },
    description: {
      bm: "Jana alur skrip sesi Live 30 minit, skrip panggil penonton baru, jawapan pantas 5 FAQ pembeli, dan skrip urgency (Flash Deal) untuk tingkatkan checkout.",
      en: "Generate a 30-min Live flow script, viewer-greeting hooks, 5 instant buyer FAQ replies, and Flash Deal urgency scripts to boost checkout.",
    },
    upsellTeaser: {
      bm: "Live Selling ialah lubuk jualan tertinggi! Dapatkan skrip teleprompter & jawapan pantas FAQ di Pelan Pro (RM99).",
      en: "Live Selling has the highest conversion! Get teleprompter scripts & instant FAQ answers in Pro (RM99).",
    },
    blurredPreview: {
      bm: "[00:00–05:00 HOOK LIVE]\n'Assalamualaikum yang baru masuk! Siapa ada masalah...' \n[SKRIP FLASH DEAL]\n'Tinggal 7 unit harga RM19, lepas timer habis harga balik RM35...'",
      en: "[00:00–05:00 LIVE HOOK]\n'Welcome everyone joining! Drop a 1 if you struggle with...'\n[FLASH DEAL SCRIPT]\n'Only 7 units left at RM19 before timer resets to RM35...'",
    },
    sampleInput: {
      productName: "Tudung Bawal Cotton Voile Anti-Kedut (Beg Kuning #1)",
      promoOffer: "Beli 3 helai RM50 + Free Shipping + Percuma Brooch",
      commonObjections: "Kain jarang tak? Mudah bentuk tak? Pos hari yang sama ke?",
    },
    fields: [
      {
        key: "productName",
        label: { bm: "Produk Utama Sesi Live", en: "Main Live Product" },
        placeholder: { bm: "Cth: Tudung Bawal Cotton Voile #1", en: "e.g., Anti-Wrinkle Cotton Scarf #1" },
        type: "text",
      },
      {
        key: "promoOffer",
        label: { bm: "Tawaran Khas Live / Baucar", en: "Special Live Promo / Voucher" },
        placeholder: { bm: "Cth: Beli 3 RM50 + Free Gift", en: "e.g., Buy 3 for RM50 + Free Gift" },
        type: "text",
      },
      {
        key: "commonObjections",
        label: { bm: "Soalan / Keraguan Lazim Pembeli", en: "Common Buyer Questions / Objections" },
        placeholder: { bm: "Cth: Kain jarang tak? Tahan lama tak?", en: "e.g., Is it see-through? How fast is shipping?" },
        type: "textarea",
      },
    ],
  },
  {
    id: 9,
    slug: "video-audit-ad-readiness",
    minPlan: "pro",
    creditCost: 4,
    category: "finance",
    iconName: "Gauge",
    title: {
      bm: "AI Video Audit & Ad-Readiness Scorer",
      en: "AI Video Audit & Ad-Readiness Scorer",
    },
    shortTitle: { bm: "9. Audit Video & Ads", en: "9. Video & Ad Audit" },
    problemSolved: {
      bm: "Masalah #9: Kos iklan (GMV Max / TikTok Ads) makin mahal & membazir pada video gagal convert",
      en: "Problem #9: Rising Ad/GMV Max costs wasted on low-converting videos",
    },
    description: {
      bm: "Audit skrip atau transkrip video anda dengan pemarkahan 4 dimensi (Hook, Retention, Trust, CTA) dan keputusan jelas: LAYAK BOOST ADS atau BAIKI DAHULU.",
      en: "Audit your video script/transcript across 4 dimensions (Hook, Retention, Trust, CTA) with a clear verdict: READY FOR ADS or FIX FIRST.",
    },
    upsellTeaser: {
      bm: "Jangan bakar bajet Ads pada video salah! Semak skor kelayakan iklan dulu di Pelan Pro (RM99).",
      en: "Stop burning ad budget on weak videos! Check Ad-Readiness Score first in Pro (RM99).",
    },
    blurredPreview: {
      bm: "📊 SKOR KELAYAKAN ADS: 74 / 100 (BAIKI HOOK DAHULU)\n• Hook (3s): 5/10 — Terlalu perlahan ('Hai korang...')\n• CTA: 9/10 — Jelas & ada urgency\n• Cadangan Baiki Segera: Tukar 3 saat pertama kepada...",
      en: "📊 AD-READINESS SCORE: 74 / 100 (FIX HOOK FIRST)\n• Hook (3s): 5/10 — Too slow ('Hey guys...')\n• CTA: 9/10 — Clear with urgency\n• Quick Fix: Replace first 3 seconds with...",
    },
    sampleInput: {
      productName: "Blender Mini Portable 6 Bilah",
      adBudget: "RM50 / hari (TikTok GMV Max)",
      videoScript: "Hai semua, hari ni saya nak unboxing blender mini yang saya baru beli. Warna dia cantik sangat warna pink. Ada 6 bilah pisau dan boleh cas guna USB. Kalau korang berminat boleh tekan beg kuning kat bawah ya, terima kasih!",
    },
    fields: [
      {
        key: "productName",
        label: { bm: "Nama Produk", en: "Product Name" },
        placeholder: { bm: "Cth: Blender Mini Portable", en: "e.g., Portable Mini Blender" },
        type: "text",
      },
      {
        key: "adBudget",
        label: { bm: "Anggaran Bajet Iklan", en: "Planned Ad Budget" },
        placeholder: { bm: "Cth: RM50/hari GMV Max", en: "e.g., RM50/day GMV Max" },
        type: "text",
      },
      {
        key: "videoScript",
        label: { bm: "Tampal Skrip / Transkrip Video", en: "Paste Video Script / Transcript" },
        placeholder: { bm: "Tampal apa yang diucapkan & ditunjukkan dalam video...", en: "Paste what is said and shown in the video..." },
        type: "textarea",
      },
    ],
  },
  {
    id: 7,
    slug: "creator-vetting-sample-tracker",
    minPlan: "brand",
    creditCost: 5,
    category: "agency",
    iconName: "UserCheck",
    title: {
      bm: "AI Creator Vetting & Sample Tracker",
      en: "AI Creator Vetting & Sample Tracker",
    },
    shortTitle: { bm: "7. Vetting Creator & Sampel", en: "7. Creator Vetting" },
    problemSolved: {
      bm: "Masalah #7: Scam sampel percuma & creator 'ghosting' — peniaga rugi stok ribuan ringgit",
      en: "Problem #7: Free sample farming & creator ghosting costing sellers thousands in stock",
    },
    description: {
      bm: "Nilai profil creator sebelum luluskan sampel percuma (Skor Risiko Ghosting) dan jana skrip mesej jemputan + susulan automatik (Hari 3, Hari 7, Hari 14).",
      en: "Evaluate creator profiles before approving free samples (Ghosting Risk Score) and generate outreach + follow-up sequences (Day 3, Day 7, Day 14).",
    },
    upsellTeaser: {
      bm: "Hentikan kerugian sampel percuma! Tapis creator & automasi skrip follow-up di Pelan Brand / Agency (RM249).",
      en: "Stop losing inventory to sample ghosting! Vet creators & automate follow-ups in Brand / Agency (RM249).",
    },
    blurredPreview: {
      bm: "🛡️ SKOR KEBOLEHPERCAYAAN CREATOR: 62/100 (RISIKO SEDERHANA)\n• Amaran: Follower tinggi (45k) tapi purata tontonan 10 video terakhir cuma 280 views.\n• Cadangan: Minta 1 video contoh dulu atau beri kupon diskaun sampel...",
      en: "🛡️ CREATOR TRUST SCORE: 62/100 (MODERATE RISK)\n• Red Flag: High followers (45k) but avg views on last 10 videos is only 280.\n• Recommendation: Request portfolio clip or offer refundable sample...",
    },
    sampleInput: {
      creatorHandle: "@review_murah_my",
      followers: "38,000",
      avgViews: "450 views (10 video terakhir)",
      sampleValue: "RM65 (Set Skincare 3-dalam-1)",
      notes: "Creator minta 2 set percuma tapi jarang post video produk kecantikan sebelum ini",
    },
    fields: [
      {
        key: "creatorHandle",
        label: { bm: "Nama / Handle Creator", en: "Creator Handle" },
        placeholder: { bm: "Cth: @creator_my", en: "e.g., @creator_my" },
        type: "text",
      },
      {
        key: "followers",
        label: { bm: "Jumlah Followers", en: "Follower Count" },
        placeholder: { bm: "Cth: 38,000", en: "e.g., 38,000" },
        type: "text",
      },
      {
        key: "avgViews",
        label: { bm: "Purata Tontonan & Kekerapan Post", en: "Avg Views & Posting Consistency" },
        placeholder: { bm: "Cth: 450 views / post 2x seminggu", en: "e.g., 450 views / posts 2x a week" },
        type: "text",
      },
      {
        key: "sampleValue",
        label: { bm: "Nilai Kos Sampel (RM)", en: "Sample Cost Value (RM)" },
        placeholder: { bm: "Cth: RM65", en: "e.g., RM65" },
        type: "text",
      },
      {
        key: "notes",
        label: { bm: "Nota Tambahan / Tingkah Laku", en: "Extra Notes / Behavior" },
        placeholder: { bm: "Cth: Minta 2 unit percuma, profil banyak video repost...", en: "e.g., Asked for 2 free units, mostly reposted clips..." },
        type: "textarea",
      },
    ],
  },
  {
    id: 10,
    slug: "smart-reply-review-to-content",
    minPlan: "brand",
    creditCost: 3,
    category: "customer",
    iconName: "MessageSquareHeart",
    title: {
      bm: "AI Smart Reply & Review-to-Content",
      en: "AI Smart Reply & Review-to-Content",
    },
    shortTitle: { bm: "10. Smart Reply & Review", en: "10. Smart Reply & Reviews" },
    problemSolved: {
      bm: "Masalah #10: Lambat balas komen/DM buat pelanggan lari & ulasan negatif jatuhkan kepercayaan",
      en: "Problem #10: Slow comment/DM replies lose sales & negative reviews kill conversion",
    },
    description: {
      bm: "Jana balasan pantas komen/DM yang mesra & menutup jualan, redakan ulasan 1–2 bintang secara profesional, dan tukar soalan/ulasan pelanggan menjadi skrip video jawapan (Reply Video) viral!",
      en: "Generate warm, sales-closing replies for comments/DMs, de-escalate 1–2 star reviews professionally, and turn buyer questions/reviews into viral Reply Video scripts!",
    },
    upsellTeaser: {
      bm: "Tukar komen & ulasan negatif jadi lubuk jualan baru! Eksklusif di Pelan Brand / Agency (RM249).",
      en: "Turn buyer comments & negative reviews into new sales! Exclusive to Brand / Agency (RM249).",
    },
    blurredPreview: {
      bm: "💬 BALASAN PANTAS (CLOSING):\n'Hai sis! Terima kasih tanya ❤️ Untuk kulit sensitif memang selamat sebab...'\n🎬 IDEA VIDEO REPLY:\nTajuk: 'Ramai takut benda ni pedih, jom saya test terus depan kamera!'",
      en: "💬 FAST CLOSING REPLY:\n'Hi there! Thanks for asking ❤️ Totally safe for sensitive skin because...'\n🎬 REPLY VIDEO IDEA:\nTitle: 'Many worry this stings—watch me test it live on camera!'",
    },
    sampleInput: {
      productName: "Kopi Pracampuran Tanpa Gula Putih",
      inputType: "Ulasan Negatif / Keraguan Pembeli",
      customerMessage: "Kenapa mahal sangat RM39 sekotak? Kedai lain jual RM18 je. Lagipun takut rasa pahit tak boleh telan.",
    },
    fields: [
      {
        key: "productName",
        label: { bm: "Nama Produk", en: "Product Name" },
        placeholder: { bm: "Cth: Kopi Pracampuran Tanpa Gula", en: "e.g., Sugar-Free Premix Coffee" },
        type: "text",
      },
      {
        key: "inputType",
        label: { bm: "Jenis Mesej Pelanggan", en: "Customer Message Type" },
        placeholder: { bm: "Pilih jenis mesej", en: "Select message type" },
        type: "select",
        options: [
          { value: "Komen Tanya Harga / Beg Kuning", label: { bm: "Komen Tanya Harga / Beg Kuning", en: "Price / Yellow Basket Inquiry" } },
          { value: "Ulasan Negatif / Keraguan Pembeli", label: { bm: "Ulasan Negatif / Keraguan Pembeli", en: "Negative Review / Buyer Objection" } },
          { value: "DM WhatsApp / TikTok Shop", label: { bm: "DM WhatsApp / TikTok Shop", en: "WhatsApp / TikTok Shop DM" } },
        ],
      },
      {
        key: "customerMessage",
        label: { bm: "Komen / DM / Ulasan Pelanggan", en: "Customer Comment / DM / Review" },
        placeholder: { bm: "Tampal mesej atau ulasan pelanggan di sini...", en: "Paste customer message or review here..." },
        type: "textarea",
      },
    ],
  },
  {
    id: 11,
    slug: "einvoice-sst-helper",
    minPlan: "pro",
    creditCost: 4,
    category: "finance",
    iconName: "ReceiptText",
    title: {
      bm: "AI e-Invoice & SST Helper (LHDN)",
      en: "AI e-Invoice & SST Helper (LHDN)",
    },
    shortTitle: { bm: "11. e-Invoice & SST", en: "11. e-Invoice & SST" },
    problemSolved: {
      bm: "Masalah #11: Tak tahu bila wajib guna e-Invoice LHDN, kiraan SST salah & rekod jualan tak lengkap",
      en: "Problem #11: Unsure about LHDN e-Invoice rules, SST calculation errors & incomplete sales records",
    },
    description: {
      bm: "Sediakan rekod jualan mengikut format e-Invoice LHDN, kira SST pada setiap transaksi dan tandakan item wajib yang perlu semakan sebelum hantar.",
      en: "Format sales records for LHDN e-Invoice, calculate SST per transaction, and flag mandatory fields before submission.",
    },
    upsellTeaser: {
      bm: "Elak denda & kesilapan rekod cukai! Susun format e-Invoice LHDN & kiraan SST automatik di Pelan Pro (RM99).",
      en: "Avoid tax filing mistakes! Format LHDN e-Invoice records & calculate SST accurately in Pro (RM99).",
    },
    blurredPreview: {
      bm: "🧾 SEMAKAN e-INVOICE LHDN & SST\n• Jumlah Jualan: RM12,400.00 | SST (6%/8%): RM744.00\n• Status Mandatory: Perlu TIN Pembeli / Consolidated e-Invoice bulanan...",
      en: "🧾 LHDN e-INVOICE & SST SUMMARY\n• Sales Total: RM12,400.00 | SST: RM744.00\n• Filing Checklist: Consolidated e-Invoice eligible within 7 days of month-end...",
    },
    sampleInput: {
      businessName: "Kedai Fz Beauty Enterprise (SSM)",
      annualRevenue: "RM450,000 / tahun",
      transactionSummary: "Jualan TikTok Shop & Shopee bulan ini: 310 pesanan, jumlah kasar RM12,400, kos pos RM1,200, komisen platform RM1,100",
      sstRegistered: "Belum daftar SST (semak ambang RM500k)",
    },
    fields: [
      {
        key: "businessName",
        label: { bm: "Nama Perniagaan / Kedai", en: "Business / Store Name" },
        placeholder: { bm: "Cth: Fz Beauty Enterprise", en: "e.g., Fz Beauty Enterprise" },
        type: "text",
      },
      {
        key: "annualRevenue",
        label: { bm: "Anggaran Jualan Tahunan", en: "Estimated Annual Revenue" },
        placeholder: { bm: "Cth: RM450,000 / tahun", en: "e.g., RM450,000 / year" },
        type: "text",
      },
      {
        key: "sstRegistered",
        label: { bm: "Status Pendaftaran SST", en: "SST Registration Status" },
        placeholder: { bm: "Pilih status SST", en: "Select SST status" },
        type: "select",
        options: [
          { value: "Belum daftar SST (semak ambang RM500k)", label: { bm: "Belum daftar SST (Semak ambang)", en: "Not SST Registered (Check threshold)" } },
          { value: "Berdaftar SST (6% / 8% / 10%)", label: { bm: "Sudah berdaftar SST", en: "SST Registered" } },
        ],
      },
      {
        key: "transactionSummary",
        label: { bm: "Ringkasan Transaksi / Jualan Bulan Ini", en: "Monthly Sales / Transaction Summary" },
        placeholder: { bm: "Nyatakan jumlah pesanan, nilai jualan, platform & caj...", en: "Enter order count, gross sales, platform & fees..." },
        type: "textarea",
      },
    ],
  },
  {
    id: 12,
    slug: "listing-seo-optimizer",
    minPlan: "pro",
    creditCost: 3,
    category: "product",
    iconName: "SearchCheck",
    title: {
      bm: "AI Listing SEO Optimizer (Shopee & TikTok)",
      en: "AI Listing SEO Optimizer (Shopee & TikTok)",
    },
    shortTitle: { bm: "12. SEO Listing", en: "12. Listing SEO" },
    problemSolved: {
      bm: "Masalah #12: Produk tak dijumpai dalam carian Shopee & TikTok Shop walaupun kualiti bagus",
      en: "Problem #12: Products invisible in Shopee & TikTok Shop search despite great quality",
    },
    description: {
      bm: "Cadangkan tajuk berkuasa carian, kata kunci (keywords) tempatan dan deskripsi produk untuk Shopee serta TikTok Shop beserta penjelasan sebab setiap pilihan.",
      en: "Generate search-ranked titles, local keywords, and high-converting descriptions for Shopee & TikTok Shop with clear reasoning.",
    },
    upsellTeaser: {
      bm: "Naikkan kedudukan produk anda di halaman pertama carian Shopee & TikTok Shop — Buka di Pelan Pro (RM99)!",
      en: "Rank your product listings higher in Shopee & TikTok Shop search — Unlock in Pro (RM99)!",
    },
    blurredPreview: {
      bm: "🔍 TAJUK SEO SHOPEE (120 Aksara):\n[READY STOCK MY] Pencuci Kerak Mozek Tandas & Kuali Hitam 500ml...\n🔑 10 KATA KUNCI CARIAN TINGGI: pencuci mozek kuning, hilangkan kerak...",
      en: "🔍 SHOPEE SEO TITLE (120 Chars):\n[READY STOCK MY] Magic Bathroom Tile & Burnt Pan Stain Remover 500ml...\n🔑 TOP 10 SEARCH KEYWORDS: tile stain remover, toilet cleaner...",
    },
    sampleInput: {
      productName: "Botol Air Thermos Tahan Sejuk 24 Jam 1000ml Stainless Steel",
      platform: "Shopee Malaysia & TikTok Shop",
      keySpecs: "Kapasiti 1 Liter, Stainless Steel 304, tahan sejuk 24 jam, tahan panas 12 jam, percuma straw & berus",
    },
    fields: [
      {
        key: "productName",
        label: { bm: "Nama Produk", en: "Product Name" },
        placeholder: { bm: "Cth: Botol Air Thermos 1000ml", en: "e.g., 1000ml Insulated Thermos Bottle" },
        type: "text",
      },
      {
        key: "platform",
        label: { bm: "Platform Sasaran", en: "Target Platform" },
        placeholder: { bm: "Shopee / TikTok Shop / Kedua-dua", en: "Shopee / TikTok Shop / Both" },
        type: "select",
        options: [
          { value: "Shopee Malaysia & TikTok Shop", label: { bm: "Shopee & TikTok Shop", en: "Shopee & TikTok Shop" } },
          { value: "Shopee Malaysia Sahaja", label: { bm: "Shopee Malaysia Sahaja", en: "Shopee Malaysia Only" } },
          { value: "TikTok Shop Malaysia Sahaja", label: { bm: "TikTok Shop Sahaja", en: "TikTok Shop Only" } },
        ],
      },
      {
        key: "keySpecs",
        label: { bm: "Spesifikasi, Saiz & Hadiah Percuma", en: "Specs, Size & Freebies" },
        placeholder: { bm: "Nyatakan bahan, kapasiti, waranti, ready stock...", en: "List materials, capacity, warranty, ready stock..." },
        type: "textarea",
      },
    ],
  },
  {
    id: 13,
    slug: "product-image-thumbnail-planner",
    minPlan: "starter",
    creditCost: 3,
    category: "content",
    iconName: "Image",
    title: {
      bm: "AI Product Image & Thumbnail Planner",
      en: "AI Product Image & Thumbnail Planner",
    },
    shortTitle: { bm: "13. Imej & Thumbnail", en: "13. Image & Thumbnail" },
    problemSolved: {
      bm: "Masalah #13: Gambar produk kurang menarik & thumbnail video tak dapat klik (CTR rendah)",
      en: "Problem #13: Unattractive product photos & low-CTR video thumbnails",
    },
    description: {
      bm: "Cadangkan 5 susun atur gambar produk (galeri Shopee/TikTok), teks overlay yang menonjol dan 3 konsep thumbnail video untuk diuji A/B.",
      en: "Plan 5 high-converting product gallery layouts, bold text overlays, and 3 A/B-testable video thumbnail concepts.",
    },
    upsellTeaser: {
      bm: "Tingkatkan kadar klik (CTR) gambar & thumbnail produk anda tanpa upah designer — Pelan Starter (RM39)!",
      en: "Boost click-through rate on your product photos & thumbnails without hiring a designer — Starter (RM39)!",
    },
    blurredPreview: {
      bm: "📸 PELAN 5 GAMBAR GALERI:\nSlide 1 (Hero): Latar cerah + lencana 'READY STOCK MY' + teks besar...\n🎬 3 KONSEP THUMBNAIL VIDEO: Split-screen 'Sebelum vs Selepas'...",
      en: "📸 5-SLIDE GALLERY PLAN:\nSlide 1 (Hero): Clean contrast + 'READY STOCK MY' badge + bold hook...\n🎬 3 THUMBNAIL CONCEPTS: Split-screen 'Before vs After'...",
    },
    sampleInput: {
      productName: "Kipas Leher Portable Tanpa Bilah (Bladeless Neck Fan)",
      sellingPrice: "RM28.90",
      mainSellingPoint: "Sejuk 360 darjah, tak sangkut rambut/tudung, bunyi senyap, tahan 6 jam",
    },
    fields: [
      {
        key: "productName",
        label: { bm: "Nama Produk", en: "Product Name" },
        placeholder: { bm: "Cth: Kipas Leher Tanpa Bilah", en: "e.g., Bladeless Portable Neck Fan" },
        type: "text",
      },
      {
        key: "sellingPrice",
        label: { bm: "Harga / Tawaran", en: "Price / Promo Offer" },
        placeholder: { bm: "Cth: RM28.90 + Free Shipping", en: "e.g., RM28.90 + Free Shipping" },
        type: "text",
      },
      {
        key: "mainSellingPoint",
        label: { bm: "Kelebihan Visual Utama", en: "Main Visual Selling Point" },
        placeholder: { bm: "Apa yang paling menyerlah bila dilihat dalam gambar?", en: "What stands out most visually?" },
        type: "textarea",
      },
    ],
  },
  {
    id: 14,
    slug: "stock-restock-alert",
    minPlan: "pro",
    creditCost: 3,
    category: "product",
    iconName: "PackageCheck",
    title: {
      bm: "AI Stock & Restock Alert",
      en: "AI Stock & Restock Alert",
    },
    shortTitle: { bm: "14. Stok & Restock", en: "14. Stock & Restock" },
    problemSolved: {
      bm: "Masalah #14: Stok habis tanpa disedari (hilang jualan) atau terlebih stok mengikat modal",
      en: "Problem #14: Unexpected stockouts losing momentum, or overstocking tying up cash flow",
    },
    description: {
      bm: "Kira kadar jualan harian, berapa hari baki stok mampu bertahan, tarikh wajib tempah semula (reorder point) & kuantiti restock optimum.",
      en: "Calculate daily sales velocity, days of stock remaining, exact reorder date, and optimal restock quantity.",
    },
    upsellTeaser: {
      bm: "Jangan biar produk viral terhenti sebab kehabisan stok! Kawal baki hari stok & kuantiti restock di Pelan Pro (RM99).",
      en: "Never kill a viral product with stockouts! Track stock runway & restock alerts in Pro (RM99).",
    },
    blurredPreview: {
      bm: "📦 AMARAN STOK: KRITIKAL (TINGGAL 9 HARI!)\n• Jualan Purata: 18 unit/hari | Lead Time Supplier: 10 hari\n• CADANGAN RESTOCK SEGERA: Tempah 450 unit hari ini...",
      en: "📦 STOCK STATUS: CRITICAL (9 DAYS LEFT!)\n• Avg Velocity: 18 units/day | Supplier Lead Time: 10 days\n• REORDER NOW: Order 450 units today...",
    },
    sampleInput: {
      productName: "Tudung Bawal Cotton Voile — Warna Hitam & Nude",
      currentStock: "160",
      dailySales: "18",
      leadTimeDays: "10",
      unitCostRM: "9.50",
    },
    fields: [
      {
        key: "productName",
        label: { bm: "Nama Produk / SKU", en: "Product / SKU Name" },
        placeholder: { bm: "Cth: Tudung Bawal Hitam", en: "e.g., Cotton Scarf Black SKU" },
        type: "text",
      },
      {
        key: "currentStock",
        label: { bm: "Baki Stok Semasa (Unit)", en: "Current Stock (Units)" },
        placeholder: { bm: "160", en: "160" },
        type: "number",
      },
      {
        key: "dailySales",
        label: { bm: "Purata Jualan Sehari (Unit)", en: "Average Daily Sales (Units)" },
        placeholder: { bm: "18", en: "18" },
        type: "number",
      },
      {
        key: "leadTimeDays",
        label: { bm: "Tempoh Sampai Dari Supplier (Hari)", en: "Supplier Lead Time (Days)" },
        placeholder: { bm: "10", en: "10" },
        type: "number",
      },
      {
        key: "unitCostRM",
        label: { bm: "Kos Seunit (RM)", en: "Unit Cost (RM)" },
        placeholder: { bm: "9.50", en: "9.50" },
        type: "number",
      },
    ],
  },
  {
    id: 15,
    slug: "repeat-buyer-booster",
    minPlan: "pro",
    creditCost: 3,
    category: "customer",
    iconName: "HeartHandshake",
    title: {
      bm: "AI Repeat Buyer Booster",
      en: "AI Repeat Buyer Booster",
    },
    shortTitle: { bm: "15. Repeat Buyer", en: "15. Repeat Buyers" },
    problemSolved: {
      bm: "Masalah #15: Pelanggan beli sekali terus hilang, tiada ulasan 5 bintang & tiada pembelian kedua",
      en: "Problem #15: One-time buyers disappear with zero reviews and zero repeat orders",
    },
    description: {
      bm: "Jana rangkaian 3 mesej susulan selepas pembelian (Hari 1 Terima Barang, Hari 5 Minta Ulasan Sopan, Hari 21 Tawaran Repeat Order) untuk WhatsApp & Chat Shopee/TikTok.",
      en: "Generate a 3-step post-purchase message flow (Day 1 Delivery Check, Day 5 Polite Review Request, Day 21 Repeat Offer) for WhatsApp & Shopee/TikTok Chat.",
    },
    upsellTeaser: {
      bm: "Kos tarik pembeli baru makin mahal! Tukar pembeli lama jadi pelanggan tetap & dapatkan review 5 bintang di Pelan Pro (RM99).",
      en: "New customer acquisition is expensive! Turn buyers into repeat customers & 5-star reviews in Pro (RM99).",
    },
    blurredPreview: {
      bm: "💌 HARI 1 (TERIMA BARANG): 'Hai sis! Barang dah selamat sampai ya...'\n⭐ HARI 5 (MINTA ULASAN): 'Kalau puas hati, sudi tinggalkan rating...'\n🎁 HARI 21 (REPEAT ORDER): 'Khas untuk pelanggan setia, baucar RM5...'",
      en: "💌 DAY 1 (DELIVERY): 'Hi! Saw your parcel arrived safely...'\n⭐ DAY 5 (REVIEW): 'If you love it, a quick review means the world...'\n🎁 DAY 21 (REPEAT): 'Exclusive RM5 loyalty voucher just for you...'",
    },
    sampleInput: {
      productName: "Kopi Pracampuran Tanpa Gula (1 Kotak 15 Sachet)",
      repeatCycleDays: "21 hari",
      loyaltyOffer: "Diskaun RM5 atau Percuma 3 sachet tambahan untuk pembelian kedua",
    },
    fields: [
      {
        key: "productName",
        label: { bm: "Nama Produk Dibeli", en: "Purchased Product Name" },
        placeholder: { bm: "Cth: Kopi Tanpa Gula 15 Sachet", en: "e.g., Sugar-Free Coffee 15 Sachets" },
        type: "text",
      },
      {
        key: "repeatCycleDays",
        label: { bm: "Tempoh Habis Guna (Hari)", en: "Typical Reorder Cycle (Days)" },
        placeholder: { bm: "Cth: 21 hari / 30 hari", en: "e.g., 21 days / 30 days" },
        type: "text",
      },
      {
        key: "loyaltyOffer",
        label: { bm: "Tawaran Khas Pembelian Semula", en: "Repeat Purchase Offer" },
        placeholder: { bm: "Cth: Baucar RM5 / Free Gift", en: "e.g., RM5 Voucher / Free Gift" },
        type: "textarea",
      },
    ],
  },
  {
    id: 16,
    slug: "claim-safety-checker",
    minPlan: "starter",
    creditCost: 2,
    category: "content",
    iconName: "Scale",
    title: {
      bm: "AI Claim Safety Checker (Platform & KPDN)",
      en: "AI Claim Safety Checker (Platform & KPDN)",
    },
    shortTitle: { bm: "16. Semak Tuntutan KPDN", en: "16. Claim Safety Check" },
    problemSolved: {
      bm: "Masalah #16: Ayat tuntutan melampau ('Halal', '100% asli', 'tahan selamanya') buat listing disekat & berisiko KPDN",
      en: "Problem #16: Unverified claims ('Halal', '100% original', 'cures') cause listing takedowns & regulatory issues",
    },
    description: {
      bm: "Semak tuntutan khusus dalam listing & iklan (sijil Halal JAKIM, KKM/NOT, jaminan waranti & tuntutan asli), tandakan risiko pengawal/platform dan tulis semula versi selamat.",
      en: "Audit specific listing claims (Halal certification, KKM/NOT, warranty & authenticity claims), flag compliance risks, and rewrite safely.",
    },
    upsellTeaser: {
      bm: "Pastikan listing & iklan anda patuh garis panduan KPDN, KKM & platform sebelum kena sekat — Pelan Starter (RM39)!",
      en: "Keep your listings compliant with local regulations & platform rules before takedowns — Starter (RM39)!",
    },
    blurredPreview: {
      bm: "⚖️ AUDIT TUNTUTAN PRODUK:\n🔴 'Halal JAKIM' tanpa nombor rujukan sah → Risiko KPDN!\n✅ CADANGAN SELAMAT: 'Bahan mesra muslim / Sijil Halal No. MS...'",
      en: "⚖️ PRODUCT CLAIM AUDIT:\n🔴 Unverified 'Halal' / '100% Cure' claim → High regulatory risk!\n✅ SAFE REWRITE: 'Muslim-friendly ingredients / Certified Ref...'",
    },
    sampleInput: {
      productName: "Madu Kelulut Asli Kampung 500g",
      certifications: "Tiada sijil Halal JAKIM rasmi lagi, tiada ujian makmal bertulis",
      claimText: "100% Madu Asli Halal! Dijamin menyembuhkan batuk kronik, kencing manis dan memberi tenaga serta-merta. Tahan selamanya tak pernah rosak!",
    },
    fields: [
      {
        key: "productName",
        label: { bm: "Nama Produk", en: "Product Name" },
        placeholder: { bm: "Cth: Madu Kelulut 500g", en: "e.g., Raw Stingless Bee Honey 500g" },
        type: "text",
      },
      {
        key: "certifications",
        label: { bm: "Sijil / Bukti Yang Anda Ada", en: "Certifications / Proof You Actually Have" },
        placeholder: { bm: "Cth: Ada KKM NOT / Tiada sijil Halal JAKIM lagi...", en: "e.g., KKM NOT registered / No Halal cert yet..." },
        type: "text",
      },
      {
        key: "claimText",
        label: { bm: "Tampal Ayat Tuntutan Listing / Iklan", en: "Paste Listing / Ad Claims to Audit" },
        placeholder: { bm: "Tampal ayat jualan yang mengandungi tuntutan produk...", en: "Paste sales copy containing product claims..." },
        type: "textarea",
      },
    ],
  },
  {
    id: 17,
    slug: "creator-outreach-writer",
    minPlan: "brand",
    creditCost: 3,
    category: "agency",
    iconName: "Send",
    title: {
      bm: "AI Creator Outreach Writer (DM & Emel)",
      en: "AI Creator Outreach Writer (DM & Email)",
    },
    shortTitle: { bm: "17. Outreach Creator", en: "17. Creator Outreach" },
    problemSolved: {
      bm: "Masalah #17: Susah ajak creator berkualiti & mesej pertama selalu kena 'seen' tanpa balas",
      en: "Problem #17: Hard to recruit quality creators & cold outreach messages get ignored",
    },
    description: {
      bm: "Tulis 3 variasi DM TikTok/WhatsApp & 1 emel kolaborasi yang diperibadikan ikut niche creator dengan tawaran komisen + sampel yang sukar ditolak.",
      en: "Write 3 personalized TikTok/WhatsApp DM variations & 1 collab email tailored to the creator's niche with a clear irresistible offer.",
    },
    upsellTeaser: {
      bm: "Tarik lebih ramai creator berkualiti balas DM anda! Eksklusif untuk pasukan di Pelan Brand / Agency (RM249).",
      en: "Get more top creators replying to your collab DMs! Exclusive to teams on Brand / Agency (RM249).",
    },
    blurredPreview: {
      bm: "📩 DM PENDEK (KADAR BALAS TINGGI):\n'Hai @nama! Suka gila tengok video deko dapur awak semalam — gaya santai tu memang ngam...'\n📧 EMEL KOLABORASI RASMI + TAWARAN KOMISEN 20%...",
      en: "📩 HIGH-REPLY SHORT DM:\n'Hey @handle! Loved your kitchen organization clip yesterday—your style fits our product...'\n📧 FORMAL COLLAB EMAIL + 20% COMMISSION OFFER...",
    },
    sampleInput: {
      creatorProfile: "@dapur_aisyah — 25k followers, fokus konten masak ringkas & deko dapur rumah sewa",
      productName: "Set Pisau Dapur Anti-Karat 6-dalam-1",
      collabOffer: "Sampel percuma bernilai RM59 + Komisen Affiliate 20% + Bonus RM200 jika capai 50 jualan",
    },
    fields: [
      {
        key: "creatorProfile",
        label: { bm: "Profil / Gaya Konten Creator", en: "Creator Profile / Content Style" },
        placeholder: { bm: "Cth: @dapur_aisyah, 25k followers, konten masak ringkas", en: "e.g., @kitchen_amy, 25k followers, quick recipes" },
        type: "text",
      },
      {
        key: "productName",
        label: { bm: "Produk Untuk Kolaborasi", en: "Product for Collaboration" },
        placeholder: { bm: "Cth: Set Pisau Dapur 6-dalam-1", en: "e.g., 6-in-1 Stainless Knife Set" },
        type: "text",
      },
      {
        key: "collabOffer",
        label: { bm: "Tawaran Komisen / Sampel / Bonus", en: "Commission / Sample / Bonus Offer" },
        placeholder: { bm: "Nyatakan % komisen, sampel percuma & insentif...", en: "State commission %, free sample & bonus..." },
        type: "textarea",
      },
    ],
  },
  {
    id: 18,
    slug: "competitor-price-scanner",
    minPlan: "brand",
    creditCost: 4,
    category: "agency",
    iconName: "TrendingUp",
    title: {
      bm: "AI Competitor Price Scanner",
      en: "AI Competitor Price Scanner",
    },
    shortTitle: { bm: "18. Imbas Harga Pesaing", en: "18. Competitor Pricing" },
    problemSolved: {
      bm: "Masalah #18: Tak tahu kedudukan harga pesaing di Shopee/TikTok — letak terlalu mahal tak laku, terlalu murah margin bocor",
      en: "Problem #18: Pricing blind against Shopee/TikTok competitors — too high loses sales, too low kills margin",
    },
    description: {
      bm: "Bandingkan harga, baucar & pakej pesaing utama anda, kemudian cadangkan strategi harga pintar (Bundle, Value-Add, Anchor Price) tanpa terjebak perang harga.",
      en: "Compare your price, vouchers & bundles against top competitors and get smart pricing strategies without entering a race-to-the-bottom price war.",
    },
    upsellTeaser: {
      bm: "Menang jualan tanpa buang harga! Banding strategi harga pesaing di Pelan Brand / Agency (RM249).",
      en: "Win sales without slashing prices! Analyze competitor pricing strategies in Brand / Agency (RM249).",
    },
    blurredPreview: {
      bm: "📊 PETA HARGA PESAING:\n• Pesaing A: RM29.90 (Tiada Free Gift) | Pesaing B: RM35.00\n• STRATEGI MENANG ANDA: Kekalkan RM34.90 + Tambah Free Gift kos RM1.50 (Nilai nampak RM15)...",
      en: "📊 COMPETITOR PRICE MAP:\n• Competitor A: RM29.90 (No Freebie) | Competitor B: RM35.00\n• WINNING STRATEGY: Hold RM34.90 + Add RM1.50 perceived-value gift...",
    },
    sampleInput: {
      productName: "Vacuum Cordless Kereta 12000Pa",
      yourPriceAndCost: "Harga saya RM49.90 (Kos modal RM19.00)",
      competitorPrices: "Pesaing A jual RM38.90 (tiada waranti), Pesaing B jual RM45.00 (rating 4.7), Pesaing C Mall jual RM69.00 (waranti 1 tahun)",
    },
    fields: [
      {
        key: "productName",
        label: { bm: "Nama Produk", en: "Product Name" },
        placeholder: { bm: "Cth: Vacuum Cordless Kereta 12000Pa", en: "e.g., 12000Pa Cordless Car Vacuum" },
        type: "text",
      },
      {
        key: "yourPriceAndCost",
        label: { bm: "Harga Jualan & Kos Modal Anda", en: "Your Selling Price & Unit Cost" },
        placeholder: { bm: "Cth: Jual RM49.90, Kos RM19.00", en: "e.g., Selling RM49.90, Cost RM19.00" },
        type: "text",
      },
      {
        key: "competitorPrices",
        label: { bm: "Senarai Harga & Promo Pesaing (Shopee/TikTok)", en: "Competitor Prices & Offers (Shopee/TikTok)" },
        placeholder: { bm: "Nyatakan 2-3 harga pesaing, baucar, rating atau free gift mereka...", en: "List 2-3 competitor prices, vouchers, ratings or freebies..." },
        type: "textarea",
      },
    ],
  },
];

export function getModuleById(id: number): AiModuleConfig {
  return AI_MODULES.find((m) => m.id === id) ?? AI_MODULES[0];
}
