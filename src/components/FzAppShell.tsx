"use client";

import React, { useState, useEffect } from "react";
import {
  Crown,
  LayoutDashboard,
  CreditCard,
  Coins,
  Lock,
  CheckCircle2,
  Menu,
  X,
  Globe,
  Flame,
} from "lucide-react";
import { AI_MODULES, getModuleById } from "@/lib/modules";
import {
  PLANS,
  PLAN_ORDER,
  PlanId,
  UiLang,
  isModuleUnlocked,
} from "@/lib/plans";
import { t } from "@/lib/i18n";
import OverviewView from "./OverviewView";
import ModuleWorkspace from "./ModuleWorkspace";
import PricingView from "./PricingView";
import FinanceView from "./FinanceView";
import CheckoutModal from "./CheckoutModal";

type ActiveTab =
  | { type: "overview" }
  | { type: "module"; moduleId: number }
  | { type: "pricing" }
  | { type: "finance" };

export default function FzAppShell() {
  const [lang, setLang] = useState<UiLang>("bm");
  const [currentPlan, setCurrentPlan] = useState<PlanId>("trial");
  const [creditsLeft, setCreditsLeft] = useState<number>(PLANS.trial.credits);
  const [activeTab, setActiveTab] = useState<ActiveTab>({ type: "overview" });
  const [mobileOpen, setMobileOpen] = useState(false);

  // Support direct test links: ?plan=brand | ?demo=all | ?test=all (unlocks 10/10)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const planParam = params.get("plan")?.toLowerCase();
    const demoParam = params.get("demo")?.toLowerCase();
    const testParam = params.get("test")?.toLowerCase();

    if (demoParam === "all" || testParam === "all" || testParam === "10") {
      setCurrentPlan("brand");
      setCreditsLeft(PLANS.brand.credits);
    } else if (
      planParam === "trial" ||
      planParam === "starter" ||
      planParam === "pro" ||
      planParam === "brand"
    ) {
      setCurrentPlan(planParam);
      setCreditsLeft(PLANS[planParam].credits);
    }
  }, []);

  const [checkoutState, setCheckoutState] = useState<{
    planId: PlanId;
    billingCycle: "monthly" | "annual";
  } | null>(null);

  const txt = t(lang);
  const plan = PLANS[currentPlan];
  const creditPct = Math.max(0, Math.min(100, (creditsLeft / plan.credits) * 100));
  const isLowCredits = creditPct <= 25 && currentPlan !== "brand";

  function handleSwitchPlanDemo(newPlan: PlanId) {
    setCurrentPlan(newPlan);
    setCreditsLeft(PLANS[newPlan].credits);
  }

  function handleSelectModule(moduleId: number) {
    setActiveTab({ type: "module", moduleId });
    setMobileOpen(false);
  }

  function handleRequestUpgrade(targetPlan: PlanId) {
    if (targetPlan === "trial") {
      setActiveTab({ type: "pricing" });
    } else {
      setCheckoutState({ planId: targetPlan, billingCycle: "monthly" });
    }
  }

  const contentModules = AI_MODULES.filter((m) => m.category === "content");
  const profitModules = AI_MODULES.filter((m) => m.category === "profit");
  const opsModules = AI_MODULES.filter((m) => m.category === "operations");

  return (
    <div className="min-h-screen flex flex-col bg-[#06060b] text-slate-100">
      {/* Trial 48-Hour Urgency Promotion Banner */}
      {currentPlan === "trial" && (
        <div className="bg-gradient-to-r from-amber-600/25 via-pink-600/25 to-amber-600/25 border-b border-amber-500/30 px-4 py-2">
          <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-2 text-xs">
            <span className="font-medium text-amber-100">{txt.trialBannerText}</span>
            <button
              onClick={() => setCheckoutState({ planId: "pro", billingCycle: "monthly" })}
              className="rounded-lg fz-gold-gradient px-3 py-1 text-[11px] font-extrabold text-slate-950 hover:brightness-110 transition cursor-pointer"
            >
              {txt.trialBannerCta}
            </button>
          </div>
        </div>
      )}

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#080810]/95 backdrop-blur-md">
        <div className="px-4 h-16 sm:h-18 flex items-center justify-between gap-3">
          {/* Left: Mobile Menu + Enlarged Fz Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden rounded-lg p-1.5 text-slate-300 hover:bg-white/10"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setActiveTab({ type: "overview" })}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <img
                src="/fz-logo.jpg"
                alt="Fz AI Logo"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-amber-400/80 shadow-lg shadow-amber-500/30 group-hover:scale-105 transition"
              />
              <div className="text-left leading-tight">
                <div className="text-base sm:text-lg font-black text-white flex items-center gap-1.5">
                  <span className="fz-gold-text">Fz AI</span>
                  <Crown className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-[11px] text-amber-300/85 hidden sm:block">
                  {txt.values}
                </div>
              </div>
            </button>
          </div>

          {/* Right: Demo Plan Switcher (Always visible on mobile & desktop) + Bilingual Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            {/* Quick 1-Tap Unlock 10/10 Test Button when not on Brand */}
            {currentPlan !== "brand" && (
              <button
                onClick={() => handleSwitchPlanDemo("brand")}
                className="inline-flex items-center gap-1 rounded-xl border border-emerald-400/50 bg-emerald-500/15 px-2.5 py-1.5 text-[11px] font-bold text-emerald-300 hover:bg-emerald-500/25 transition cursor-pointer"
                title="Buka semua 10/10 modul untuk ujian"
              >
                <span>🔓 10/10</span>
              </button>
            )}

            {/* Founder Plan Preview Switcher */}
            <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-[#10101a] px-2 py-1">
              <span className="text-[11px] text-slate-400 hidden lg:inline">{txt.demoPlanLabel}</span>
              <select
                value={currentPlan}
                onChange={(e) => handleSwitchPlanDemo(e.target.value as PlanId)}
                className="bg-transparent text-[11px] sm:text-xs font-bold text-amber-300 focus:outline-none cursor-pointer"
              >
                {PLAN_ORDER.map((pid) => (
                  <option key={pid} value={pid} className="bg-[#10101a] text-white">
                    {PLANS[pid].name[lang]} ({PLANS[pid].unlockedModules.length}/10)
                  </option>
                ))}
              </select>
            </div>

            {/* Bilingual Toggle (BM | EN) */}
            <div className="inline-flex items-center rounded-xl border border-white/10 bg-[#10101a] p-0.5">
              <Globe className="w-3.5 h-3.5 text-slate-400 ml-2 mr-1 hidden sm:block" />
              <button
                onClick={() => setLang("bm")}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition cursor-pointer ${
                  lang === "bm"
                    ? "bg-amber-400 text-slate-950"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                🇲🇾 BM
              </button>
              <button
                onClick={() => setLang("en")}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition cursor-pointer ${
                  lang === "en"
                    ? "bg-amber-400 text-slate-950"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                🇬🇧 EN
              </button>
            </div>

            {currentPlan !== "brand" && (
              <button
                onClick={() => setActiveTab({ type: "pricing" })}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-xl fz-gold-gradient px-3.5 py-1.5 text-xs font-extrabold text-slate-950 hover:brightness-110 transition cursor-pointer"
              >
                <Flame className="w-3.5 h-3.5" />
                {txt.upgradeNow}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 flex relative">
        {/* Sidebar */}
        <aside
          className={`${
            mobileOpen ? "fixed inset-y-0 left-0 z-40 block pt-16" : "hidden"
          } lg:block w-64 shrink-0 border-r border-white/10 bg-[#0a0a12] flex flex-col justify-between overflow-y-auto`}
        >
          <div className="p-3.5 space-y-5">
            {/* Core Navigation */}
            <div className="space-y-1">
              <button
                onClick={() => {
                  setActiveTab({ type: "overview" });
                  setMobileOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                  activeTab.type === "overview"
                    ? "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                    : "text-slate-300 hover:bg-white/5"
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>{txt.navOverview}</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab({ type: "pricing" });
                  setMobileOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                  activeTab.type === "pricing"
                    ? "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                    : "text-slate-300 hover:bg-white/5"
                }`}
              >
                <CreditCard className="w-4 h-4" />
                <span>{txt.navPricing}</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab({ type: "finance" });
                  setMobileOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                  activeTab.type === "finance"
                    ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                    : "text-slate-300 hover:bg-white/5"
                }`}
              >
                <Coins className="w-4 h-4 text-emerald-400" />
                <span>{txt.navFinance}</span>
              </button>
            </div>

            {/* 10 AI Mode Modules Grouped */}
            {[
              { label: txt.catContent, list: contentModules },
              { label: txt.catProfit, list: profitModules },
              { label: txt.catOps, list: opsModules },
            ].map((group) => (
              <div key={group.label} className="space-y-1">
                <div className="px-3 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                  {group.label}
                </div>
                {group.list.map((m) => {
                  const unlocked = isModuleUnlocked(currentPlan, m.id);
                  const active =
                    activeTab.type === "module" && activeTab.moduleId === m.id;
                  return (
                    <button
                      key={m.id}
                      onClick={() => handleSelectModule(m.id)}
                      className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition cursor-pointer ${
                        active
                          ? "bg-amber-500/15 text-amber-200 border border-amber-500/30 font-bold"
                          : unlocked
                            ? "text-slate-200 hover:bg-white/5"
                            : "text-slate-500 hover:bg-white/5 hover:text-slate-300"
                      }`}
                    >
                      <span className="truncate">{m.shortTitle[lang]}</span>
                      {unlocked ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-amber-500/70 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Smart Credit Usage Meter + Low Credit Upgrade Nudge */}
          <div className="p-3.5 border-t border-white/10 space-y-3">
            <div className="rounded-xl border border-white/10 bg-[#10101a] p-3 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400">{txt.creditsLabel}</span>
                <span className="font-bold text-white">
                  {creditsLeft} / {plan.credits}
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  style={{ width: `${creditPct}%` }}
                  className={`h-full rounded-full transition-all ${
                    isLowCredits ? "bg-rose-500" : "fz-gold-gradient"
                  }`}
                />
              </div>

              {isLowCredits && (
                <div className="pt-1 text-[11px] text-amber-200 space-y-1.5">
                  <p className="font-bold text-rose-300">{txt.creditsLowTitle}</p>
                  <p className="text-slate-300 leading-snug">{txt.creditsLowBody}</p>
                </div>
              )}

              {currentPlan !== "brand" && (
                <button
                  onClick={() => setActiveTab({ type: "pricing" })}
                  className="w-full rounded-lg fz-gold-gradient py-1.5 text-[11px] font-extrabold text-slate-950 hover:brightness-110 transition cursor-pointer"
                >
                  {txt.upgradeNow}
                </button>
              )}
            </div>
          </div>
        </aside>

        {/* Main Content Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full">
          {activeTab.type === "overview" && (
            <OverviewView
              lang={lang}
              currentPlan={currentPlan}
              creditsLeft={creditsLeft}
              onSelectModule={handleSelectModule}
              onGoPricing={() => setActiveTab({ type: "pricing" })}
              onGoFinance={() => setActiveTab({ type: "finance" })}
            />
          )}

          {activeTab.type === "module" && (
            <ModuleWorkspace
              module={getModuleById(activeTab.moduleId)}
              lang={lang}
              currentPlan={currentPlan}
              creditsLeft={creditsLeft}
              onConsumeCredit={(amount) =>
                setCreditsLeft((c) => Math.max(0, c - amount))
              }
              onRequestUpgrade={handleRequestUpgrade}
              onSelectModule={handleSelectModule}
            />
          )}

          {activeTab.type === "pricing" && (
            <PricingView
              lang={lang}
              currentPlan={currentPlan}
              onSelectCheckout={(planId, billingCycle) =>
                setCheckoutState({ planId, billingCycle })
              }
            />
          )}

          {activeTab.type === "finance" && <FinanceView lang={lang} />}
        </main>
      </div>

      {/* FPX / DuitNow Checkout Modal */}
      {checkoutState && (
        <CheckoutModal
          planId={checkoutState.planId}
          billingCycle={checkoutState.billingCycle}
          lang={lang}
          onClose={() => setCheckoutState(null)}
          onSuccess={(upgradedPlan) => {
            setCurrentPlan(upgradedPlan);
            setCreditsLeft(PLANS[upgradedPlan].credits);
          }}
        />
      )}
    </div>
  );
}
