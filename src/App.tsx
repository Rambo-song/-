import { lazy, Suspense, useEffect, useState } from "react";
import ScrollProgress from "./components/ScrollProgress";
import BorderGlow from "./components/BorderGlow";
import MotionDirector from "./components/MotionDirector";

const Grainient = lazy(() => import("./components/Grainient"));

const projects = [
  { index: "01", title: "青植计划", subtitle: "BOTANICAL CULTURE SYSTEM", tags: ["品牌策略", "视觉识别", "包装系统"], image: "/media/project-botanical.png", note: "概念提案 / 作品内容待替换" },
  { index: "02", title: "龙泉 · 剑影", subtitle: "CULTURAL POSTER SERIES", tags: ["文化创意", "海报设计", "AI 视觉"], image: "/media/project-longquan.png", note: "个人视觉实验" },
  { index: "03", title: "未来介质", subtitle: "AI VISUAL EXPERIMENT", tags: ["生成式视觉", "艺术指导", "动态设计"], image: "/media/hero-art.png", note: "AI 概念视觉 / 持续更新" },
  { index: "04", title: "山间AI笔记", subtitle: "AI CONTENT / WECHAT", tags: ["公众号运营", "AI 内容", "自动化工作流"], image: "/media/shanjian-ai-notes.webp", note: "原创内容 / 持续更新" },
];

