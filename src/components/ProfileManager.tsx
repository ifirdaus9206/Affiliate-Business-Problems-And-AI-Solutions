"use client";

import React, { useState } from "react";
import { Store, Plus, Pencil, Trash2, Check, X, Lock } from "lucide-react";
import { UiLang } from "@/lib/plans";

export interface StoreProfile {
  id: string;
  name: string;
  niche: string;
}

interface ProfileManagerProps {
  lang: UiLang;
  profiles: StoreProfile[];
  activeId: string;
  maxProfiles: number; // 1 = single store (Starter/Pro), >1 = multi (Brand)
  onSelect: (id: string) => void;
  onSave: (profile: StoreProfile) => void;
  onDelete: (id: string) => void;
  onAddLocked: () => void; // user without multi-profile tries to add -> upsell
}

export default function ProfileManager({
  lang,
  profiles,
  activeId,
  maxProfiles,
  onSelect,
  onSave,
  onDelete,
  onAddLocked,
}: ProfileManagerProps) {
  const active = profiles.find((p) => p.id === activeId) ?? profiles[0];
  const [editing, setEditing] = useState<StoreProfile | null>(null);
  const [isNew, setIsNew] = useState(false);

  const multi = maxProfiles > 1;
  const canAddMore = multi && profiles.length < maxProfiles;

  function startAdd() {
    if (!multi) return onAddLocked();
    if (!canAddMore) return;
    setIsNew(true);
    setEditing({ id: `p_${Date.now()}`, name: "", niche: "" });
  }

  function startEdit() {
    if (!active) return;
    setIsNew(false);
    setEditing({ ...active });
  }

  function commit() {
    if (!editing) return;
    const name = editing.name.trim();
    if (!name) return;
    onSave({ ...editing, name, niche: editing.niche.trim() });
    setEditing(null);
  }

  return (
    <div className="rounded-xl border border-white/10 bg-[#10101a] p-2.5 space-y-2">
      <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase">
        <span className="flex items-center gap-1">
          <Store className="w-3 h-3 text-amber-400" />
          {lang === "bm" ? "Profil Kedai / Klien" : "Store / Client Profile"}
        </span>
        <span className="text-slate-500 normal-case font-medium">
          {profiles.length}/{maxProfiles}
        </span>
      </div>

      {editing ? (
        <div className="space-y-1.5">
          <input
            autoFocus
            value={editing.name}
            onChange={(e) => setEditing({ ...editing, name: e.target.value })}
            placeholder={lang === "bm" ? "Nama kedai / klien" : "Store / client name"}
            className="w-full rounded-lg border border-white/10 bg-[#07070e] px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
          />
          <input
            value={editing.niche}
            onChange={(e) => setEditing({ ...editing, niche: e.target.value })}
            placeholder={
              lang === "bm"
                ? "Niche (cth: Skincare, Gajet, Tudung)"
                : "Niche (e.g., Skincare, Gadgets, Scarves)"
            }
            className="w-full rounded-lg border border-white/10 bg-[#07070e] px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
          />
          <div className="flex gap-1.5">
            <button
              onClick={commit}
              disabled={!editing.name.trim()}
              className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg fz-gold-gradient py-1.5 text-[11px] font-bold text-slate-950 disabled:opacity-50 cursor-pointer"
            >
              <Check className="w-3 h-3" />
              {lang === "bm" ? "Simpan" : "Save"}
            </button>
            <button
              onClick={() => setEditing(null)}
              className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-slate-300 cursor-pointer"
              aria-label="Cancel"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
          {isNew && (
            <p className="text-[10px] text-slate-500">
              {lang === "bm"
                ? "Niche membantu AI menyesuaikan nada & contoh untuk profil ini."
                : "Niche helps AI tailor tone & examples to this profile."}
            </p>
          )}
        </div>
      ) : (
        <>
          {multi && profiles.length > 1 ? (
            <select
              value={active?.id}
              onChange={(e) => onSelect(e.target.value)}
              className="w-full rounded-lg border border-emerald-500/30 bg-[#07070e] px-2.5 py-1.5 text-xs font-semibold text-emerald-200 focus:outline-none cursor-pointer"
            >
              {profiles.map((p) => (
                <option key={p.id} value={p.id} className="bg-[#10101a] text-white">
                  {p.name}
                  {p.niche ? ` — ${p.niche}` : ""}
                </option>
              ))}
            </select>
          ) : (
            <div className="rounded-lg border border-white/5 bg-[#07070e] px-2.5 py-1.5 text-xs text-slate-200 truncate">
              {active?.name}
              {active?.niche ? (
                <span className="text-slate-500"> — {active.niche}</span>
              ) : null}
            </div>
          )}

          <div className="flex gap-1.5">
            <button
              onClick={startEdit}
              className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg border border-white/10 bg-white/5 py-1 text-[11px] font-semibold text-slate-200 hover:border-amber-400/40 cursor-pointer"
            >
              <Pencil className="w-3 h-3" />
              {lang === "bm" ? "Ubah" : "Edit"}
            </button>
            <button
              onClick={startAdd}
              disabled={multi && !canAddMore}
              className={`flex-1 inline-flex items-center justify-center gap-1 rounded-lg border py-1 text-[11px] font-semibold cursor-pointer disabled:opacity-40 ${
                multi
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20"
                  : "border-amber-500/30 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20"
              }`}
            >
              {multi ? <Plus className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
              {lang === "bm" ? "Tambah" : "Add"}
              {!multi && <span className="text-[10px]"> (Brand)</span>}
            </button>
            {multi && profiles.length > 1 && (
              <button
                onClick={() => {
                  if (
                    active &&
                    window.confirm(
                      lang === "bm"
                        ? `Padam profil "${active.name}"?`
                        : `Delete profile "${active.name}"?`
                    )
                  ) {
                    onDelete(active.id);
                  }
                }}
                className="inline-flex items-center justify-center rounded-lg border border-rose-500/30 bg-rose-500/10 px-2 py-1 text-rose-300 hover:bg-rose-500/20 cursor-pointer"
                aria-label="Delete profile"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
