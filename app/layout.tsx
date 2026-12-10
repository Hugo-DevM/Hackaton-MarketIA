import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Impulso AI | Campañas para restaurantes",
  description: "Crea una campaña para tu restaurante, paga con CoDi y descarga tu anuncio y textos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="es-MX"><body>{children}</body></html>;
}
