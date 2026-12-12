import { NextRequest, NextResponse } from "next/server";
import { PLANS, PlanId } from "@/lib/plans";
import { getSupabaseAdmin } from "@/lib/supabase";

/**
 * Verifies an activation code issued after payment on fzhab.online
 * and unlocks the exact tier (Starter, Pro, or Brand) for the customer.
 *
 * You can customize codes via Vercel env var FZ_ACCESS_CODES (JSON or comma-separated)
 * or use built-in prefix codes for testing/launch:
 *   - FZ-STARTER-2026  -> Starter (6/18 modules, 100 tokens)
 *   - FZ-PRO-2026      -> Pro (14/18 modules, 400 tokens)
 *   - FZ-BRAND-2026    -> Brand / Agency (18/18 modules, 1,200 tokens)
 */
const DEFAULT_CODES: Record<string, PlanId> = {
  "FZ-STARTER-2026": "starter",
  "FZ-PRO-2026": "pro",
  "FZ-BRAND-2026": "brand",
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawCode = String(body.code || "").trim().toUpperCase();
    const userId = String(body.userId || "").trim();

    if (!rawCode) {
      return NextResponse.json(
        { error: "Sila masukkan kod akses anda." },
        { status: 400 }
      );
    }

    // Optional custom codes from Vercel env var: e.g. "KOD1:pro,KOD2:brand"
    const codeMap: Record<string, PlanId> = { ...DEFAULT_CODES };
    const envCodes = process.env.FZ_ACCESS_CODES?.trim();
    if (envCodes) {
      for (const pair of envCodes.split(",")) {
        const [k, v] = pair.split(":").map((s) => s.trim());
        if (k && (v === "starter" || v === "pro" || v === "brand")) {
          codeMap[k.toUpperCase()] = v;
        }
      }
    }

    const matchedPlanId = codeMap[rawCode];
    if (!matchedPlanId) {
      return NextResponse.json(
        {
          error:
            "Kod akses tidak sah. Sila semak semula kod daripada fzhab.online atau hubungi WhatsApp 013-484 1298.",
        },
        { status: 404 }
      );
    }

    const plan = PLANS[matchedPlanId];

    // If Supabase Admin is configured and user is logged in, persist to their account
    const admin = getSupabaseAdmin();
    if (admin && userId && !userId.startsWith("local_")) {
      await admin
        .from("profiles")
        .update({
          plan_id: matchedPlanId,
          credits_remaining: plan.credits,
        })
        .eq("id", userId);
    }

    return NextResponse.json({
      ok: true,
      planId: matchedPlanId,
      planName: plan.name.bm,
      unlockedModules: plan.unlockedModules,
      credits: plan.credits,
    });
  } catch (err) {
    console.error("Redeem access code error:", err);
    return NextResponse.json(
      { error: "Ralat mengesahkan kod. Sila cuba lagi." },
      { status: 500 }
    );
  }
}
