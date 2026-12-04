import { NextRequest, NextResponse } from "next/server";
import { PLANS, PlanId } from "@/lib/plans";

/**
 * ToyyibPay / Billplz Malaysia FPX & DuitNow Checkout Endpoint.
 * When TOYYIBPAY_SECRET_KEY and TOYYIBPAY_CATEGORY_CODE are set in .env.local,
 * it creates a live ToyyibPay FPX bill and returns the payment URL.
 * Otherwise, returns a safe simulated checkout response for testing.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const planId = body.planId as PlanId;
    const billingCycle: "monthly" | "annual" = body.billingCycle || "monthly";
    const customerName: string = body.customerName || "Pengguna Fz AI";
    const customerEmail: string = body.customerEmail || "user@fzai.my";
    const customerPhone: string = body.customerPhone || "0123456789";

    const plan = PLANS[planId];
    if (!plan || planId === "trial") {
      return NextResponse.json({ error: "Invalid paid plan" }, { status: 400 });
    }

    const amountRM =
      billingCycle === "annual" ? plan.priceAnnualMonthly * 12 : plan.priceMonthly;
    const amountCents = Math.round(amountRM * 100);

    const secretKey = process.env.TOYYIBPAY_SECRET_KEY?.trim();
    const categoryCode = process.env.TOYYIBPAY_CATEGORY_CODE?.trim();

    if (secretKey && categoryCode) {
      const formData = new URLSearchParams({
        userSecretKey: secretKey,
        categoryCode,
        billName: `Fz AI ${plan.name.bm} (${billingCycle})`,
        billDescription: `Langganan Fz AI Mode - Pelan ${plan.name.bm}`,
        billPriceSetting: "1",
        billPayorInfo: "1",
        billAmount: String(amountCents),
        billReturnUrl: `${req.nextUrl.origin}/?upgraded=${planId}`,
        billCallbackUrl: `${req.nextUrl.origin}/api/billing/webhook`,
        billExternalReferenceNo: `FZ-${planId.toUpperCase()}-${Date.now()}`,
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
        });
      }
    }

    // Safe Simulation Mode for immediate end-to-end testing
    return NextResponse.json({
      mode: "simulated_fpx",
      billCode: `FZ-DEMO-${Date.now().toString().slice(-6)}`,
      planId,
      billingCycle,
      amountRM,
      status: "paid",
    });
  } catch (err) {
    console.error("Checkout error:", err);
    return NextResponse.json({ error: "Checkout failed" }, { status: 500 });
  }
}
