export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { MercadoPagoConfig, Payment, MerchantOrder } from "mercadopago";
import { db, orders } from "@/lib/db";
import { eq } from "drizzle-orm";

// MercadoPago sends two types of notifications:
//   - type=payment  (IPN) → payment approved/rejected/pending
//   - type=merchant_order → all payments for an order

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { type, data } = body as {
      type: string;
      data: { id: string };
    };

    const mp = new MercadoPagoConfig({
      accessToken: process.env.MP_ACCESS_TOKEN!,
    });

    if (type === "payment") {
      const payment = new Payment(mp);
      const paymentData = await payment.get({ id: Number(data.id) });

      const orderId = paymentData.external_reference;
      if (!orderId) return NextResponse.json({ ok: true });

      let newStatus = "pending";
      switch (paymentData.status) {
        case "approved":
          newStatus = "paid";
          break;
        case "rejected":
        case "cancelled":
          newStatus = "failed";
          break;
        case "in_process":
        case "pending":
          newStatus = "pending";
          break;
      }

      await db
        .update(orders)
        .set({
          status: newStatus,
          mpPaymentId: String(data.id),
          mpPaymentStatus: paymentData.status ?? null,
          updatedAt: new Date(),
        })
        .where(eq(orders.id, orderId));
    }

    if (type === "merchant_order") {
      const merchantOrder = new MerchantOrder(mp);
      const orderData = await merchantOrder.get({ merchantOrderId: Number(data.id) });

      const orderId = orderData.external_reference;
      if (!orderId) return NextResponse.json({ ok: true });

      // Check if all payments are approved
      const allPaid = orderData.payments?.every(
        (p) => p.status === "approved"
      );

      if (allPaid) {
        await db
          .update(orders)
          .set({
            status: "paid",
            mpMerchantOrderId: String(data.id),
            updatedAt: new Date(),
          })
          .where(eq(orders.id, orderId));
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[MP Webhook]", err);
    // Always return 200 to avoid MP retries for unrecoverable errors
    return NextResponse.json({ ok: true });
  }
}

// MercadoPago also sends GET requests to validate the endpoint
export async function GET() {
  return NextResponse.json({ ok: true });
}
