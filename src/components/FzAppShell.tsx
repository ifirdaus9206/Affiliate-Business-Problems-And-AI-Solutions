"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  LayoutDashboard,
  CheckCircle2,
  Lock,
  Menu,
  X,
  Globe,
  Search,
  History,
  LogIn,
  LogOut,
  ExternalLink,
  Clock,
  Coins,
  KeyRound,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  AI_MODULES,
  MODULE_CATEGORIES,
  getModuleById,
} from "@/lib/modules";
import { PLANS, PlanId, UiLang } from "@/lib/plans";
import { t } from "@/lib/i18n";
import { getSupabaseBrowser, isSupabaseConfigured } from "@/lib/supabase";
import OverviewView from "./OverviewView";
import ModuleWorkspace from "./ModuleWorkspace";
import ProfileManager, { StoreProfile } from "./ProfileManager";
import AuthModal, { AuthUser } from "./AuthModal";
import HistoryView, { HistoryItem } from "./HistoryView";
import RedeemModal from "./RedeemModal";

type ActiveTab =
  | { type: "overview" }
  | { type: "module"; moduleId: number }
  | { type: "history" };

// 5 Free Modules unlocked for 7 days (20 Free Tokens)
export const FREE_TRIAL_MODULE_IDS = [2, 3, 4, 12, 13];
const FREE_TRIAL_TOKENS = 20;
const FREE_TRIAL_DAYS = 7;

const MAX_PROFILES = 10;
const PROFILES_KEY = "fz_ai_profiles_v1";
const ACTIVE_PROFILE_KEY = "fz_ai_active_profile_v1";
const HISTORY_KEY = "fz_ai_history_v1";
const LOCAL_USER_KEY = "fz_ai_local_user_v1";
const TRIAL_START_KEY = "fz_free7d_started_at_v2";
const TRIAL_TOKENS_KEY = "fz_free7d_tokens_v2";
const ACTIVE_TIER_KEY = "fz_active_tier_v2";

const SUPPORT_PHONE_DISPLAY = "013-484 1298";
const SUPPORT_TEL_LINK = "tel:+60134841298";
const SUPPORT_WA_LINK =
  "https://wa.me/60134841298?text=Hai%20Fz%20AI%2C%20saya%20perlukan%20bantuan%20berkaitan%20app%20Fz%20AI.";

const DEFAULT_PROFILES: StoreProfile[] = [
  { id: "default", name: "Kedai Saya", niche: "" },
];

