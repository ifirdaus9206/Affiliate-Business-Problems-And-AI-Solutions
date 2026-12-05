"use client";

import React from "react";
import {
  Crown,
  Lock,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Coins,
} from "lucide-react";
import { AI_MODULES } from "@/lib/modules";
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
  const unlockedCount = plan.unlockedModules.length;

  return (
    <div className="space-y-6">
      {/* Hero Banner featuring User's Official Fz Brand Artwork */}
      <div className="relative overflow-hidden rounded-2xl border border-amber-500/25 bg-[#0c0c14] shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
              <Crown className="w-3.5 h-3.5" />
              <span>{txt.values}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
              <span className="fz-gold-text">{txt.tagline}</span>
            </h1>

            <p className="text-sm text-slate-300 leading-relaxed">
              {lang === "bm"
                ? "Kesemua 10 penyelesaian masalah utama affiliate barangan (TikTok Shop, Shopee, FB/Threads) dan peniaga produk fizikal — dipacu oleh AI Mode dalam satu papan pemuka pintar."
                : "All 10 core problem solvers for physical-product affiliates (TikTok Shop, Shopee, FB/Threads) and online sellers — powered by AI Mode in one unified dashboard."}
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
                {lang === "bm" ? "Buka Semua 10 Modul" : "Unlock All 10 Modules"}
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

          <div className="lg:col-span-5 flex items-center justify-center p-6 sm:p-8 bg-gradient-to-br from-amber-500/10 via-[#0c0c14] to-pink-500/10">
            <div className="relative flex flex-col items-center">
              <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-amber-500/30 via-pink-500/20 to-cyan-400/25 blur-xl" />
              <img
                src="/fz-logo.jpg"
                alt="Fz - Bersama Fz Menuju Masa Depan Lebih Baik"
                className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full object-cover border-2 border-amber-400/70 shadow-2xl shadow-amber-500/30"
              />
            </div>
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
            <span className="text-xl font-bold text-white">{unlockedCount} / 10</span>
            <span className="text-xs text-slate-400">
              {unlockedCount < 10
                ? lang === "bm"
                  ? `(${10 - unlockedCount} modul menanti untuk dibuka)`
                  : `(${10 - unlockedCount} modules ready to unlock)`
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

      {/* All 10 AI Mode Modules Matrix Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-white">
              {lang === "bm"
                ? "Kesemua 10 Modul Penyelesaian Masalah Affiliate & Jualan"
                : "All 10 Affiliate & Seller Problem-Solving AI Modules"}
            </h2>
            <p className="text-xs text-slate-400">
              {lang === "bm"
                ? "Klik mana-mana modul terbuka untuk mula menjana, atau klik modul berkunci (🔒) untuk lihat pratonton & naik taraf."
                : "Click any unlocked module to start generating, or click a locked module (🔒) to preview & upgrade."}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {AI_MODULES.map((mod) => {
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
                  <span className="inline-flex items-center rounded-md bg-white/5 px-2 py-0.5 text-[11px] font-bold text-amber-300">
                    #{mod.id}
                  </span>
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
      </div>
    </div>
  );
}
