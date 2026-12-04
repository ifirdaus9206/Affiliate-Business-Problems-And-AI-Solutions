"use client";

import React, { useState } from "react";
import { Check, Lock, Crown, Sparkles, ShieldCheck } from "lucide-react";
import { AI_MODULES } from "@/lib/modules";
import { PLANS, PlanId, UiLang, isModuleUnlocked } from "@/lib/plans";
import { t } from "@/lib/i18n";

interface PricingViewProps {
  lang: UiLang;
  currentPlan: PlanId;
  onSelectCheckout: (planId: PlanId, billingCycle: "monthly" | "annual") => void;
}

export default function PricingView({
  lang,
  currentPlan,
  onSelectCheckout,
}: PricingViewProps) {
  const txt = t(lang);
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const paidPlans: PlanId[] = ["starter", "pro", "brand"];

  return (
    <div className="space-y-8">
      {/* Pricing Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1 text-xs font-bold text-amber-300">
          <Crown className="w-3.5 h-3.5" />
          <span>Fz AI • FPX & DuitNow (ToyyibPay / Billplz)</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
          {txt.pricingHeroTitle}
        </h1>
        <p className="text-sm text-slate-400">{txt.pricingHeroSub}</p>

        {/* Billing Cycle Toggle */}
        <div className="pt-2 inline-flex items-center rounded-xl border border-white/10 bg-[#10101a] p-1">
          <button
            onClick={() => setBilling("monthly")}
            className={`rounded-lg px-4 py-2 text-xs font-bold transition cursor-pointer ${
              billing === "monthly"
                ? "bg-white/10 text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {txt.billingMonthly}
          </button>
          <button
            onClick={() => setBilling("annual")}
            className={`rounded-lg px-4 py-2 text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
              billing === "annual"
                ? "fz-gold-gradient text-slate-950"
                : "text-amber-300 hover:text-amber-200"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            {txt.billingAnnual}
          </button>
        </div>
      </div>

      {/* 3 Paid Plan Cards (Price Anchoring with Pro Highlighted in Center) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {paidPlans.map((id) => {
          const plan = PLANS[id];
          const isCurrent = currentPlan === id;
          const displayPrice =
            billing === "annual" ? plan.priceAnnualMonthly : plan.priceMonthly;

          return (
            <div
              key={id}
              className={`rounded-2xl p-6 flex flex-col justify-between relative transition ${
                plan.highlight
                  ? "border-2 border-amber-400 bg-gradient-to-b from-[#1a1525] via-[#12101c] to-[#0b0b12] shadow-2xl shadow-amber-500/15 lg:-translate-y-2"
                  : "border border-white/10 bg-[#10101a]"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full fz-gold-gradient px-3.5 py-1 text-[11px] font-extrabold text-slate-950 shadow-md">
                  {plan.badge[lang]}
                </div>
              )}

              <div className="space-y-4">
                <div className="pt-2">
                  <h2 className="text-lg font-extrabold text-white">{plan.name[lang]}</h2>
                  <p className="text-xs text-slate-400 mt-0.5">{plan.tagline[lang]}</p>
                </div>

                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl sm:text-4xl font-black text-white">
                    RM{displayPrice}
                  </span>
                  <span className="text-xs text-slate-400">{txt.perMonth}</span>
                </div>
                {billing === "annual" && (
                  <p className="text-[11px] text-emerald-400 font-medium -mt-2">
                    RM{displayPrice * 12} {txt.billedAnnually} (
                    {lang === "bm" ? "Jimat" : "Save"} RM
                    {(plan.priceMonthly - displayPrice) * 12}/thn)
                  </p>
                )}

                {/* Built-in ROI Psychology Box */}
                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-xs text-emerald-200 leading-relaxed">
                  💡 {plan.roiNote[lang]}
                </div>

                <ul className="space-y-2.5 pt-2">
                  {plan.features[lang].map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                      <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6">
                <button
                  disabled={isCurrent}
                  onClick={() => onSelectCheckout(id, billing)}
                  className={`w-full rounded-xl px-4 py-3 text-sm font-extrabold transition cursor-pointer ${
                    isCurrent
                      ? "bg-white/10 text-slate-400 cursor-default"
                      : plan.highlight
                        ? "fz-gold-gradient text-slate-950 shadow-lg shadow-amber-500/25 hover:brightness-110"
                        : "border border-amber-400/40 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20"
                  }`}
                >
                  {isCurrent ? txt.currentPlanBtn : txt.choosePlanBtn}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Trust Guarantee Strip */}
      <div className="rounded-xl border border-white/10 bg-[#10101a] p-4 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-300">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          {lang === "bm" ? "FPX & DuitNow Selamat (Bank Tempatan)" : "Secure FPX & DuitNow (MY Banks)"}
        </span>
        <span className="flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-400" />
          {lang === "bm" ? "Boleh batal atau tukar pelan bila-bila masa" : "Cancel or switch plans anytime"}
        </span>
      </div>

      {/* Complete 10-Module Progressive Unlock Table */}
      <div className="rounded-2xl border border-white/10 bg-[#10101a] overflow-hidden">
        <div className="p-5 border-b border-white/10">
          <h3 className="text-base font-bold text-white">{txt.compareTableTitle}</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-white/5 text-slate-300">
              <tr>
                <th className="p-3.5 font-semibold">
                  {lang === "bm" ? "Modul AI Mode" : "AI Mode Module"}
                </th>
                <th className="p-3.5 text-center font-semibold">Trial (RM0)</th>
                <th className="p-3.5 text-center font-semibold">Starter (RM39)</th>
                <th className="p-3.5 text-center font-bold text-amber-300">Pro (RM99) ⭐</th>
                <th className="p-3.5 text-center font-semibold">Brand (RM249)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {AI_MODULES.map((m) => (
                <tr key={m.id} className="hover:bg-white/[0.02]">
                  <td className="p-3.5 font-medium text-slate-200">
                    <span className="text-amber-400 font-bold mr-1.5">#{m.id}</span>
                    {m.title[lang]}
                  </td>
                  {(["trial", "starter", "pro", "brand"] as PlanId[]).map((pid) => {
                    const ok = isModuleUnlocked(pid, m.id);
                    return (
                      <td key={pid} className="p-3.5 text-center">
                        {ok ? (
                          <Check className="w-4 h-4 text-emerald-400 mx-auto" />
                        ) : (
                          <Lock className="w-3.5 h-3.5 text-slate-600 mx-auto" />
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
