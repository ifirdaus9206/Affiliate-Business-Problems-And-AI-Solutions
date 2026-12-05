import { PlanId, UiLang } from "./plans";

export interface ModuleField {
  key: string;
  label: Record<UiLang, string>;
  placeholder: Record<UiLang, string>;
  type: "text" | "textarea" | "number" | "select";
  options?: { value: string; label: Record<UiLang, string> }[];
  defaultValue?: string;
}

export interface AiModuleConfig {
  id: number;
  slug: string;
  minPlan: PlanId;
  creditCost: number;
  category: "content" | "profit" | "operations";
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
    category: "profit",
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
    category: "profit",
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
    category: "operations",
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
    category: "profit",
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
    category: "operations",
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
    category: "operations",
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
];

export function getModuleById(id: number): AiModuleConfig {
  return AI_MODULES.find((m) => m.id === id) ?? AI_MODULES[0];
}
