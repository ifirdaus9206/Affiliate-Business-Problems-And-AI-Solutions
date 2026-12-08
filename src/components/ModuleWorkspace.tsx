"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Lock,
  Sparkles,
  Copy,
  Check,
  Wand2,
  Crown,
  ArrowRight,
  AlertTriangle,
  Cpu,
  Calculator,
  Camera,
  ImagePlus,
  Trash2,
  Target,
  ChevronDown,
  ChevronUp,
  Coins,
  Download,
  Tag,
} from "lucide-react";
import {
  AiModuleConfig,
  PRODUCT_CATEGORY_PRESETS,
  TARGET_AUDIENCE_PRESETS,
  getModuleById,
} from "@/lib/modules";
import {
  AiTone,
  PLANS,
  PlanId,
  UiLang,
  isModuleUnlocked,
} from "@/lib/plans";
import { t } from "@/lib/i18n";

interface ModuleWorkspaceProps {
  module: AiModuleConfig;
  lang: UiLang;
  currentPlan: PlanId;
  creditsLeft: number;
  profile?: { name: string; niche: string };
  isOwnerMode?: boolean;
  onConsumeCredit: (amount: number) => void;
  onSaveHistory?: (entry: {
    moduleId: number;
    moduleTitle: string;
    productName: string;
    tone: string;
    outputText: string;
    creditsUsed: number;
  }) => void;
  onRequestUpgrade: (targetPlan: PlanId) => void;
  onSelectModule: (moduleId: number) => void;
}

// Empty form (no pre-filled demo text) — selects get their first option as default
function buildInitialInputs(m: AiModuleConfig): Record<string, string> {
  const init: Record<string, string> = {};
  m.fields.forEach((f) => {
    if (f.type === "select" && f.options && f.options.length > 0) {
      init[f.key] = f.options[0].value;
    }
  });
  return init;
}

