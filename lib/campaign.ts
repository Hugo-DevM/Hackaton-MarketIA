export const DEMO_PRICE_CENTS = 1;

export const tones = ["juvenil", "elegante", "familiar"] as const;

export type Brief = {
  name: string;
  offer: string;
  audience: string;
  tone: (typeof tones)[number];
  color: string;
};

export type CampaignCopy = {
  posts: string[];
  instagram: string;
  facebook: string;
  hashtags: string[];
  cta: string;
  recommendation: string;
};

export type CampaignStatus = "pending" | "expired" | "queued" | "processing" | "complete" | "failed";

export type Campaign = {
  id: string;
  brief: Brief;
  amountCents: number;
  status: CampaignStatus;
  qr: string | null;
  expiresAt: string | null;
  stage: string | null;
  copy: CampaignCopy | null;
};

export function copyText(copy: CampaignCopy) {
  return [
    ...copy.posts.map((post, index) => `Publicación ${index + 1}\n${post}`),
    `Instagram\n${copy.instagram}`,
    `Facebook\n${copy.facebook}`,
    copy.hashtags.join(" "),
    `Llamado a la acción\n${copy.cta}`,
    `Recomendación\n${copy.recommendation}`,
  ].join("\n\n");
}

export function validateBrief(input: unknown): Brief | null {
  if (!input || typeof input !== "object") return null;
  const { name, offer, audience, tone, color } = input as Record<string, unknown>;
  if (
    typeof name !== "string" || !name.trim() || name.trim().length > 36 ||
    typeof offer !== "string" || !offer.trim() || offer.trim().length > 72 ||
    typeof audience !== "string" || !audience.trim() || audience.trim().length > 120 ||
    !tones.includes(tone as Brief["tone"]) ||
    typeof color !== "string" || !/^#[\da-f]{6}$/i.test(color)
  ) return null;
  return { name: name.trim(), offer: offer.trim(), audience: audience.trim(), tone: tone as Brief["tone"], color };
}
