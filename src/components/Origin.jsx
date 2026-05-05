const StickIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/></svg>
);

const chapters = [
  { rot: '-4deg', num: '01', tag: '2022 · semente', cls: 's1', label: 'GAP', cap: 'o primeiro GL', yr: '2022 · primeiras vezes' },
  { rot: '3deg', num: '02', tag: '2023 · barulho', cls: 's2', label: 'X', cap: 'o twitter não cabia', yr: '2023 · feeds genéricos' },
  { rot: '-3deg', num: '03', tag: '2024 · ideia', cls: 's3', label: '💡', cap: 'e se houvesse uma casa?', yr: '2024 · primeiros sketches' },
  { rot: '4deg', num: '04', tag: '2025 · construção', cls: 's4', label: '⚙', cap: 'linha após linha', yr: '2025 · primeira beta' },
  { rot: '-3deg', num: '05', tag: '2025 · vocabulário', cls: 's5', label: 'DELULU', cap: 'delulu, GLzeira, vitrine', yr: '2025 · brand voice' },
  { rot: '3deg', num: '06', tag: '2026 · comunidade', cls: 's6', label: '♡', cap: 'primeiras GLzeiras a entrar', yr: '2026 · closed beta' },
  { rot: '-4deg', num: '07', tag: 'agora · tu', cls: 's7', label: 'YOU', cap: 'a tua vez', yr: '2026 · entrar na lista' },
];

export default function Origin() {
  return (
    <section className="origin" id="origin">
      <div className="container">
        <div className="section-head reveal" style={{ margin: '0 auto', alignItems: 'center', textAlign: 'center' }}>
          <span className="eyebrow" style={{ alignSelf: 'center' }}>a história</span>
          <h2 className="h2" style={{ textAlign: 'center' }}>como chegámos <em className="grad">aqui</em>.</h2>
          <p className="lead" style={{ margin: '0 auto', textAlign: 'center' }}>sete capítulos. cada um cola-se à medida que continuas. <span style={{ color: 'var(--pink)' }}>stick here</span>.</p>
        </div>

        <div className="origin-album">
          {chapters.map((c) => (
            <div key={c.num} className="chapter" style={{ '--rot': c.rot }} data-chapter>
              <div className="chapter-meta"><span className="num">{c.num}</span><span>{c.tag}</span></div>
              <div className="sticker-slot">
                <div className="sticker-placeholder"><span><StickIcon />stick here</span></div>
                <div className="sticker">
                  <div className={`sticker-img ${c.cls}`}>{c.label}</div>
                  <div className="sticker-caption">{c.cap}<span className="yr">{c.yr}</span></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
