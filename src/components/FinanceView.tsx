"use client";

import React, { useState } from "react";
import { Coins, TrendingUp, Server, ShieldCheck, Sliders } from "lucide-react";
import { PLANS, UiLang } from "@/lib/plans";
import { t } from "@/lib/i18n";

interface FinanceViewProps {
  lang: UiLang;
}

export default function FinanceView({ lang }: FinanceViewProps) {
  const txt = t(lang);

  // Interactive subscriber sliders
  const [starterCount, setStarterCount] = useState(45);
  const [proCount, setProCount] = useState(45);
  const [brandCount, setBrandCount] = useState(10);
  const [marketingBudget, setMarketingBudget] = useState(1000);

  const totalUsers = starterCount + proCount + brandCount;

  // Revenue (MRR)
  const starterRev = starterCount * PLANS.starter.priceMonthly;
  const proRev = proCount * PLANS.pro.priceMonthly;
  const brandRev = brandCount * PLANS.brand.priceMonthly;
  const totalMRR = starterRev + proRev + brandRev;

  // Variable costs (Gemini API + ToyyibPay/Billplz FPX RM1.50)
  const totalApiCost =
    starterCount * PLANS.starter.estimatedApiCostRM +
    proCount * PLANS.pro.estimatedApiCostRM +
    brandCount * PLANS.brand.estimatedApiCostRM;

  const totalFpxCost = totalUsers * 1.5;

  // Fixed infra cost (Lean Bootstrap: RM0 Free Tier <= 50 users, RM200 Pro Tier > 50 users)
  const fixedServerCost = totalUsers > 50 ? 200 : 0;
  const totalMonthlyCost = fixedServerCost + totalApiCost + totalFpxCost + marketingBudget;
  const netProfitMonthly = totalMRR - totalMonthlyCost;
  const netProfitAnnual = netProfitMonthly * 12;
  const grossMarginPct =
    totalMRR > 0 ? ((totalMRR - totalApiCost - totalFpxCost) / totalMRR) * 100 : 0;

  // Break-even (using Pro net contribution RM95.50)
  const breakEvenProUsers = Math.ceil((fixedServerCost + marketingBudget) / 95.5);

  function applyPreset(s: number, p: number, b: number, mkt: number) {
    setStarterCount(s);
    setProCount(p);
    setBrandCount(b);
    setMarketingBudget(mkt);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-[#0e1918] via-[#10101a] to-[#0b0b12] p-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300 mb-2">
          <Coins className="w-3.5 h-3.5" />
          <span>Fz AI • Lean Bootstrap Financial Model</span>
        </div>
        <h1 className="text-2xl font-extrabold text-white">{txt.financeHeroTitle}</h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">{txt.financeHeroSub}</p>

        {/* Scenario Presets */}
        <div className="flex flex-wrap gap-2 mt-4">
          <button
            onClick={() => applyPreset(15, 12, 3, 300)}
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-amber-400/50 hover:text-amber-200 transition cursor-pointer"
          >
            {lang === "bm" ? "Senario 1: Permulaan (30 Pelanggan)" : "Scenario 1: Launch (30 Users)"}
          </button>
          <button
            onClick={() => applyPreset(45, 45, 10, 1000)}
            className="rounded-lg border border-amber-400/40 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-200 hover:bg-amber-500/25 transition cursor-pointer"
          >
            {lang === "bm" ? "Senario 2: Pertumbuhan (100 Pelanggan)" : "Scenario 2: Growth (100 Users)"}
          </button>
          <button
            onClick={() => applyPreset(120, 140, 40, 3000)}
            className="rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25 transition cursor-pointer"
          >
            {lang === "bm" ? "Senario 3: Skala (300 Pelanggan)" : "Scenario 3: Scale (300 Users)"}
          </button>
        </div>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-white/10 bg-[#10101a] p-4">
          <p className="text-xs text-slate-400">
            {lang === "bm" ? "Jualan Kasar Bulanan (MRR)" : "Monthly Gross Revenue (MRR)"}
          </p>
          <p className="text-2xl font-black text-white mt-1">
            RM{totalMRR.toLocaleString("en-MY")}
          </p>
          <p className="text-[11px] text-slate-400 mt-1">
            {totalUsers} {lang === "bm" ? "pelanggan berbayar aktif" : "active paid subscribers"}
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#10101a] p-4">
          <p className="text-xs text-slate-400">
            {lang === "bm" ? "Jumlah Kos Bulanan" : "Total Monthly Costs"}
          </p>
          <p className="text-2xl font-black text-amber-300 mt-1">
            RM{totalMonthlyCost.toFixed(0)}
          </p>
          <p className="text-[11px] text-slate-400 mt-1">
            API RM{totalApiCost.toFixed(0)} • FPX RM{totalFpxCost.toFixed(0)} • Server RM{fixedServerCost}
          </p>
        </div>

        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
          <p className="text-xs text-emerald-200 font-semibold">
            {lang === "bm" ? "Untung Bersih / Bulan" : "Net Profit / Month"}
          </p>
          <p className="text-2xl font-black text-emerald-400 mt-1">
            RM{netProfitMonthly.toLocaleString("en-MY", { maximumFractionDigits: 0 })}
          </p>
          <p className="text-[11px] text-emerald-200/80 mt-1">
            {lang === "bm" ? "Tahunan:" : "Annual:"} RM
            {netProfitAnnual.toLocaleString("en-MY", { maximumFractionDigits: 0 })}/thn
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#10101a] p-4">
          <p className="text-xs text-slate-400">
            {lang === "bm" ? "Margin Kasar SaaS" : "SaaS Gross Margin"}
          </p>
          <p className="text-2xl font-black text-cyan-300 mt-1">
            {grossMarginPct.toFixed(1)}%
          </p>
          <p className="text-[11px] text-slate-400 mt-1">
            {lang === "bm"
              ? `Pulang modal: ~${Math.max(1, breakEvenProUsers)} ahli Pro`
              : `Break-even: ~${Math.max(1, breakEvenProUsers)} Pro users`}
          </p>
        </div>
      </div>

      {/* Sliders + One-Time Capital Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#10101a] p-5 space-y-5">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Sliders className="w-4 h-4 text-amber-400" />
            <span>
              {lang === "bm" ? "Laraskan Bilangan Pelanggan & Bajet Iklan" : "Adjust Subscriber Counts & Ad Budget"}
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Starter (RM39/bln)</span>
                <span className="font-bold text-white">
                  {starterCount} {lang === "bm" ? "pelanggan" : "users"} (RM{starterRev.toLocaleString()})
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={300}
                value={starterCount}
                onChange={(e) => setStarterCount(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-amber-300 font-semibold">Pro ⭐ (RM99/bln)</span>
                <span className="font-bold text-amber-300">
                  {proCount} {lang === "bm" ? "pelanggan" : "users"} (RM{proRev.toLocaleString()})
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={300}
                value={proCount}
                onChange={(e) => setProCount(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-pink-300 font-semibold">Brand / Agency (RM249/bln)</span>
                <span className="font-bold text-pink-300">
                  {brandCount} {lang === "bm" ? "pelanggan" : "users"} (RM{brandRev.toLocaleString()})
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={brandCount}
                onChange={(e) => setBrandCount(Number(e.target.value))}
                className="w-full accent-pink-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">
                  {lang === "bm" ? "Bajet Pemasaran / Iklan Bulanan (Pilihan)" : "Monthly Marketing / Ad Budget (Optional)"}
                </span>
                <span className="font-bold text-white">RM{marketingBudget.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={0}
                max={5000}
                step={100}
                value={marketingBudget}
                onChange={(e) => setMarketingBudget(Number(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* One-Time Setup Capital & Infra Summary */}
        <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#10101a] p-5 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Server className="w-4 h-4 text-emerald-400" />
            <span>
              {lang === "bm" ? "Modal Permulaan (Lean Bootstrap)" : "Startup Capital (Lean Bootstrap)"}
            </span>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex justify-between py-2 border-b border-white/5">
              <span className="text-slate-400">Domain (`.com` / `.my`)</span>
              <span className="font-semibold text-white">RM60 – RM120 / thn</span>
            </div>
            <div className="flex justify-between py-2 border-b border-white/5">
              <span className="text-slate-400">Pendaftaran SSM (untuk FPX)</span>
              <span className="font-semibold text-white">RM70 / thn</span>
            </div>
            <div className="flex justify-between py-2 border-b border-white/5">
              <span className="text-slate-400">Pembangunan Aplikasi Fz AI</span>
              <span className="font-semibold text-emerald-400">RM0 (Siap Dibina!)</span>
            </div>
            <div className="flex justify-between py-2 border-b border-white/5">
              <span className="text-slate-400">Hosting Vercel + Supabase (0–50 ahli)</span>
              <span className="font-semibold text-emerald-400">RM0 / bln (Free Tier)</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="font-bold text-amber-300">
                {lang === "bm" ? "Jumlah Modal Permulaan" : "Total Startup Capital"}
              </span>
              <span className="font-black text-amber-300">RM130 – RM190</span>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-xs text-emerald-200 flex items-start gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>
              {lang === "bm"
                ? "Kerana kos API Gemini 2.5 Flash sangat rendah (~RM0.004/janaan) & yuran FPX ToyyibPay tetap RM1.50, margin kasar SaaS anda kekal melebihi 94%!"
                : "Because Gemini 2.5 Flash API costs are tiny (~RM0.004/run) & ToyyibPay FPX is flat RM1.50, your SaaS gross margin stays above 94%!"}
            </span>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-slate-300 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              {lang === "bm"
                ? "Skema pangkalan data Supabase & API FPX ToyyibPay sudah tersedia dalam projek ini."
                : "Supabase PostgreSQL schema & ToyyibPay FPX API route are already built into this project."}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
