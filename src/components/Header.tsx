import { navLinks, siteMeta } from "../data/content";

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="返回首页">
        <span className="brand-mark">CY</span>
        <span>
          <strong>{siteMeta.name}</strong>
          <small>{siteMeta.nameEn}</small>
        </span>
      </a>

      <nav className="nav-links" aria-label="主导航">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <a className="header-cta" href="#contact">
        约一次沟通
      </a>
    </header>
  );
}

export default Header;
