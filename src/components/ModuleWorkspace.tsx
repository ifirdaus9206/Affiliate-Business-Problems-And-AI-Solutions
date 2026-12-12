"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Sparkles,
  Copy,
  Check,
  Wand2,
  AlertTriangle,
  Cpu,
  Calculator,
  Camera,
  ImagePlus,
  Trash2,
  Target,
  ChevronDown,
  ChevronUp,
  Download,
  Tag,
  Lock,
  ExternalLink,
  Coins,
  ArrowRight,
} from "lucide-react";
import {
  AiModuleConfig,
  PRODUCT_CATEGORY_PRESETS,
  TARGET_AUDIENCE_PRESETS,
  getModuleById,
} from "@/lib/modules";
import { AiTone, UiLang } from "@/lib/plans";
import { t } from "@/lib/i18n";

interface ModuleWorkspaceProps {
  module: AiModuleConfig;
  lang: UiLang;
  unlocked: boolean;
  fullAccess: boolean;
  tokensLeft: number;
  maxTokens: number;
  trialExpired: boolean;
  profile?: { name: string; niche: string };
  onConsumeTokens: (amount: number) => void;
  onSaveHistory?: (entry: {
    moduleId: number;
    moduleTitle: string;
    productName: string;
    tone: string;
    outputText: string;
    creditsUsed: number;
  }) => void;
  onSelectModule: (moduleId: number) => void;
}

