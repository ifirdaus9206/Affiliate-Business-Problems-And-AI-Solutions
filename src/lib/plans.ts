export type PlanId = "trial" | "starter" | "pro" | "brand";
export type UiLang = "bm" | "en";
export type AiTone = "bm_santai" | "manglish" | "en_global";

export interface PlanConfig {
  id: PlanId;
  name: Record<UiLang, string>;
  badge?: Record<UiLang, string>;
  tagline: Record<UiLang, string>;
  priceMonthly: number; // RM
  priceAnnualMonthly: number; // RM/month billed annually (20% off)
  credits: number;
  teamSeats: number;
  canExportReports: boolean;
  canSwitchProfiles: boolean;
  unlockedModules: number[]; // Module IDs 1..18
  estimatedApiCostRM: number;
  fpxFeeRM: number;
  highlight?: boolean;
  roiNote: Record<UiLang, string>;
  features: Record<UiLang, string[]>;
}

export const PLANS: Record<PlanId, PlanConfig> = {
  trial: {
    id: "trial",
    name: { bm: "Trial 7 Hari", en: "7-Day Trial" },
    badge: { bm: "PERCUMA 7 HARI", en: "7 DAYS FREE" },
    tagline: {
      bm: "Cuba kuasa AI Mode Fz tanpa risiko",
      en: "Try Fz AI Mode risk-free",
    },
    priceMonthly: 0,
    priceAnnualMonthly: 0,
    credits: 10,
    teamSeats: 1,
    canExportReports: false,
    canSwitchProfiles: false,
    unlockedModules: [3],
    estimatedApiCostRM: 0.05,
    fpxFeeRM: 0,
    roiNote: {
      bm: "Akses 1 modul teras + pratonton 17 modul lain",
      en: "Access 1 core module + preview 17 other modules",
    },
    features: {
      bm: [
        "10 token janaan AI Mode",
        "Akses Modul #3: Viral Hook & Scriptwriter",
        "Pratonton semua 17 modul lanjutan",
        "Sokongan bahasa BM Santai, Manglish & EN",
      ],
      en: [
        "10 AI Mode generation tokens",
        "Access Module #3: Viral Hook & Scriptwriter",
        "Preview all 17 advanced modules",
        "Supports BM Santai, Manglish & EN output",
      ],
    },
  },
  starter: {
    id: "starter",
    name: { bm: "Starter", en: "Starter" },
    tagline: {
      bm: "Pelan 'cuba dulu' untuk penjual kecil & affiliate baru",
      en: "Starter tier for small sellers & new affiliates",
    },
    priceMonthly: 39,
    priceAnnualMonthly: 31,
    credits: 100,
    teamSeats: 1,
    canExportReports: false,
    canSwitchProfiles: false,
    unlockedModules: [2, 3, 4, 5, 13, 16],
    estimatedApiCostRM: 0.5,
    fpxFeeRM: 1.5,
    roiNote: {
      bm: "Elak risiko akaun kena violation & jimat berjam-jam fikir skrip konten setiap minggu.",
      en: "Avoid costly account violations & save hours writing content scripts every week.",
    },
    features: {
      bm: [
        "100 token AI / bulan (1 akaun kedai)",
        "Buka 6 Modul Konten & Keselamatan (#2, #3, #4, #5, #13, #16)",
        "Viral Hook, 30 Angle, Anti-Ban, Thumbnail & Semakan KPDN",
        "Muat naik foto produk (AI Vision) • Bayaran FPX / DuitNow",
      ],
      en: [
        "100 AI tokens / month (1 store profile)",
        "Unlock 6 Content & Safety Modules (#2, #3, #4, #5, #13, #16)",
        "Viral Hook, 30 Angles, Anti-Ban, Thumbnails & Claim Safety",
        "Product photo upload (AI Vision) • FPX / DuitNow billing",
      ],
    },
  },
  pro: {
    id: "pro",
    name: { bm: "Pro", en: "Pro" },
    badge: { bm: "🔥 PELAN UTAMA • PALING BERBALOI", en: "🔥 MAIN PLAN • BEST VALUE" },
    tagline: {
      bm: "Untuk peniaga yang sudah ada jualan & mahu hasil lebih konsisten",
      en: "For active sellers who want consistent, profitable growth",
    },
    priceMonthly: 99,
    priceAnnualMonthly: 79,
    credits: 400,
    teamSeats: 1,
    canExportReports: false,
    canSwitchProfiles: false,
    unlockedModules: [1, 2, 3, 4, 5, 6, 8, 9, 11, 12, 13, 14, 15, 16],
    estimatedApiCostRM: 2.0,
    fpxFeeRM: 1.5,
    highlight: true,
    roiNote: {
      bm: "Jimat ratusan RM dengan elak produk tepu, kawal margin bersih & susun e-Invoice LHDN/SST + SEO Shopee/TikTok.",
      en: "Save hundreds avoiding saturated products, tracking true margins, e-Invoice/SST & Shopee/TikTok SEO.",
    },
    features: {
      bm: [
        "400 token AI / bulan (4x ganda Starter)",
        "Buka 14 Modul AI (Semua Starter + 8 Modul Skala Jualan)",
        "Termasuk #11 e-Invoice & SST LHDN + #12 Listing SEO Shopee/TikTok",
        "Termasuk #14 Amaran Stok/Restock + #15 Repeat Buyer Booster",
        "Termasuk Winning Product (#1), Untung Bersih (#6), Live (#8) & Audit Ads (#9)",
      ],
      en: [
        "400 AI tokens / month (4x Starter)",
        "Unlock 14 AI Modules (All Starter + 8 Scaling Modules)",
        "Includes #11 e-Invoice & SST Helper + #12 Listing SEO Optimizer",
        "Includes #14 Stock & Restock Alert + #15 Repeat Buyer Booster",
        "Includes Winning Product (#1), Net-Profit (#6), Live (#8) & Ad Audit (#9)",
      ],
    },
  },
  brand: {
    id: "brand",
    name: { bm: "Brand / Agency", en: "Brand / Agency" },
    badge: { bm: "👑 PASUKAN & AGENSI • 18/18 MODUL", en: "👑 TEAMS & AGENCIES • 18/18 MODULES" },
    tagline: {
      bm: "Untuk pasukan & agensi yang urus banyak produk atau creator",
      en: "For teams & agencies managing multiple brands or creators",
    },
    priceMonthly: 249,
    priceAnnualMonthly: 199,
    credits: 1200,
    teamSeats: 5,
    canExportReports: true,
    canSwitchProfiles: true,
    unlockedModules: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
    estimatedApiCostRM: 6.0,
    fpxFeeRM: 1.5,
    roiNote: {
      bm: "Urus pelbagai profil kedai/klien, eksport laporan segera, tapis scam sampel & pantau harga pesaing.",
      en: "Manage multiple store/client profiles, export reports, vet sample creators & track competitor prices.",
    },
    features: {
      bm: [
        "1,200 token AI / bulan • Hingga 5 ahli pasukan",
        "Buka KESEMUA 18 Modul AI Mode tanpa sekatan",
        "Ciri Agensi: Tukar Multi-Profil Kedai/Klien & Eksport Laporan (.txt/.md)",
        "Eksklusif: #7 Vetting Creator, #17 Outreach Creator & #18 Imbas Harga Pesaing",
        "Eksklusif: #10 Smart Reply & Review-to-Content untuk tutup jualan komen",
      ],
      en: [
        "1,200 AI tokens / month • Up to 5 team seats",
        "Unlock ALL 18 AI Mode Modules unrestricted",
        "Agency Tools: Multi-Store Profile Switcher & 1-Click Report Export (.txt/.md)",
        "Exclusive: #7 Creator Vetting, #17 Creator Outreach & #18 Competitor Price Scanner",
        "Exclusive: #10 Smart Reply & Review-to-Content closing engine",
      ],
    },
  },
};

