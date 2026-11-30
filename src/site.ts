export const site = {
  email: "caiyuanbo0714@gmail.com",
  xHandle: "@Cc71Bb",
  xUrl: "https://x.com/Cc71Bb",
  wechatQr: "/media/wechat-qr.png",
  rechargeUrl: "/recharge/",
};

export const services = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    publisher: "OpenAI",
    mark: "◎",
    description: "写作、日常问答和资料整理。",
  },
  {
    id: "claude",
    name: "Claude",
    publisher: "Anthropic",
    mark: "✳",
    description: "长文阅读、文案修改和代码协作。",
  },
  {
    id: "gemini",
    name: "Gemini",
    publisher: "Google",
    mark: "✦",
    description: "多模态创作和日常工作辅助。",
  },
] as const;

export type Service = (typeof services)[number];

export function serviceUrl(service: Service) {
  return site.rechargeUrl + "?tool=" + service.id;
}

export function consultationText(
  service: Service,
  intent: string,
  duration: string,
  note: string,
) {
  const lines = [
    "博哥你好，我想咨询 AI 订阅。",
    "工具：" + service.name,
    "需求：" + intent,
    "希望的周期：" + duration,
  ];

  if (note.trim()) {
    lines.push("补充说明：" + note.trim());
  }

  return lines.join("\r\n");
}

export function consultationEmail(service: Service, message: string) {
  const params = new URLSearchParams({
    subject: service.name + " 订阅咨询",
    body: message,
  });
  return "mailto:" + site.email + "?" + params.toString().replaceAll("+", "%20");
}
