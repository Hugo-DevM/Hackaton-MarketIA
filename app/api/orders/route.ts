import { randomBytes, randomInt, randomUUID } from "node:crypto";
import QRCode from "qrcode";
import { DEMO_PRICE_CENTS, validateBrief } from "@/lib/campaign";
import { db, env, failure, publicOrder, tokenHash, updateOrder } from "@/lib/campaign-server";

const EXPIRATION_SECONDS = 600;

export async function POST(request: Request) {
  const brief = validateBrief(await request.json().catch(() => null));
  if (!brief) return failure("Revisa los datos de tu campaña.", 400);

  try {
    const apiKey = env("PEY_API_KEY");
    const bankAccountId = process.env.PEY_BANK_ACCOUNT_ID?.trim() || undefined;
    const id = randomUUID();
    const token = randomBytes(32).toString("base64url");
    const reference = String(randomInt(1_000_000, 10_000_000));
    await db("orders", {
      method: "POST",
      body: JSON.stringify({
        id, brief, access_token_hash: tokenHash(token),
        amount_cents: DEMO_PRICE_CENTS, payment_reference: reference,
      }),
    });

    const requestedAt = Date.now();
    const response = await fetch("https://api.pey.mx/codi/qr", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: DEMO_PRICE_CENTS / 100, bankAccountId, concept: "Impulso AI | Campana",
        expiration: EXPIRATION_SECONDS, numRef: reference, generateImage: true,
        metadata: { orderId: id },
      }),
      signal: AbortSignal.timeout(12_000),
    });
    if (!response.ok) throw new Error(`Pey respondió ${response.status}`);
    const qr = await response.json();
    if (typeof qr.id !== "string" || !qr.id ||
        (typeof qr.qrImage !== "string" && typeof qr.qrString !== "string")) {
      throw new Error("Respuesta de QR incompleta");
    }

    const image = qr.qrImage || await QRCode.toDataURL(qr.qrString, { width: 480, margin: 4 });
    const [order] = await updateOrder(`id=eq.${id}`, {
      payment_qr_id: qr.id,
      qr_image: image.replace(/^data:image\/png;base64,/, ""),
      expires_at: new Date(requestedAt + EXPIRATION_SECONDS * 1000).toISOString(),
    });
    return Response.json({ order: publicOrder(order), token }, { status: 201 });
  } catch (error) {
    console.error("Creación de cobro:", error instanceof Error ? error.message : "error inesperado");
    return failure("No pudimos crear el cobro CoDi. Intenta de nuevo.", 503);
  }
}
