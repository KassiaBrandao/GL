import { useRef, useState } from 'react';

export default function Waitlist() {
  const wrapRef = useRef(null);
  const inputRef = useRef(null);
  const [email, setEmail] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    const v = email.trim();
    if (!v || !/^\S+@\S+\.\S+$/.test(v)) {
      const input = inputRef.current;
      if (input) {
        input.style.color = '#FF6B6B';
        input.focus();
        setTimeout(() => { input.style.color = ''; }, 1200);
      }
      return;
    }
    wrapRef.current?.classList.add('done');
  };

  return (
    <section className="waitlist" id="waitlist">
      <div className="waitlist-inner">
        <span className="eyebrow reveal">waitlist</span>
        <h2 className="waitlist-headline reveal">sê das <em>primeiras</em><br />a entrar.</h2>
        <p className="waitlist-sub reveal">deixa o teu email. avisamos no momento em que abrir. sem spam, sem newsletters, só o aviso.</p>

        <div className="wl-form-wrap reveal" id="wlWrap" ref={wrapRef}>
          <form className="wl-form" id="wlForm" noValidate onSubmit={onSubmit}>
            <input
              ref={inputRef}
              type="email"
              id="wlEmail"
              placeholder="o teu melhor email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="wl-submit" type="submit">
              entrar
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </button>
          </form>

          <div className="wl-success" role="status">
            <div className="wl-success-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <div className="wl-success-text">estás na lista. <strong>avisamos antes de qualquer pessoa.</strong></div>
          </div>
        </div>

        <div className="wl-meta reveal">
          <span className="wl-meta-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> sem spam</span>
          <span className="wl-meta-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg> aviso único no lançamento</span>
          <span className="wl-meta-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> dropas a hora a saires</span>
        </div>
      </div>
    </section>
  );
}
