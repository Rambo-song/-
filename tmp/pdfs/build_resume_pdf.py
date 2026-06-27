from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph, SimpleDocTemplate, Table, TableStyle, Spacer
import re


OUT = "output/pdf/蔡渊博_植物园景区运营总监总助_定制简历.pdf"

pdfmetrics.registerFont(TTFont("MicrosoftYaHei", r"C:\Windows\Fonts\msyh.ttc"))
pdfmetrics.registerFont(TTFont("MicrosoftYaHei-Bold", r"C:\Windows\Fonts\msyhbd.ttc"))

NAVY = colors.HexColor("#17324D")
TEAL = colors.HexColor("#087C8C")
INK = colors.HexColor("#202A37")
MUTED = colors.HexColor("#5A6675")
SOFT = colors.HexColor("#F4FAFB")
LINE = colors.HexColor("#D9E6EA")
ACCENT = colors.HexColor("#E9784A")


def page_bg(canvas, doc):
    canvas.saveState()
    width, height = A4
    canvas.setFillColor(SOFT)
    canvas.rect(0, height - 50 * mm, width, 50 * mm, stroke=0, fill=1)
    canvas.setFillColor(NAVY)
    canvas.rect(0, height - 50 * mm, 7 * mm, 50 * mm, stroke=0, fill=1)
    canvas.setFillColor(ACCENT)
    canvas.rect(0, height - 50 * mm, 7 * mm, 9 * mm, stroke=0, fill=1)
    canvas.setStrokeColor(LINE)
    canvas.setLineWidth(0.5)
    canvas.line(17 * mm, height - 50 * mm, width - 17 * mm, height - 50 * mm)
    canvas.restoreState()


styles = {
    "name": ParagraphStyle(
        "name",
        fontName="MicrosoftYaHei-Bold",
        fontSize=26,
        leading=30,
        textColor=NAVY,
        spaceAfter=3,
    ),
    "headline": ParagraphStyle(
        "headline",
        fontName="MicrosoftYaHei-Bold",
        fontSize=11.5,
        leading=16,
        textColor=TEAL,
    ),
    "meta": ParagraphStyle(
        "meta",
        fontName="MicrosoftYaHei",
        fontSize=9.5,
        leading=14.5,
        textColor=MUTED,
    ),
    "contact": ParagraphStyle(
        "contact",
        fontName="MicrosoftYaHei-Bold",
        fontSize=9.8,
        leading=13.5,
        textColor=NAVY,
        alignment=2,
    ),
    "section": ParagraphStyle(
        "section",
        fontName="MicrosoftYaHei-Bold",
        fontSize=12.2,
        leading=16,
        textColor=NAVY,
        spaceBefore=8,
        spaceAfter=6,
    ),
    "job": ParagraphStyle(
        "job",
        fontName="MicrosoftYaHei-Bold",
        fontSize=10.8,
        leading=15.5,
        textColor=INK,
        spaceBefore=4,
        spaceAfter=3,
    ),
    "body": ParagraphStyle(
        "body",
        fontName="MicrosoftYaHei",
        fontSize=9.15,
        leading=15.2,
        textColor=INK,
        spaceAfter=2.8,
        wordWrap="CJK",
        splitLongWords=0,
    ),
    "small": ParagraphStyle(
        "small",
        fontName="MicrosoftYaHei",
        fontSize=8.9,
        leading=12.5,
        textColor=MUTED,
    ),
    "tag": ParagraphStyle(
        "tag",
        fontName="MicrosoftYaHei-Bold",
        fontSize=8.8,
        leading=12,
        textColor=TEAL,
        alignment=1,
    ),
}


def p(text, style="body"):
    if style == "body":
        text = add_cjk_tracking(text)
    return Paragraph(text, styles[style])


def add_cjk_tracking(text):
    return re.sub(r"([\u4e00-\u9fff])(?=[\u4e00-\u9fff])", r"\1&#8202;", text)


def section_title(text):
    label = Table(
        [[p(text, "section")]],
        colWidths=[171 * mm],
    )
    label.setStyle(
        TableStyle(
            [
                ("LINEBELOW", (0, 0), (-1, -1), 1.2, NAVY),
                ("BACKGROUND", (0, 0), (0, 0), colors.white),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 3),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
            ]
        )
    )
    return label


def bullet(text):
    row = Table(
        [[p("•", "body"), p(text, "body")]],
        colWidths=[4.8 * mm, 166.2 * mm],
    )
    row.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 1.2),
            ]
        )
    )
    return row


def capability_tags(items):
    rows = []
    for i in range(0, len(items), 4):
        rows.append([p(item, "tag") for item in items[i : i + 4]])
    table = Table(rows, colWidths=[42.75 * mm] * 4)
    table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#EFF8FA")),
                ("BOX", (0, 0), (-1, -1), 0.5, LINE),
                ("INNERGRID", (0, 0), (-1, -1), 0.5, colors.white),
                ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                ("LEFTPADDING", (0, 0), (-1, -1), 5),
                ("RIGHTPADDING", (0, 0), (-1, -1), 5),
                ("TOPPADDING", (0, 0), (-1, -1), 5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
            ]
        )
    )
    return table


