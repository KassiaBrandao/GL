const Check = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
);
const X = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
);

export default function WhatItIs() {
  return (
    <section className="is-section" id="what">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">o que é · o que não é</span>
          <h2 className="h2">feita para o fandom — <em className="grad">não para todos</em>.</h2>
          <p className="lead">a glwerse não tenta ser tudo. é específica de propósito. uma rede vertical, com vocabulário próprio, regras próprias, e cuidado com o que importa para quem vê GL.</p>
        </div>

        <div className="is-grid">
          <div className="is-card is-yes reveal">
            <div className="is-card-label">
              <span className="is-card-icon"><Check /></span>
              é
            </div>
            <h3 className="is-card-title">a casa do fandom GL tailandês.</h3>
            <ul className="is-card-list">
              <li><span className="marker"><Check /></span><span><strong>uma rede social</strong> dedicada a séries, atrizes e ships.</span></li>
              <li><span className="marker"><Check /></span><span><strong>um lugar para reviews</strong> que ninguém vai engolir no meio do barulho.</span></li>
              <li><span className="marker"><Check /></span><span><strong>uma comunidade</strong> com vocabulário próprio — delulu, GLzeira, vitrine.</span></li>
              <li><span className="marker"><Check /></span><span><strong>um arquivo emocional</strong> do que sentes em cada episódio.</span></li>
            </ul>
          </div>

          <div className="is-card is-no reveal">
            <div className="is-card-label">
              <span className="is-card-icon"><X /></span>
              não é
            </div>
            <h3 className="is-card-title">mais uma timeline genérica.</h3>
            <ul className="is-card-list">
              <li><span className="marker"><X /></span><span>uma plataforma de streaming.</span></li>
              <li><span className="marker"><X /></span><span>uma rede social genérica que tenta servir todos os nichos.</span></li>
              <li><span className="marker"><X /></span><span>um espaço com spoilers livres no meio do feed.</span></li>
              <li><span className="marker"><X /></span><span>mais um app para abandonares na pasta.</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
