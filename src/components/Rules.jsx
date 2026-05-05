const rules = [
  { num: '01', title: 'spoiler é sempre declarado.', desc: 'tu marcas, quem não quer não vê. nunca um spoiler chega ao feed sem aviso. é a regra mais antiga.' },
  { num: '02', title: 'o fandom escreve a língua.', desc: 'delulu, GLzeira, ship. o vocabulário é da comunidade — não inventamos copy de marketing por cima.' },
  { num: '03', title: 'cada review tem peso.', desc: 'não há aqui posts efémeros. o que escreves fica no teu perfil, com data e estrela. é arquivo, não scroll.' },
  { num: '04', title: 'atrizes vivem no app, não na timeline.', desc: 'cada atriz tem perfil real, com filmografia, ships e stats. seguir é um gesto, não uma lista perdida.' },
  { num: '05', title: 'o produto é dark-first, mobile-first.', desc: 'é onde tu lês o twitter à noite. é onde tu vês episódio na cama. fizemos a glwerse para esse momento.' },
];

export default function Rules() {
  return (
    <section className="rules" id="rules">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">princípios</span>
          <h2 className="h2">cinco regras que <em className="grad">não negociamos</em>.</h2>
          <p className="lead">a glwerse é construída em cima destas. cada decisão de produto passa por elas.</p>
        </div>

        <div className="rules-list">
          {rules.map((r) => (
            <div key={r.num} className="rule reveal">
              <div className="rule-num">{r.num}</div>
              <h3 className="rule-title">{r.title}</h3>
              <p className="rule-desc">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
