"use client";

import React, { useState, useMemo } from "react";
import {
  Crown,
  Lock,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Coins,
  Search,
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
}

export default function OverviewView({
  lang,
  currentPlan,
  creditsLeft,
  onSelectModule,
  onGoPricing,
  onGoFinance,
}: OverviewViewProps) {
  const txt = t(lang);
  const plan = PLANS[currentPlan];
  const totalModules = AI_MODULES.length;
  const unlockedCount = plan.unlockedModules.length;

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState<ModuleCategory | "all">("all");

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return AI_MODULES.filter((m) => {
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
  }, [searchQuery, selectedCat]);

  return (
    <div className="space-y-6">
      {/* Clean Hero Card (Top Navbar Logo Only) */}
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

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            onClick={() => onSelectModule(3)}
            className="inline-flex items-center gap-2 rounded-xl fz-gold-gradient px-5 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 hover:brightness-110 transition cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            {lang === "bm" ? "Mula Guna AI Mode" : "Launch AI Mode"}
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onGoPricing}
            className="inline-flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-sm font-semibold text-amber-200 hover:bg-amber-500/20 transition cursor-pointer"
          >
            <TrendingUp className="w-4 h-4" />
            {lang === "bm" ? `Buka Semua ${totalModules} Modul` : `Unlock All ${totalModules} Modules`}
          </button>

          <button
            onClick={onGoFinance}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/10 transition cursor-pointer"
          >
            <Coins className="w-4 h-4 text-emerald-400" />
            {txt.navFinance}
          </button>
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
                  ? `(${totalModules - unlockedCount} modul menanti)`
                  : `(${totalModules - unlockedCount} ready to unlock)`
                : lang === "bm"
                  ? "Kuasa penuh dibuka!"
                  : "Full power unlocked!"}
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
                ? `Kesemua ${totalModules} Modul Penyelesaian Masalah Affiliate & Peniaga`
                : `All ${totalModules} Affiliate & Seller Problem-Solving AI Modules`}
            </h2>
            <p className="text-xs text-slate-400">
              {lang === "bm"
                ? "Cari modul mengikut nama atau tapis mengikut kategori di bawah."
                : "Search modules by keyword or filter by category below."}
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

        {/* Filtered Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 pt-1">
          {filteredModules.map((mod) => {
            const unlocked = isModuleUnlocked(currentPlan, mod.id);
            const reqPlan = PLANS[mod.minPlan];
            return (
              <button
                key={mod.id}
                onClick={() => onSelectModule(mod.id)}
                className={`group text-left rounded-xl border p-4 transition-all cursor-pointer relative overflow-hidden ${
                  unlocked
                    ? "border-emerald-500/25 bg-[#10101a] hover:border-amber-400/50 hover:bg-[#141422]"
                    : "border-white/10 bg-[#0c0c14]/90 hover:border-pink-500/40"
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center rounded-md bg-white/5 px-2 py-0.5 text-[11px] font-bold text-amber-300">
                      #{mod.id}
                    </span>
                    <span className="inline-flex items-center rounded-md bg-pink-500/10 px-2 py-0.5 text-[10px] font-semibold text-pink-200">
                      {mod.creditCost} Token
                    </span>
                  </div>
                  {unlocked ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                      <CheckCircle2 className="w-3 h-3" />
                      {lang === "bm" ? "Aktif" : "Active"}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 border border-amber-400/30 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                      <Lock className="w-3 h-3" />
                      {reqPlan.name[lang]}
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition">
                  {mod.title[lang]}
                </h3>
                <p className="mt-1 text-xs text-slate-400 line-clamp-2">
                  {mod.problemSolved[lang]}
                </p>

                <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between text-xs">
                  <span className={unlocked ? "text-emerald-400 font-medium" : "text-pink-300 font-medium"}>
                    {unlocked
                      ? lang === "bm"
                        ? "Buka & Jana Sekarang"
                        : "Open & Generate Now"
                      : lang === "bm"
                        ? `Buka dengan ${reqPlan.name.bm} (RM${reqPlan.priceMonthly})`
                        : `Unlock with ${reqPlan.name.en} (RM${reqPlan.priceMonthly})`}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition" />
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
    </div>
  );
}
