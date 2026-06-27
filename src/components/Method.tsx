import { dashboard, operatingPrinciples, skills } from "../data/content";

function Method() {
  return (
    <section id="method" className="method section-shell">
      <div className="section-heading">
        <p className="eyebrow">Operating Method</p>
        <h2>不是“会管理”，而是把管理拆成可执行的系统。</h2>
      </div>

      <div className="dashboard-grid">
        {dashboard.map((item) => (
          <article key={item.label} className="metric-card">
            <p>{item.label}</p>
            <strong>
              {item.value}
              <span>{item.suffix}</span>
            </strong>
            <small>{item.note}</small>
          </article>
        ))}
      </div>

      <div className="method-grid">
        {operatingPrinciples.map((item, index) => (
          <article key={item.title} className="method-card">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>

      <div className="skill-strip" aria-label="核心能力">
        {skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </section>
  );
}

export default Method;
