import CampaignBuilder from "@/components/campaign-builder";

export default function Home() {
  return (
    <>
      <header className="site-header"><div className="shell header-content">
        <a href="#" className="brand"><span aria-hidden="true">✦</span> impulso<span>ai</span></a>
        <nav aria-label="Navegación principal">
          <a className="nav-link" href="#como-funciona">Cómo funciona</a>
          <a className="secondary" href="#encargo">Crear campaña ↗</a>
        </nav>
      </div></header>
      <main className="shell">
        <section className="hero" aria-labelledby="hero-title">
          <div>
            <p className="eyebrow hero-label">ESTUDIO CREATIVO PARA RESTAURANTES</p>
            <h1 id="hero-title">Tu próxima campaña está <em>en el menú.</em></h1>
            <p className="hero-description">Convierte tu próxima promoción en un anuncio y textos listos para Instagram y Facebook.</p>
            <a className="button" href="#encargo">Crear mi campaña <span aria-hidden="true">↗</span></a>
            <p className="hero-note">Pago único con CoDi · Demo de $0.01 MXN</p>
          </div>
          <figure className="hero-figure">
            <div className="poster">
              <span className="poster-brand">BURGER HOUSE</span>
              <div className="poster-offer"><strong>2 burgers</strong><span>por $149</span></div>
            </div>
            <figcaption>Ejemplo de campaña <span>Imagen + textos</span></figcaption>
          </figure>
        </section>
        <section id="como-funciona" className="how" aria-labelledby="how-title">
          <h2 id="how-title">De la promoción<br /> a la publicación.</h2>
          <ol>
            <li><strong>Personaliza</strong><span>Agrega tu oferta, el público y el estilo de tu restaurante.</span></li>
            <li><strong>Paga con CoDi</strong><span>Escanea el QR en tu app bancaria para iniciar la producción.</span></li>
            <li><strong>Descarga</strong><span>Recibe tu anuncio y copia los textos para tus redes.</span></li>
          </ol>
        </section>
        <CampaignBuilder />
      </main>
    </>
  );
}
