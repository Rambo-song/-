import type { ReactNode } from "react";
import { site, type Service } from "../site";

const primaryLinks = [
  { href: "/", label: "首页" },
  { href: "/#work", label: "AI 实践" },
  { href: site.rechargeUrl, label: "AI 充值" },
  { href: "/#contact", label: "联系我" },
];

export function SiteFrame({
  page,
  children,
}: {
  page: "home" | "recharge";
  children: ReactNode;
}) {
  const currentPath = page === "home" ? "/" : site.rechargeUrl;

  return (
    <>
      <a className="skip-link" href="#main-content">跳到正文</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="wordmark" href="/" aria-label="博哥 · 返回首页">
            <span className="wordmark-mark" aria-hidden="true">R</span>
            <span>博哥<span className="wordmark-latin">RAMBO</span></span>
          </a>
          <nav className="site-nav" aria-label="主导航">
            {primaryLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={currentPath === link.href ? "page" : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a className="header-social" href={site.xUrl} target="_blank" rel="noopener noreferrer" aria-label={"X 账号 " + site.xHandle}>
            <span className="x-mark" aria-hidden="true">𝕏</span>
            <span>{site.xHandle}</span>
          </a>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <p>© {new Date().getFullYear()} 博哥</p>
          <div className="footer-links">
            <a href={site.xUrl} target="_blank" rel="noopener noreferrer">X {site.xHandle}</a>
            <a href={"mailto:" + site.email}>邮箱</a>
            <a href="/#contact">微信</a>
          </div>
        </div>
      </footer>
    </>
  );
}

export function ServiceMark({ service }: { service: Service }) {
  return <span className={"service-mark " + service.id} aria-hidden="true">{service.mark}</span>;
}

export function WeChatQr() {
  return (
    <figure className="wechat-qr">
      <a href={site.wechatQr} target="_blank" rel="noopener noreferrer" aria-label="打开微信二维码大图">
        <img src={site.wechatQr} alt="博哥的微信二维码" width="132" height="132" loading="lazy" />
      </a>
      <figcaption>微信扫码联系</figcaption>
    </figure>
  );
}