export const PLAN_ORDER: PlanId[] = ["trial", "starter", "pro", "brand"];

export interface TopUpPack {
  id: "topup_50" | "topup_150" | "topup_500";
  tokens: number;
  priceRM: number;
  badge?: Record<UiLang, string>;
  label: Record<UiLang, string>;
  desc: Record<UiLang, string>;
}

export const TOPUP_PACKS: TopUpPack[] = [
  {
    id: "topup_50",
    tokens: 50,
    priceRM: 9,
    label: { bm: "+50 Token Segera", en: "+50 Instant Tokens" },
    desc: { bm: "~15–25 janaan tambahan", en: "~15–25 extra runs" },
  },
  {
    id: "topup_150",
    tokens: 150,
    priceRM: 19,
    badge: { bm: "PALING JIMAT", en: "BEST VALUE" },
    label: { bm: "+150 Token Segera", en: "+150 Instant Tokens" },
    desc: { bm: "~45–75 janaan tambahan (13 sen/token)", en: "~45–75 extra runs" },
  },
  {
    id: "topup_500",
    tokens: 500,
    priceRM: 49,
    label: { bm: "+500 Token Kempen", en: "+500 Campaign Tokens" },
    desc: { bm: "Untuk kempen besar & pasukan", en: "For big campaigns & teams" },
  },
];

export function getTopUpPackById(id: string): TopUpPack | undefined {
  return TOPUP_PACKS.find((p) => p.id === id);
}

export function isModuleUnlocked(planId: PlanId, moduleId: number): boolean {
  return PLANS[planId].unlockedModules.includes(moduleId);
}

export function getRequiredPlanForModule(moduleId: number): PlanId {
  for (const id of PLAN_ORDER) {
    if (PLANS[id].unlockedModules.includes(moduleId)) {
      return id;
    }
  }
  return "brand";
}
