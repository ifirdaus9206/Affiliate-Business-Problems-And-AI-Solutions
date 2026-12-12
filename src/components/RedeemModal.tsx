"use client";

import React, { useState } from "react";
import { X, KeyRound, CheckCircle2, Loader2, ExternalLink, MessageCircle } from "lucide-react";
import { PlanId, UiLang } from "@/lib/plans";

interface RedeemModalProps {
  lang: UiLang;
  userId?: string;
  onClose: () => void;
  onUnlocked: (planId: PlanId, credits: number) => void;
}

export default function RedeemModal({
  lang,
  userId,
  onClose,
  onUnlocked,
}: RedeemModalProps) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/access/redeem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: code.trim(), userId }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Kod tidak sah.");
        setLoading(false);
        return;
      }
      setSuccessMsg(
        lang === "bm"
          ? `Tahniah! Pelan ${data.planName} (${data.unlockedModules.length}/18 modul • ${data.credits} Token) telah diaktifkan!`
          : `Success! ${data.planName} plan (${data.unlockedModules.length}/18 modules • ${data.credits} Tokens) is now active!`
      );
      setTimeout(() => {
        onUnlocked(data.planId as PlanId, data.credits as number);
        onClose();
      }, 1200);
    } catch {
      setError(
        lang === "bm"
          ? "Ralat sambungan. Sila cuba lagi."
          : "Connection error. Please try again."
      );
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl border border-amber-500/30 bg-[#10101a] p-6 shadow-2xl relative space-y-4">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {successMsg ? (
          <div className="py-6 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h3 className="text-base font-extrabold text-white">{successMsg}</h3>
          </div>
        ) : (
          <>
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-0.5 text-[11px] font-bold text-amber-300">
                <KeyRound className="w-3.5 h-3.5" />
                <span>{lang === "bm" ? "Aktivasi Pelan fzhab.online" : "fzhab.online Plan Activation"}</span>
              </div>
              <h3 className="text-lg font-extrabold text-white">
                {lang === "bm" ? "Masukkan Kod Akses Pelan Anda" : "Enter Your Plan Access Code"}
              </h3>
              <p className="text-xs text-slate-400">
                {lang === "bm"
                  ? "Sudah buat pembayaran di fzhab.online? Masukkan kod akses yang diterima untuk terus buka pelan Starter, Pro atau Brand anda."
                  : "Already subscribed at fzhab.online? Enter your access code to unlock your Starter, Pro, or Brand plan immediately."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="Cth: FZ-PRO-2026"
                className="w-full rounded-xl border border-white/15 bg-[#07070e] px-4 py-3 text-sm font-mono font-bold tracking-wider text-amber-200 placeholder-slate-500 focus:border-amber-400 focus:outline-none uppercase"
              />

              {error && (
                <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-2.5 text-xs text-rose-200">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl fz-gold-gradient py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-amber-500/20 hover:brightness-110 disabled:opacity-60 transition cursor-pointer"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                {lang === "bm" ? "Sahkan & Buka Pelan Sekarang" : "Verify & Unlock Plan Now"}
              </button>
            </form>

            <div className="pt-2 border-t border-white/10 flex flex-col sm:flex-row gap-2 text-xs">
              <a
                href="https://fzhab.online"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-500/10 py-2 font-semibold text-amber-200 hover:bg-amber-500/20 transition"
              >
                <span>{lang === "bm" ? "Langgan di fzhab.online" : "Subscribe at fzhab.online"}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://wa.me/60134841298?text=Hai%20Fz%20AI%2C%20saya%20perlukan%20bantuan%20kod%20akses%20pelan."
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/15 py-2 font-semibold text-emerald-200 hover:bg-emerald-500/25 transition"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp 013-484 1298</span>
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