export default function FzAppShell() {
  const [lang, setLang] = useState<UiLang>("bm");
  const [activeTab, setActiveTab] = useState<ActiveTab>({ type: "overview" });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarQuery, setSidebarQuery] = useState("");
  const [profiles, setProfiles] = useState<StoreProfile[]>(DEFAULT_PROFILES);
  const [activeProfileId, setActiveProfileId] = useState<string>("default");

  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [redeemModalOpen, setRedeemModalOpen] = useState(false);
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>([]);

  // Active tier: "trial" (5 free modules, 20 tokens / 7 days) or paid tier unlocked via fzhab.online code / Supabase
  const [activeTier, setActiveTier] = useState<PlanId>("trial");
  const [fullAccess, setFullAccess] = useState(false);
  const [tokensLeft, setTokensLeft] = useState<number>(FREE_TRIAL_TOKENS);
  const [trialExpired, setTrialExpired] = useState(false);
  const [trialRemainingText, setTrialRemainingText] = useState<string>("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const tParam = params.get("test")?.toLowerCase();
    const aParam = params.get("access")?.toLowerCase();
    const dParam = params.get("demo")?.toLowerCase();
    if (tParam === "all" || aParam === "full" || dParam === "all") {
      setFullAccess(true);
      setActiveTier("brand");
    } else {
      const savedTier = window.localStorage.getItem(ACTIVE_TIER_KEY) as PlanId | null;
      if (savedTier && (savedTier === "starter" || savedTier === "pro" || savedTier === "brand")) {
        setActiveTier(savedTier);
      }
    }

    // Load persisted tokens (never resets on refresh)
    const savedTokens = window.localStorage.getItem(TRIAL_TOKENS_KEY);
    if (savedTokens !== null && !Number.isNaN(Number(savedTokens))) {
      setTokensLeft(Math.max(0, Number(savedTokens)));
    } else {
      window.localStorage.setItem(TRIAL_TOKENS_KEY, String(FREE_TRIAL_TOKENS));
    }
  }, []);

  // Genuine, non-resetting 7-Day Free Trial countdown
  useEffect(() => {
    if (typeof window === "undefined") return;
    let startMs = Number(window.localStorage.getItem(TRIAL_START_KEY));
    if (!startMs || Number.isNaN(startMs)) {
      startMs = Date.now();
      window.localStorage.setItem(TRIAL_START_KEY, String(startMs));
    }
    const endMs = startMs + FREE_TRIAL_DAYS * 24 * 60 * 60 * 1000;

    const tick = () => {
      const diff = endMs - Date.now();
      if (diff <= 0) {
        setTrialExpired(true);
        setTrialRemainingText(lang === "bm" ? "Tamat tempoh" : "Expired");
      } else {
        setTrialExpired(false);
        const days = Math.floor(diff / (24 * 60 * 60 * 1000));
        const hours = Math.floor((diff % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
        const mins = Math.floor((diff % (60 * 60 * 1000)) / (60 * 1000));
        setTrialRemainingText(
          lang === "bm" ? `${days}h ${hours}j ${mins}m` : `${days}d ${hours}h ${mins}m`
        );
      }
    };

    tick();
    const id = window.setInterval(tick, 60000);
    return () => window.clearInterval(id);
  }, [lang]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const rawProf = window.localStorage.getItem(PROFILES_KEY);
      const savedProf = rawProf ? (JSON.parse(rawProf) as StoreProfile[]) : null;
      if (savedProf && Array.isArray(savedProf) && savedProf.length > 0) {
        setProfiles(savedProf);
        const savedActive = window.localStorage.getItem(ACTIVE_PROFILE_KEY);
        setActiveProfileId(
          savedActive && savedProf.some((p) => p.id === savedActive)
            ? savedActive
            : savedProf[0].id
        );
      }

      const rawHist = window.localStorage.getItem(HISTORY_KEY);
      const savedHist = rawHist ? (JSON.parse(rawHist) as HistoryItem[]) : null;
      if (savedHist && Array.isArray(savedHist)) {
        setHistoryItems(savedHist);
      }

      const rawUser = window.localStorage.getItem(LOCAL_USER_KEY);
      if (rawUser && !isSupabaseConfigured) {
        setAuthUser(JSON.parse(rawUser) as AuthUser);
      }
    } catch {
      /* ignore corrupt storage */
    }

    const supabase = getSupabaseBrowser();
    if (supabase && isSupabaseConfigured) {
      supabase.auth.getUser().then(({ data }) => {
        if (data.user) {
          const u: AuthUser = {
            id: data.user.id,
            email: data.user.email || "",
            name:
              (data.user.user_metadata?.full_name as string) ||
              (data.user.email || "").split("@")[0],
            source: "supabase",
          };
          setAuthUser(u);
          syncFromSupabase(u.id);
        }
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function syncFromSupabase(userId: string) {
    const supabase = getSupabaseBrowser();
    if (!supabase) return;
    try {
      const { data: prof } = await supabase
        .from("profiles")
        .select("plan_id, credits_remaining, store_profiles")
        .eq("id", userId)
        .single();

      if (prof) {
        if (
          !fullAccess &&
          prof.plan_id &&
          (prof.plan_id === "trial" ||
            prof.plan_id === "starter" ||
            prof.plan_id === "pro" ||
            prof.plan_id === "brand")
        ) {
          setActiveTier(prof.plan_id as PlanId);
          try {
            window.localStorage.setItem(ACTIVE_TIER_KEY, prof.plan_id);
          } catch {
            /* ignore */
          }
        }
        if (!fullAccess && typeof prof.credits_remaining === "number") {
          setTokensLeft(Math.max(0, prof.credits_remaining));
          try {
            window.localStorage.setItem(TRIAL_TOKENS_KEY, String(Math.max(0, prof.credits_remaining)));
          } catch {
            /* ignore */
          }
        }
        if (Array.isArray(prof.store_profiles) && prof.store_profiles.length > 0) {
          setProfiles(prof.store_profiles as StoreProfile[]);
        }
      }

      const { data: hist } = await supabase
        .from("generation_history")
        .select("id, module_id, module_title, product_name, ai_tone, output_text, credits_used, created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(50);

      if (hist && hist.length > 0) {
        setHistoryItems(
          hist.map((h) => ({
            id: h.id,
            moduleId: h.module_id,
            moduleTitle: h.module_title,
            productName: h.product_name || "",
            tone: h.ai_tone,
            outputText: h.output_text,
            creditsUsed: h.credits_used,
            createdAt: h.created_at,
          }))
        );
      }
    } catch {
      /* ignore sync errors if schema not yet run */
    }
  }

  function handleConsumeTokens(amount: number) {
    if (fullAccess) return;
    setTokensLeft((prev) => {
      const next = Math.max(0, prev - amount);
      try {
        window.localStorage.setItem(TRIAL_TOKENS_KEY, String(next));
      } catch {
        /* ignore */
      }
      const supabase = getSupabaseBrowser();
      if (supabase && authUser?.source === "supabase") {
        supabase
          .from("profiles")
          .update({ credits_remaining: next })
          .eq("id", authUser.id)
          .then(() => {});
      }
      return next;
    });
  }

  function persistProfiles(next: StoreProfile[], activeId: string) {
    setProfiles(next);
    setActiveProfileId(activeId);
    try {
      window.localStorage.setItem(PROFILES_KEY, JSON.stringify(next));
      window.localStorage.setItem(ACTIVE_PROFILE_KEY, activeId);
    } catch {
      /* ignore */
    }
    const supabase = getSupabaseBrowser();
    if (supabase && authUser?.source === "supabase") {
      supabase
        .from("profiles")
        .update({ store_profiles: next })
        .eq("id", authUser.id)
        .then(() => {});
    }
  }

  function handleSaveProfile(profile: StoreProfile) {
    const exists = profiles.some((p) => p.id === profile.id);
    const next = exists
      ? profiles.map((p) => (p.id === profile.id ? profile : p))
      : [...profiles, profile];
    persistProfiles(next, profile.id);
  }

  function handleDeleteProfile(id: string) {
    if (profiles.length <= 1) return;
    const next = profiles.filter((p) => p.id !== id);
    persistProfiles(next, next[0].id);
  }

  function handleSelectProfile(id: string) {
    persistProfiles(profiles, id);
  }

  function handleSaveHistory(entry: {
    moduleId: number;
    moduleTitle: string;
    productName: string;
    tone: string;
    outputText: string;
    creditsUsed: number;
  }) {
    const newItem: HistoryItem = {
      id: `h_${Date.now()}`,
      ...entry,
      createdAt: new Date().toISOString(),
    };
    setHistoryItems((prev) => {
      const next = [newItem, ...prev].slice(0, 50);
      try {
        window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });

    const supabase = getSupabaseBrowser();
    if (supabase && authUser?.source === "supabase") {
      supabase
        .from("generation_history")
        .insert({
          user_id: authUser.id,
          module_id: entry.moduleId,
          module_title: entry.moduleTitle,
          product_name: entry.productName,
          ai_tone: entry.tone,
          output_text: entry.outputText,
          credits_used: entry.creditsUsed,
        })
        .then(() => {});
    }
  }

  function handleDeleteHistory(id: string) {
    setHistoryItems((prev) => {
      const next = prev.filter((x) => x.id !== id);
      try {
        window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
    const supabase = getSupabaseBrowser();
    if (supabase && authUser?.source === "supabase") {
      supabase.from("generation_history").delete().eq("id", id).then(() => {});
    }
  }

  function handleClearHistory() {
    setHistoryItems([]);
    try {
      window.localStorage.removeItem(HISTORY_KEY);
    } catch {
      /* ignore */
    }
  }

  async function handleLogout() {
    const supabase = getSupabaseBrowser();
    if (supabase && authUser?.source === "supabase") {
      await supabase.auth.signOut();
    }
    try {
      window.localStorage.removeItem(LOCAL_USER_KEY);
    } catch {
      /* ignore */
    }
    setAuthUser(null);
  }

  function handleSelectModule(moduleId: number) {
    setActiveTab({ type: "module", moduleId });
    setMobileOpen(false);
  }

  const unlockedIds = useMemo(() => {
    if (fullAccess) return AI_MODULES.map((m) => m.id);
    if (activeTier === "trial") return FREE_TRIAL_MODULE_IDS;
    return PLANS[activeTier].unlockedModules;
  }, [fullAccess, activeTier]);

  const maxTierTokens = activeTier === "trial" ? FREE_TRIAL_TOKENS : PLANS[activeTier].credits;
  const activeProfile = profiles.find((p) => p.id === activeProfileId) ?? profiles[0];
  const txt = t(lang);
  const tokenPct = Math.max(0, Math.min(100, (tokensLeft / Math.max(1, maxTierTokens)) * 100));
  const isLowTokens = !fullAccess && tokensLeft <= 6;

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

  // Sidebar Psychological Ordering: 5 Free Modules pinned on top, then 13 Pro/Full modules below
  const freeSidebarModules = useMemo(
    () =>
      filteredSidebarModules
        .filter((m) => unlockedIds.includes(m.id))
        .sort((a, b) => a.id - b.id),
    [filteredSidebarModules, unlockedIds]
  );

  const lockedSidebarGroups = useMemo(
    () =>
      MODULE_CATEGORIES.filter((c) => c.id !== "all")
        .map((cat) => ({
          label: cat.label[lang],
          list: filteredSidebarModules
            .filter((m) => m.category === cat.id && !unlockedIds.includes(m.id))
            .sort((a, b) => a.id - b.id),
        }))
        .filter((g) => g.list.length > 0),
    [filteredSidebarModules, unlockedIds, lang]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#06060b] text-slate-100">
      {/* Psychology Top Strip: 7-Day Free Trial + 20 Free Tokens Scarcity & Endowment */}
      {!fullAccess && (
        <div className="bg-gradient-to-r from-emerald-950/80 via-[#151226] to-amber-950/70 border-b border-amber-500/25 px-4 py-2">
          <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-3 text-slate-200">
              <span className="inline-flex items-center gap-1.5 font-bold text-emerald-300">
                <Coins className="w-3.5 h-3.5" />
                {tokensLeft} / {FREE_TRIAL_TOKENS}{" "}
                {lang === "bm" ? "Token Percuma" : "Free Tokens"}
              </span>
              {trialRemainingText && (
                <span className="inline-flex items-center gap-1 text-amber-200">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  {lang === "bm" ? `Baki 7 Hari: ${trialRemainingText}` : `7-Day Pass: ${trialRemainingText}`}
                </span>
              )}
              <span className="hidden md:inline text-slate-400">
                •{" "}
                {lang === "bm"
                  ? "5 Modul Percuma Dibuka • 13 Modul Penuh di fzhab.online"
                  : "5 Free Modules Open • 13 Full Modules at fzhab.online"}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setRedeemModalOpen(true)}
                className="inline-flex items-center gap-1 rounded-lg border border-amber-400/50 bg-amber-500/15 px-2.5 py-1 text-[11px] font-bold text-amber-200 hover:bg-amber-500/25 transition cursor-pointer shrink-0"
              >
                <KeyRound className="w-3 h-3" />
                <span>{lang === "bm" ? "Kod Akses" : "Access Code"}</span>
              </button>
              <a
                href="https://fzhab.online"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg fz-gold-gradient px-3 py-1 text-[11px] font-extrabold text-slate-950 hover:brightness-110 transition shrink-0"
              >
                <span>{lang === "bm" ? "Buka Semua 18 Modul" : "Unlock All 18 Modules"}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#080810]/95 backdrop-blur-md">
        <div className="px-4 h-16 flex items-center justify-between gap-2">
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
                src="/fz-icon-v2.jpg"
                alt="Bersama Fz Logo"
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

          {/* Right: Language Toggle + Auth Login/Logout */}
          <div className="flex items-center gap-2 shrink-0">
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

            {authUser ? (
              <button
                onClick={handleLogout}
                title={`${authUser.email} — ${lang === "bm" ? "Log Keluar" : "Sign Out"}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#10101a] px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:border-rose-400/40 hover:text-rose-200 transition cursor-pointer"
              >
                <span className="hidden sm:inline max-w-[100px] truncate text-emerald-300">
                  {authUser.name}
                </span>
                <LogOut className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={() => setAuthModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-slate-100 hover:border-amber-400/50 transition cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5 text-amber-400" />
                <span>{lang === "bm" ? "Log Masuk" : "Sign In"}</span>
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
            mobileOpen ? "fixed inset-y-0 left-0 z-40 block pt-24" : "hidden"
          } lg:block w-68 shrink-0 border-r border-white/10 bg-[#0a0a12] flex flex-col justify-between overflow-y-auto`}
        >
          <div className="p-3.5 space-y-4">
            {/* Store / Client Profiles */}
            <ProfileManager
              lang={lang}
              profiles={profiles}
              activeId={activeProfileId}
              maxProfiles={fullAccess ? MAX_PROFILES : 1}
              onSelect={handleSelectProfile}
              onSave={handleSaveProfile}
              onDelete={handleDeleteProfile}
              onAddLocked={() => window.open("https://fzhab.online", "_blank")}
            />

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
                  setActiveTab({ type: "history" });
                  setMobileOpen(false);
                }}
                className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                  activeTab.type === "history"
                    ? "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                    : "text-slate-300 hover:bg-white/5"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <History className="w-4 h-4 text-cyan-400" />
                  <span>{lang === "bm" ? "Sejarah Janaan" : "Saved History"}</span>
                </span>
                {historyItems.length > 0 && (
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold text-slate-200">
                    {historyItems.length}
                  </span>
                )}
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

            {/* Pinned Section 1: 5 Free Modules on Top */}
            {freeSidebarModules.length > 0 && (
              <div className="space-y-1">
                <div className="px-3 text-[10px] font-extrabold tracking-wider text-emerald-400 uppercase">
                  {fullAccess
                    ? lang === "bm"
                      ? "SEMUA 18 MODUL AKTIF"
                      : "ALL 18 MODULES ACTIVE"
                    : lang === "bm"
                      ? "🎁 5 MODUL PERCUMA (7 HARI)"
                      : "🎁 5 FREE MODULES (7 DAYS)"}
                </div>
                {freeSidebarModules.map((m) => {
                  const active =
                    activeTab.type === "module" && activeTab.moduleId === m.id;
                  return (
                    <button
                      key={m.id}
                      onClick={() => handleSelectModule(m.id)}
                      className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                        active
                          ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/40"
                          : "text-slate-100 hover:bg-white/5"
                      }`}
                    >
                      <span className="truncate">{m.shortTitle[lang]}</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    </button>
                  );
                })}
              </div>
            )}

            {/* Section 2: 13 Locked Pro/Full Modules */}
            {lockedSidebarGroups.map((group) => (
              <div key={group.label} className="space-y-1">
                <div className="px-3 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                  🔒 {group.label}
                </div>
                {group.list.map((m) => {
                  const active =
                    activeTab.type === "module" && activeTab.moduleId === m.id;
                  return (
                    <button
                      key={m.id}
                      onClick={() => handleSelectModule(m.id)}
                      className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition cursor-pointer ${
                        active
                          ? "bg-amber-500/15 text-amber-200 border border-amber-500/30 font-bold"
                          : "text-slate-500 hover:bg-white/5 hover:text-slate-300"
                      }`}
                    >
                      <span className="truncate">{m.shortTitle[lang]}</span>
                      <Lock className="w-3.5 h-3.5 text-amber-500/70 shrink-0" />
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Sidebar Support + Token Meter */}
          <div className="p-3.5 border-t border-white/10 space-y-2.5">
            {!fullAccess && (
              <div className="rounded-xl border border-white/10 bg-[#10101a] p-3 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">
                    {activeTier === "trial"
                      ? lang === "bm"
                        ? "Baki Token Percuma"
                        : "Free Tokens Left"
                      : `${PLANS[activeTier].name[lang]}`}
                  </span>
                  <span className="font-bold text-white">
                    {tokensLeft} / {maxTierTokens}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    style={{ width: `${tokenPct}%` }}
                    className={`h-full rounded-full transition-all ${
                      isLowTokens ? "bg-rose-500" : "fz-gold-gradient"
                    }`}
                  />
                </div>
                {isLowTokens && (
                  <p className="text-[11px] text-rose-300 font-semibold leading-snug">
                    {lang === "bm"
                      ? "Token hampir habis! Teruskan akses penuh di fzhab.online."
                      : "Tokens running low! Continue full access at fzhab.online."}
                  </p>
                )}
                <div className="flex gap-1.5">
                  <button
                    onClick={() => setRedeemModalOpen(true)}
                    className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg border border-amber-400/40 bg-amber-500/10 py-1.5 text-[10px] font-bold text-amber-200 hover:bg-amber-500/20 transition cursor-pointer"
                  >
                    <KeyRound className="w-3 h-3" />
                    <span>{lang === "bm" ? "Kod Akses" : "Code"}</span>
                  </button>
                  <a
                    href="https://fzhab.online"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg fz-gold-gradient py-1.5 text-[10px] font-extrabold text-slate-950 hover:brightness-110 transition"
                  >
                    <span>fzhab.online</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            )}

            {/* Direct WhatsApp / Call Support Card (013-484 1298) */}
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-950/25 p-3 space-y-2">
              <p className="text-[11px] font-bold text-emerald-300">
                {lang === "bm" ? "Ada Masalah Di App?" : "Need Help With The App?"}
              </p>
              <div className="flex gap-1.5">
                <a
                  href={SUPPORT_WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-emerald-500 py-1.5 text-[11px] font-extrabold text-slate-950 hover:bg-emerald-400 transition"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={SUPPORT_TEL_LINK}
                  className="inline-flex items-center justify-center gap-1 rounded-lg border border-emerald-400/40 bg-emerald-500/10 px-2.5 py-1.5 text-[11px] font-bold text-emerald-200 hover:bg-emerald-500/20 transition"
                >
                  <Phone className="w-3 h-3" />
                  <span>{SUPPORT_PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-32 sm:pb-16 max-w-6xl mx-auto w-full flex flex-col justify-between gap-10">
          <div>
            {activeTab.type === "overview" && (
              <OverviewView
                lang={lang}
                unlockedIds={unlockedIds}
                fullAccess={fullAccess}
                tokensLeft={tokensLeft}
                maxTokens={maxTierTokens}
                trialRemainingText={trialRemainingText}
                historyCount={historyItems.length}
                onSelectModule={handleSelectModule}
                onGoHistory={() => setActiveTab({ type: "history" })}
              />
            )}

            {activeTab.type === "module" && (
              <ModuleWorkspace
                module={getModuleById(activeTab.moduleId)}
                lang={lang}
                unlocked={unlockedIds.includes(activeTab.moduleId)}
                fullAccess={fullAccess}
                tokensLeft={tokensLeft}
                maxTokens={maxTierTokens}
                trialExpired={activeTier === "trial" && trialExpired}
                profile={activeProfile}
                onConsumeTokens={handleConsumeTokens}
                onSaveHistory={handleSaveHistory}
                onSelectModule={handleSelectModule}
              />
            )}

            {activeTab.type === "history" && (
              <HistoryView
                lang={lang}
                items={historyItems}
                onDeleteItem={handleDeleteHistory}
                onClearAll={handleClearHistory}
              />
            )}
          </div>

          {/* Clean Contact Footer with WhatsApp & Phone 013-484 1298 */}
          <footer className="border-t border-white/10 pt-6 text-xs text-slate-400 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-bold text-amber-300">Fz AI — {txt.tagline}</p>
              <p className="text-slate-400">
                {lang === "bm"
                  ? "18 Modul AI Mode untuk affiliate TikTok Shop, Shopee & peniaga SME Malaysia."
                  : "18 AI Mode Modules for Malaysian TikTok Shop, Shopee affiliates & SME sellers."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:justify-end">
              <a
                href={SUPPORT_WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-extrabold text-slate-950 hover:bg-emerald-400 transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Bantuan ({SUPPORT_PHONE_DISPLAY})</span>
              </a>
              <a
                href={SUPPORT_TEL_LINK}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-slate-200 hover:border-amber-400/50 transition"
              >
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>{lang === "bm" ? "Hubungi" : "Call"}</span>
              </a>
            </div>
          </footer>
        </main>
      </div>

      {/* Redeem Plan Access Code Modal */}
      {redeemModalOpen && (
        <RedeemModal
          lang={lang}
          userId={authUser?.id}
          onClose={() => setRedeemModalOpen(false)}
          onUnlocked={(planId, credits) => {
            setActiveTier(planId);
            setTokensLeft(credits);
            try {
              window.localStorage.setItem(ACTIVE_TIER_KEY, planId);
              window.localStorage.setItem(TRIAL_TOKENS_KEY, String(credits));
            } catch {
              /* ignore */
            }
            const supabase = getSupabaseBrowser();
            if (supabase && authUser?.source === "supabase") {
              supabase
                .from("profiles")
                .update({ plan_id: planId, credits_remaining: credits })
                .eq("id", authUser.id)
                .then(() => {});
            }
          }}
        />
      )}

      {/* Auth Modal */}
      {authModalOpen && (
        <AuthModal
          lang={lang}
          onClose={() => setAuthModalOpen(false)}
          onAuthSuccess={(user) => {
            setAuthUser(user);
            if (user.source === "local") {
              try {
                window.localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(user));
              } catch {
                /* ignore */
              }
            } else {
              syncFromSupabase(user.id);
            }
          }}
        />
      )}
    </div>
  );
}
