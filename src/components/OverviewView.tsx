"use client";

import React, { useState, useMemo } from "react";
import {
  CheckCircle2,
  Lock,
  Sparkles,
  ArrowRight,
  Search,
  Clock,
  Coins,
  Gift,
  ExternalLink,
  History,
} from "lucide-react";
import {
  AI_MODULES,
  MODULE_CATEGORIES,
  ModuleCategory,
} from "@/lib/modules";
import { UiLang } from "@/lib/plans";
import { t } from "@/lib/i18n";

interface OverviewViewProps {
  lang: UiLang;
  unlockedIds: number[];
  fullAccess: boolean;
  tokensLeft: number;
  maxTokens: number;
  trialRemainingText: string;
  historyCount: number;
  onSelectModule: (moduleId: number) => void;
  onGoHistory: () => void;
}

export default function OverviewView({
  lang,
  unlockedIds,
  fullAccess,
  tokensLeft,
  maxTokens,
  trialRemainingText,
  historyCount,
  onSelectModule,
  onGoHistory,
}: OverviewViewProps) {
  const txt = t(lang);
  const totalModules = AI_MODULES.length;
  const tokenPct = Math.max(0, Math.min(100, (tokensLeft / Math.max(1, maxTokens)) * 100));

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState<ModuleCategory | "all">("all");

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

  // Psychological Split Ordering:
  // Section 1 (Top): 5 Free Modules -> immediate activation & "wow" moment
  // Section 2 (Below): 13 Locked High-Value Modules -> curiosity gap + desire to unlock at fzhab.online
  const freeModules = filteredModules.filter((m) => unlockedIds.includes(m.id));
  const lockedModules = filteredModules.filter((m) => !unlockedIds.includes(m.id));

  return (
    <div className="space-y-8">
      {/* Hero Card — Endowment Effect ("Hadiah Percuma 7 Hari + 20 Token Sudah Aktif!") */}
      <div className="relative overflow-hidden rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#13111f] via-[#0c0c14] to-[#0a0a12] shadow-2xl p-6 sm:p-8 space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
          <Gift className="w-3.5 h-3.5" />
          <span>
            {fullAccess
              ? lang === "bm"
                ? "Akses Penuh 18 Modul Aktif"
                : "Full 18-Module Access Active"
              : lang === "bm"
                ? "Pas Percubaan 7 Hari Aktif • 5 Modul Percuma + 20 Token"
                : "7-Day Free Pass Active • 5 Free Modules + 20 Tokens"}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight max-w-3xl">
          <span className="fz-gold-text">
            {lang === "bm"
              ? "Jual lebih banyak dengan kurang kerja. Cuba 5 modul AI percuma selama 7 hari."
              : "Sell more with less work. Try 5 AI modules free for 7 days."}
          </span>
        </h1>

        <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
          {lang === "bm"
            ? "Anda diberi 20 token percuma untuk uji skrip viral, sudut konten, semakan anti-ban, SEO Shopee/TikTok & pelan gambar produk — terus guna tanpa kad kredit."
            : "You have 20 free tokens to test viral scripts, content angles, anti-ban checks, Shopee/TikTok SEO & thumbnail plans — no credit card needed."}
        </p>

        {/* Single Clear Primary CTA */}
        <div className="pt-1 space-y-2">
          <button
            onClick={() => onSelectModule(3)}
            className="inline-flex items-center gap-2 rounded-xl fz-gold-gradient px-6 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-amber-500/25 hover:brightness-110 transition cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            {lang === "bm"
              ? "Cuba Modul #3 (Skrip Viral) Sekarang"
              : "Try Module #3 (Viral Script) Now"}
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-xs text-slate-400 max-w-xl pr-12 sm:pr-0">
            {lang === "bm"
              ? "Isi nama atau foto produk dan jana skrip jualan siap guna dalam beberapa saat."
              : "Enter your product name or photo and generate ready-to-use sales copy in seconds."}
          </p>
        </div>
      </div>

      {/* Psychological Status Strip: Endowment (Tokens Owned) + Scarcity (7-Day Timer) + Progress (History) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-emerald-500/25 bg-[#10101a] p-4 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <Coins className="w-3.5 h-3.5 text-emerald-400" />
              {lang === "bm" ? "Baki Token Percuma" : "Free Token Balance"}
            </span>
            <span className="font-bold text-emerald-400">
              {fullAccess ? "∞" : `${tokensLeft} / ${maxTokens}`}
            </span>
          </div>
          {!fullAccess && (
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
              <div
                style={{ width: `${tokenPct}%` }}
                className={`h-full rounded-full transition-all ${
                  tokensLeft <= 6 ? "bg-rose-500" : "bg-emerald-400"
                }`}
              />
            </div>
          )}
          <p className="text-[11px] text-slate-400">
            {fullAccess
              ? lang === "bm"
                ? "Akses penuh tanpa had token"
                : "Unlimited full access"
              : lang === "bm"
                ? "Gunakan pada 5 modul percuma di bawah"
                : "Use across your 5 free modules below"}
          </p>
        </div>

        <div className="rounded-xl border border-amber-500/25 bg-[#10101a] p-4 space-y-1">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>{lang === "bm" ? "Tempoh Pas Percuma (1 Minggu)" : "1-Week Free Pass"}</span>
          </div>
          <p className="text-xl font-extrabold text-amber-300">
            {fullAccess ? (lang === "bm" ? "Aktif Penuh" : "Full Access") : trialRemainingText || "7 Hari"}
          </p>
          <p className="text-[11px] text-slate-400">
            {unlockedIds.length} / {totalModules}{" "}
            {lang === "bm" ? "modul dibuka sekarang" : "modules unlocked now"}
          </p>
        </div>

        <button
          onClick={onGoHistory}
          className="text-left rounded-xl border border-white/10 bg-[#10101a] p-4 hover:border-cyan-400/40 transition cursor-pointer space-y-1"
        >
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <History className="w-3.5 h-3.5 text-cyan-400" />
            <span>{lang === "bm" ? "Hasil AI Anda Tersimpan" : "Your Saved AI Results"}</span>
          </div>
          <p className="text-xl font-extrabold text-cyan-300">{historyCount}</p>
          <p className="text-[11px] text-slate-400">
            {lang === "bm" ? "Klik untuk buka semula tanpa bazir token →" : "Click to reopen without spending tokens →"}
          </p>
        </button>
      </div>

      {/* Search & Category Filter */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {MODULE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(cat.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold border transition cursor-pointer ${
                  selectedCat === cat.id
                    ? "border-amber-400 bg-amber-500/20 text-amber-200"
                    : "border-white/10 bg-[#10101a] text-slate-400 hover:text-white"
                }`}
              >
                {cat.label[lang]}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === "bm"
                  ? "Cari modul (SEO, e-Invoice, stok)..."
                  : "Search modules (SEO, tax, stock)..."
              }
              className="w-full rounded-xl border border-white/10 bg-[#10101a] pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* SECTION 1 (PSYCHOLOGY: TASTE FIRST — 5 FREE MODULES ON TOP) */}
      {freeModules.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-emerald-300 flex items-center gap-2">
                <Gift className="w-5 h-5" />
                {fullAccess
                  ? lang === "bm"
                    ? `Semua ${freeModules.length} Modul AI Mode Aktif`
                    : `All ${freeModules.length} AI Mode Modules Active`
                  : lang === "bm"
                    ? "Langkah 1: Cuba 5 Modul Percuma Anda Sekarang (20 Token • 7 Hari)"
                    : "Step 1: Try Your 5 Free Modules Now (20 Tokens • 7 Days)"}
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {lang === "bm"
                  ? "5 alat paling penting untuk terus dapat hasil jualan hari ini — klik mana-mana kad di bawah."
                  : "The 5 highest-impact tools to get sales results today — click any card below."}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {freeModules.map((mod) => (
              <button
                key={mod.id}
                onClick={() => onSelectModule(mod.id)}
                className="group text-left rounded-xl border border-emerald-500/35 bg-gradient-to-br from-[#101c1a] via-[#10101a] to-[#0c0c14] hover:border-amber-400/70 p-4 sm:p-5 transition-all cursor-pointer flex flex-col justify-between gap-3 shadow-lg shadow-emerald-950/20"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="inline-flex items-center rounded-md bg-emerald-500/20 px-2 py-0.5 text-[11px] font-bold text-emerald-300">
                        #{mod.id}
                      </span>
                      {!fullAccess && (
                        <span className="inline-flex items-center rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-amber-200">
                          {mod.creditCost} Token
                        </span>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                      <CheckCircle2 className="w-3 h-3" />
                      {lang === "bm" ? "PERCUMA" : "FREE"}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition break-words">
                    {mod.title[lang]}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed break-words whitespace-normal">
                    {mod.problemSolved[lang]}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-xs gap-2">
                  <span className="text-emerald-400 font-bold">
                    {lang === "bm" ? "Buka & Jana Sekarang" : "Open & Generate Now"}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-400 shrink-0 group-hover:translate-x-0.5 transition" />
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 2 (PSYCHOLOGY: CURIOSITY GAP & LOSS AVERSION — 13 LOCKED MODULES BELOW) */}
      {lockedModules.length > 0 && (
        <section className="space-y-4 pt-2">
          <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-[#12101d] to-pink-500/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-amber-300 flex items-center gap-2">
                <Lock className="w-4 h-4" />
                {lang === "bm"
                  ? `Langkah 2: Buka ${lockedModules.length} Modul Skala Jualan & Untung (Eksklusif fzhab.online)`
                  : `Step 2: Unlock ${lockedModules.length} Scaling & Profit Modules (fzhab.online Exclusive)`}
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                {lang === "bm"
                  ? "Jangan rugi margin senyap — buka kalkulator untung bersih, e-Invoice LHDN/SST, amaran stok habis, Live Co-Pilot & tapis scam creator."
                  : "Protect your margins — unlock true net-profit simulator, LHDN e-Invoice/SST, stockout alerts, Live Co-Pilot & creator vetting."}
              </p>
            </div>
            <a
              href="https://fzhab.online"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-1.5 rounded-xl fz-gold-gradient px-5 py-2.5 text-xs font-extrabold text-slate-950 shadow-lg shadow-amber-500/20 hover:brightness-110 transition"
            >
              <span>{lang === "bm" ? "Dapatkan Akses Penuh" : "Get Full Access"}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {lockedModules.map((mod) => (
              <button
                key={mod.id}
                onClick={() => onSelectModule(mod.id)}
                className="group text-left rounded-xl border border-white/10 bg-[#0b0b12]/85 opacity-85 hover:opacity-100 hover:border-amber-400/50 p-4 sm:p-5 transition-all cursor-pointer flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-bold text-amber-300">
                      #{mod.id}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 border border-amber-400/35 px-2.5 py-0.5 text-[10px] font-bold text-amber-200">
                      <Lock className="w-3 h-3" />
                      {lang === "bm" ? "Akses Penuh" : "Full Access"}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-100 group-hover:text-amber-300 transition break-words">
                    {mod.title[lang]}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed break-words whitespace-normal">
                    {mod.problemSolved[lang]}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-white/5 flex items-center justify-between text-xs gap-2">
                  <span className="text-amber-300 font-semibold flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 shrink-0" />
                    {lang === "bm" ? "Lihat Pratonton & Buka di fzhab.online" : "Preview & Unlock at fzhab.online"}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 shrink-0 group-hover:translate-x-0.5 transition" />
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
