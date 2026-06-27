export const siteMeta = {
  name: "蔡源博",
  nameEn: "Cai Yuanbo",
  location: "浙江丽水",
  headline: "体育门店运营管理 / AI 运营工具实践",
  pitch:
    "6 年体育健身与儿童运动行业运营经验，擅长门店 0-1 交付、团队搭建、会员经营和经营数据复盘。正在把一线运营经验沉淀为更可复制的 AI 工具和管理系统。",
  email: "787136740@qq.com",
  phone: "18358867744",
  status: "开放运营管理、门店增长、亲子运动业态和 AI 运营工具相关机会",
  heroImage: "/hero-operations.png"
} as const;

export const navLinks = [
  { label: "首页", href: "#top" },
  { label: "方法", href: "#method" },
  { label: "案例", href: "#cases" },
  { label: "AI 实践", href: "#ai-lab" },
  { label: "联系", href: "#contact" }
] as const;

export const heroStats = [
  { value: "6+", label: "年运营管理经验" },
  { value: "3", label: "家新门店 0-1 交付" },
  { value: "20+", label: "跨职能团队管理" },
  { value: "10%+", label: "代表门店年增长" }
] as const;

export const operatingPrinciples = [
  {
    title: "先把现场跑顺",
    text: "选址、装修、招聘、培训、开业、复盘，每一步都拆成可追踪节点，让门店不靠临场救火运转。"
  },
  {
    title: "让数据能被团队使用",
    text: "把营收、人效、续费、到课率拆成一线能理解、能执行、能复盘的动作，而不是只停留在报表。"
  },
  {
    title: "用 AI 放大运营经验",
    text: "把选址评分、续费预警、排班优化、周报生成这类重复判断沉淀为工具，让经验可复用。"
  }
] as const;

export const cases = [
  {
    company: "丽水极酷健身运动有限公司",
    role: "店长，儿童 / 亲子互动乐园",
    period: "2024.07 - 至今",
    tag: "亲子乐园 / 团队管理 / 0-1 交付",
    result:
      "负责亲子乐园日常运营，管理 20+ 人跨职能团队，主导同商场 3 家新业态门店从选址到开业的完整交付。",
    focus: ["开业筹备", "人员排班", "现场服务", "会员转化"]
  },
  {
    company: "浙江优赞文化体育发展有限公司",
    role: "店长，青少年体育培训门店",
    period: "2022.01 - 2024.06",
    tag: "体适能 / 篮球 / 游泳 / 会员运营",
    result:
      "重构会员服务体系与分层运营机制，任期内门店营业额连续 3 年稳步增长，代表门店年同比增长约 10%。",
    focus: ["课程体系", "会员续费", "社群活动", "市场推广"]
  },
  {
    company: "松阳县齐乐体育有限责任公司",
    role: "创始人，兼教练部经理",
    period: "2017.11 - 2020.12",
    tag: "创业 / 健身房 / 教练团队",
    result:
      "独立完成市场调研、选址、装修、团队组建与开业流程，搭建销售与教练团队，并形成稳定的本地口碑。",
    focus: ["商业定位", "招聘培训", "销售管理", "成本控制"]
  }
] as const;

export const dashboard = [
  { label: "门店交付", value: "3", suffix: "家", note: "从 0 到 1 的完整操盘" },
  { label: "管理团队", value: "20+", suffix: "人", note: "店长、教练、销售、客服协同" },
  { label: "会员增长", value: "10%", suffix: "+", note: "代表门店年同比增长" },
  { label: "运营周期", value: "6", suffix: "年", note: "覆盖健身、青少年、亲子业态" }
] as const;

export const aiProjects = [
  {
    title: "门店选址评分器",
    tag: "AI 决策辅助",
    summary:
      "把人流、租金、停车、竞品、客群匹配等因素做成加权评分，辅助新店选址前的初筛判断。",
    stack: ["Claude", "Python", "地图数据"]
  },
  {
    title: "会员续费预警模型",
    tag: "会员运营",
    summary:
      "根据到课频率、课程偏好、沟通记录和消费历史，提前识别续费风险并触发跟进动作。",
    stack: ["数据表", "规则模型", "自动提醒"]
  },
  {
    title: "教练话术助手",
    tag: "一线赋能",
    summary:
      "沉淀优秀教练与家长沟通经验，在异议处理、课程反馈、续费推进时提供实时话术建议。",
    stack: ["知识库", "AI 对话", "销售 SOP"]
  },
  {
    title: "经营周报生成器",
    tag: "管理复盘",
    summary:
      "自动汇总营收、客流、续费、到课率，生成可直接用于团队会议的中文复盘报告。",
    stack: ["报表", "中文总结", "可视化"]
  }
] as const;

export const skills = [
  "门店 0-1 筹建与开业节奏控制",
  "招聘、培训、排班、绩效一体化管理",
  "会员分层运营、续费机制与活动设计",
  "经营数据拆解、复盘和成本结构优化",
  "AI 工具原型设计与业务流程自动化"
] as const;
