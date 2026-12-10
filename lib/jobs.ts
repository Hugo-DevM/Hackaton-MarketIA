import { Inngest } from "inngest";
import { db, getOrder, isOrderId, saveImage, updateOrder } from "./campaign-server";
import { generateCopy, generateImage } from "./generation";

export const inngest = new Inngest({ id: "impulso-ai" });

function attemptFilter(orderId: string, attempt: number) {
  return `id=eq.${orderId}&attempt=eq.${attempt}`;
}

export async function dispatchCampaign(orderId: string, attempt: number) {
  await inngest.send({
    id: `${orderId}-${attempt}`,
    name: "campaign/paid",
    data: { orderId, attempt },
  });
  await updateOrder(attemptFilter(orderId, attempt), { dispatched_at: new Date().toISOString() });
}

export const generateCampaign = inngest.createFunction(
  {
    id: "generate-campaign",
    triggers: { event: "campaign/paid" },
    singleton: { key: "event.data.orderId", mode: "skip" },
    retries: 2,
    onFailure: async ({ event }) => {
      const { orderId, attempt } = event.data.event.data;
      if (!isOrderId(orderId) || !Number.isSafeInteger(attempt)) return;
      await updateOrder(`${attemptFilter(orderId, attempt)}&status=in.(queued,processing)`, {
        status: "failed", stage: null,
      });
    },
  },
  async ({ event, step }) => {
    const { orderId, attempt } = event.data;
    if (!isOrderId(orderId) || !Number.isSafeInteger(attempt)) return;
    const filter = attemptFilter(orderId, attempt);
    const order = await step.run("start-paid-campaign", async () => {
      const current = await getOrder(orderId);
      if (!current?.paid_at || current.attempt !== attempt || !["queued", "processing"].includes(current.status)) return null;
      await updateOrder(filter, { status: "processing", stage: "Redactando tus publicaciones" });
      return { brief: current.brief, copy: current.copy };
    });
    if (!order) return;

    await step.run("write-posts", async () => {
      const copy = order.copy ?? await generateCopy(order.brief);
      await updateOrder(filter, { copy, stage: "Diseñando tu anuncio" });
    });

    const path = await step.run("compose-and-save-image", async () => {
      const image = await generateImage(order.brief);
      const imagePath = `${orderId}/${attempt}.png`;
      await saveImage(imagePath, Uint8Array.from(image));
      return imagePath;
    });

    await step.run("publish-delivery", async () => {
      await updateOrder(filter, { status: "complete", image_path: path, stage: null });
    });
  },
);

export const recoverCampaigns = inngest.createFunction(
  { id: "recover-campaign-dispatch", triggers: { cron: "*/2 * * * *" } },
  async ({ step }) => {
    const pending = await step.run("find-queued-campaigns", () => db<{ id: string; attempt: number }[]>(
      "orders?status=eq.queued&dispatched_at=is.null&select=id,attempt&order=created_at.asc&limit=40",
    ));
    await Promise.all(pending.map(({ id, attempt }) => step.run(`dispatch-${id}`, () => dispatchCampaign(id, attempt))));
    return { dispatched: pending.length };
  },
);
