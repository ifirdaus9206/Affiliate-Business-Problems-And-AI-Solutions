"use client";

import React, { useState, useMemo } from "react";
import {
  CheckCircle2,
  Lock,
  Sparkles,
  ArrowRight,
  Search,
  Layers,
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
  historyCount: number;
  onSelectModule: (moduleId: number) => void;
  onGoHistory: () => void;
}

export default function OverviewView({
  lang,
  unlockedIds,
  historyCount,
  onSelectModule,
  onGoHistory,
}: OverviewViewProps) {
  const txt = t(lang);
  const totalModules = AI_MODULES.length;
  const unlockedCount = unlockedIds.length;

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

  return (
    <div className="space-y-8">
      {/* Clean Hero Card */}
      <div className="relative overflow-hidden rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#13111f] via-[#0c0c14] to-[#0a0a12] shadow-2xl p-6 sm:p-8 space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
          <Sparkles className="w-3.5 h-3.5" />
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
            ? "18 modul AI Mode khusus untuk TikTok Shop, Shopee & e-dagang Malaysia — daripada skrip viral, SEO listing, semakan tuntutan KPDN, e-Invoice LHDN/SST, amaran stok hingga pengurusan creator."
            : "18 specialized AI Mode modules for TikTok Shop, Shopee & e-commerce — from viral scripts, listing SEO, claim compliance, LHDN e-Invoice/SST, stock alerts to creator management."}
        </p>

        {/* Single Clear Primary CTA */}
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
        </div>
      </div>

      {/* Quick Workspace Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-xl border border-white/10 bg-[#10101a] p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400">
              {lang === "bm" ? "Modul AI Mode Sedia Digunakan" : "AI Mode Modules Ready"}
            </p>
            <p className="mt-1 text-xl font-bold text-white">
              {unlockedCount} / {totalModules}{" "}
              <span className="text-xs font-normal text-amber-300">
                {unlockedCount < totalModules
                  ? lang === "bm"
                    ? "Mod Demo"
                    : "Demo Mode"
                  : lang === "bm"
                    ? "Akses Penuh"
                    : "Full Access"}
              </span>
            </p>
          </div>
          <Layers className="w-6 h-6 text-amber-400/80" />
        </div>

        <button
          onClick={onGoHistory}
          className="text-left rounded-xl border border-white/10 bg-[#10101a] p-4 flex items-center justify-between hover:border-amber-400/40 transition cursor-pointer"
        >
          <div>
            <p className="text-xs text-slate-400">
              {lang === "bm" ? "Sejarah Janaan Tersimpan" : "Saved Generation History"}
            </p>
            <p className="mt-1 text-xl font-bold text-cyan-300">
              {historyCount}{" "}
              <span className="text-xs font-normal text-slate-400">
                {lang === "bm" ? "rekod tersimpan →" : "saved records →"}
              </span>
            </p>
          </div>
          <History className="w-6 h-6 text-cyan-400/80" />
        </button>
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

        {/* Modules Grid — Demo Mode shows Clear Locked State for Locked Modules */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 pt-1">
          {filteredModules.map((mod) => {
            const isUnlocked = unlockedIds.includes(mod.id);
            return (
              <button
                key={mod.id}
                onClick={() => onSelectModule(mod.id)}
                className={`group text-left rounded-xl border p-4 sm:p-5 transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                  isUnlocked
                    ? "border-white/10 bg-[#10101a] hover:border-amber-400/50 hover:bg-[#141422]"
                    : "border-amber-500/20 bg-[#0b0b12]/80 opacity-85 hover:opacity-100 hover:border-amber-400/50"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-bold text-amber-300">
                      #{mod.id}
                    </span>
                    {isUnlocked ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 border border-amber-400/40 px-2.5 py-0.5 text-[11px] font-bold text-amber-200">
                        <Lock className="w-3 h-3" />
                        {lang === "bm" ? "Terkunci (Demo)" : "Locked (Demo)"}
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition break-words">
                    {mod.title[lang]}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed break-words whitespace-normal">
                    {mod.problemSolved[lang]}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-white/5 flex items-center justify-between text-xs gap-2">
                  {isUnlocked ? (
                    <span className="text-emerald-400 font-semibold">
                      {lang === "bm" ? "Buka & Jana" : "Open & Generate"}
                    </span>
                  ) : (
                    <span className="text-amber-300 font-semibold flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 shrink-0" />
                      {lang === "bm" ? "Buka di fzhab.online" : "Unlock at fzhab.online"}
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
    </div>
  );
}
