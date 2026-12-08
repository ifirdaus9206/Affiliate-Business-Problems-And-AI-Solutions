"use client";

import React, { useState } from "react";
import { Check, Lock, Crown, Sparkles, ShieldCheck, HelpCircle, Users, Zap } from "lucide-react";
import { AI_MODULES } from "@/lib/modules";
import { PLANS, PlanId, TOPUP_PACKS, TopUpPack, UiLang, isModuleUnlocked } from "@/lib/plans";
import { t } from "@/lib/i18n";

interface PricingViewProps {
  lang: UiLang;
  currentPlan: PlanId;
  onSelectCheckout: (planId: PlanId, billingCycle: "monthly" | "annual") => void;
  onSelectTopUp: (pack: TopUpPack) => void;
}

export default function PricingView({
  lang,
  currentPlan,
  onSelectCheckout,
  onSelectTopUp,
}: PricingViewProps) {
  const txt = t(lang);
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const paidPlans: PlanId[] = ["starter", "pro", "brand"];

  const faqs =
    lang === "bm"
      ? [
          {
            q: "Adakah saya perlu pengalaman AI?",
            a: "Tidak. Setiap modul sudah dibina dengan borang jelas, contoh pantas dan pilihan sasaran pembeli 1-klik.",
          },
          {
            q: "Adakah ia sesuai untuk TikTok Shop dan Shopee?",
            a: "Ya, kedua-dua platform disokong — termasuk format SEO Shopee/TikTok, skrip beg kuning, semakan KPDN dan e-Invoice LHDN/SST.",
          },
          {
            q: "Bolehkah saya tukar atau batalkan pelan?",
            a: "Ya, anda boleh naik taraf atau batalkan bila-bila masa tanpa kontrak panjang.",
          },
        ]
      : [
          {
            q: "Do I need prior AI experience?",
            a: "No. Every module has guided fields, quick-fill examples, and a 1-click target audience selector.",
          },
          {
            q: "Does it work for both TikTok Shop and Shopee?",
            a: "Yes, both platforms are supported — including listing SEO, yellow-basket scripts, compliance checks, and LHDN e-Invoice/SST.",
          },
          {
            q: "Can I switch or cancel my plan anytime?",
            a: "Yes, you can upgrade or cancel anytime with no long-term lock-in.",
          },
        ];

  return (
    <div className="space-y-8">
      {/* Honest, Outcome-Focused Pricing Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1 text-xs font-bold text-amber-300">
          <Crown className="w-3.5 h-3.5" />
          <span>Fz AI • 18 Modul Khusus E-Dagang Malaysia</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
          {lang === "bm"
            ? "Jual lebih banyak dengan kurang kerja. Satu papan AI untuk affiliate & peniaga online Malaysia."
            : "Sell more with less work. One AI workspace for Malaysian affiliates & online sellers."}
        </h1>
        <p className="text-sm text-slate-400">
          {lang === "bm"
            ? "Pilih pelan ikut tahap perniagaan anda. Mula dengan Starter, naik ke Pro bila anda sedia untuk skala, dan guna Brand/Agency untuk pasukan atau agensi."
            : "Choose a plan that fits your business stage. Start with Starter, scale with Pro, and use Brand/Agency for teams or agencies."}
        </p>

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

      {/* Why Fz AI > Generic AI (Clear Value Differentiation) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="rounded-xl border border-white/10 bg-[#10101a] p-4 text-xs space-y-1">
          <p className="font-bold text-amber-300">
            {lang === "bm" ? "🎯 Bukan Sekadar Chat AI Biasa" : "🎯 Built Beyond Generic AI Chat"}
          </p>
          <p className="text-slate-400">
            {lang === "bm"
              ? "Tak perlu tulis prompt panjang. 18 borang khusus ikut format Shopee, TikTok Shop, KPDN & e-Invoice LHDN."
              : "No prompt engineering needed. 18 structured workflows tailored for Shopee, TikTok Shop, compliance & LHDN tax."}
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#10101a] p-4 text-xs space-y-1">
          <p className="font-bold text-emerald-300">
            {lang === "bm" ? "💰 Lindungi Margin & Elak Produk Tepu" : "💰 Protect Margins & Avoid Dead Stock"}
          </p>
          <p className="text-slate-400">
            {lang === "bm"
              ? "Kira untung bersih sebenar selepas caj platform, amaran stok habis & semak harga pesaing sebelum buang harga."
              : "Calculate true net profit after fees, get stockout alerts, and analyze competitors without slashing margins."}
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#10101a] p-4 text-xs space-y-1">
          <p className="font-bold text-pink-300 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5" />
            {lang === "bm" ? "Ciri Agensi Sebenar (Pelan Brand)" : "Real Agency Tools (Brand Plan)"}
          </p>
          <p className="text-slate-400">
            {lang === "bm"
              ? "Tukar profil pelbagai kedai/klien, 1-klik eksport laporan (.md), tapis scam sampel & outreach creator."
              : "Switch multiple store/client profiles, 1-click report export (.md), vet sample requests & scale creator outreach."}
          </p>
        </div>
      </div>

      {/* 3 Paid Plan Cards */}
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
                    RM{billing === "monthly" && currentPlan === "trial" && id === "pro" ? 79 : displayPrice}
                  </span>
                  <span className="text-xs text-slate-400">{txt.perMonth}</span>
                </div>
                {billing === "monthly" && currentPlan === "trial" && id === "pro" && (
                  <p className="text-[11px] text-amber-300 font-semibold -mt-2">
                    {lang === "bm"
                      ? "Harga intro bulan pertama (kemudian RM99/bln)"
                      : "Intro month-1 price (then RM99/mo)"}
                  </p>
                )}
                {billing === "annual" && (
                  <p className="text-[11px] text-emerald-400 font-medium -mt-2">
                    RM{displayPrice * 12} {txt.billedAnnually} (
                    {lang === "bm" ? "Jimat" : "Save"} RM
                    {(plan.priceMonthly - displayPrice) * 12}/thn)
                  </p>
                )}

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

      {/* Token Top-Up Packs Section (#4) */}
      <div className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#141220] via-[#10101a] to-[#0b0b12] p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              {lang === "bm"
                ? "Pakej Tambah Nilai Token (Top-Up Segera)"
                : "Instant Token Top-Up Packs"}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {lang === "bm"
                ? "Kehabisan token di tengah bulan? Tambah token serta-merta tanpa tukar pelan."
                : "Running low mid-month? Add extra tokens instantly without changing your plan."}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TOPUP_PACKS.map((pack) => (
            <div
              key={pack.id}
              className="rounded-xl border border-white/10 bg-[#080811] p-4 flex flex-col justify-between gap-3 relative"
            >
              {pack.badge && (
                <span className="absolute -top-2.5 right-3 rounded-full bg-emerald-400 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-950">
                  {pack.badge[lang]}
                </span>
              )}
              <div>
                <p className="text-sm font-extrabold text-amber-300">{pack.label[lang]}</p>
                <p className="text-xs text-slate-400 mt-0.5">{pack.desc[lang]}</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-white/5">
                <span className="text-xl font-black text-white">RM{pack.priceRM}</span>
                <button
                  onClick={() => onSelectTopUp(pack)}
                  className="rounded-lg border border-amber-400/50 bg-amber-500/15 px-3.5 py-1.5 text-xs font-bold text-amber-200 hover:bg-amber-500/25 transition cursor-pointer"
                >
                  {lang === "bm" ? "Tambah Nilai" : "Top Up"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Honest Guarantee Strip */}
      <div className="rounded-xl border border-white/10 bg-[#10101a] p-4 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-300">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          {lang === "bm"
            ? "Batalkan bila-bila masa. Tiada kontrak panjang."
            : "Cancel anytime. No long-term contracts."}
        </span>
        <span className="flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-400" />
          {lang === "bm"
            ? "Pembayaran FPX & DuitNow tempatan (ToyyibPay / Billplz)"
            : "Local FPX & DuitNow billing (ToyyibPay / Billplz)"}
        </span>
      </div>

      {/* Complete 18-Module Progressive Unlock Table */}
      <div className="rounded-2xl border border-white/10 bg-[#10101a] overflow-hidden">
        <div className="p-5 border-b border-white/10">
          <h3 className="text-base font-bold text-white">
            {lang === "bm"
              ? "Perbandingan Pembukaan 18 Modul & Ciri Mengikut Pelan"
              : "18-Module & Feature Progressive Unlock Comparison"}
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-white/5 text-slate-300">
              <tr>
                <th className="p-3.5 font-semibold">
                  {lang === "bm" ? "Modul AI Mode / Ciri" : "AI Mode Module / Feature"}
                </th>
                <th className="p-3.5 text-center font-semibold">Trial (RM0)</th>
                <th className="p-3.5 text-center font-semibold">Starter (RM39)</th>
                <th className="p-3.5 text-center font-bold text-amber-300">Pro (RM99) ⭐</th>
                <th className="p-3.5 text-center font-semibold">Brand (RM249)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[...AI_MODULES].sort((a, b) => a.id - b.id).map((m) => (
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
              {/* Agency Features Rows */}
              <tr className="bg-amber-500/5">
                <td className="p-3.5 font-bold text-amber-200">
                  {lang === "bm"
                    ? "👑 Ciri Agensi: Tukar Multi-Profil Kedai & Eksport Laporan (.md)"
                    : "👑 Agency Tools: Multi-Store Profiles & Report Export (.md)"}
                </td>
                <td className="p-3.5 text-center"><Lock className="w-3.5 h-3.5 text-slate-600 mx-auto" /></td>
                <td className="p-3.5 text-center"><Lock className="w-3.5 h-3.5 text-slate-600 mx-auto" /></td>
                <td className="p-3.5 text-center"><Lock className="w-3.5 h-3.5 text-slate-600 mx-auto" /></td>
                <td className="p-3.5 text-center"><Check className="w-4 h-4 text-emerald-400 mx-auto" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Short FAQ Section */}
      <div className="rounded-2xl border border-white/10 bg-[#10101a] p-6 space-y-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-amber-400" />
          <h3 className="text-base font-bold text-white">
            {lang === "bm" ? "Soalan Lazim Ringkas (FAQ)" : "Frequently Asked Questions"}
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {faqs.map((item, i) => (
            <div key={i} className="rounded-xl border border-white/5 bg-[#07070e] p-4 space-y-1.5">
              <p className="text-xs font-bold text-amber-200">{item.q}</p>
              <p className="text-xs text-slate-400 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
