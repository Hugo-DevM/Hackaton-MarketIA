import { createHash } from "node:crypto";
import type { Brief, Campaign, CampaignCopy } from "./campaign";

export type Order = {
  id: string;
  brief: Brief;
  amount_cents: number;
  status: Exclude<Campaign["status"], "expired">;
  qr_image: string | null;
  expires_at: string | null;
  payment_reference: string | null;
  paid_at: string | null;
  attempt: number;
  stage: string | null;
  copy: CampaignCopy | null;
  image_path: string | null;
};

export function env(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Falta configurar ${name}`);
  return value;
}

export function tokenHash(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export function isOrderId(id: unknown): id is string {
  return typeof id === "string" && /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(id);
}

async function supabase(path: string, init: RequestInit) {
  const key = env("SUPABASE_SERVICE_ROLE_KEY");
  const headers = new Headers(init.headers);
  headers.set("apikey", key);
  headers.set("Authorization", `Bearer ${key}`);
  const response = await fetch(`${env("SUPABASE_URL").replace(/\/$/, "")}/${path}`, {
    ...init, headers, cache: "no-store", signal: AbortSignal.timeout(25_000),
  });
  if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
  return response;
}

export async function db<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await supabase(`rest/v1/${path}`, {
    ...init, headers: { "Content-Type": "application/json", Prefer: "return=representation" },
  });
  return response.json();
}

export async function getOrder(id: string, request?: Request) {
  let filter = `id=eq.${id}`;
  if (request) {
    const token = request.headers.get("authorization")?.match(/^Bearer ([\w-]{43})$/)?.[1];
    if (!token) return null;
    filter += `&access_token_hash=eq.${tokenHash(token)}`;
  }
  const [order] = await db<Order[]>(`orders?${filter}`);
  return order ?? null;
}

export async function updateOrder(filter: string, values: Record<string, unknown>) {
  return db<Order[]>(`orders?${filter}`, { method: "PATCH", body: JSON.stringify(values) });
}

export function publicOrder(order: Order): Campaign {
  const expired = order.status === "pending" && order.expires_at && Date.parse(order.expires_at) <= Date.now();
  return {
    id: order.id, brief: order.brief, amountCents: order.amount_cents,
    status: expired ? "expired" : order.status,
    qr: order.status === "pending" && !expired ? order.qr_image : null,
    expiresAt: order.expires_at, stage: order.stage,
    copy: order.status === "complete" ? order.copy : null,
  };
}

export async function saveImage(path: string, image: Uint8Array<ArrayBuffer>) {
  await supabase(`storage/v1/object/campaigns/${path}`, {
    method: "POST", headers: { "Content-Type": "image/png", "x-upsert": "true" }, body: image,
  });
}

export async function readImage(path: string) {
  return supabase(`storage/v1/object/campaigns/${path}`, { method: "GET" });
}

export function failure(message: string, status: number) {
  return Response.json({ error: message }, { status });
}