function buildInitialInputs(m: AiModuleConfig): Record<string, string> {
  const init: Record<string, string> = {};
  m.fields.forEach((f) => {
    if (f.type === "select" && f.options && f.options.length > 0) {
      init[f.key] = f.options[0].value;
    }
  });
  return init;
}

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
  unlocked,
  fullAccess,
  tokensLeft,
  maxTokens,
  trialExpired,
  profile,
  onConsumeTokens,
  onSaveHistory,
  onSelectModule,
}: ModuleWorkspaceProps) {
  const txt = t(lang);

  const [inputs, setInputs] = useState<Record<string, string>>(() => buildInitialInputs(module));
  const [tone, setTone] = useState<AiTone>(lang === "bm" ? "bm_santai" : "en_global");
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoBase64, setPhotoBase64] = useState<string | null>(null);
  const [photoMime, setPhotoMime] = useState<string>("image/jpeg");
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const [audienceOpen, setAudienceOpen] = useState(false);
  const [selectedAudiences, setSelectedAudiences] = useState<string[]>([]);
  const [categoryOpen, setCategoryOpen] = useState(false);

  const totalTokenCost = module.creditCost + (photoBase64 ? 1 : 0);

  useEffect(() => {
    setInputs(buildInitialInputs(module));
    setOutput("");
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
    if (!fullAccess && trialExpired) {
      setErrorMsg(
        lang === "bm"
          ? "Tempoh percubaan 7 hari anda telah tamat. Dapatkan akses penuh semua 18 modul di fzhab.online."
          : "Your 7-day free trial has ended. Unlock full 18-module access at fzhab.online."
      );
      return;
    }
    if (!fullAccess && tokensLeft < totalTokenCost) {
      setErrorMsg(
        lang === "bm"
          ? `Baki token percuma tidak mencukupi (perlukan ${totalTokenCost} token, baki ${tokensLeft}). Dapatkan akses penuh di fzhab.online!`
          : `Not enough free tokens (needs ${totalTokenCost}, you have ${tokensLeft}). Unlock full access at fzhab.online!`
      );
      return;
    }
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
      onConsumeTokens(totalTokenCost);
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
          creditsUsed: fullAccess ? 0 : totalTokenCost,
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
    const header = `# Fz AI Laporan — Modul #${module.id}: ${module.title[lang]}\nTarikh: ${new Date().toLocaleString("ms-MY")}\n\n---\n\n`;
    const blob = new Blob([header + output], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `FzAI-Modul-${module.id}-${module.slug}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const hasExplicitAudienceField = module.fields.some((f) => f.key === "targetAudience");

  // Demo Lock Screen (Zero In-App Payment — Directs to fzhab.online for Full Access)
  if (!unlocked) {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#14111f] via-[#10101a] to-[#0a0a12] p-6 sm:p-8 relative overflow-hidden">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 border border-amber-400/30 px-3 py-1 text-xs font-bold text-amber-300">
              <Lock className="w-3.5 h-3.5" />
              <span>
                {lang === "bm"
                  ? "Modul Berkunci (Paparan Demo)"
                  : "Locked Module (Demo Preview)"}
              </span>
            </div>

            <h1 className="text-2xl font-extrabold text-white">{module.title[lang]}</h1>
            <p className="text-sm text-amber-200/90 font-medium">{module.problemSolved[lang]}</p>
            <p className="text-sm text-slate-300">{module.description[lang]}</p>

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
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b14] via-[#0b0b14]/60 to-transparent flex items-end justify-center p-4">
                <a
                  href="https://fzhab.online"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl fz-gold-gradient px-6 py-3 text-sm font-extrabold text-slate-950 shadow-xl shadow-amber-500/25 hover:brightness-110 transition"
                >
                  <Lock className="w-4 h-4" />
                  {lang === "bm"
                    ? "Buka Akses Penuh di fzhab.online"
                    : "Unlock Full Access at fzhab.online"}
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <div className="rounded-2xl border border-white/10 bg-[#10101a] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="rounded-md bg-amber-500/15 px-2 py-0.5 text-xs font-bold text-amber-300">
              Modul #{module.id}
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
                  ? "Gambar Produk (Pilihan • AI Vision)"
                  : "Product Photo (Optional • AI Vision)"}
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
              <>
                <p className="text-[11px] text-slate-400 leading-snug">
                  {lang === "bm"
                    ? "Gambar jadi rujukan utama: AI baca jenis, nama & saiz produk daripada label."
                    : "The photo is the main reference: AI reads the product type, name & size from the label."}
                </p>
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
              </>
            )}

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

          {/* Optional product size / volume / variant */}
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

          {/* Universal 1-Button Product Category Picker */}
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

          {/* Universal 1-Button Target Audience Picker */}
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

          {!fullAccess && (
            <div className="rounded-xl border border-white/10 bg-[#07070e] px-3.5 py-2 flex items-center justify-between text-xs">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Coins className="w-3.5 h-3.5 text-emerald-400" />
                {lang === "bm" ? "Baki Percuma:" : "Free Left:"}{" "}
                <strong className="text-emerald-400">
                  {tokensLeft} / {maxTokens}
                </strong>
              </span>
              <span className="text-slate-400">
                {lang === "bm" ? "Potongan:" : "Cost:"}{" "}
                <strong className="text-amber-300">-{totalTokenCost} Token</strong>
              </span>
            </div>
          )}

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl fz-gold-gradient px-5 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-amber-500/20 hover:brightness-110 disabled:opacity-60 transition cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            {loading
              ? txt.generatingBtn
              : fullAccess
                ? lang === "bm"
                  ? "Jana Dengan AI Mode"
                  : "Generate with AI Mode"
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
            </div>

            {output && (
              <div className="flex items-center gap-2">
                <button
                  onClick={handleExportReport}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25 transition cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{lang === "bm" ? "Eksport Laporan" : "Export Report"}</span>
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

          {/* Peak-End Psychology Momentum Card right after successful generation */}
          {output && !fullAccess && (
            <div className="mt-4 rounded-xl border border-amber-500/35 bg-gradient-to-r from-amber-500/15 via-pink-500/10 to-transparent p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs text-amber-100 leading-relaxed">
                <span className="font-bold text-amber-300">✨ Suka hasil ini? </span>
                {lang === "bm"
                  ? "Buka 13 lagi modul lanjutan (Kira Untung Bersih #6, Audit Iklan #9, e-Invoice LHDN #11) di fzhab.online!"
                  : "Unlock 13 more advanced modules (Net-Profit #6, Ad Audit #9, LHDN e-Invoice #11) at fzhab.online!"}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => onSelectModule(module.nextSuggestedModuleId || 6)}
                  className="inline-flex items-center gap-1 rounded-lg border border-amber-400/40 bg-amber-500/15 px-3 py-1.5 text-[11px] font-bold text-amber-200 hover:bg-amber-500/25 transition cursor-pointer"
                >
                  <Lock className="w-3 h-3" />
                  <span>{getModuleById(module.nextSuggestedModuleId || 6).shortTitle[lang]}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
