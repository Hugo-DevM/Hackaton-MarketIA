import { failure, getOrder, isOrderId, publicOrder, updateOrder } from "@/lib/campaign-server";
import { dispatchCampaign } from "@/lib/jobs";

type Context = { params: Promise<{ id: string }> };

export async function GET(request: Request, { params }: Context) {
  const { id } = await params;
  try {
    const order = isOrderId(id) ? await getOrder(id, request) : null;
    return order
      ? Response.json(publicOrder(order), { headers: { "Cache-Control": "no-store" } })
      : failure("Encargo no encontrado.", 404);
  } catch {
    return failure("No pudimos consultar el encargo.", 503);
  }
}

export async function POST(request: Request, { params }: Context) {
  const { id } = await params;
  try {
    const order = isOrderId(id) ? await getOrder(id, request) : null;
    if (!order) return failure("Encargo no encontrado.", 404);
    if (order.status !== "failed" || !order.paid_at) return failure("El encargo no admite un reintento.", 409);
    const [queued] = await updateOrder(`id=eq.${id}&attempt=eq.${order.attempt}&status=eq.failed`, {
      attempt: order.attempt + 1, status: "queued", stage: null, dispatched_at: null,
    });
    if (!queued) return failure("El encargo ya se está reintentando.", 409);
    try {
      await dispatchCampaign(id, queued.attempt);
    } catch {
      console.error("Reintento guardado. El proceso de recuperación volverá a enviarlo.");
    }
    return Response.json(publicOrder(queued));
  } catch {
    return failure("No pudimos reintentar el encargo.", 503);
  }
}
