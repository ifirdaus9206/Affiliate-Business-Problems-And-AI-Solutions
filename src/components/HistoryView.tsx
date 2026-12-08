"use client";

import React, { useState, useMemo } from "react";
import { History, Search, Copy, Check, Trash2, Download, Lock } from "lucide-react";
import { PLANS, PlanId, UiLang } from "@/lib/plans";

export interface HistoryItem {
  id: string;
  moduleId: number;
  moduleTitle: string;
  productName: string;
  tone: string;
  outputText: string;
  creditsUsed: number;
  createdAt: string;
}

interface HistoryViewProps {
  lang: UiLang;
  currentPlan: PlanId;
  items: HistoryItem[];
  onDeleteItem: (id: string) => void;
  onClearAll: () => void;
  onRequestUpgrade: (planId: PlanId) => void;
}

export default function HistoryView({
  lang,
  currentPlan,
  items,
  onDeleteItem,
  onClearAll,
  onRequestUpgrade,
}: HistoryViewProps) {
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(items[0]?.id ?? null);
  const canExport = PLANS[currentPlan].canExportReports;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.moduleTitle.toLowerCase().includes(q) ||
        i.productName.toLowerCase().includes(q) ||
        i.outputText.toLowerCase().includes(q)
    );
  }, [items, query]);

  function handleCopy(item: HistoryItem) {
    navigator.clipboard.writeText(item.outputText);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1800);
  }

  function handleExport(item: HistoryItem) {
    if (!canExport) {
      onRequestUpgrade("brand");
      return;
    }
    const content = `# Fz AI — Modul #${item.moduleId}: ${item.moduleTitle}\nProduk: ${item.productName}\nTarikh: ${new Date(item.createdAt).toLocaleString("ms-MY")}\n\n---\n\n${item.outputText}`;
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `FzAI-Sejarah-M${item.moduleId}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-[#10101a] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-0.5 text-[11px] font-bold text-amber-300 mb-1.5">
            <History className="w-3.5 h-3.5" />
            <span>
              {items.length} {lang === "bm" ? "Rekod Tersimpan" : "Saved Records"}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">
            {lang === "bm" ? "Sejarah Janaan AI Tersimpan" : "Saved AI Generation History"}
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            {lang === "bm"
              ? "Buka dan salin semula skrip, SEO atau laporan terdahulu tanpa membazir token."
              : "Reopen and copy past scripts, SEO or reports anytime without spending extra tokens."}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === "bm" ? "Cari produk / skrip..." : "Search product / script..."}
              className="w-full rounded-xl border border-white/10 bg-[#07070e] pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
            />
          </div>
          {items.length > 0 && (
            <button
              onClick={() => {
                if (
                  window.confirm(
                    lang === "bm"
                      ? "Padam semua sejarah janaan tersimpan?"
                      : "Delete all saved history?"
                  )
                ) {
                  onClearAll();
                }
              }}
              className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 cursor-pointer shrink-0"
            >
              {lang === "bm" ? "Padam Semua" : "Clear All"}
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#10101a] p-12 text-center space-y-2">
          <History className="w-9 h-9 text-slate-600 mx-auto" />
          <p className="text-sm font-semibold text-slate-300">
            {lang === "bm"
              ? "Belum ada sejarah janaan tersimpan."
              : "No saved generations yet."}
          </p>
          <p className="text-xs text-slate-500">
            {lang === "bm"
              ? "Setiap kali anda jana di mana-mana 18 modul AI, hasilnya akan disimpan secara automatik di sini."
              : "Every generation from any of the 18 AI modules is automatically saved here."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            const open = expandedId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-white/10 bg-[#10101a] overflow-hidden"
              >
                <div
                  onClick={() => setExpandedId(open ? null : item.id)}
                  className="p-4 flex flex-wrap items-center justify-between gap-3 cursor-pointer hover:bg-white/[0.02]"
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-amber-500/15 px-2 py-0.5 text-[11px] font-bold text-amber-300">
                        #{item.moduleId}
                      </span>
                      <span className="text-sm font-bold text-white truncate">
                        {item.productName || item.moduleTitle}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        • {item.moduleTitle}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      {new Date(item.createdAt).toLocaleString("ms-MY")} • -{item.creditsUsed} Token
                    </p>
                  </div>

                  <div
                    className="flex items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => handleExport(item)}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 hover:border-amber-400/40 cursor-pointer"
                    >
                      {canExport ? (
                        <Download className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Lock className="w-3 h-3 text-amber-400" />
                      )}
                      {lang === "bm" ? "Eksport" : "Export"}
                    </button>
                    <button
                      onClick={() => handleCopy(item)}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 hover:bg-white/10 cursor-pointer"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          {lang === "bm" ? "Disalin" : "Copied"}
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          {lang === "bm" ? "Salin" : "Copy"}
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => onDeleteItem(item.id)}
                      className="rounded-lg border border-rose-500/20 bg-rose-500/10 p-1.5 text-rose-300 hover:bg-rose-500/20 cursor-pointer"
                      aria-label="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {open && (
                  <div className="border-t border-white/5 bg-[#07070e] p-4">
                    <div className="text-xs sm:text-sm text-slate-200 whitespace-pre-wrap leading-relaxed font-sans max-h-96 overflow-y-auto">
                      {item.outputText}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