def make_header():
    left = [
        p("蔡渊博", "name"),
        p("文旅项目运营 / 经营管理", "headline"),
        p("男 | 30岁 | 9年经营管理经验 | 大专 | 工商管理 | 期望城市：丽水 | 期望薪资：12-18K", "meta"),
    ]
    right = [
        p("联系方式", "contact"),
        p("微信：cyb_8888888", "contact"),
    ]
    table = Table([[left, right]], colWidths=[126 * mm, 45 * mm])
    table.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
            ]
        )
    )
    return table


story = [make_header(), Spacer(1, 9 * mm)]

story.append(section_title("个人优势"))
advantages = [
    "具备9年经营管理与创业经历，覆盖项目筹备、日常运营、团队管理、销售转化、服务标准和客户体验，可承接文旅景区项目运营总助类统筹工作。",
    "熟悉目标拆解、经营计划制定、数据复盘和成本意识，能围绕客流、转化、服务满意度和营收目标推动执行。",
    "具备市场研判和渠道拓展能力，曾结合竞争情况、客户画像优化产品及营销节奏，可协助对接旅行社、社群、异业和本地合作资源。",
    "重视标准化与精细化管理，擅长搭建培训、排班、服务检查和现场问题闭环机制，具备跨部门沟通、应急处理和团队带教能力。",
]
for item in advantages:
    story.append(bullet(item))

story.append(section_title("工作经历"))
story.append(p("浙江优赞文化体育发展有限公司 | 店长 | 2022.01-2024.06", "job"))
for item in [
    "负责门店整体经营管理，围绕营收、客户增长和服务质量制定月度运营计划，统筹排班、客户服务、财务流程、销售执行与现场秩序。",
    "结合区域市场、竞品和客户反馈开展运营分析，优化课程产品、服务标准和营销节奏，提升获客转化与客户口碑。",
    "建立经营复盘机制，跟踪客流、转化、续费、投诉等关键指标，推动问题整改、部门协同和执行落地。",
    "制定员工培训、激励、服务检查和现场管理机制，提升团队执行力、服务一致性和人员稳定性。",
    "疫情及淡季期间及时调整经营策略，加强线上服务、客户触达和私域维护，降低外部环境对经营的影响。",
    "处理客户投诉、现场突发问题及外部合作沟通，维护客户关系、合作资源和项目服务体验。",
]:
    story.append(bullet(item))

story.append(p("松阳县齐乐体育有限责任公司 | 创始人 | 2017.11-2020.12", "job"))
for item in [
    "从零到一负责运动休闲项目筹备与经营，统筹定位、选址、装修、设备采购、团队组建和开业推广。",
    "制定项目经营计划和阶段目标，统筹会员增长、课程销售、客户服务、成本管控与现金流，保障项目稳定运转。",
    "搭建日常运营流程、服务标准、排班培训和考核机制，提升现场管理效率、服务质量和团队协作。",
    "拓展本地合作资源，联动社群、周边商家和团体客户开展体验课、促销活动及转介绍。",
    "负责教练团队招聘、培训、考核和日常管理，明确团队目标和服务标准，提升专业度与执行效率。",
    "面对资金、团队管理、客户投诉和市场竞争等问题，持续调整经营策略，保障项目正常运营并提升服务竞争力。",
]:
    story.append(bullet(item))

story.append(section_title("岗位匹配能力"))
story.append(
    capability_tags(
        [
            "经营计划",
            "运营指标",
            "标准化管理",
            "渠道拓展",
            "现场管理",
            "团队带教",
            "客户体验",
            "外部协同",
        ]
    )
)

story.append(section_title("教育经历"))
edu = Table(
    [[p("华中师范大学职业与继续教育学院 | 大专 | 工商管理", "body"), p("2016-2019", "body")]],
    colWidths=[134 * mm, 37 * mm],
)
edu.setStyle(
    TableStyle(
        [
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("ALIGN", (1, 0), (1, 0), "RIGHT"),
            ("LEFTPADDING", (0, 0), (-1, -1), 0),
            ("RIGHTPADDING", (0, 0), (-1, -1), 0),
            ("TOPPADDING", (0, 0), (-1, -1), 1),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
        ]
    )
)
story.append(edu)

doc = SimpleDocTemplate(
    OUT,
    pagesize=A4,
    rightMargin=17 * mm,
    leftMargin=17 * mm,
    topMargin=15 * mm,
    bottomMargin=14 * mm,
)
doc.build(story, onFirstPage=page_bg, onLaterPages=page_bg)
