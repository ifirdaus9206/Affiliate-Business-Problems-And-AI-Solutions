"use client";

import React, { useState } from "react";
import { X, ShieldCheck, CheckCircle2, Building2, Loader2 } from "lucide-react";
import { PLANS, PlanId, TopUpPack, UiLang } from "@/lib/plans";
import { t } from "@/lib/i18n";

interface CheckoutModalProps {
  kind?: "plan" | "topup";
  planId?: PlanId;
  billingCycle?: "monthly" | "annual";
  introPriceRM?: number;
  topUpPack?: TopUpPack;
  userId?: string;
  defaultEmail?: string;
  lang: UiLang;
  onClose: () => void;
  onSuccessPlan?: (planId: PlanId) => void;
  onSuccessTopUp?: (tokensAdded: number) => void;
}

const MY_BANKS = [
  "Maybank2u",
  "CIMB Clicks",
  "Public Bank (PBe)",
  "RHB Now",
  "Bank Islam",
  "Hong Leong Connect",
  "DuitNow QR",
];

export default function CheckoutModal({
  kind = "plan",
  planId = "pro",
  billingCycle = "monthly",
  introPriceRM,
  topUpPack,
  userId,
  defaultEmail,
  lang,
  onClose,
  onSuccessPlan,
  onSuccessTopUp,
}: CheckoutModalProps) {
  const txt = t(lang);
  const plan = PLANS[planId];
  const isTopUp = kind === "topup" && Boolean(topUpPack);

  const amountRM = isTopUp
    ? topUpPack!.priceRM
    : billingCycle === "annual"
      ? plan.priceAnnualMonthly * 12
      : introPriceRM ?? plan.priceMonthly;

  const [selectedBank, setSelectedBank] = useState(MY_BANKS[0]);
  const [email, setEmail] = useState(defaultEmail || "usahawan@fzai.my");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function handlePay(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          isTopUp
            ? {
                kind: "topup",
                topUpId: topUpPack!.id,
                userId: userId || "guest",
                customerEmail: email,
              }
            : {
                kind: "plan",
                planId,
                billingCycle,
                introPriceRM,
                userId: userId || "guest",
                customerEmail: email,
              }
        ),
      });
      const data = await res.json();
      if (data.paymentUrl) {
        window.location.href = data.paymentUrl;
        return;
      }
      setDone(true);
      setTimeout(() => {
        if (isTopUp && onSuccessTopUp && topUpPack) {
          onSuccessTopUp(topUpPack.tokens);
        } else if (onSuccessPlan) {
          onSuccessPlan(planId);
        }
        onClose();
      }, 1100);
    } catch {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl border border-amber-500/30 bg-[#10101a] p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {done ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h3 className="text-lg font-extrabold text-white">
              {isTopUp
                ? lang === "bm"
                  ? "Tambah Nilai Berjaya!"
                  : "Top-Up Successful!"
                : txt.checkoutSuccess}
            </h3>
            <p className="text-xs text-slate-400">
              {isTopUp
                ? `+${topUpPack!.tokens} Token ${lang === "bm" ? "telah ditambah ke baki anda" : "added to your balance"}`
                : `${plan.name[lang]} • ${plan.credits} ${lang === "bm" ? "token diaktifkan" : "tokens activated"}`}
            </p>
          </div>
        ) : (
          <form onSubmit={handlePay} className="space-y-4">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300 mb-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                ToyyibPay FPX & DuitNow Malaysia
              </div>
              <h3 className="text-lg font-extrabold text-white">{txt.checkoutTitle}</h3>
              <p className="text-xs text-slate-400 mt-0.5">{txt.checkoutSub}</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#07070e] p-3.5 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-300 font-semibold">
                  {isTopUp
                    ? `Fz AI — ${topUpPack!.label[lang]}`
                    : `Fz AI — ${plan.name[lang]} (${billingCycle === "annual" ? "Tahunan" : "Bulanan"})`}
                </p>
                <p className="text-[11px] text-emerald-400">
                  {isTopUp
                    ? topUpPack!.desc[lang]
                    : `${plan.unlockedModules.length}/18 Modul • ${plan.credits} Token AI`}
                </p>
              </div>
              <div className="text-xl font-black text-amber-300">RM{amountRM}</div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                {lang === "bm" ? "Emel Resit" : "Receipt Email"}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#07070e] px-3.5 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-amber-400" />
                {lang === "bm" ? "Pilih Bank FPX / DuitNow" : "Select FPX Bank / DuitNow"}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {MY_BANKS.map((bank) => (
                  <button
                    key={bank}
                    type="button"
                    onClick={() => setSelectedBank(bank)}
                    className={`rounded-lg border px-2.5 py-2 text-xs font-semibold text-left transition cursor-pointer ${
                      selectedBank === bank
                        ? "border-amber-400 bg-amber-500/20 text-amber-200"
                        : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    {bank}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl fz-gold-gradient px-5 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-amber-500/20 hover:brightness-110 disabled:opacity-60 transition cursor-pointer"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {txt.checkoutPayBtn} (RM{amountRM})
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
