import { heroStats, siteMeta } from "../data/content";
import type { CSSProperties } from "react";

function Hero() {
  return (
    <section
      className="hero"
      style={{ "--hero-image": `url(${siteMeta.heroImage})` } as CSSProperties}
    >
      <div className="hero-inner section-shell">
        <div className="hero-copy">
          <p className="eyebrow">Operations Portfolio / Lishui, Zhejiang</p>
          <h1>
            把门店运营
            <span>做成可复制的增长系统</span>
          </h1>
          <p className="hero-lead">{siteMeta.pitch}</p>

          <div className="hero-actions">
            <a className="button button-primary" href="#cases">
              查看操盘案例
            </a>
            <a className="button button-ghost" href={`mailto:${siteMeta.email}`}>
              发送邮件
            </a>
          </div>
        </div>

        <aside className="signal-panel" aria-label="核心信息">
          <p className="card-label">{siteMeta.headline}</p>
          <h2>{siteMeta.name}</h2>
          <p>{siteMeta.status}</p>
          <div className="stat-grid">
            {heroStats.map((item) => (
              <div key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Hero;
