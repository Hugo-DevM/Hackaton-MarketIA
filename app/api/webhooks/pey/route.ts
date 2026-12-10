import { Webhook } from "standardwebhooks";
import { db, env, failure, isOrderId } from "@/lib/campaign-server";
import { dispatchCampaign } from "@/lib/jobs";

type PaymentEvent = {
  type?: string;
  amount?: number;
  codiQrId?: string;
  transactionId?: string;
  numRef?: string;
  datePaid?: number;
  bankAccountId?: string;
  metadata?: { externalMetadata?: { orderId?: string } };
};

export async function POST(request: Request) {
  let event: PaymentEvent;
  try {
    const webhook = new Webhook(env("PEY_WEBHOOK_SECRET"));
    event = webhook.verify(await request.text(), Object.fromEntries(request.headers)) as PaymentEvent;
  } catch {
    return failure("Firma inválida.", 401);
  }
  if (event?.type !== "codi.qr.payment_received") return new Response(null, { status: 204 });
  const orderId = event.metadata?.externalMetadata?.orderId;
  const amount = event.amount;
  const paidCents = typeof amount === "number" ? Math.round(amount * 100) : NaN;
  if (!isOrderId(orderId) || typeof event.codiQrId !== "string" ||
      typeof event.numRef !== "string" || typeof event.transactionId !== "string" ||
      !Number.isSafeInteger(paidCents) || paidCents <= 0 || paidCents / 100 !== amount ||
      typeof event.datePaid !== "number" || !Number.isSafeInteger(event.datePaid) ||
      event.datePaid <= 0 || event.datePaid > 253402300799) {
    return failure("Evento de pago inválido.", 400);
  }

  try {
    const bankAccountId = process.env.PEY_BANK_ACCOUNT_ID?.trim();
    if (bankAccountId && event.bankAccountId !== bankAccountId) return failure("Cuenta de pago inválida.", 400);
    const outcome = await db<string>("rpc/confirm_campaign_payment", {
      method: "POST",
      body: JSON.stringify({
        order_uuid: orderId, qr_id: event.codiQrId, reference_number: event.numRef,
        transaction_key: event.transactionId, paid_cents: paidCents,
        payment_date: new Date(event.datePaid * 1000).toISOString(),
      }),
    });
    if (outcome === "qr_pending") return failure("QR pendiente de registro.", 503);
    if (outcome === "accepted") {
      try {
        await dispatchCampaign(orderId, 1);
      } catch {
        console.error("Trabajo guardado. El proceso de recuperación volverá a enviarlo.");
      }
    } else if (outcome !== "duplicate") {
      console.warn("Pago CoDi requiere revisión:", outcome);
    }
    return new Response(null, { status: 204 });
  } catch {
    return failure("No pudimos registrar el pago.", 503);
  }
}
