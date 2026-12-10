"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { copyText, DEMO_PRICE_CENTS, tones, type Brief, type Campaign } from "@/lib/campaign";

const storageKey = "impulso-campaign";
const initialBrief: Brief = { name: "", offer: "", audience: "", tone: "juvenil", color: "#f36a39" };
const example: Brief = { name: "Burger House", offer: "2 hamburguesas por $149", audience: "Jóvenes y familias", tone: "juvenil", color: "#f36a39" };

type Access = { id: string; token: string };
type Session = { order: Campaign; token: string };

async function readOrder(access: Access, method = "GET") {
  const response = await fetch(`/api/orders/${access.id}`, {
    method, headers: { Authorization: `Bearer ${access.token}` }, cache: "no-store",
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "No pudimos consultar el encargo.");
  return data as Campaign;
}

function peso(cents: number) {
  return `$${(cents / 100).toFixed(2)} MXN`;
}

function download(url: string, name: string) {
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
}

export default function CampaignBuilder() {
  const [brief, setBrief] = useState(initialBrief);
  const [session, setSession] = useState<Session | null>(null);
  const [image, setImage] = useState<{ id: string; url: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const order = session?.order;
  const orderId = order?.id;
  const token = session?.token;
  const status = order?.status;
  const imageUrl = image && image.id === orderId ? image.url : undefined;

  useEffect(() => {
    let active = true;
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        const access = JSON.parse(saved) as Access;
        if (typeof access.id !== "string" || typeof access.token !== "string") return;
        readOrder(access)
          .then((order) => { if (active) setSession((current) => current ?? { order, token: access.token }); })
          .catch(() => { if (active) setError("No pudimos recuperar tu último encargo. Recarga para volver a consultar."); });
      } catch {
        localStorage.removeItem(storageKey);
      }
    }
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!orderId || !token || !["pending", "expired", "queued", "processing"].includes(status ?? "")) return;
    let active = true;
    let timer: ReturnType<typeof setTimeout>;
    async function refresh(access: Access) {
      try {
        const order = await readOrder(access);
        if (active) {
          setSession((current) => current?.order.id === access.id ? { ...current, order } : current);
          setError("");
        }
      } catch {
        if (active) setError("No pudimos consultar el estado. Volveremos a intentarlo.");
      } finally {
        if (active) timer = setTimeout(() => refresh(access), status === "expired" ? 8000 : 3000);
      }
    }
    const access = { id: orderId, token };
    timer = setTimeout(() => refresh(access), 1500);
    return () => { active = false; clearTimeout(timer); };
  }, [orderId, status, token]);

  useEffect(() => {
    if (status !== "complete" || !orderId || !token) return;
    const controller = new AbortController();
    let url: string | undefined;
    fetch(`/api/orders/${orderId}/image`, {
      signal: controller.signal, headers: { Authorization: `Bearer ${token}` },
    }).then((response) => {
      if (!response.ok) throw new Error("Imagen no disponible");
      return response.blob();
    }).then((blob) => {
      if (controller.signal.aborted) return;
      url = URL.createObjectURL(blob);
      setImage({ id: orderId, url });
    }).catch(() => {
      if (!controller.signal.aborted) setError("No pudimos cargar la imagen. Recarga para volver a intentarlo.");
    });
    return () => { controller.abort(); if (url) URL.revokeObjectURL(url); };
  }, [orderId, status, token]);

  async function createOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/orders", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(brief),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "No pudimos preparar el cobro.");
      const next = data as Session;
      setSession(next);
      localStorage.setItem(storageKey, JSON.stringify({ id: next.order.id, token: next.token }));
    } catch (error) {
      setError(error instanceof Error ? error.message : "No pudimos preparar el cobro.");
    } finally {
      setBusy(false);
    }
  }

  async function retry() {
    if (!session) return;
    setBusy(true);
    setError("");
    try {
      const order = await readOrder({ id: session.order.id, token: session.token }, "POST");
      setSession({ ...session, order });
    } catch (error) {
      setError(error instanceof Error ? error.message : "No pudimos reintentar el encargo.");
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    setBrief(order?.brief ?? initialBrief);
    setSession(null);
    setCopied(false);
    setError("");
    localStorage.removeItem(storageKey);
  }

  return (
    <section id="encargo" className="builder" aria-labelledby="builder-title">
      <div className="builder-heading">
        <p className="eyebrow">TU ESTUDIO PUBLICITARIO</p>
        <h2 id="builder-title">{order ? order.brief.name : "Crea tu campaña"}</h2>
        <p>{order ? order.brief.offer : "Cuéntanos qué quieres promocionar y dale tu propio estilo."}</p>
      </div>

      {!order && (
        <form onSubmit={createOrder} className="campaign-form">
          <button type="button" className="example-button" onClick={() => setBrief(example)}>Usar ejemplo de Burger House</button>
          <label>Nombre del restaurante
            <input required maxLength={36} placeholder="Ej. Burger House" value={brief.name} onChange={(event) => setBrief({ ...brief, name: event.target.value })} />
          </label>
          <label>Promoción
            <input required maxLength={72} placeholder="Ej. 2 hamburguesas por $149" value={brief.offer} onChange={(event) => setBrief({ ...brief, offer: event.target.value })} />
          </label>
          <label>Público objetivo
            <input required maxLength={120} placeholder="Ej. Jóvenes y familias" value={brief.audience} onChange={(event) => setBrief({ ...brief, audience: event.target.value })} />
          </label>
          <div className="form-pair">
            <label>Tono
              <select value={brief.tone} onChange={(event) => setBrief({ ...brief, tone: event.target.value as Brief["tone"] })}>
                {tones.map((tone) => <option key={tone} value={tone}>{tone[0].toUpperCase() + tone.slice(1)}</option>)}
              </select>
            </label>
            <label>Color de marca
              <input type="color" value={brief.color} onChange={(event) => setBrief({ ...brief, color: event.target.value })} />
            </label>
          </div>
          <button className="button" disabled={busy}>{busy ? "Preparando el cobro…" : `Continuar al pago · ${peso(DEMO_PRICE_CENTS)}`}</button>
        </form>
      )}

      {order?.status === "pending" && (
        <div className="checkout">
          <h3>Escanea para pagar {peso(order.amountCents)}</h3>
          <p>Abre CoDi en tu app bancaria y escanea el código. Esta página se actualiza al confirmar el pago.</p>
          {order.qr && <Image unoptimized src={`data:image/png;base64,${order.qr}`} width={240} height={240} alt="Código QR CoDi para pagar tu campaña" />}
          <span role="status" className="order-status">Esperando confirmación bancaria</span>
        </div>
      )}

      {order?.status === "expired" && (
        <div className="checkout" role="status">
          <h3>El QR expiró</h3>
          <p>Si ya autorizaste el pago, espera aquí a que llegue la confirmación. Si quedó pendiente de autorización, crea otro código.</p>
          <button className="button" onClick={reset}>Preparar otro código</button>
        </div>
      )}

      {(status === "queued" || status === "processing") && (
        <div className="checkout" role="status">
          <span className="order-status">Pago confirmado</span>
          <h3>{order?.stage ?? "Tu campaña está en cola"}</h3>
          <p>La imagen y los textos aparecerán aquí cuando estén listos.</p>
          <div className="progress" aria-hidden="true"><span /></div>
        </div>
      )}

      {status === "failed" && (
        <div className="checkout">
          <h3>La generación se interrumpió</h3>
          <p>El pago ya está confirmado. Puedes volver a intentar la generación sin otro cobro.</p>
          <button className="button" disabled={busy} onClick={retry}>{busy ? "Preparando reintento…" : "Reintentar generación"}</button>
        </div>
      )}

      {status === "complete" && order?.copy && (
        <div className="delivery">
          <div>
            <h3>Tu campaña está lista</h3>
            {imageUrl && <Image unoptimized className="delivery-image" src={imageUrl} alt="Anuncio generado para tu promoción" width={540} height={540} />}
            <div className="delivery-actions">
              {imageUrl && <button className="button" onClick={() => download(imageUrl, "impulso-campana.png")}>Descargar imagen</button>}
              <button className="secondary" onClick={() => {
                const url = URL.createObjectURL(new Blob([copyText(order.copy!)], { type: "text/plain;charset=utf-8" }));
                download(url, "impulso-textos.txt");
                setTimeout(() => URL.revokeObjectURL(url), 1000);
              }}>Descargar textos</button>
            </div>
            <button className="example-button" onClick={reset}>Crear otra campaña</button>
          </div>
          <div className="delivery-copy">
            <button className="secondary" onClick={async () => {
              try { await navigator.clipboard.writeText(copyText(order.copy!)); setCopied(true); }
              catch { setError("No pudimos acceder al portapapeles. Puedes descargar los textos."); }
            }}>{copied ? "Textos copiados" : "Copiar textos"}</button>
            <pre>{copyText(order.copy)}</pre>
          </div>
        </div>
      )}
      {error && <p className="form-error" role="alert">{error}</p>}
    </section>
  );
}