// Shrink phone photos (often 3–8 MB) so the request stays under Vercel's body limit
function resizeImageToJpeg(file: File, maxSide = 1280, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("read failed"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("decode failed"));
      img.onload = () => {
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("no canvas"));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export default function ModuleWorkspace({
  module,
  lang,
  currentPlan,
  creditsLeft,
  profile,
  isOwnerMode = false,
  onConsumeCredit,
  onSaveHistory,
  onRequestUpgrade,
  onSelectModule,
}: ModuleWorkspaceProps) {
  const txt = t(lang);
  const unlocked = isModuleUnlocked(currentPlan, module.id);
  const reqPlan = PLANS[module.minPlan];

  const [inputs, setInputs] = useState<Record<string, string>>(() => buildInitialInputs(module));
  const [tone, setTone] = useState<AiTone>(lang === "bm" ? "bm_santai" : "en_global");
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState<string>("");
  const [apiMode, setApiMode] = useState<"live" | "demo" | null>(null);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Product photo state (Gallery or Camera)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoBase64, setPhotoBase64] = useState<string | null>(null);
  const [photoMime, setPhotoMime] = useState<string>("image/jpeg");
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  // Target Audience & Product Category 1-button picker state
  const [audienceOpen, setAudienceOpen] = useState(false);
  const [selectedAudiences, setSelectedAudiences] = useState<string[]>([]);
  const [categoryOpen, setCategoryOpen] = useState(false);

  // Multi-token calculation (base module cost + 1 extra token for AI Vision photo)
  const totalTokenCost = module.creditCost + (photoBase64 ? 1 : 0);

  useEffect(() => {
    setInputs(buildInitialInputs(module));
    setOutput("");
    setApiMode(null);
    setErrorMsg(null);
    setPhotoPreview(null);
    setPhotoBase64(null);
    setAudienceOpen(false);
    setSelectedAudiences([]);
    setCategoryOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [module.id]);

  async function handleImageFile(file: File | undefined) {
    if (!file) return;
    try {
      const dataUrl = await resizeImageToJpeg(file);
      setPhotoPreview(dataUrl);
      const commaIdx = dataUrl.indexOf(",");
      if (commaIdx !== -1) {
        setPhotoBase64(dataUrl.slice(commaIdx + 1));
        setPhotoMime("image/jpeg");
      }
    } catch {
      setErrorMsg(
        lang === "bm"
          ? "Gambar tidak dapat dibaca. Cuba gambar JPG/PNG lain."
          : "Could not read the image. Try another JPG/PNG."
      );
    }
  }

  function handleToggleAudience(label: string) {
    setSelectedAudiences((prev) => {
      const exists = prev.includes(label);
      const next = exists ? prev.filter((x) => x !== label) : [...prev, label];
      setInputs((inp) => ({
        ...inp,
        targetAudience: next.join(", "),
      }));
      return next;
    });
  }

  // Live instant math preview specifically for Module #6 (Net-Profit Simulator)
  const sp = Number(inputs.sellingPrice || 0);
  const cogs = Number(inputs.productCost || 0);
  const pf = sp * (Number(inputs.platformFeePct || 0) / 100);
  const aff = sp * (Number(inputs.affiliateCommPct || 0) / 100);
  const ads = Number(inputs.adCostPerOrder || 0);
  const ship = Number(inputs.shippingVoucherCost || 0);
  const totalUnitCost = cogs + pf + aff + ads + ship;
  const netProfitUnit = sp - totalUnitCost;
  const netMarginPct = sp > 0 ? (netProfitUnit / sp) * 100 : 0;

  async function handleGenerate() {
    if (creditsLeft < totalTokenCost) {
      setErrorMsg(
        lang === "bm"
          ? `Baki token tidak mencukupi! Modul ini perlukan ${totalTokenCost} token (baki anda: ${creditsLeft}). Sila naik taraf pelan.`
          : `Not enough tokens! This module needs ${totalTokenCost} tokens (you have ${creditsLeft}). Please upgrade your plan.`
      );
      return;
    }
    // Need at least some real input (typed text) or a product photo
    const hasTypedText = Object.entries(inputs).some(
      ([k, v]) =>
        String(v || "").trim().length > 0 &&
        !module.fields.some((f) => f.key === k && f.type === "select")
    );
    if (!hasTypedText && !photoBase64) {
      setErrorMsg(
        lang === "bm"
          ? "Sila isi maklumat produk atau lampirkan gambar produk dahulu."
          : "Please enter product details or attach a product photo first."
      );
      return;
    }
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          moduleId: module.id,
          tone,
          inputs,
          profile: profile
            ? { name: profile.name, niche: profile.niche }
            : undefined,
          imageBase64: photoBase64 || undefined,
          imageMimeType: photoBase64 ? photoMime : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setOutput(data.output);
      setApiMode(data.mode === "live" ? "live" : "demo");
      onConsumeCredit(totalTokenCost);
      if (onSaveHistory) {
        onSaveHistory({
          moduleId: module.id,
          moduleTitle: module.title[lang],
          productName:
            inputs.productName ||
            inputs.businessName ||
            inputs.creatorHandle ||
            inputs.creatorProfile ||
            module.shortTitle[lang],
          tone,
          outputText: data.output,
          creditsUsed: totalTokenCost,
        });
      }
    } catch (e) {
      setErrorMsg(
        e instanceof Error && e.message && e.message !== "Failed"
          ? e.message
          : lang === "bm"
            ? "Ralat semasa menjana AI Mode. Sila cuba lagi."
            : "Error generating AI response. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleCopy() {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  function handleExportReport() {
    if (!output) return;
    if (!PLANS[currentPlan].canExportReports) {
      onRequestUpgrade("brand");
      return;
    }
    const header = `# Fz AI Laporan — Modul #${module.id}: ${module.title[lang]}\nTarikh: ${new Date().toLocaleString("ms-MY")}\nPelan: ${PLANS[currentPlan].name[lang]}\n\n---\n\n`;
    const blob = new Blob([header + output], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `FzAI-Modul-${module.id}-${module.slug}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  // HIGH-CONVERTING LOCK SCREEN (Blurred Teaser + Upgrade CTA)
  if (!unlocked) {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#14111f] via-[#10101a] to-[#0a0a12] p-6 sm:p-8 relative overflow-hidden">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 border border-amber-400/30 px-3 py-1 text-xs font-bold text-amber-300">
              <Lock className="w-3.5 h-3.5" />
              <span>
                {txt.unlockWith} {reqPlan.name[lang]} (RM{reqPlan.priceMonthly}
                {txt.perMonth})
              </span>
            </div>

            <h1 className="text-2xl font-extrabold text-white">{module.title[lang]}</h1>
            <p className="text-sm text-amber-200/90 font-medium">{module.problemSolved[lang]}</p>
            <p className="text-sm text-slate-300">{module.upsellTeaser[lang]}</p>

            {/* Blurred Value Preview Box */}
            <div className="relative rounded-xl border border-white/10 bg-black/50 p-5 overflow-hidden">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-pink-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  {txt.blurredLabel}
                </span>
                <span className="text-[11px] text-slate-400">Fz AI Mode</span>
              </div>
              <pre className="text-sm text-slate-200 whitespace-pre-wrap font-sans blur-[4px] select-none pointer-events-none leading-relaxed">
                {module.blurredPreview[lang]}
              </pre>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b14] via-[#0b0b14]/50 to-transparent flex items-end justify-center p-4">
                <button
                  onClick={() => onRequestUpgrade(module.minPlan)}
                  className="inline-flex items-center gap-2 rounded-xl fz-gold-gradient px-6 py-3 text-sm font-extrabold text-slate-950 shadow-xl shadow-amber-500/25 hover:brightness-110 transition cursor-pointer"
                >
                  <Crown className="w-4 h-4" />
                  {lang === "bm"
                    ? `Buka Modul Ini — Naik Taraf ke ${reqPlan.name.bm} (RM${reqPlan.priceMonthly}/bln)`
                    : `Unlock Module — Upgrade to ${reqPlan.name.en} (RM${reqPlan.priceMonthly}/mo)`}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Built-in ROI Psychology Callout */}
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3.5 text-xs text-emerald-200 flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                <strong>ROI Fz AI:</strong> {reqPlan.roiNote[lang]}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const nextMod = module.nextSuggestedModuleId
    ? getModuleById(module.nextSuggestedModuleId)
    : null;
  const nextModLocked = nextMod ? !isModuleUnlocked(currentPlan, nextMod.id) : false;
  const hasExplicitAudienceField = module.fields.some((f) => f.key === "targetAudience");

  return (
    <div className="space-y-6">
      {/* Plan Limit + Live Token Balance Bar inside Module Workspace */}
      <div className="rounded-xl border border-white/10 bg-[#0d0d16] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-slate-300">
          {lang === "bm" ? (
            <>
              <strong className="text-amber-300">
                {PLANS[currentPlan].unlockedModules.length} daripada 18 modul
              </strong>{" "}
              dibuka dalam pelan <strong className="text-white">{PLANS[currentPlan].name.bm}</strong>
            </>
          ) : (
            <>
              <strong className="text-amber-300">
                {PLANS[currentPlan].unlockedModules.length} of 18 modules
              </strong>{" "}
              unlocked on <strong className="text-white">{PLANS[currentPlan].name.en}</strong>
            </>
          )}
        </span>
        <div className="flex items-center gap-3">
          <span className="text-slate-300">
            {lang === "bm" ? "Baki Token:" : "Token Balance:"}{" "}
            <strong className="text-emerald-400">
              {creditsLeft} / {PLANS[currentPlan].credits}
            </strong>
          </span>
          <span className="text-slate-400">
            {lang === "bm" ? "Selepas jana:" : "After run:"}{" "}
            <strong
              className={
                creditsLeft - totalTokenCost >= 0 ? "text-amber-300" : "text-rose-400"
              }
            >
              {Math.max(0, creditsLeft - totalTokenCost)} Token
            </strong>
          </span>
        </div>
      </div>

      {/* Module Header */}
      <div className="rounded-2xl border border-white/10 bg-[#10101a] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="rounded-md bg-amber-500/15 px-2 py-0.5 text-xs font-bold text-amber-300">
              Modul #{module.id}
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-pink-500/15 border border-pink-500/30 px-2 py-0.5 text-xs font-bold text-pink-200">
              <Coins className="w-3 h-3" />
              {totalTokenCost} Token
              {photoBase64 ? (lang === "bm" ? " (+1 Foto)" : " (+1 Photo)") : ""}
            </span>
            <span className="text-xs text-slate-400">{module.problemSolved[lang]}</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white">
            {module.title[lang]}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">{module.description[lang]}</p>
        </div>

        <button
          onClick={() => setInputs({ ...buildInitialInputs(module), ...module.sampleInput })}
          className="shrink-0 inline-flex items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-500/20 transition cursor-pointer"
        >
          <Wand2 className="w-3.5 h-3.5" />
          {txt.fillSample}
        </button>
      </div>

      {/* Special Instant Calculator Bar for Module #6 */}
      {module.id === 6 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl border border-white/10 bg-[#10101a] p-3.5">
            <div className="text-[11px] text-slate-400 flex items-center gap-1">
              <Calculator className="w-3.5 h-3.5 text-amber-400" />
              {lang === "bm" ? "Jumlah Kos / Unit" : "Total Cost / Unit"}
            </div>
            <div className="text-lg font-bold text-white mt-1">
              RM{totalUnitCost.toFixed(2)}
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#10101a] p-3.5">
            <div className="text-[11px] text-slate-400">
              {lang === "bm" ? "Untung Bersih / Unit" : "Net Profit / Unit"}
            </div>
            <div
              className={`text-lg font-bold mt-1 ${
                netProfitUnit >= 0 ? "text-emerald-400" : "text-rose-400"
              }`}
            >
              RM{netProfitUnit.toFixed(2)}
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#10101a] p-3.5">
            <div className="text-[11px] text-slate-400">
              {lang === "bm" ? "Margin Bersih (%)" : "Net Margin (%)"}
            </div>
            <div
              className={`text-lg font-bold mt-1 ${
                netMarginPct >= 25
                  ? "text-emerald-400"
                  : netMarginPct >= 10
                    ? "text-amber-400"
                    : "text-rose-400"
              }`}
            >
              {netMarginPct.toFixed(1)}%
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#10101a] p-3.5">
            <div className="text-[11px] text-slate-400">
              {lang === "bm" ? "Untung 100 Unit" : "Profit @ 100 Units"}
            </div>
            <div className="text-lg font-bold text-amber-300 mt-1">
              RM{(netProfitUnit * 100).toFixed(0)}
            </div>
          </div>
        </div>
      )}

      {/* Main Split Workspace: Left Form + Right AI Output */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Input Panel */}
        <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#10101a] p-5 space-y-4">
          {/* Product Photo Upload Box (Gallery + Camera) */}
          <div className="rounded-xl border border-dashed border-amber-500/35 bg-[#07070e] p-3.5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-200 flex items-center gap-1.5">
                <ImagePlus className="w-4 h-4 text-amber-400" />
                {lang === "bm"
                  ? "Gambar Produk (Pilihan • +1 Token AI Vision)"
                  : "Product Photo (Optional • +1 AI Vision Token)"}
              </span>
              {photoPreview && (
                <button
                  type="button"
                  onClick={() => {
                    setPhotoPreview(null);
                    setPhotoBase64(null);
                  }}
                  className="text-[11px] text-rose-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  {lang === "bm" ? "Padam" : "Remove"}
                </button>
              )}
            </div>

            {photoPreview ? (
              <div className="relative rounded-xl overflow-hidden border border-white/10 bg-black flex justify-center">
                <img
                  src={photoPreview}
                  alt="Product preview"
                  className="max-h-40 object-contain"
                />
              </div>
            ) : (
              <p className="text-[11px] text-slate-400 leading-snug">
                {lang === "bm"
                  ? "Gambar jadi rujukan utama: AI baca jenis, nama & saiz produk daripada label."
                  : "The photo is the main reference: AI reads the product type, name & size from the label."}
              </p>
            )}
            {!photoPreview && (
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => galleryInputRef.current?.click()}
                  className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 py-3 px-2 text-xs font-semibold text-slate-200 hover:border-amber-400/50 hover:bg-amber-500/10 transition cursor-pointer"
                >
                  <ImagePlus className="w-5 h-5 text-amber-400" />
                  <span>{lang === "bm" ? "Pilih dari Galeri" : "Choose Gallery"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => cameraInputRef.current?.click()}
                  className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 py-3 px-2 text-xs font-semibold text-slate-200 hover:border-cyan-400/50 hover:bg-cyan-500/10 transition cursor-pointer"
                >
                  <Camera className="w-5 h-5 text-cyan-400" />
                  <span>{lang === "bm" ? "Ambil Foto" : "Take Photo"}</span>
                </button>
              </div>
            )}

            {/* Hidden Native File Inputs for Gallery & Camera */}
            <input
              ref={galleryInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleImageFile(e.target.files?.[0])}
            />
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={(e) => handleImageFile(e.target.files?.[0])}
            />
          </div>

          {/* AI Tone Selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              {txt.aiToneLabel}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  ["bm_santai", txt.aiToneBm],
                  ["manglish", txt.aiToneManglish],
                  ["en_global", txt.aiToneEn],
                ] as [AiTone, string][]
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setTone(val)}
                  className={`rounded-lg px-2 py-2 text-[11px] font-semibold border transition cursor-pointer ${
                    tone === val
                      ? "border-amber-400 bg-amber-500/20 text-amber-200"
                      : "border-white/10 bg-white/5 text-slate-400 hover:text-white"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Module Fields */}
          {module.fields.map((field) => {
            // Special 1-Button Product Category Picker for category / niche fields
            if (field.key === "category" || field.key === "niche") {
              return (
                <div key={field.key} className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-300">
                    {field.label[lang]}
                  </label>
                  <button
                    type="button"
                    onClick={() => setCategoryOpen((v) => !v)}
                    className="w-full flex items-center justify-between rounded-xl border border-cyan-400/40 bg-cyan-500/10 px-3.5 py-2.5 text-xs font-bold text-cyan-200 hover:bg-cyan-500/20 transition cursor-pointer"
                  >
                    <span className="flex items-center gap-2 truncate">
                      <Tag className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span className="truncate">
                        {inputs[field.key]
                          ? inputs[field.key]
                          : lang === "bm"
                            ? "Klik Untuk Pilih Kategori Produk..."
                            : "Click to Select Product Category..."}
                      </span>
                    </span>
                    {categoryOpen ? (
                      <ChevronUp className="w-4 h-4 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 shrink-0" />
                    )}
                  </button>

                  {categoryOpen && (
                    <div className="rounded-xl border border-white/10 bg-[#07070e] p-2.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-56 overflow-y-auto">
                      {PRODUCT_CATEGORY_PRESETS.map((preset) => {
                        const label = preset[lang];
                        const active = inputs[field.key] === label;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => {
                              setInputs((prev) => ({ ...prev, [field.key]: label }));
                              setCategoryOpen(false);
                            }}
                            className={`text-left rounded-lg px-2.5 py-2 text-xs font-medium border transition cursor-pointer flex items-center justify-between gap-1 ${
                              active
                                ? "border-cyan-400 bg-cyan-500/20 text-cyan-100 font-bold"
                                : "border-white/5 bg-white/[0.03] text-slate-300 hover:border-cyan-400/40"
                            }`}
                          >
                            <span className="truncate">{label}</span>
                            {active && <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            // Special 1-Button Target Audience Picker for targetAudience field
            if (field.key === "targetAudience") {
              return (
                <div key={field.key} className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-300">
                    {field.label[lang]}
                  </label>
                  <button
                    type="button"
                    onClick={() => setAudienceOpen((v) => !v)}
                    className="w-full flex items-center justify-between rounded-xl border border-amber-400/40 bg-amber-500/10 px-3.5 py-2.5 text-xs font-bold text-amber-200 hover:bg-amber-500/20 transition cursor-pointer"
                  >
                    <span className="flex items-center gap-2 truncate">
                      <Target className="w-4 h-4 text-amber-400 shrink-0" />
                      <span className="truncate">
                        {inputs.targetAudience
                          ? inputs.targetAudience
                          : lang === "bm"
                            ? "Klik Untuk Pilih Sasaran Pembeli..."
                            : "Click to Select Target Audience..."}
                      </span>
                    </span>
                    {audienceOpen ? (
                      <ChevronUp className="w-4 h-4 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 shrink-0" />
                    )}
                  </button>

                  {audienceOpen && (
                    <div className="rounded-xl border border-white/10 bg-[#07070e] p-2.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-56 overflow-y-auto">
                      {TARGET_AUDIENCE_PRESETS.map((preset) => {
                        const label = preset[lang];
                        const active = selectedAudiences.includes(label);
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => handleToggleAudience(label)}
                            className={`text-left rounded-lg px-2.5 py-2 text-xs font-medium border transition cursor-pointer flex items-center justify-between gap-1 ${
                              active
                                ? "border-emerald-400 bg-emerald-500/20 text-emerald-200 font-bold"
                                : "border-white/5 bg-white/[0.03] text-slate-300 hover:border-amber-400/40"
                            }`}
                          >
                            <span className="truncate">{label}</span>
                            {active && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <div key={field.key}>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {field.label[lang]}
                </label>
                {field.type === "textarea" ? (
                  <textarea
                    rows={3}
                    value={inputs[field.key] || ""}
                    onChange={(e) =>
                      setInputs((prev) => ({ ...prev, [field.key]: e.target.value }))
                    }
                    placeholder={field.placeholder[lang]}
                    className="w-full rounded-xl border border-white/10 bg-[#07070e] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                  />
                ) : field.type === "select" && field.options ? (
                  <select
                    value={inputs[field.key] || field.options[0].value}
                    onChange={(e) =>
                      setInputs((prev) => ({ ...prev, [field.key]: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#07070e] px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                  >
                    {field.options.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label[lang]}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={field.type === "number" ? "number" : "text"}
                    step="any"
                    value={inputs[field.key] || ""}
                    onChange={(e) =>
                      setInputs((prev) => ({ ...prev, [field.key]: e.target.value }))
                    }
                    placeholder={field.placeholder[lang]}
                    className="w-full rounded-xl border border-white/10 bg-[#07070e] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                  />
                )}
              </div>
            );
          })}

          {/* Optional product size / volume / variant — passed to AI so it never invents a size */}
          {module.fields.some((f) => f.key === "productName") && (
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                {lang === "bm"
                  ? "Saiz / Isipadu / Variasi (Pilihan)"
                  : "Size / Volume / Variant (Optional)"}
              </label>
              <input
                type="text"
                value={inputs.productSize || ""}
                onChange={(e) =>
                  setInputs((prev) => ({ ...prev, productSize: e.target.value }))
                }
                placeholder={
                  lang === "bm"
                    ? "Cth: 250ml, 1kg, Saiz L, Set 3 biji"
                    : "e.g., 250ml, 1kg, Size L, Set of 3"
                }
                className="w-full rounded-xl border border-white/10 bg-[#07070e] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>
          )}

          {/* Universal 1-Button Product Category Picker for product modules without explicit category/niche */}
          {module.fields.some((f) => f.key === "productName") &&
            !module.fields.some((f) => f.key === "category" || f.key === "niche") && (
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-300">
                  {lang === "bm"
                    ? "Kategori Produk (Pilih Senarai)"
                    : "Product Category (Pick from List)"}
                </label>
                <button
                  type="button"
                  onClick={() => setCategoryOpen((v) => !v)}
                  className="w-full flex items-center justify-between rounded-xl border border-cyan-400/40 bg-cyan-500/10 px-3.5 py-2.5 text-xs font-bold text-cyan-200 hover:bg-cyan-500/20 transition cursor-pointer"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Tag className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="truncate">
                      {inputs.productCategory
                        ? inputs.productCategory
                        : lang === "bm"
                          ? "Klik Untuk Pilih Kategori Produk..."
                          : "Click to Select Product Category..."}
                    </span>
                  </span>
                  {categoryOpen ? (
                    <ChevronUp className="w-4 h-4 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 shrink-0" />
                  )}
                </button>

                {categoryOpen && (
                  <div className="rounded-xl border border-white/10 bg-[#07070e] p-2.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-56 overflow-y-auto">
                    {PRODUCT_CATEGORY_PRESETS.map((preset) => {
                      const label = preset[lang];
                      const active = inputs.productCategory === label;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => {
                            setInputs((prev) => ({ ...prev, productCategory: label }));
                            setCategoryOpen(false);
                          }}
                          className={`text-left rounded-lg px-2.5 py-2 text-xs font-medium border transition cursor-pointer flex items-center justify-between gap-1 ${
                            active
                              ? "border-cyan-400 bg-cyan-500/20 text-cyan-100 font-bold"
                              : "border-white/5 bg-white/[0.03] text-slate-300 hover:border-cyan-400/40"
                          }`}
                        >
                          <span className="truncate">{label}</span>
                          {active && <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

          {/* Universal 1-Button Target Audience Picker for modules without a built-in targetAudience field */}
          {!hasExplicitAudienceField && (
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-300">
                {lang === "bm" ? "Sasaran Pembeli (Pilih Senarai)" : "Target Audience (Pick from List)"}
              </label>
              <button
                type="button"
                onClick={() => setAudienceOpen((v) => !v)}
                className="w-full flex items-center justify-between rounded-xl border border-amber-400/40 bg-amber-500/10 px-3.5 py-2.5 text-xs font-bold text-amber-200 hover:bg-amber-500/20 transition cursor-pointer"
              >
                <span className="flex items-center gap-2 truncate">
                  <Target className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="truncate">
                    {inputs.targetAudience
                      ? inputs.targetAudience
                      : lang === "bm"
                        ? "Klik Untuk Pilih Sasaran Pembeli..."
                        : "Click to Select Target Audience..."}
                  </span>
                </span>
                {audienceOpen ? (
                  <ChevronUp className="w-4 h-4 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 shrink-0" />
                )}
              </button>

              {audienceOpen && (
                <div className="rounded-xl border border-white/10 bg-[#07070e] p-2.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-56 overflow-y-auto">
                  {TARGET_AUDIENCE_PRESETS.map((preset) => {
                    const label = preset[lang];
                    const active = selectedAudiences.includes(label);
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleToggleAudience(label)}
                        className={`text-left rounded-lg px-2.5 py-2 text-xs font-medium border transition cursor-pointer flex items-center justify-between gap-1 ${
                          active
                            ? "border-emerald-400 bg-emerald-500/20 text-emerald-200 font-bold"
                            : "border-white/5 bg-white/[0.03] text-slate-300 hover:border-amber-400/40"
                        }`}
                      >
                        <span className="truncate">{label}</span>
                        {active && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {errorMsg && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-200 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="rounded-xl border border-white/10 bg-[#07070e] px-3.5 py-2 flex items-center justify-between text-xs">
            <span className="text-slate-400">
              {lang === "bm" ? "Baki Token Semasa:" : "Current Balance:"}{" "}
              <strong className="text-emerald-400">{creditsLeft} Token</strong>
            </span>
            <span className="text-slate-400">
              {lang === "bm" ? "Potongan:" : "Cost:"}{" "}
              <strong className="text-amber-300">-{totalTokenCost} Token</strong>
            </span>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl fz-gold-gradient px-5 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-amber-500/20 hover:brightness-110 disabled:opacity-60 transition cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            {loading
              ? txt.generatingBtn
              : lang === "bm"
                ? `Jana Dengan AI Mode (-${totalTokenCost} Token)`
                : `Generate with AI Mode (-${totalTokenCost} Tokens)`}
          </button>
        </div>

        {/* Right AI Output Panel */}
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#10101a] p-5 flex flex-col">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-amber-400" />
              <span className="text-sm font-bold text-white">{txt.resultTitle}</span>
              {apiMode && isOwnerMode && (
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    apiMode === "live"
                      ? "bg-emerald-500/15 text-emerald-300"
                      : "bg-cyan-500/15 text-cyan-300"
                  }`}
                >
                  {apiMode === "live" ? txt.modeLive : txt.modeDemo}
                </span>
              )}
            </div>

            {output && (
              <div className="flex items-center gap-2">
                <button
                  onClick={handleExportReport}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    PLANS[currentPlan].canExportReports
                      ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25"
                      : "border-amber-500/30 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20"
                  }`}
                >
                  {PLANS[currentPlan].canExportReports ? (
                    <Download className="w-3.5 h-3.5" />
                  ) : (
                    <Lock className="w-3 h-3" />
                  )}
                  <span>
                    {PLANS[currentPlan].canExportReports
                      ? lang === "bm"
                        ? "Eksport Laporan"
                        : "Export Report"
                      : lang === "bm"
                        ? "Eksport (Brand)"
                        : "Export (Brand)"}
                  </span>
                </button>
                <button
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10 transition cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      {txt.copied}
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      {txt.copyResult}
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          <div className="flex-1 min-h-[280px] rounded-xl bg-[#07070e] border border-white/5 p-4 overflow-y-auto">
            {output ? (
              <div className="text-sm text-slate-200 whitespace-pre-wrap leading-relaxed font-sans">
                {output}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 px-6 py-10">
                <Sparkles className="w-8 h-8 text-amber-500/40 mb-3" />
                <p className="text-sm max-w-md">{txt.resultEmpty}</p>
              </div>
            )}
          </div>

          {/* Contextual In-Flow Upsell Trigger after Generation */}
          {output && nextMod && nextModLocked && module.nextUpsellPrompt && (
            <div className="mt-4 rounded-xl border border-amber-500/30 bg-gradient-to-r from-amber-500/15 via-pink-500/10 to-transparent p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs text-amber-100">
                <span className="font-bold text-amber-300">✨ Cadangan Seterusnya: </span>
                {module.nextUpsellPrompt[lang]}
              </div>
              <button
                onClick={() => onSelectModule(nextMod.id)}
                className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-300 transition cursor-pointer"
              >
                <Lock className="w-3 h-3" />
                {nextMod.shortTitle[lang]}
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
