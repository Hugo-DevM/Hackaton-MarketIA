import { failure, getOrder, isOrderId, readImage } from "@/lib/campaign-server";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const order = isOrderId(id) ? await getOrder(id, request) : null;
    if (order?.status !== "complete" || !order.image_path) return failure("Imagen no disponible.", 404);
    const image = await readImage(order.image_path);
    return new Response(image.body, {
      headers: { "Content-Type": "image/png", "Cache-Control": "private, no-store" },
    });
  } catch {
    return failure("No pudimos descargar la imagen.", 503);
  }
}