const strengths = [
  { no: "A", title: "品牌与视觉系统", en: "BRAND SYSTEM", text: "从策略定位、视觉概念到多触点延展，让设计不止好看，也能形成一致、可持续的品牌感知。" },
  { no: "B", title: "AI 创意工作流", en: "AI WORKFLOW", text: "将生成式 AI 纳入调研、概念探索、视觉制作与内容迭代，快速拓宽创意边界并提升交付效率。" },
  { no: "C", title: "商业经营视角", en: "BUSINESS THINKING", text: "9 年经营管理与创业经历，使我能同时理解品牌表达、用户体验、团队协同与真实业务目标。" },
  { no: "D", title: "项目落地推进", en: "DELIVERY", text: "擅长拆解目标、建立节奏并跨角色协作，从模糊问题走向清晰方案，再把方案稳稳推到现场。" },
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function App() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => setTime(new Intl.DateTimeFormat("zh-CN", {
      timeZone: "Asia/Shanghai", hour: "2-digit", minute: "2-digit", hour12: false,
    }).format(new Date()));
    updateTime();
    const timer = window.setInterval(updateTime, 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <ScrollProgress />
      <MotionDirector />
      <div className="opening-curtain" aria-hidden="true">
        <div className="opening-panel opening-panel--left" />
        <div className="opening-panel opening-panel--right" />
        <span className="opening-label">蔡渊博 / PORTFOLIO 2026</span>
      </div>
      <header className="nav">
        <a className="logo" href="#top" aria-label="返回首页">
          <b>蔡渊博</b><small>CAI YUANBO</small><span>®</span>
        </a>
        <nav aria-label="主导航">
          <a href="#about"><b>关于</b><small>ABOUT</small></a><i>·</i>
          <a href="#work"><b>项目</b><small>PORTFOLIO</small></a><i>·</i>
          <a href="#strengths"><b>能力</b><small>CAPABILITIES</small></a>
        </nav>
        <a className="contact-pill" href="#contact">
          <span><b>开始合作</b><small>LET'S CREATE</small></span><i /><Arrow />
        </a>
      </header>

      <main>
        <section className="hero" id="top">
          <video className="hero-video" autoPlay muted loop playsInline poster="/media/hero-art.png">
            <source src="/media/hero-motion.mp4" type="video/mp4" />
          </video>
          <div className="hero-shade" />
          <div className="hero-frame" />
          <div className="hero-grid">
            <div className="hero-content">
              <p className="hero-kicker"><span>◎</span><i /> 视觉 · AI · 品牌设计师 <small>VISUAL / AI / BRAND DESIGNER</small></p>
              <h1>IDEAS MADE<br /><em>VISIBLE.</em></h1>
              <p className="hero-lead">我为品牌创造清晰、有力量的视觉体验，<br />让想象被看见，也让创意真正抵达商业现场。</p>
              <a className="hero-cta" href="#work"><span><b>查看作品</b><small>VIEW PORTFOLIO</small></span><Arrow /></a>
            </div>
            <div className="hero-data">
              <div><i /><span>合作状态 / AVAILABLE FOR</span><strong>自由职业 · 项目合作</strong><small>FREELANCE / COLLABS</small></div>
              <div><span>所在地 / BASED IN</span><strong>丽水 · 中国</strong><small>LISHUI / CHINA · 28.4676° N</small></div>
              <div><span>专注方向 / FOCUS ON</span><strong>品牌 · 视觉 · AI</strong><small>BRAND / VISUAL / AI</small></div>
            </div>
            <div className="hero-bottom">
              <span>蔡渊博作品集 / PORTFOLIO 2026</span>
              <a href="#about" className="scroll-cue"><span><b>向下探索</b><small>SCROLL TO DISCOVER</small></span><i>↓</i></a>
              <span>设计于丽水 / DESIGNED IN LISHUI</span>
            </div>
          </div>
          <div className="hero-index">© 2026 · ALL RIGHTS RESERVED</div>
        </section>

        <div className="liquid-backdrop" aria-hidden="true">
          <Suspense fallback={null}>
            <Grainient
              color1="#e42a32"
              color2="#7e0718"
              color3="#090607"
              timeSpeed={0.12}
              colorBalance={-0.1}
              warpStrength={0.8}
              warpFrequency={4}
              warpSpeed={0.9}
              warpAmplitude={72}
              blendAngle={-16}
              blendSoftness={0.14}
              rotationAmount={240}
              noiseScale={1.6}
              grainAmount={0.075}
              grainScale={2}
              grainAnimated
              contrast={1.2}
              gamma={1.06}
              saturation={0.9}
              zoom={1.05}
            />
          </Suspense>
        </div>

        <section className="about shell" id="about">
          <div className="section-label reveal"><span>01</span><p>ABOUT / 关于我</p></div>
          <div className="about-layout">
            <div className="portrait-wrap reveal">
              <div className="portrait-poster__meta portrait-poster__meta--top" aria-hidden="true">
                <span>VISUAL</span><span>DESIGNER</span><span>2026</span>
              </div>
              <div className="portrait-poster__word portrait-poster__word--top" aria-hidden="true">
                CREA<span>TIVE</span>
              </div>
              <img src="/media/cai-yuanbo-black-portrait.png" alt="蔡渊博黑色背景全身个人照片" />
              <div className="portrait-poster__word portrait-poster__word--bottom" aria-hidden="true">
                THINK<span>ER</span>
              </div>
              <div className="portrait-poster__meta portrait-poster__meta--bottom" aria-hidden="true">
                <span>IDEAS INTO FORM</span><span>AI / BRAND / VISUAL</span>
              </div>
              <span className="image-note">蔡渊博 / CAI YUANBO</span>
            </div>
            <div className="about-copy reveal">
              <p className="micro">CAI YUANBO — BASED IN LISHUI, CHINA</p>
              <h2>我相信好的设计，<br />是<em>感性表达</em>与<br /><em>理性秩序</em>的交汇。</h2>
              <div className="about-text">
                <p>我是蔡渊博，正在专注于视觉设计、AI 创意与品牌设计。过往 9 年经营管理与创业经历，让我习惯从业务、用户和现场落地的真实语境中理解设计。</p>
                <p>我擅长把复杂信息整理成清晰的视觉语言，也持续探索生成式 AI 如何参与创意生产，让每一个想法更快、更完整地被看见。</p>
              </div>
              <div className="contact-line">
                <div><span>电话 / PHONE</span><a href="tel:18358867744">183 5886 7744</a></div>
                <div><span>邮箱 / EMAIL</span><a href="mailto:caiyuanbo0714@gmail.com">caiyuanbo0714@gmail.com</a></div>
                <div><span>所在地 / LOCATION</span><strong>浙江 · 丽水</strong></div>
              </div>
            </div>
          </div>
          <div className="stats reveal">
            <div><strong>09</strong><span>年经营与管理经验</span></div>
            <div><strong>02</strong><span>段核心职业经历</span></div>
            <div><strong>01</strong><span>次从 0 到 1 创业实践</span></div>
            <div><strong>∞</strong><span>持续进化的创意可能</span></div>
          </div>
          <div className="timeline reveal">
            <p>EXPERIENCE</p>
            <BorderGlow
              className="experience-glow"
              glowColor="354 92 60"
              backgroundColor="#0d080a"
              borderRadius={16}
              glowRadius={28}
              glowIntensity={1.1}
              coneSpread={22}
              animated
              colors={["#ff263e", "#ff7043", "#72101d"]}
            >
              <article><time>2022 — 2024</time><div><h3>浙江优赞文化体育发展有限公司</h3><span>店长 / 经营管理</span></div><p>运营策略 · 团队管理 · 客户体验 · 数据复盘</p></article>
            </BorderGlow>
            <BorderGlow
              className="experience-glow"
              glowColor="8 90 58"
              backgroundColor="#0d080a"
              borderRadius={16}
              glowRadius={28}
              glowIntensity={1}
              coneSpread={22}
              colors={["#ff453a", "#b8172c", "#56101a"]}
            >
              <article><time>2017 — 2020</time><div><h3>松阳县齐乐体育有限责任公司</h3><span>创始人 / 项目经营</span></div><p>品牌从 0 到 1 · 项目筹备 · 市场推广 · 服务体系</p></article>
            </BorderGlow>
          </div>
        </section>

        <section className="work shell" id="work">
          <div className="section-head reveal">
            <div className="section-label"><span>02</span><p>SELECTED WORK / 精选项目</p></div>
            <h2>SELECTED<br /><em>WORKS.</em></h2>
            <p>基础版以概念项目建立视觉框架，后续可替换为真实案例图与完整项目叙事。</p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className={`project-card reveal${project.title === "山间AI笔记" ? " project-card--wechat" : ""}`} key={project.title}>
                {project.title === "山间AI笔记" ? (
                  <div className="wechat-project-art">
                    <div className="wechat-project-copy">
                      <span>WECHAT OFFICIAL ACCOUNT / 公众号</span>
                      <strong>山间<br />AI笔记</strong>
                      <p>记录我的 AI 学习笔记，精选海外优质内容，提炼工具方法、实战案例和个人思考。</p>
                      <div><i /> ORIGINAL CONTENT · AI WORKFLOW</div>
                    </div>
                    <div className="wechat-phone">
                      <img src={project.image} alt="山间AI笔记公众号主页" />
                    </div>
                  </div>
                ) : (
                  <img src={project.image} alt={`${project.title}项目封面`} />
                )}
                <div className="project-overlay">
                  <div className="project-meta"><span>{project.index}</span><span>{project.note}</span></div>
                  <div className="project-title">
                    <div><p>{project.subtitle}</p><h3>{project.title}</h3></div>
                    <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    <button aria-label={`查看${project.title}项目`}><Arrow /></button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="strengths shell" id="strengths">
          <div className="section-head reveal">
            <div className="section-label"><span>03</span><p>CAPABILITIES / 个人优势</p></div>
            <h2>THINK WIDE.<br /><em>MAKE PRECISE.</em></h2>
          </div>
          <div className="strength-grid">
            {strengths.map((item) => (
              <article className="strength-card reveal" key={item.no}>
                <div className="strength-top"><span>{item.no}</span><i /></div>
                <p>{item.en}</p><h3>{item.title}</h3><p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="orb" />
          <div className="contact-inner shell reveal">
            <div className="section-label light"><span>04</span><p>CONTACT / 保持联系</p></div>
            <p className="contact-kicker">HAVE A PROJECT IN MIND?</p>
            <h2>LET'S CREATE<br /><em>SOMETHING</em><br />MEANINGFUL.</h2>
            <div className="contact-connect">
              <div className="wechat-link"><span>微信联系<small>扫码添加好友</small></span><Arrow /></div>
              <div className="contact-qr">
                <div className="contact-qr__image">
                  <img src="/media/wechat-qr.png" alt="蔡渊博微信二维码" />
                </div>
                <div className="contact-qr__copy">
                  <span>微信 / WECHAT</span>
                  <strong>扫描二维码<br />添加我的微信</strong>
                  <small>SCAN TO CONNECT ↗</small>
                </div>
              </div>
            </div>
            <div className="contact-footer"><span>© 2026 CAI YUANBO</span><span>LI SHUI / CHINA · {time}</span><a href="#top">BACK TO TOP ↑</a></div>
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
