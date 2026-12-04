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
  unlockedModules: number[]; // Module IDs 1..10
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
    unlockedModules: [3],
    estimatedApiCostRM: 0.05,
    fpxFeeRM: 0,
    roiNote: {
      bm: "Akses 1 modul teras + pratonton 9 modul lain",
      en: "Access 1 core module + preview 9 other modules",
    },
    features: {
      bm: [
        "10 kredit janaan AI Mode",
        "Akses Modul #3: Viral Hook & Scriptwriter",
        "Pratonton semua 9 modul lanjutan",
        "Sokongan bahasa BM Santai, Manglish & EN",
      ],
      en: [
        "10 AI Mode generation credits",
        "Access Module #3: Viral Hook & Scriptwriter",
        "Preview all 9 advanced modules",
        "Supports BM Santai, Manglish & EN output",
      ],
    },
  },
  starter: {
    id: "starter",
    name: { bm: "Starter", en: "Starter" },
    tagline: {
      bm: "Untuk affiliate baru & part-time",
      en: "For new & part-time affiliates",
    },
    priceMonthly: 39,
    priceAnnualMonthly: 31,
    credits: 100,
    teamSeats: 1,
    unlockedModules: [2, 3, 4, 5],
    estimatedApiCostRM: 0.5,
    fpxFeeRM: 1.5,
    roiNote: {
      bm: "Cuma ~1 jualan komisen untuk pulang modal!",
      en: "Just ~1 affiliate commission sale to break even!",
    },
    features: {
      bm: [
        "100 kredit janaan AI / bulan",
        "Buka 4 Modul Teras Konten (Modul #2, #3, #4, #5)",
        "AI Viral Hook, 30 Angle, Anti-Ban & Repurposer",
        "1 akaun pengguna • Sokongan FPX / DuitNow",
      ],
      en: [
        "100 AI generation credits / month",
        "Unlock 4 Core Content Modules (#2, #3, #4, #5)",
        "Viral Hook, 30 Angles, Anti-Ban & Repurposer",
        "1 user seat • FPX / DuitNow billing",
      ],
    },
  },
  pro: {
    id: "pro",
    name: { bm: "Pro", en: "Pro" },
    badge: { bm: "🔥 PALING POPULAR • 78% PILIH", en: "🔥 MOST POPULAR • 78% CHOOSE" },
    tagline: {
      bm: "Pilihan utama affiliate aktif & peniaga SME",
      en: "Best for active affiliates & SME sellers",
    },
    priceMonthly: 99,
    priceAnnualMonthly: 79,
    credits: 400,
    teamSeats: 1,
    unlockedModules: [1, 2, 3, 4, 5, 6, 8, 9],
    estimatedApiCostRM: 2.0,
    fpxFeeRM: 1.5,
    highlight: true,
    roiNote: {
      bm: "Cuma perlu 2–3 jualan beg kuning tambahan sebulan untuk tutup kos Pro RM99!",
      en: "Just 2–3 extra yellow-basket sales/month covers your RM99 Pro plan!",
    },
    features: {
      bm: [
        "400 kredit janaan AI / bulan (4x ganda Starter)",
        "Buka 8 Modul AI Mode (Semua Starter + #1, #6, #8, #9)",
        "Winning Product Radar & Net-Profit Simulator",
        "AI Live Co-Pilot Teleprompter & Video Ad Audit",
        "Keutamaan kelajuan AI & simpanan sejarah",
      ],
      en: [
        "400 AI generation credits / month (4x Starter)",
        "Unlock 8 AI Modules (All Starter + #1, #6, #8, #9)",
        "Winning Product Radar & Net-Profit Simulator",
        "AI Live Co-Pilot Teleprompter & Video Ad Audit",
        "Priority AI speed & generation history",
      ],
    },
  },
  brand: {
    id: "brand",
    name: { bm: "Brand / Agency", en: "Brand / Agency" },
    badge: { bm: "👑 KUASA PENUH 10 MODUL", en: "👑 FULL 10-MODULE POWER" },
    tagline: {
      bm: "Untuk pemilik jenama, HQ & pasukan jualan",
      en: "For brand owners, HQ & sales teams",
    },
    priceMonthly: 249,
    priceAnnualMonthly: 199,
    credits: 1200,
    teamSeats: 5,
    unlockedModules: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    estimatedApiCostRM: 6.0,
    fpxFeeRM: 1.5,
    roiNote: {
      bm: "Jimat ribuan RM elak scam sampel percuma & tingkatkan closing komen!",
      en: "Save thousands avoiding sample ghosting & boost comment closing!",
    },
    features: {
      bm: [
        "1,200 kredit janaan AI / bulan",
        "Buka KESEMUA 10 Modul AI Mode tanpa sekatan",
        "AI Creator Vetting & Sample Anti-Ghosting Tracker (#7)",
        "AI Smart Reply & Review-to-Content Engine (#10)",
        "Hingga 5 ahli pasukan • Sokongan VIP WhatsApp",
      ],
      en: [
        "1,200 AI generation credits / month",
        "Unlock ALL 10 AI Mode Modules unrestricted",
        "AI Creator Vetting & Sample Anti-Ghosting Tracker (#7)",
        "AI Smart Reply & Review-to-Content Engine (#10)",
        "Up to 5 team seats • VIP WhatsApp support",
      ],
    },
  },
};

export const PLAN_ORDER: PlanId[] = ["trial", "starter", "pro", "brand"];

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
