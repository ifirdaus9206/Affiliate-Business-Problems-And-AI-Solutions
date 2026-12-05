"use client";

import React, { useState, useMemo } from "react";
import {
  Crown,
  Lock,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Search,
  Check,
} from "lucide-react";
import {
  AI_MODULES,
  MODULE_CATEGORIES,
  ModuleCategory,
} from "@/lib/modules";
import { PLANS, PlanId, UiLang, isModuleUnlocked } from "@/lib/plans";
import { t } from "@/lib/i18n";

interface OverviewViewProps {
  lang: UiLang;
  currentPlan: PlanId;
  creditsLeft: number;
  onSelectModule: (moduleId: number) => void;
  onGoPricing: () => void;
  onGoFinance: () => void;
  showFinanceLink?: boolean;
  onSelectCheckout: (planId: PlanId, billingCycle: "monthly" | "annual") => void;
}

export default function OverviewView({
  lang,
  currentPlan,
  creditsLeft,
  onSelectModule,
  onGoPricing,
  onGoFinance,
  showFinanceLink = false,
  onSelectCheckout,
}: OverviewViewProps) {
  const txt = t(lang);
  const plan = PLANS[currentPlan];
  const totalModules = AI_MODULES.length;
  const unlockedCount = plan.unlockedModules.length;
  const allUnlocked = unlockedCount === totalModules;

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState<ModuleCategory | "all">("all");

  // Always sort modules numerically (#1 -> #18) for easy scanning
  const sortedModules = useMemo(
    () => [...AI_MODULES].sort((a, b) => a.id - b.id),
    []
  );

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sortedModules.filter((m) => {
      const catOk = selectedCat === "all" || m.category === selectedCat;
      if (!catOk) return false;
      if (!q) return true;
      return (
        m.title.bm.toLowerCase().includes(q) ||
        m.title.en.toLowerCase().includes(q) ||
        m.problemSolved.bm.toLowerCase().includes(q) ||
        m.problemSolved.en.toLowerCase().includes(q) ||
        String(m.id) === q
      );
    });
  }, [sortedModules, searchQuery, selectedCat]);

  const paidPlans: PlanId[] = ["starter", "pro", "brand"];

  return (
    <div className="space-y-8">
      {/* Clean Hero Card — Single Clear Primary CTA + 1-Sentence Explanation */}
      <div className="relative overflow-hidden rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#13111f] via-[#0c0c14] to-[#0a0a12] shadow-2xl p-6 sm:p-8 space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
          <Crown className="w-3.5 h-3.5" />
          <span>{txt.values}</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight max-w-3xl">
          <span className="fz-gold-text">
            {lang === "bm"
              ? "Jual lebih banyak dengan kurang kerja. Satu papan AI untuk affiliate & peniaga online Malaysia."
              : "Sell more with less work. One AI workspace for Malaysian affiliates & online sellers."}
          </span>
        </h1>

        <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
          {lang === "bm"
            ? "18 modul AI Mode khusus untuk TikTok Shop, Shopee & e-dagang Malaysia — daripada skrip viral, SEO listing, semakan tuntutan KPDN, e-Invoice LHDN/SST, amaran stok hingga pengurusan creator & agensi."
            : "18 specialized AI Mode modules for TikTok Shop, Shopee & e-commerce — from viral scripts, listing SEO, claim compliance, LHDN e-Invoice/SST, stock alerts to creator & agency management."}
        </p>

        {/* Single Primary CTA + Clear Action Explanation */}
        <div className="pt-2 space-y-2.5">
          <button
            onClick={() => onSelectModule(3)}
            className="inline-flex items-center gap-2 rounded-xl fz-gold-gradient px-6 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-amber-500/25 hover:brightness-110 transition cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            {lang === "bm"
              ? "Mula Guna AI Mode (Buka Modul #3 Skrip Viral)"
              : "Start Using AI Mode (Open Module #3 Viral Script)"}
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-xs text-slate-400 max-w-xl pr-12 sm:pr-0">
            {lang === "bm"
              ? "Isi nama atau foto produk dan jana skrip jualan siap guna dalam beberapa saat."
              : "Enter your product name or photo and generate ready-to-use sales copy in seconds."}
          </p>

          {/* Subtle Secondary Links (Never Competing with Primary CTA) */}
          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
            <button
              onClick={onGoPricing}
              className="text-amber-300 hover:text-amber-200 underline underline-offset-4 cursor-pointer"
            >
              {lang === "bm" ? "Lihat Perbandingan Pelan & Harga →" : "Compare Plans & Pricing →"}
            </button>
            {showFinanceLink && (
              <button
                onClick={onGoFinance}
                className="text-slate-400 hover:text-emerald-300 underline underline-offset-4 cursor-pointer"
              >
                {lang === "bm" ? "Buka Simulator Modal & Untung (Pemilik) →" : "Open Capital & Profit Simulator (Owner) →"}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Live Account Stats Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-white/10 bg-[#10101a] p-4">
          <p className="text-xs text-slate-400">
            {lang === "bm" ? "Pelan Aktif Semasa" : "Current Active Plan"}
          </p>
          <div className="mt-1 flex items-center justify-between">
            <span className="text-xl font-bold fz-gold-text">{plan.name[lang]}</span>
            {currentPlan !== "brand" && (
              <button
                onClick={onGoPricing}
                className="text-xs font-semibold text-amber-400 hover:underline cursor-pointer"
              >
                {txt.upgradeNow} →
              </button>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#10101a] p-4">
          <p className="text-xs text-slate-400">
            {lang === "bm" ? "Modul AI Dibuka" : "Unlocked AI Modules"}
          </p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-xl font-bold text-white">
              {unlockedCount} / {totalModules}
            </span>
            <span className="text-xs text-slate-400">
              {unlockedCount < totalModules
                ? lang === "bm"
                  ? `(${totalModules - unlockedCount} modul berkunci)`
                  : `(${totalModules - unlockedCount} locked)`
                : lang === "bm"
                  ? "Semua modul dibuka"
                  : "All modules unlocked"}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#10101a] p-4">
          <p className="text-xs text-slate-400">{txt.creditsLabel}</p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-xl font-bold text-emerald-400">{creditsLeft}</span>
            <span className="text-xs text-slate-400">/ {plan.credits}</span>
          </div>
        </div>
      </div>

      {/* Search Bar & Category Filter Pills */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-white">
              {lang === "bm"
                ? `Senarai Modul AI Mode (#1 – #${totalModules})`
                : `AI Mode Modules Directory (#1 – #${totalModules})`}
            </h2>
            <p className="text-xs text-slate-400">
              {lang === "bm"
                ? "Disusun mengikut nombor. Cari atau tapis mengikut kategori di bawah."
                : "Sorted numerically. Search or filter by category below."}
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === "bm"
                  ? "Cari modul (cth: e-Invoice, SEO, stok)..."
                  : "Search module (e.g., SEO, stock, tax)..."
              }
              className="w-full rounded-xl border border-white/10 bg-[#10101a] pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {MODULE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCat(cat.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition cursor-pointer ${
                selectedCat === cat.id
                  ? "border-amber-400 bg-amber-500/20 text-amber-200"
                  : "border-white/10 bg-[#10101a] text-slate-400 hover:text-white hover:border-white/25"
              }`}
            >
              {cat.label[lang]}
            </button>
          ))}
        </div>

        {/* Numerically Sorted Modules Grid — Clear Locked vs Unlocked Visuals & Full Text Wrapping */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 pt-1">
          {filteredModules.map((mod) => {
            const unlocked = isModuleUnlocked(currentPlan, mod.id);
            const reqPlan = PLANS[mod.minPlan];
            return (
              <button
                key={mod.id}
                onClick={() => onSelectModule(mod.id)}
                className={`group text-left rounded-xl border p-4 sm:p-5 transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                  unlocked
                    ? "border-white/10 bg-[#10101a] hover:border-amber-400/50 hover:bg-[#141422]"
                    : "border-amber-500/20 bg-[#0b0b12]/80 opacity-85 hover:opacity-100 hover:border-amber-400/50"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="inline-flex items-center rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-bold text-amber-300">
                        #{mod.id}
                      </span>
                      {unlocked && (
                        <span className="inline-flex items-center rounded-md bg-pink-500/10 px-2 py-0.5 text-[10px] font-semibold text-pink-200">
                          {mod.creditCost} Token
                        </span>
                      )}
                    </div>

                    {unlocked ? (
                      !allUnlocked ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </span>
                      ) : (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500/70 shrink-0" />
                      )
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 border border-amber-400/40 px-2.5 py-0.5 text-[11px] font-bold text-amber-200">
                        <Lock className="w-3 h-3" />
                        {lang === "bm" ? "Terkunci" : "Locked"} • {reqPlan.name[lang]}
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition break-words">
                    {mod.title[lang]}
                  </h3>

                  {/* Full wrapping description — never clips at right edge */}
                  <p className="text-xs text-slate-400 leading-relaxed break-words whitespace-normal">
                    {mod.problemSolved[lang]}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-white/5 flex items-center justify-between text-xs gap-2">
                  {unlocked ? (
                    <span className="text-emerald-400 font-semibold">
                      {lang === "bm" ? "Buka & Jana" : "Open & Generate"}
                    </span>
                  ) : (
                    <span className="text-amber-300 font-semibold flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 shrink-0" />
                      {currentPlan === "trial" && reqPlan.id === "pro"
                        ? lang === "bm"
                          ? "Buka dengan Pro (Intro RM79, biasa RM99/bln)"
                          : "Unlock with Pro (Intro RM79, std RM99/mo)"
                        : lang === "bm"
                          ? `Buka dengan ${reqPlan.name.bm} (RM${reqPlan.priceMonthly}/bln)`
                          : `Unlock with ${reqPlan.name.en} (RM${reqPlan.priceMonthly}/mo)`}
                    </span>
                  )}
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0 group-hover:translate-x-0.5 transition" />
                </div>
              </button>
            );
          })}
        </div>

        {filteredModules.length === 0 && (
          <div className="rounded-xl border border-white/10 bg-[#10101a] p-8 text-center text-xs text-slate-400">
            {lang === "bm"
              ? "Tiada modul sepadan dengan carian anda. Cuba kata kunci lain seperti 'SEO', 'e-Invoice' atau 'stok'."
              : "No modules match your search. Try another keyword like 'SEO', 'e-Invoice', or 'stock'."}
          </div>
        )}
      </div>

      {/* Built-in Pricing Summary Section right on Main Page */}
      <div className="rounded-2xl border border-white/10 bg-[#0d0d16] p-5 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              {lang === "bm"
                ? "Pelan Langganan Fz AI (Pilih Ikut Tahap Bisnes Anda)"
                : "Fz AI Subscription Plans (Choose by Business Stage)"}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {lang === "bm"
                ? "Batalkan bila-bila masa. Tiada kontrak panjang. Pembayaran FPX & DuitNow tempatan."
                : "Cancel anytime. No long-term contracts. Local FPX & DuitNow billing."}
            </p>
          </div>
          <button
            onClick={onGoPricing}
            className="text-xs font-bold text-amber-300 hover:underline cursor-pointer shrink-0"
          >
            {lang === "bm" ? "Lihat Jadual Penuh 18 Modul & FAQ →" : "View Full 18-Module Table & FAQ →"}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {paidPlans.map((pid) => {
            const p = PLANS[pid];
            const isCurrent = currentPlan === pid;
            return (
              <div
                key={pid}
                className={`rounded-xl p-5 flex flex-col justify-between gap-4 ${
                  p.highlight
                    ? "border-2 border-amber-400 bg-[#161322]"
                    : "border border-white/10 bg-[#10101a]"
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-extrabold text-white">{p.name[lang]}</h3>
                    {p.highlight && (
                      <span className="rounded-full fz-gold-gradient px-2.5 py-0.5 text-[10px] font-extrabold text-slate-950">
                        {lang === "bm" ? "PELAN UTAMA" : "MAIN PLAN"}
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-black text-white">RM{p.priceMonthly}</span>
                    <span className="text-xs text-slate-400">{txt.perMonth}</span>
                  </div>
                  <p className="text-xs text-slate-400">{p.tagline[lang]}</p>
                  <ul className="space-y-1.5 pt-1">
                    {p.features[lang].slice(0, 3).map((f, i) => (
                      <li key={i} className="flex items-start gap-1.5 text-xs text-slate-200">
                        <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  disabled={isCurrent}
                  onClick={() => onSelectCheckout(pid, "monthly")}
                  className={`w-full rounded-xl py-2.5 text-xs font-extrabold transition cursor-pointer ${
                    isCurrent
                      ? "bg-white/10 text-slate-400 cursor-default"
                      : p.highlight
                        ? "fz-gold-gradient text-slate-950 hover:brightness-110"
                        : "border border-amber-400/40 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20"
                  }`}
                >
                  {isCurrent ? txt.currentPlanBtn : txt.choosePlanBtn}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
