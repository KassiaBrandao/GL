export default function Community() {
  return (
    <section className="community" id="community">
      <div className="container community-inner">
        <div className="community-text reveal">
          <span className="eyebrow">comunidade</span>
          <h2 className="h2">tu não és <em>só uma viewer</em>.</h2>
          <p className="lead">és GLzeira. és delulu. tens ship favorito, atriz comfort, primeiro GL que nunca esqueceste. a glwerse é o sítio onde isso tudo conta como identidade — não como dado.</p>

          <div className="community-stats">
            <div className="stat">
              <span className="stat-num">2.4k+</span>
              <span className="stat-label">na lista de espera</span>
            </div>
            <div className="stat">
              <span className="stat-num">38</span>
              <span className="stat-label">países</span>
            </div>
            <div className="stat">
              <span className="stat-num">100%</span>
              <span className="stat-label">fandom-first</span>
            </div>
          </div>
        </div>

        <div className="avatar-cloud reveal" aria-hidden="true">
          <div className="av-bubble center"><span>gl<span className="dot">.</span>werse</span><small>tu pertences aqui</small></div>
          <div className="av-bubble b1"></div>
          <div className="av-bubble b2"></div>
          <div className="av-bubble b3"></div>
          <div className="av-bubble b4"></div>
          <div className="av-bubble b5"></div>
          <div className="av-bubble b6"></div>
          <div className="av-bubble b7"></div>
          <div className="av-bubble b8"></div>
          <div className="tag-bubble t1"><em>delulu</em> camp</div>
          <div className="tag-bubble t2">freenbecky <em>4ever</em></div>
          <div className="tag-bubble t3"><em>GLzeira</em> desde 2022</div>
        </div>
      </div>
    </section>
  );
}
