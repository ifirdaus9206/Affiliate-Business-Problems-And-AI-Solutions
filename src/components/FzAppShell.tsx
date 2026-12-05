"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  LayoutDashboard,
  CreditCard,
  Coins,
  Lock,
  CheckCircle2,
  Menu,
  X,
  Globe,
  Flame,
  Search,
  Store,
  ShieldCheck,
} from "lucide-react";
import {
  AI_MODULES,
  MODULE_CATEGORIES,
  getModuleById,
} from "@/lib/modules";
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

const STORE_PROFILES = [
  "Kedai Utama (Fz Store)",
  "Klien 2 — Skincare & Beauty",
  "Klien 3 — Gajet & Rumah",
];

export default function FzAppShell() {
  const [lang, setLang] = useState<UiLang>("bm");
  const [currentPlan, setCurrentPlan] = useState<PlanId>("trial");
  const [creditsLeft, setCreditsLeft] = useState<number>(PLANS.trial.credits);
  const [activeTab, setActiveTab] = useState<ActiveTab>({ type: "overview" });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarQuery, setSidebarQuery] = useState("");
  const [activeStore, setActiveStore] = useState(STORE_PROFILES[0]);
  const [trialRemainingText, setTrialRemainingText] = useState<string>("");
  // Only true when opened with ?test=all / ?demo=all / ?plan=... (Founder Test Mode)
  const [isTestMode, setIsTestMode] = useState(false);

  const [checkoutState, setCheckoutState] = useState<{
    planId: PlanId;
    billingCycle: "monthly" | "annual";
    introPriceRM?: number;
  } | null>(null);

  // Support Founder Test links: ?test=all | ?demo=all | ?plan=trial|starter|pro|brand
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const planParam = params.get("plan")?.toLowerCase();
    const demoParam = params.get("demo")?.toLowerCase();
    const testParam = params.get("test")?.toLowerCase();

    if (demoParam === "all" || testParam === "all" || testParam === "18" || testParam === "10") {
      setIsTestMode(true);
      setCurrentPlan("brand");
      setCreditsLeft(PLANS.brand.credits);
    } else if (
      planParam === "trial" ||
      planParam === "starter" ||
      planParam === "pro" ||
      planParam === "brand"
    ) {
      setIsTestMode(true);
      setCurrentPlan(planParam);
      setCreditsLeft(PLANS[planParam].credits);
    }
  }, []);

  // Genuine, non-resetting 7-day Trial Timer persisted in localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;
    const KEY = "fz_ai_trial_started_at";
    let startMs = Number(window.localStorage.getItem(KEY));
    if (!startMs || Number.isNaN(startMs)) {
      startMs = Date.now();
      window.localStorage.setItem(KEY, String(startMs));
    }
    const endMs = startMs + 7 * 24 * 60 * 60 * 1000;

    const updateTimer = () => {
      const diff = Math.max(0, endMs - Date.now());
      const days = Math.floor(diff / (24 * 60 * 60 * 1000));
      const hours = Math.floor((diff % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
      const mins = Math.floor((diff % (60 * 60 * 1000)) / (60 * 1000));
      if (diff <= 0) {
        setTrialRemainingText(lang === "bm" ? "Tamat tempoh" : "Expired");
      } else {
        setTrialRemainingText(
          lang === "bm" ? `${days}h ${hours}j ${mins}m` : `${days}d ${hours}h ${mins}m`
        );
      }
    };

    updateTimer();
    const timer = window.setInterval(updateTimer, 60000);
    return () => window.clearInterval(timer);
  }, [lang]);

  const txt = t(lang);
  const plan = PLANS[currentPlan];
  const totalModules = AI_MODULES.length;
  const unlockedCount = plan.unlockedModules.length;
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
      const introPriceRM =
        currentPlan === "trial" && targetPlan === "pro" ? 79 : undefined;
      setCheckoutState({ planId: targetPlan, billingCycle: "monthly", introPriceRM });
    }
  }

  const filteredSidebarModules = useMemo(() => {
    const q = sidebarQuery.trim().toLowerCase();
    if (!q) return AI_MODULES;
    return AI_MODULES.filter(
      (m) =>
        m.title.bm.toLowerCase().includes(q) ||
        m.title.en.toLowerCase().includes(q) ||
        m.shortTitle.bm.toLowerCase().includes(q) ||
        String(m.id) === q
    );
  }, [sidebarQuery]);

  const sidebarGroups = MODULE_CATEGORIES.filter((c) => c.id !== "all")
    .map((cat) => ({
      label: cat.label[lang],
      list: filteredSidebarModules
        .filter((m) => m.category === cat.id)
        .sort((a, b) => a.id - b.id),
    }))
    .filter((g) => g.list.length > 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#06060b] text-slate-100">
      {/* Real Persisted 7-Day Trial Banner */}
      {currentPlan === "trial" && trialRemainingText && (
        <div className="bg-gradient-to-r from-amber-600/20 via-pink-600/20 to-amber-600/20 border-b border-amber-500/30 px-4 py-2">
          <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-2 text-xs">
            <span className="font-medium text-amber-100">
              {lang === "bm"
                ? `Baki Trial 7 Hari: ${trialRemainingText} — Naik taraf ke Pro (14 modul) pada harga intro RM79 bulan pertama (kemudian RM99/bln).`
                : `7-Day Trial left: ${trialRemainingText} — Upgrade to Pro (14 modules) at intro RM79 month 1 (then RM99/mo).`}
            </span>
            <button
              onClick={() =>
                setCheckoutState({ planId: "pro", billingCycle: "monthly", introPriceRM: 79 })
              }
              className="rounded-lg fz-gold-gradient px-3 py-1 text-[11px] font-extrabold text-slate-950 hover:brightness-110 transition cursor-pointer"
            >
              {txt.trialBannerCta}
            </button>
          </div>
        </div>
      )}

      {/* Top Navigation Bar — Clean Logo (No Confusing Crown) + Locked Paid Upgrades */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#080810]/95 backdrop-blur-md">
        <div className="px-4 h-16 flex items-center justify-between gap-2">
          {/* Left: Mobile Menu + Enlarged Fz Brand Logo */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden rounded-lg p-1.5 text-slate-300 hover:bg-white/10 shrink-0"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setActiveTab({ type: "overview" })}
              className="flex items-center gap-2.5 cursor-pointer group shrink-0"
            >
              <img
                src="/fz-logo.jpg"
                alt="Fz AI Logo"
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-amber-400/80 shadow-lg shadow-amber-500/30 group-hover:scale-105 transition"
              />
              <div className="text-left leading-tight">
                <div className="text-base sm:text-lg font-black text-white">
                  <span className="fz-gold-text">Fz AI</span>
                </div>
                <div className="text-[10px] sm:text-[11px] text-amber-300/85 hidden sm:block">
                  {txt.values}
                </div>
              </div>
            </button>
          </div>

          {/* Right: Active Plan Status (Read-Only for Customers) + Language Toggle + Paid Upgrade CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden md:flex items-center gap-2 rounded-xl border border-white/10 bg-[#10101a] px-3 py-1.5 text-xs">
              <span className="text-slate-400">{lang === "bm" ? "Pelan:" : "Plan:"}</span>
              <span className="font-bold text-amber-300">{plan.name[lang]}</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-200 font-medium">
                {unlockedCount} / {totalModules} {lang === "bm" ? "modul" : "modules"}
              </span>
            </div>

            <div className="inline-flex items-center rounded-xl border border-white/10 bg-[#10101a] p-0.5">
              <Globe className="w-3.5 h-3.5 text-slate-400 ml-2 mr-1 hidden sm:block" />
              <button
                onClick={() => setLang("bm")}
                className={`rounded-lg px-2 py-1 text-xs font-bold transition cursor-pointer ${
                  lang === "bm"
                    ? "bg-amber-400 text-slate-950"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                🇲🇾 BM
              </button>
              <button
                onClick={() => setLang("en")}
                className={`rounded-lg px-2 py-1 text-xs font-bold transition cursor-pointer ${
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
                className="inline-flex items-center gap-1 rounded-xl fz-gold-gradient px-3 py-1.5 text-xs font-extrabold text-slate-950 hover:brightness-110 transition cursor-pointer"
              >
                <Flame className="w-3.5 h-3.5 hidden sm:block" />
                {txt.upgradeNow}
              </button>
            )}
          </div>
        </div>

        {/* Clean Plan Limit Status Bar on Mobile (Read-Only for Normal Customers) */}
        <div className="md:hidden border-t border-white/5 bg-[#0c0c15] px-4 py-1.5 flex items-center justify-between gap-2 text-[11px]">
          <span className="text-slate-300">
            {lang === "bm" ? (
              <>
                <strong className="text-amber-300">{unlockedCount} daripada {totalModules} modul</strong> dibuka dalam pelan <strong className="text-white">{plan.name.bm}</strong>
              </>
            ) : (
              <>
                <strong className="text-amber-300">{unlockedCount} of {totalModules} modules</strong> unlocked on <strong className="text-white">{plan.name.en}</strong>
              </>
            )}
          </span>
          <span className="text-emerald-400 font-bold shrink-0">
            {creditsLeft} Token
          </span>
        </div>

        {/* Founder Test Mode Bar — ONLY visible when opened via ?test=all or ?plan=... */}
        {isTestMode && (
          <div className="border-t border-emerald-500/30 bg-emerald-950/40 px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="text-emerald-300 font-semibold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              {lang === "bm"
                ? "Mod Ujian Pemilik (Pelanggan biasa tidak nampak bar ini):"
                : "Owner Test Mode (Hidden from regular customers):"}
            </span>
            <div className="flex items-center gap-1.5">
              {PLAN_ORDER.map((pid) => (
                <button
                  key={pid}
                  onClick={() => handleSwitchPlanDemo(pid)}
                  className={`rounded-md px-2 py-0.5 text-[11px] font-bold border transition cursor-pointer ${
                    currentPlan === pid
                      ? "border-amber-400 bg-amber-400 text-slate-950"
                      : "border-white/15 bg-black/40 text-slate-200 hover:border-amber-400/50"
                  }`}
                >
                  {PLANS[pid].name[lang]} ({PLANS[pid].unlockedModules.length} modul)
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Layout */}
      <div className="flex-1 flex relative">
        {/* Sidebar */}
        <aside
          className={`${
            mobileOpen ? "fixed inset-y-0 left-0 z-40 block pt-24" : "hidden"
          } lg:block w-68 shrink-0 border-r border-white/10 bg-[#0a0a12] flex flex-col justify-between overflow-y-auto`}
        >
          <div className="p-3.5 space-y-4">
            {/* Multi-Store Profile Switcher (Brand / Agency Feature) */}
            <div className="rounded-xl border border-white/10 bg-[#10101a] p-2.5 space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase">
                <span className="flex items-center gap-1">
                  <Store className="w-3 h-3 text-amber-400" />
                  {lang === "bm" ? "Profil Kedai / Klien" : "Store / Client Profile"}
                </span>
                {!plan.canSwitchProfiles && (
                  <span className="text-amber-300 flex items-center gap-0.5">
                    <Lock className="w-2.5 h-2.5" /> Brand
                  </span>
                )}
              </div>
              {plan.canSwitchProfiles ? (
                <select
                  value={activeStore}
                  onChange={(e) => setActiveStore(e.target.value)}
                  className="w-full rounded-lg border border-emerald-500/30 bg-[#07070e] px-2.5 py-1.5 text-xs font-semibold text-emerald-200 focus:outline-none cursor-pointer"
                >
                  {STORE_PROFILES.map((s) => (
                    <option key={s} value={s} className="bg-[#10101a] text-white">
                      {s}
                    </option>
                  ))}
                </select>
              ) : (
                <button
                  onClick={() => setActiveTab({ type: "pricing" })}
                  className="w-full text-left rounded-lg border border-white/5 bg-[#07070e] px-2.5 py-1.5 text-[11px] text-slate-300 hover:border-amber-400/40 transition cursor-pointer flex items-center justify-between"
                >
                  <span className="truncate">{STORE_PROFILES[0]}</span>
                  <span className="text-[10px] text-amber-400 font-bold">+Multi</span>
                </button>
              )}
            </div>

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

            {/* Sidebar Quick Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={sidebarQuery}
                onChange={(e) => setSidebarQuery(e.target.value)}
                placeholder={lang === "bm" ? "Cari 18 modul..." : "Search 18 modules..."}
                className="w-full rounded-lg border border-white/10 bg-[#10101a] pl-8 pr-2.5 py-1.5 text-[11px] text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>

            {/* 18 AI Mode Modules Grouped & Sorted Numerically */}
            {sidebarGroups.map((group) => (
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

          {/* Smart Credit Usage Meter */}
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

        {/* Main Content Viewport — Safe bottom & right breathing room on mobile */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-32 sm:pb-16 max-w-6xl mx-auto w-full flex flex-col justify-between gap-10">
          <div>
            {activeTab.type === "overview" && (
              <OverviewView
                lang={lang}
                currentPlan={currentPlan}
                creditsLeft={creditsLeft}
                onSelectModule={handleSelectModule}
                onGoPricing={() => setActiveTab({ type: "pricing" })}
                onGoFinance={() => setActiveTab({ type: "finance" })}
                onSelectCheckout={(planId, billingCycle) =>
                  setCheckoutState({
                    planId,
                    billingCycle,
                    introPriceRM:
                      currentPlan === "trial" && planId === "pro" && billingCycle === "monthly"
                        ? 79
                        : undefined,
                  })
                }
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
                  setCheckoutState({
                    planId,
                    billingCycle,
                    introPriceRM:
                      currentPlan === "trial" && planId === "pro" && billingCycle === "monthly"
                        ? 79
                        : undefined,
                  })
                }
              />
            )}

            {activeTab.type === "finance" && <FinanceView lang={lang} />}
          </div>

          {/* Official Trust, Refund Policy & Contact Footer */}
          <footer className="border-t border-white/10 pt-6 text-xs text-slate-400 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-1.5">
              <p className="font-bold text-amber-300">Fz AI — {txt.tagline}</p>
              <p className="leading-relaxed">
                {lang === "bm"
                  ? "Dibina khusus untuk membantu affiliate TikTok Shop, Shopee & peniaga SME Malaysia bekerja lebih pantas, patuh peraturan dan menjaga margin untung."
                  : "Purpose-built for Malaysian TikTok Shop, Shopee affiliates & SME sellers to work faster, stay compliant, and protect net margins."}
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="font-bold text-white">
                {lang === "bm" ? "Dasar Pembatalan & Bayaran Balik" : "Cancellation & Refund Policy"}
              </p>
              <p className="leading-relaxed">
                {lang === "bm"
                  ? "Tiada kontrak panjang — batalkan langganan bila-bila masa sebelum kitaran bil seterusnya. Jaminan pulangan wang 7 hari sekiranya berlaku isu teknikal yang tidak dapat diselesaikan."
                  : "No long-term lock-in — cancel anytime before the next billing cycle. 7-day refund guarantee for unresolved technical issues."}
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="font-bold text-white">
                {lang === "bm" ? "Hubungi Sokongan Fz AI" : "Contact Fz AI Support"}
              </p>
              <p>Emel: <span className="text-slate-200">support@fzai.my</span></p>
              <p>
                {lang === "bm"
                  ? "Waktu Sokongan: Isnin – Jumaat, 9:00 pagi – 6:00 petang (MYT)"
                  : "Support Hours: Mon – Fri, 9:00 AM – 6:00 PM (MYT)"}
              </p>
              <p className="text-[11px] text-slate-500 pt-1">
                © {new Date().getFullYear()} Fz AI Malaysia. All rights reserved.
              </p>
            </div>
          </footer>
        </main>
      </div>

      {/* FPX / DuitNow Checkout Modal */}
      {checkoutState && (
        <CheckoutModal
          planId={checkoutState.planId}
          billingCycle={checkoutState.billingCycle}
          introPriceRM={checkoutState.introPriceRM}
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
