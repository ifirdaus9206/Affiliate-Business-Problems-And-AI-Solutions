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
} from "lucide-react";
import {
  AI_MODULES,
  MODULE_CATEGORIES,
  getModuleById,
} from "@/lib/modules";
import { UiLang } from "@/lib/plans";
import { t } from "@/lib/i18n";
import { getSupabaseBrowser, isSupabaseConfigured } from "@/lib/supabase";
import OverviewView from "./OverviewView";
import ModuleWorkspace from "./ModuleWorkspace";
import ProfileManager, { StoreProfile } from "./ProfileManager";
import AuthModal, { AuthUser } from "./AuthModal";
import HistoryView, { HistoryItem } from "./HistoryView";

type ActiveTab =
  | { type: "overview" }
  | { type: "module"; moduleId: number }
  | { type: "history" };

const MAX_PROFILES = 10;
const PROFILES_KEY = "fz_ai_profiles_v1";
const ACTIVE_PROFILE_KEY = "fz_ai_active_profile_v1";
const HISTORY_KEY = "fz_ai_history_v1";
const LOCAL_USER_KEY = "fz_ai_local_user_v1";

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
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>([]);
  // Public link is DEMO mode (only Module #3 unlocked; others locked -> fzhab.online).
  // Use ?test=all or ?access=full to unlock all 18/18 modules.
  const [fullAccess, setFullAccess] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const tParam = params.get("test")?.toLowerCase();
    const aParam = params.get("access")?.toLowerCase();
    const dParam = params.get("demo")?.toLowerCase();
    if (tParam === "all" || aParam === "full" || dParam === "all") {
      setFullAccess(true);
    }
  }, []);

  const unlockedIds = useMemo(
    () => (fullAccess ? AI_MODULES.map((m) => m.id) : [3]),
    [fullAccess]
  );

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
        .select("store_profiles")
        .eq("id", userId)
        .single();

      if (prof && Array.isArray(prof.store_profiles) && prof.store_profiles.length > 0) {
        setProfiles(prof.store_profiles as StoreProfile[]);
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
          credits_used: 0,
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

  const activeProfile = profiles.find((p) => p.id === activeProfileId) ?? profiles[0];
  const txt = t(lang);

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
      {/* Top Navigation Bar — Clean, Zero Payment/Paywall Clutter */}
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
            mobileOpen ? "fixed inset-y-0 left-0 z-40 block pt-20" : "hidden"
          } lg:block w-68 shrink-0 border-r border-white/10 bg-[#0a0a12] flex flex-col justify-between overflow-y-auto`}
        >
          <div className="p-3.5 space-y-4">
            {/* Store / Client Profiles (1 profile in Demo, up to 10 in Full Access) */}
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

            {/* All 18 AI Mode Modules Grouped & Sorted Numerically */}
            {sidebarGroups.map((group) => (
              <div key={group.label} className="space-y-1">
                <div className="px-3 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                  {group.label}
                </div>
                {group.list.map((m) => {
                  const unlocked = unlockedIds.includes(m.id);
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
        </aside>

        {/* Main Content Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-32 sm:pb-16 max-w-6xl mx-auto w-full flex flex-col justify-between gap-10">
          {/* Demo Mode Notice Banner */}
          {!fullAccess && (
            <div className="mb-4 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-amber-100">
                {lang === "bm"
                  ? "Mod Demo: 1 daripada 18 modul dibuka (#3 Skrip Viral) untuk ujian percuma. Dapatkan akses penuh semua 18 modul di fzhab.online."
                  : "Demo Mode: 1 of 18 modules unlocked (#3 Viral Script) for free testing. Get full 18-module access at fzhab.online."}
              </span>
              <a
                href="https://fzhab.online"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg fz-gold-gradient px-3 py-1 text-[11px] font-extrabold text-slate-950 hover:brightness-110 transition shrink-0"
              >
                <span>fzhab.online</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}

          <div>
            {activeTab.type === "overview" && (
              <OverviewView
                lang={lang}
                unlockedIds={unlockedIds}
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
                profile={activeProfile}
                onSaveHistory={handleSaveHistory}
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

          {/* Clean Contact Footer (No Billing/Refund Clutter) */}
          <footer className="border-t border-white/10 pt-6 text-xs text-slate-400 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-bold text-amber-300">Fz AI — {txt.tagline}</p>
              <p className="text-slate-400">
                {lang === "bm"
                  ? "18 Modul AI Mode untuk affiliate TikTok Shop, Shopee & peniaga SME Malaysia."
                  : "18 AI Mode Modules for Malaysian TikTok Shop, Shopee affiliates & SME sellers."}
              </p>
            </div>
            <div className="text-left sm:text-right space-y-0.5">
              <p>
                {lang === "bm" ? "Sokongan:" : "Support:"}{" "}
                <span className="text-slate-200">support@fzai.my</span>
              </p>
              <p className="text-[11px] text-slate-500">
                © {new Date().getFullYear()} Bersama Fz. All rights reserved.
              </p>
            </div>
          </footer>
        </main>
      </div>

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
