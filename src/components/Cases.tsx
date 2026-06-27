import { cases } from "../data/content";

function Cases() {
  return (
    <section id="cases" className="cases section-shell">
      <div className="section-heading">
        <p className="eyebrow">Selected Cases</p>
        <h2>真实业务履历，比装饰性作品更能说明问题。</h2>
      </div>

      <div className="case-list">
        {cases.map((item) => (
          <article key={item.company} className="case-card">
            <div className="case-time">{item.period}</div>
            <div className="case-body">
              <p className="case-tag">{item.tag}</p>
              <h3>{item.company}</h3>
              <strong>{item.role}</strong>
              <p>{item.result}</p>
              <div className="case-focus">
                {item.focus.map((focus) => (
                  <span key={focus}>{focus}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Cases;
