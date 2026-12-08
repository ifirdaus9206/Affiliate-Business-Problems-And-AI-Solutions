"use client";

import React, { useState } from "react";
import { X, Mail, Lock, User, Loader2, ShieldCheck } from "lucide-react";
import { UiLang } from "@/lib/plans";
import { getSupabaseBrowser, isSupabaseConfigured } from "@/lib/supabase";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  source: "supabase" | "local";
}

interface AuthModalProps {
  lang: UiLang;
  onClose: () => void;
  onAuthSuccess: (user: AuthUser) => void;
}

export default function AuthModal({ lang, onClose, onAuthSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || password.length < 6) {
      setError(
        lang === "bm"
          ? "Sila masukkan emel sah dan kata laluan sekurang-kurangnya 6 aksara."
          : "Please enter a valid email and a password of at least 6 characters."
      );
      return;
    }

    setLoading(true);
    try {
      const supabase = getSupabaseBrowser();
      if (supabase && isSupabaseConfigured) {
        if (mode === "signup") {
          const { data, error: signUpErr } = await supabase.auth.signUp({
            email: cleanEmail,
            password,
            options: {
              data: { full_name: name.trim() || cleanEmail.split("@")[0] },
            },
          });
          if (signUpErr) throw signUpErr;
          if (data.user && data.session) {
            onAuthSuccess({
              id: data.user.id,
              email: cleanEmail,
              name: name.trim() || cleanEmail.split("@")[0],
              source: "supabase",
            });
            onClose();
          } else {
            setInfo(
              lang === "bm"
                ? "Akaun dicipta! Sila semak emel anda untuk sahkan pendaftaran, kemudian log masuk."
                : "Account created! Please check your email to confirm, then sign in."
            );
          }
        } else {
          const { data, error: signInErr } = await supabase.auth.signInWithPassword({
            email: cleanEmail,
            password,
          });
          if (signInErr) throw signInErr;
          if (data.user) {
            onAuthSuccess({
              id: data.user.id,
              email: data.user.email || cleanEmail,
              name:
                (data.user.user_metadata?.full_name as string) ||
                cleanEmail.split("@")[0],
              source: "supabase",
            });
            onClose();
          }
        }
      } else {
        // Local session fallback when Supabase env vars are not yet connected on Vercel
        const localUser: AuthUser = {
          id: `local_${btoa(cleanEmail).replace(/[^a-zA-Z0-9]/g, "").slice(0, 12)}`,
          email: cleanEmail,
          name: name.trim() || cleanEmail.split("@")[0],
          source: "local",
        };
        onAuthSuccess(localUser);
        onClose();
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Authentication failed";
      setError(msg);
    } finally {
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

        <div className="flex items-center gap-3">
          <img
            src="/fz-logo.jpg"
            alt="Fz AI"
            className="w-11 h-11 rounded-full object-cover border-2 border-amber-400/80"
          />
          <div>
            <h3 className="text-lg font-extrabold text-white">
              {mode === "login"
                ? lang === "bm"
                  ? "Log Masuk Akaun Fz AI"
                  : "Sign In to Fz AI"
                : lang === "bm"
                  ? "Daftar Akaun Baharu Fz AI"
                  : "Create Your Fz AI Account"}
            </h3>
            <p className="text-xs text-slate-400">
              {lang === "bm"
                ? "Simpan pelan, baki token, profil kedai & sejarah janaan anda."
                : "Sync your plan, token balance, store profiles & saved history."}
            </p>
          </div>
        </div>

        {/* Mode Toggle */}
        <div className="grid grid-cols-2 rounded-xl border border-white/10 bg-[#07070e] p-1">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError(null);
            }}
            className={`rounded-lg py-1.5 text-xs font-bold transition cursor-pointer ${
              mode === "login"
                ? "fz-gold-gradient text-slate-950"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {lang === "bm" ? "Log Masuk" : "Sign In"}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("signup");
              setError(null);
            }}
            className={`rounded-lg py-1.5 text-xs font-bold transition cursor-pointer ${
              mode === "signup"
                ? "fz-gold-gradient text-slate-950"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {lang === "bm" ? "Daftar Percuma" : "Sign Up Free"}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === "signup" && (
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                {lang === "bm" ? "Nama Penuh / Kedai" : "Full Name / Store"}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === "bm" ? "Cth: Ahmad Firdaus" : "e.g., Ahmad Firdaus"}
                  className="w-full rounded-xl border border-white/10 bg-[#07070e] pl-9 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              {lang === "bm" ? "Emel" : "Email"}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@emel.com"
                className="w-full rounded-xl border border-white/10 bg-[#07070e] pl-9 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              {lang === "bm" ? "Kata Laluan (min. 6 aksara)" : "Password (min. 6 chars)"}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-white/10 bg-[#07070e] pl-9 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-2.5 text-xs text-rose-200">
              {error}
            </div>
          )}
          {info && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-2.5 text-xs text-emerald-200">
              {info}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl fz-gold-gradient py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-amber-500/20 hover:brightness-110 disabled:opacity-60 transition cursor-pointer"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {mode === "login"
              ? lang === "bm"
                ? "Log Masuk Sekarang"
                : "Sign In Now"
              : lang === "bm"
                ? "Cipta Akaun & Mula Trial"
                : "Create Account & Start Trial"}
          </button>
        </form>

        <div className="flex items-center gap-1.5 text-[11px] text-slate-400 pt-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>
            {isSupabaseConfigured
              ? lang === "bm"
                ? "Disambung selamat dengan Supabase Auth."
                : "Secured with Supabase Auth."
              : lang === "bm"
                ? "Mod Akaun Tempatan aktif (sambung Supabase di Vercel untuk simpanan awan)."
                : "Local Account Mode active (add Supabase env vars on Vercel for cloud sync)."}
          </span>
        </div>
      </div>
    </div>
  );
}
