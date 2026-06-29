import { Resend } from "resend";
import { formatPriceDecimal } from "./format";

type OrderItem = { slug: string; name: string; price: number; quantity: number };

export type BookingEmailData = {
  reference: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  notes?: string | null;
  scheduledDate?: string | null;
  subtotal: number;
  tax: number;
  total: number;
  items: OrderItem[];
};

const BRAND = "Clean Havens";

/**
 * Sends a booking-notification email to the owner.
 * Designed to never throw — if email isn't configured or Resend fails,
 * it logs a warning and returns false so checkout still succeeds.
 */
export async function sendBookingNotification(
  data: BookingEmailData,
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ADMIN_NOTIFY_EMAIL;
  const from = process.env.EMAIL_FROM || `${BRAND} <onboarding@resend.dev>`;

  if (!apiKey || !to) {
    console.warn(
      "[email] Skipping booking notification — RESEND_API_KEY or ADMIN_NOTIFY_EMAIL not set.",
    );
    return false;
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: data.email,
      subject: `New booking ${data.reference} — ${data.customerName}`,
      html: renderOwnerEmail(data),
    });
    if (error) {
      console.warn("[email] Resend returned an error:", error);
      return false;
    }
    return true;
  } catch (err) {
    console.warn("[email] Failed to send booking notification:", err);
    return false;
  }
}

function renderOwnerEmail(d: BookingEmailData): string {
  const rows = d.items
    .map(
      (i) => `
      <tr>
        <td style="padding:8px 0;color:#091a2e;font-size:14px;">
          ${i.quantity}× ${escapeHtml(i.name)}
        </td>
        <td style="padding:8px 0;text-align:right;color:#091a2e;font-size:14px;font-weight:600;">
          ${formatPriceDecimal(i.price * i.quantity)}
        </td>
      </tr>`,
    )
    .join("");

  return `
  <div style="background:#f8fbff;padding:32px 0;font-family:Helvetica,Arial,sans-serif;">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:20px;overflow:hidden;border:1px solid #eee;">
      <div style="background:#026bde;padding:24px 28px;">
        <p style="margin:0;color:#e0effe;font-size:12px;letter-spacing:1px;text-transform:uppercase;">${BRAND}</p>
        <h1 style="margin:6px 0 0;color:#ffffff;font-size:22px;">New booking received 🎉</h1>
      </div>
      <div style="padding:28px;">
        <p style="margin:0 0 4px;color:#6b7280;font-size:13px;">Reference</p>
        <p style="margin:0 0 20px;color:#026bde;font-size:20px;font-weight:700;">${escapeHtml(d.reference)}</p>

        <h2 style="margin:0 0 8px;color:#091a2e;font-size:15px;">Customer</h2>
        <p style="margin:0;color:#374151;font-size:14px;line-height:1.6;">
          <strong>${escapeHtml(d.customerName)}</strong><br/>
          <a href="mailto:${escapeHtml(d.email)}" style="color:#026bde;">${escapeHtml(d.email)}</a><br/>
          <a href="tel:${escapeHtml(d.phone)}" style="color:#026bde;">${escapeHtml(d.phone)}</a><br/>
          ${escapeHtml(d.address)}, ${escapeHtml(d.city)} ${escapeHtml(d.postalCode)}
        </p>
        ${
          d.scheduledDate
            ? `<p style="margin:10px 0 0;color:#374151;font-size:14px;"><strong>Preferred date:</strong> ${escapeHtml(d.scheduledDate)}</p>`
            : ""
        }
        ${
          d.notes
            ? `<p style="margin:10px 0 0;color:#6b7280;font-size:14px;font-style:italic;">"${escapeHtml(d.notes)}"</p>`
            : ""
        }

        <h2 style="margin:24px 0 8px;color:#091a2e;font-size:15px;">Services booked</h2>
        <table style="width:100%;border-collapse:collapse;">${rows}</table>

        <table style="width:100%;border-collapse:collapse;margin-top:12px;border-top:1px solid #eee;">
          <tr><td style="padding:8px 0 0;color:#6b7280;font-size:13px;">Subtotal</td><td style="padding:8px 0 0;text-align:right;color:#6b7280;font-size:13px;">${formatPriceDecimal(d.subtotal)}</td></tr>
          <tr><td style="padding:4px 0;color:#6b7280;font-size:13px;">Tax</td><td style="padding:4px 0;text-align:right;color:#6b7280;font-size:13px;">${formatPriceDecimal(d.tax)}</td></tr>
          <tr><td style="padding:8px 0 0;color:#091a2e;font-size:16px;font-weight:700;">Total</td><td style="padding:8px 0 0;text-align:right;color:#091a2e;font-size:16px;font-weight:700;">${formatPriceDecimal(d.total)}</td></tr>
        </table>

        <p style="margin:24px 0 0;color:#9ca3af;font-size:12px;">
          View all bookings in your owner dashboard at /admin.
        </p>
      </div>
    </div>
  </div>`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
