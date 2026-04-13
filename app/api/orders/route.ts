export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { MercadoPagoConfig, Preference } from "mercadopago";
import { eq } from "drizzle-orm";
import { db, orders, orderItems } from "@/lib/db";

// ── Helpers ───────────────────────────────────────────────────────────────────
function toCents(amount: number) {
  return Math.round(amount * 100);
}

function generateOrderNumber() {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0");
  return `NM-${ts}-${rand}`;
}

// ── POST /api/orders ──────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      // Customer / shipping
      nombre,
      apellido,
      email,
      telefono,
      direccion,
      ciudad,
      provincia,
      codigoPostal,
      metodoPago,
      // Cart
      items,
      subtotal,
      shipping,
      total,
    } = body as {
      nombre: string;
      apellido: string;
      email: string;
      telefono: string;
      direccion: string;
      ciudad: string;
      provincia: string;
      codigoPostal: string;
      metodoPago: string;
      items: Array<{
        product: { id: string; name: string; slug: string; price: number };
        size: string;
        flavor: string;
        quantity: number;
      }>;
      subtotal: number;
      shipping: number;
      total: number;
    };

    // Basic server-side validation
    if (!email || !nombre || !items?.length) {
      return NextResponse.json({ error: "Datos incompletos" }, { status: 400 });
    }

    const orderNumber = generateOrderNumber();
    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

    // ── 1. Create order in DB ───────────────────────────────────────────────
    const [order] = await db
      .insert(orders)
      .values({
        orderNumber,
        status: "pending",
        customerName: `${nombre} ${apellido}`,
        customerEmail: email,
        customerPhone: telefono,
        shippingAddress: direccion,
        shippingCity: ciudad,
        shippingProvince: provincia,
        shippingPostalCode: codigoPostal,
        paymentMethod: metodoPago,
        subtotalCents: toCents(subtotal),
        shippingCents: toCents(shipping),
        totalCents: toCents(total),
      })
      .returning();

    // ── 2. Insert order items ───────────────────────────────────────────────
    await db.insert(orderItems).values(
      items.map((item) => ({
        orderId: order.id,
        productId: item.product.id,
        productName: item.product.name,
        productSlug: item.product.slug,
        size: item.size,
        flavor: item.flavor,
        quantity: item.quantity,
        unitPriceCents: toCents(item.product.price),
      }))
    );

    // ── 3. Create MercadoPago preference ───────────────────────────────────
    const mp = new MercadoPagoConfig({
      accessToken: process.env.MP_ACCESS_TOKEN!,
    });

    const preference = new Preference(mp);

    const mpItems = items.map((item) => ({
      id: item.product.id,
      title: `${item.product.name} — ${item.size} / ${item.flavor}`,
      quantity: item.quantity,
      unit_price: item.product.price,
      currency_id: "ARS",
    }));

    // Add shipping as a line item if applicable
    if (shipping > 0) {
      mpItems.push({
        id: "shipping",
        title: "Envío",
        quantity: 1,
        unit_price: shipping,
        currency_id: "ARS",
      });
    }

    const prefResult = await preference.create({
      body: {
        items: mpItems,
        payer: {
          name: nombre,
          surname: apellido,
          email,
          phone: { number: telefono },
          address: {
            street_name: direccion,
            zip_code: codigoPostal,
          },
        },
        external_reference: order.id,
        back_urls: {
          success: `${appUrl}/checkout/confirmacion`,
          failure: `${appUrl}/checkout/confirmacion`,
          pending: `${appUrl}/checkout/confirmacion`,
        },
        // auto_return only works with HTTPS — skip in local dev
        ...(appUrl.startsWith("https") ? { auto_return: "approved" as const } : {}),
        notification_url: appUrl.startsWith("https")
          ? `${appUrl}/api/webhooks/mercadopago`
          : undefined,
        statement_descriptor: "GOLDS SUPPS",
        metadata: {
          order_id: order.id,
          order_number: orderNumber,
        },
      },
    });

    // ── 4. Store preference ID in order ────────────────────────────────────
    await db
      .update(orders)
      .set({ mpPreferenceId: prefResult.id ?? null })
      .where(eq(orders.id, order.id));

    return NextResponse.json({
      orderId: order.id,
      orderNumber,
      initPoint: prefResult.init_point,
      sandboxInitPoint: prefResult.sandbox_init_point,
    });
  } catch (err) {
    console.error("[POST /api/orders]", err);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
