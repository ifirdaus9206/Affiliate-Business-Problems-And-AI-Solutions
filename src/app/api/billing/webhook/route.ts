import { NextRequest, NextResponse } from "next/server";
import { PLANS, PlanId, getTopUpPackById } from "@/lib/plans";
import { getSupabaseAdmin } from "@/lib/supabase";

/**
 * Official ToyyibPay Callback Webhook (POST form-urlencoded or JSON).
 * ToyyibPay sends: refno, status ("1"=success, "2"=pending, "3"=fail),
 * reason, billcode, order_id (our externalRef), amount.
 */
export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";
    let payload: Record<string, string> = {};

    if (contentType.includes("application/json")) {
      payload = await req.json();
    } else {
      const form = await req.formData();
      form.forEach((v, k) => {
        payload[k] = String(v);
      });
    }

    const status = String(payload.status || payload.status_id || "");
    const billCode = String(payload.billcode || "");
    const orderRef = String(payload.order_id || payload.billExternalReferenceNo || "");
    const amountRM = Number(payload.amount || 0);

    // ToyyibPay status "1" = Paid successfully
    if (status !== "1") {
      return NextResponse.json({ received: true, processed: false, status });
    }

    const admin = getSupabaseAdmin();
    if (!admin) {
      console.warn("ToyyibPay webhook received paid order but Supabase Admin is not configured:", orderRef);
      return NextResponse.json({ received: true, processed: false, reason: "supabase_not_configured" });
    }

    // Parse externalRef:
    // FZ-TOPUP-<packId>-<userId>-<timestamp>
    // FZ-PLAN-<planId>-<cycle>-<userId>-<timestamp>
    const parts = orderRef.split("-");
    if (parts[0] === "FZ" && parts[1] === "TOPUP") {
      const packId = parts[2];
      const userId = parts.slice(3, -1).join("-");
      const pack = getTopUpPackById(packId);

      if (pack && userId && userId !== "guest") {
        const { data: prof } = await admin
          .from("profiles")
          .select("credits_remaining")
          .eq("id", userId)
          .single();

        const newBalance = (prof?.credits_remaining ?? 0) + pack.tokens;

        await admin
          .from("profiles")
          .update({ credits_remaining: newBalance })
          .eq("id", userId);

        await admin.from("credit_topups").insert({
          user_id: userId,
          pack_id: pack.id,
          tokens_added: pack.tokens,
          amount_rm: amountRM || pack.priceRM,
          bill_code: billCode,
          order_ref: orderRef,
          status: "paid",
        });
      }
      return NextResponse.json({ received: true, processed: true, type: "topup" });
    }

    if (parts[0] === "FZ" && parts[1] === "PLAN") {
      const planId = parts[2] as PlanId;
      const billingCycle = parts[3] === "annual" ? "annual" : "monthly";
      const userId = parts.slice(4, -1).join("-");
      const plan = PLANS[planId];

      if (plan && userId && userId !== "guest") {
        const days = billingCycle === "annual" ? 365 : 30;
        const periodEnd = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();

        await admin
          .from("profiles")
          .update({
            plan_id: planId,
            credits_remaining: plan.credits,
          })
          .eq("id", userId);

        await admin.from("subscriptions").insert({
          user_id: userId,
          plan_id: planId,
          billing_cycle: billingCycle,
          amount_rm: amountRM || plan.priceMonthly,
          gateway: "toyyibpay",
          bill_code: billCode,
          order_ref: orderRef,
          status: "active",
          current_period_end: periodEnd,
        });
      }
      return NextResponse.json({ received: true, processed: true, type: "plan" });
    }

    return NextResponse.json({ received: true, processed: false, reason: "unknown_ref" });
  } catch (err) {
    console.error("ToyyibPay webhook error:", err);
    return NextResponse.json({ error: "Webhook processing error" }, { status: 500 });
  }
}
