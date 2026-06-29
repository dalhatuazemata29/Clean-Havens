import { db } from "@/db";
import { orders, products } from "@/db/schema";
import { inArray } from "drizzle-orm";
import { sendBookingNotification } from "@/lib/email";

export const dynamic = "force-dynamic";

const TAX_RATE = 0.08;

type IncomingItem = { slug: string; quantity: number };

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      customerName,
      email,
      phone,
      address,
      city,
      postalCode,
      notes,
      scheduledDate,
      items,
    } = body ?? {};

    if (
      !customerName?.trim() ||
      !email?.trim() ||
      !phone?.trim() ||
      !address?.trim() ||
      !city?.trim() ||
      !postalCode?.trim() ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return Response.json(
        { ok: false, error: "Missing required checkout details." },
        { status: 400 },
      );
    }

    const incoming = items as IncomingItem[];
    const slugs = incoming.map((i) => i.slug);
    const dbProducts = await db
      .select()
      .from(products)
      .where(inArray(products.slug, slugs));

    const priceMap = new Map(dbProducts.map((p) => [p.slug, p]));

    // Build trusted line items from server-side prices.
    const lineItems = incoming
      .filter((i) => priceMap.has(i.slug))
      .map((i) => {
        const p = priceMap.get(i.slug)!;
        const quantity = Math.max(1, Math.min(20, Math.round(i.quantity)));
        return {
          slug: p.slug,
          name: p.name,
          price: p.price,
          quantity,
        };
      });

    if (lineItems.length === 0) {
      return Response.json(
        { ok: false, error: "No valid services in cart." },
        { status: 400 },
      );
    }

    const subtotal = lineItems.reduce(
      (sum, i) => sum + i.price * i.quantity,
      0,
    );
    const tax = Math.round(subtotal * TAX_RATE);
    const total = subtotal + tax;

    const reference =
      "CH-" +
      Date.now().toString(36).toUpperCase().slice(-5) +
      "-" +
      Math.random().toString(36).toUpperCase().slice(2, 5);

    const [order] = await db
      .insert(orders)
      .values({
        reference,
        customerName: customerName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        address: address.trim(),
        city: city.trim(),
        postalCode: postalCode.trim(),
        notes: notes?.trim() || null,
        scheduledDate: scheduledDate || null,
        subtotal,
        tax,
        total,
        items: lineItems,
        status: "confirmed",
      })
      .returning();

    // Notify the owner by email. Never let an email failure block checkout.
    await sendBookingNotification({
      reference: order.reference,
      customerName: order.customerName,
      email: order.email,
      phone: order.phone,
      address: order.address,
      city: order.city,
      postalCode: order.postalCode,
      notes: order.notes,
      scheduledDate: order.scheduledDate,
      subtotal: order.subtotal,
      tax: order.tax,
      total: order.total,
      items: order.items,
    });

    return Response.json({ ok: true, reference: order.reference });
  } catch (err) {
    return Response.json(
      { ok: false, error: err instanceof Error ? err.message : "failed" },
      { status: 500 },
    );
  }
}
