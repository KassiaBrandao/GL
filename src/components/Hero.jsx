export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="bg-grid" aria-hidden="true"></div>
      <div className="bg-grain" aria-hidden="true"></div>
      <div className="bg-glow" aria-hidden="true"></div>

      <h1 className="hero-logo-mark" aria-label="glwerse">
        <span className="hero-logo-text">gl<span className="hero-logo-dot">.</span>werse</span>
      </h1>

      <p className="hero-sub hero-sub-tight">
        a rede social que o fandom de<br />
        <strong>GL tailandês</strong> sempre mereceu.
      </p>

      <div className="hero-cta-row">
        <div className="hero-soon">
          <span className="soon-tag">em breve</span>
          <span className="soon-text">Disponível na app store & google play</span>
          <div className="soon-stores">
            <span className="store-pill">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>
              App Store
            </span>
            <span className="store-pill">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.609 1.814 13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893 2.302 2.302-10.937 6.333zm3.199-3.198 2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.286 12zm-3.199-3.198L5.864 1.626 16.801 7.96z"/></svg>
              Google Play
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
