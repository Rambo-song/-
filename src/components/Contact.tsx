import { siteMeta } from "../data/content";

function Contact() {
  return (
    <section id="contact" className="contact section-shell">
      <div>
        <p className="eyebrow">Contact</p>
        <h2>如果你也在做门店、团队、会员或 AI 运营工具，我们可以聊聊。</h2>
      </div>

      <div className="contact-card">
        <a href={`tel:${siteMeta.phone}`}>{siteMeta.phone}</a>
        <a href={`mailto:${siteMeta.email}`}>{siteMeta.email}</a>
        <span>{siteMeta.location}</span>
      </div>
    </section>
  );
}

export default Contact;
