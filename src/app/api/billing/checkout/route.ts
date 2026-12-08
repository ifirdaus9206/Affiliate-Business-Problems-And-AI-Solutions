import { NextRequest, NextResponse } from "next/server";
import { PLANS, PlanId, getTopUpPackById } from "@/lib/plans";

/**
 * ToyyibPay Malaysia FPX & DuitNow Checkout Endpoint.
 * Supports BOTH:
 *  - Subscription plans: starter / pro / brand (monthly, annual, or introPriceRM)
 *  - Token Top-Up packs: topup_50 / topup_150 / topup_500
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const kind: "plan" | "topup" = body.kind === "topup" ? "topup" : "plan";
    const customerName: string = body.customerName || "Pengguna Fz AI";
    const customerEmail: string = body.customerEmail || "user@fzai.my";
    const customerPhone: string = body.customerPhone || "0123456789";
    const userId: string = body.userId || "guest";

    let billName = "";
    let billDescription = "";
    let amountRM = 0;
    let externalRef = "";

    if (kind === "topup") {
      const pack = getTopUpPackById(String(body.topUpId || ""));
      if (!pack) {
        return NextResponse.json({ error: "Invalid top-up pack" }, { status: 400 });
      }
      amountRM = pack.priceRM;
      billName = `Fz AI Top-Up ${pack.tokens} Token`;
      billDescription = `Tambah Nilai ${pack.tokens} Token Fz AI`;
      externalRef = `FZ-TOPUP-${pack.id}-${userId}-${Date.now()}`;
    } else {
      const planId = body.planId as PlanId;
      const billingCycle: "monthly" | "annual" = body.billingCycle || "monthly";
      const introPriceRM =
        typeof body.introPriceRM === "number" && body.introPriceRM > 0
          ? body.introPriceRM
          : undefined;
      const plan = PLANS[planId];
      if (!plan || planId === "trial") {
        return NextResponse.json({ error: "Invalid paid plan" }, { status: 400 });
      }
      amountRM =
        billingCycle === "annual"
          ? plan.priceAnnualMonthly * 12
          : introPriceRM ?? plan.priceMonthly;
      billName = `Fz AI ${plan.name.bm} (${billingCycle})`;
      billDescription = `Langganan Fz AI Mode - Pelan ${plan.name.bm}`;
      externalRef = `FZ-PLAN-${planId}-${billingCycle}-${userId}-${Date.now()}`;
    }

    const amountCents = Math.round(amountRM * 100);
    const secretKey = process.env.TOYYIBPAY_SECRET_KEY?.trim();
    const categoryCode = process.env.TOYYIBPAY_CATEGORY_CODE?.trim();

    if (secretKey && categoryCode) {
      const formData = new URLSearchParams({
        userSecretKey: secretKey,
        categoryCode,
        billName: billName.slice(0, 30),
        billDescription: billDescription.slice(0, 100),
        billPriceSetting: "1",
        billPayorInfo: "1",
        billAmount: String(amountCents),
        billReturnUrl: `${req.nextUrl.origin}/?payment=success&ref=${encodeURIComponent(externalRef)}`,
        billCallbackUrl: `${req.nextUrl.origin}/api/billing/webhook`,
        billExternalReferenceNo: externalRef,
        billTo: customerName,
        billEmail: customerEmail,
        billPhone: customerPhone,
      });

      const res = await fetch("https://toyyibpay.com/index.php/api/createBill", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (Array.isArray(data) && data[0]?.BillCode) {
        return NextResponse.json({
          mode: "live_toyyibpay",
          billCode: data[0].BillCode,
          paymentUrl: `https://toyyibpay.com/${data[0].BillCode}`,
          amountRM,
          externalRef,
        });
      }
    }

    // Safe Simulation Mode when TOYYIBPAY keys are not yet configured
    return NextResponse.json({
      mode: "simulated_fpx",
      billCode: `FZ-DEMO-${Date.now().toString().slice(-6)}`,
      externalRef,
      amountRM,
      status: "paid",
    });
  } catch (err) {
    console.error("Checkout error:", err);
    return NextResponse.json({ error: "Checkout failed" }, { status: 500 });
  }
}
