import { ServiceMark, SiteFrame, WeChatQr } from "./components/SiteFrame";
import { services, serviceUrl, site } from "./site";

const practices = [
  {
    mark: "✳",
    theme: "lilac",
    title: "一集播客，三份内容",
    text: "保留原始录音，再从同一份逐字稿里整理公众号长文和短视频口播。每个平台用适合自己的开头。",
  },
  {
    mark: "≋",
    theme: "mint",
    title: "把零散素材变成工作流",
    text: "给语音和剪藏标出来源，归到选题、日记或咨询。准备写稿时，能找回当时为什么记下它。",
  },
  {
    mark: "◈",
    theme: "peach",
    title: "AI 帮我写，我保留判断",
    text: "让模型整理信息、改表达。发布前我会再核事实，看看文字有没有偏离自己真正想说的话。",
    href: "https://x.com/Cc71Bb/status/2106026354898784302",
  },
];

export default function App() {
  return (
    <SiteFrame page="home">
      <section className="shell hero" id="about" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="hero-intro"><span aria-hidden="true" />你好，我是博哥</p>
          <h1 id="hero-title"><span>把 AI 用进</span><span>真实生活。</span></h1>
          <p className="hero-description">
            我在丽水，做过体育门店运营。现在用 AI 写稿、做视频、整理知识，把跑得通的方法留在这里。
          </p>
          <div className="action-row">
            <a className="button button-primary" href="#work">看我的 AI 实践</a>
            <a className="button button-secondary" href={site.rechargeUrl}>AI 充值与订阅</a>
          </div>
        </div>
        <figure className="hero-photo">
          <img
            src="/media/cai-yuanbo-portrait.webp"
            alt="博哥的个人照片"
            width="1200"
            height="1600"
            fetchPriority="high"
          />
          <figcaption>
            <span>博哥 <b>RAMBO</b></span>
            <span>浙江 · 丽水</span>
          </figcaption>
        </figure>
      </section>

      <section className="shell section-block practice" id="work" aria-labelledby="practice-title">
        <div className="section-heading">
          <div>
            <h2 id="practice-title">我在用 AI 做什么</h2>
            <p>从手边的小事开始，方法能跑通了，再把它写下来。</p>
          </div>
          <a className="text-link" href={site.xUrl} target="_blank" rel="noopener noreferrer">去 X 看更新</a>
        </div>
        <div className="practice-grid">
          {practices.map((item) => (
            <article className="practice-card" key={item.title}>
              <span className={"practice-mark " + item.theme} aria-hidden="true">{item.mark}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              {item.href && (
                <a className="text-link" href={item.href} target="_blank" rel="noopener noreferrer">在 X 读我的想法</a>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="shell section-block" aria-labelledby="subscription-title">
        <div className="subscription-banner">
          <div className="banner-intro">
            <h2 id="subscription-title">AI 订阅与充值</h2>
            <p>想开通或续费？告诉我你想用什么工具、准备怎么用，我和你确认方案和费用。</p>
            <a className="button button-light" href={site.rechargeUrl}>去充值页</a>
          </div>
          <div className="banner-services">
            {services.map((service) => (
              <a className="banner-service" key={service.id} href={serviceUrl(service)}>
                <ServiceMark service={service} />
                <span>{service.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="shell section-block contact-section" id="contact" aria-labelledby="contact-title">
        <div className="contact-copy">
          <h2 id="contact-title">和我聊聊</h2>
          <p>聊 AI 工具、内容合作，或者你手上正在做的项目。</p>
          <div className="contact-links">
            <a href={site.xUrl} target="_blank" rel="noopener noreferrer">
              <span>X / 推特</span><strong>{site.xHandle}</strong>
            </a>
            <a href={"mailto:" + site.email}>
              <span>邮件</span><strong>{site.email}</strong>
            </a>
          </div>
        </div>
        <WeChatQr />
      </section>
    </SiteFrame>
  );
}
