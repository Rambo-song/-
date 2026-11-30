import { useEffect, useRef, useState, type FormEvent } from "react";
import { ServiceMark, SiteFrame, WeChatQr } from "./components/SiteFrame";
import { consultationEmail, consultationText, services, site, type Service } from "./site";

const intents = ["新开通", "续费", "先了解方案"];
const durations = ["先咨询", "1 个月", "其他周期"];

function initialService(): Service {
  const tool = new URLSearchParams(window.location.search).get("tool");
  return services.find((service) => service.id === tool) ?? services[0];
}

export default function Recharge() {
  const [service, setService] = useState(initialService);
  const [intent, setIntent] = useState(intents[0]);
  const [duration, setDuration] = useState(durations[0]);
  const [note, setNote] = useState("");
  const [copyResult, setCopyResult] = useState<{ message: string; copied: boolean } | null>(null);
  const manualCopyField = useRef<HTMLTextAreaElement>(null);

  const message = consultationText(service, intent, duration, note);
  const currentCopyResult = copyResult?.message === message ? copyResult : null;
  const needsManualCopy = currentCopyResult?.copied === false;

  useEffect(() => {
    if (needsManualCopy) {
      manualCopyField.current?.focus();
      manualCopyField.current?.select();
    }
  }, [needsManualCopy]);

  async function copyConsultation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      await navigator.clipboard.writeText(message);
      setCopyResult({ message, copied: true });
    } catch {
      setCopyResult({ message, copied: false });
    }
  }

  return (
    <SiteFrame page="recharge">
      <section className="recharge-heading" aria-labelledby="recharge-title">
        <div className="shell">
          <a className="text-link" href="/">返回首页</a>
          <h1 id="recharge-title">AI 订阅与充值</h1>
          <p>选好工具和需求，通过微信或邮件联系我。可用方案、费用和交付方式会在办理前跟你确认。</p>
        </div>
      </section>

      <div className="shell recharge-layout">
        <form className="recharge-form" onSubmit={copyConsultation}>
          <fieldset className="tool-fieldset">
            <legend>选择 AI 工具</legend>
            <div className="tool-options">
              {services.map((option) => (
                <label className="tool-option" key={option.id}>
                  <input
                    className="tool-radio"
                    type="radio"
                    name="service"
                    value={option.id}
                    checked={service.id === option.id}
                    onChange={() => setService(option)}
                  />
                  <ServiceMark service={option} />
                  <span className="tool-name">{option.name}</span>
                  <span className="tool-publisher">{option.publisher}</span>
                </label>
              ))}
            </div>
            <p className="field-hint">{service.description}</p>
          </fieldset>

          <div className="form-divider" />
          <fieldset className="detail-fieldset">
            <legend>填写咨询需求</legend>
            <div className="field-grid">
              <label>
                <span>办理类型</span>
                <select value={intent} onChange={(event) => setIntent(event.target.value)}>
                  {intents.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label>
                <span>希望的周期</span>
                <select value={duration} onChange={(event) => setDuration(event.target.value)}>
                  {durations.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
            </div>
            <label className="note-field">
              <span>补充说明 <small>选填</small></span>
              <textarea
                rows={3}
                maxLength={180}
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="例如：想先试用一个月，主要拿来写稿。"
              />
            </label>
          </fieldset>

          <div className="action-row form-actions">
            <button className="button button-primary" type="submit">复制咨询内容</button>
            <a className="button button-secondary" href={consultationEmail(service, message)}>用邮箱咨询</a>
          </div>
          <p className="copy-status" role="status">
            {currentCopyResult?.copied ? "已复制，扫码后粘贴到微信即可。" : ""}
          </p>
          {needsManualCopy && (
            <label className="copy-fallback">
              <span>请手动复制下方内容</span>
              <textarea ref={manualCopyField} value={message} rows={5} readOnly />
            </label>
          )}
        </form>

        <aside className="recharge-sidebar" aria-labelledby="wechat-title">
          <div className="recharge-contact">
            <h2 id="wechat-title">微信找博哥</h2>
            <p>扫码添加微信，把复制好的咨询内容发给我。</p>
            <WeChatQr />
            <a className="text-link" href={"mailto:" + site.email}>{site.email}</a>
          </div>
          <div className="recharge-faq">
            <h2>办理前常见问题</h2>
            <details>
              <summary>怎么确认价格？</summary>
              <p>先告诉我所选工具、套餐和周期，实际费用会在办理前确认。</p>
            </details>
            <details>
              <summary>还不确定选哪个？</summary>
              <p>办理类型选「先了解方案」，备注写明准备拿它做什么。</p>
            </details>
          </div>
        </aside>
      </div>
    </SiteFrame>
  );
}
