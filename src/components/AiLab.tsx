import { aiProjects } from "../data/content";

function AiLab() {
  return (
    <section id="ai-lab" className="ai-lab section-shell">
      <div className="section-heading">
        <p className="eyebrow">AI Lab</p>
        <h2>把一线经验沉淀成工具，而不是停留在口头经验。</h2>
      </div>

      <div className="ai-grid">
        {aiProjects.map((item) => (
          <article key={item.title} className="ai-card">
            <p>{item.tag}</p>
            <h3>{item.title}</h3>
            <span className="card-line" />
            <p>{item.summary}</p>
            <div>
              {item.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default AiLab;
