export default function Empathy() {
  return (
    <section className="empathy" id="empathy">
      <div className="bg-grid" aria-hidden="true"></div>
      <div className="container empathy-inner">
        <span className="eyebrow reveal">antes da glwerse</span>
        <h2 className="empathy-headline reveal">tu já procuraste<br />por <em>isto</em>.</h2>
        <p className="empathy-text">
          <span className="stmt stmt-1">acabou o episódio. tens muito a dizer.</span>
          <span className="stmt stmt-2">o que escreves <span className="frustration">perde-se</span> no meio do barulho.</span>
          <span className="stmt stmt-3">o que sentes <span className="frustration">esquece</span> com o tempo.</span>
          <span className="stmt stmt-4">e o espaço onde queres dizer não foi feito para isto — é <span className="frustration">genérico</span> demais.</span>
        </p>
        <p className="empathy-conclusion">até <em className="script">a glwerse</em>.</p>
      </div>
    </section>
  );
}
