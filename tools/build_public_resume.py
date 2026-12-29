"""Build the public resume PDF from the public resume HTML.

Requires Python 3.10+ and ReportLab. The article with id="resume-content" in
resume/index.html is the single content source. Navigation, download/print
controls, and the website's closing call to action are not part of the PDF.
Public contact is LinkedIn and the portfolio URL only.

Run from any directory, then render and inspect the PDF before publishing.
"""

from html import escape
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import KeepTogether, Paragraph, SimpleDocTemplate, Spacer


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "resume" / "index.html"
OUTPUT = ROOT / "assets" / "Josh_Escobar_Resume.pdf"
SITE = "https://greycarpet.github.io/"
ACCENT = HexColor("#A44724")
INK = HexColor("#272A2D")
MUTED = HexColor("#50565A")


class ResumeParser(HTMLParser):
    """Extract semantic content blocks, retaining safe inline links and bold."""

    BLOCKS = {"h1", "h2", "h3", "p", "li"}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.depth = 0
        self.excluded_depth = 0
        self.current = None
        self.fragments = []
        self.blocks = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if not self.depth:
            if tag == "article" and attrs.get("id") == "resume-content":
                self.depth = 1
            return
        if tag not in {"br", "img", "hr", "meta", "link", "input"}:
            self.depth += 1
        if self.excluded_depth:
            return
        if "data-pdf-exclude" in attrs:
            self.excluded_depth = self.depth
            return
        if tag in self.BLOCKS:
            if self.current:
                raise ValueError("Nested resume text blocks are not supported")
            self.current = (tag, attrs.get("class", ""))
            self.fragments = []
        elif self.current and tag in {"strong", "b"}:
            self.fragments.append("<b>")
        elif self.current and tag in {"em", "i"}:
            self.fragments.append("<i>")
        elif self.current and tag == "a":
            href = urljoin(SITE, attrs.get("href", ""))
            if not href.startswith("https://"):
                raise ValueError(f"Unsupported public resume link: {href}")
            self.fragments.append(f'<link href="{escape(href, quote=True)}" color="#A44724">')
        elif self.current and tag == "br":
            self.fragments.append("<br/>")

    def handle_endtag(self, tag):
        if not self.depth:
            return
        if self.excluded_depth:
            if self.depth == self.excluded_depth:
                self.excluded_depth = 0
            self.depth -= 1
            return
        if self.current and tag == self.current[0]:
            text = " ".join("".join(self.fragments).split())
            if text:
                self.blocks.append((*self.current, text))
            self.current = None
            self.fragments = []
        elif self.current and tag in {"strong", "b"}:
            self.fragments.append("</b>")
        elif self.current and tag in {"em", "i"}:
            self.fragments.append("</i>")
        elif self.current and tag == "a":
            self.fragments.append("</link>")
        self.depth -= 1

    def handle_data(self, data):
        if self.current and not self.excluded_depth:
            self.fragments.append(escape(data))


def register_print_fonts():
    """Use available print fonts, with standard PDF fonts as portable fallbacks."""
    candidates = {
        "ResumeSerif": Path("/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf"),
        "ResumeSans": Path("/usr/share/fonts/truetype/artifacts/lato/Lato_400Regular.ttf"),
        "ResumeSansBold": Path("/usr/share/fonts/truetype/artifacts/lato/Lato_700Bold.ttf"),
    }
    if all(path.is_file() for path in candidates.values()):
        for name, path in candidates.items():
            pdfmetrics.registerFont(TTFont(name, str(path)))
        pdfmetrics.registerFontFamily("ResumeSans", normal="ResumeSans", bold="ResumeSansBold")
        return "ResumeSerif", "ResumeSans", "ResumeSansBold"
    return "Times-Bold", "Helvetica", "Helvetica-Bold"


def build():
    source = SOURCE.read_text(encoding="utf-8")
    if any(mark in source for mark in ("\u2014", "&mdash;", "&#8212;", "&#x2014;")):
        raise ValueError("Public resume contains an em dash")
    parser = ResumeParser()
    parser.feed(source)
    if not parser.blocks or parser.blocks[0][0] != "h1":
        raise ValueError("Could not find the public resume content")

    serif, sans, bold = register_print_fonts()
    styles = {
        "h1": ParagraphStyle("Name", fontName=serif, fontSize=27, leading=31, textColor=INK, spaceAfter=3),
        "subtitle": ParagraphStyle("Role", fontName=bold, fontSize=15, leading=19, textColor=INK, spaceAfter=6),
        "h2": ParagraphStyle("Section", fontName=serif, fontSize=16, leading=20, textColor=INK, spaceBefore=13, spaceAfter=7, keepWithNext=True),
        "h3": ParagraphStyle("EmployerRole", fontName=bold, fontSize=11.3, leading=15, textColor=INK, spaceBefore=9, spaceAfter=1, keepWithNext=True),
        "meta": ParagraphStyle("Metadata", fontName=sans, fontSize=9.5, leading=12.8, textColor=MUTED, spaceAfter=6, keepWithNext=True),
        "p": ParagraphStyle("Body", fontName=sans, fontSize=10.25, leading=14.2, textColor=INK, spaceAfter=5.5),
        "li": ParagraphStyle("Bullet", fontName=sans, fontSize=10.25, leading=14.2, textColor=INK, leftIndent=12, firstLineIndent=-9, spaceAfter=5),
        "contact": ParagraphStyle("Contact", fontName=sans, fontSize=9.5, leading=13, textColor=MUTED, spaceAfter=5),
    }
    story = []
    role_blocks = []

    def finish_role():
        if role_blocks:
            story.append(KeepTogether(role_blocks.copy()))
            role_blocks.clear()

    for tag, classes, content in parser.blocks:
        if tag in {"h2", "h3"}:
            finish_role()
        if "resume-headline" in classes:
            style = styles["subtitle"]
        elif "role-meta" in classes:
            style = styles["meta"]
        elif "resume-contact" in classes:
            style = styles["contact"]
        else:
            style = styles[tag]
        if tag == "li":
            content = "&#8226; " + content
        paragraph = Paragraph(content, style)
        if tag == "h3" or role_blocks:
            role_blocks.append(paragraph)
        else:
            story.append(paragraph)
    finish_role()
    story.append(Spacer(1, 2))

    def frame(canvas, doc):
        canvas.saveState()
        canvas.setStrokeColor(ACCENT)
        canvas.setLineWidth(0.7)
        canvas.line(54, 754, 558, 754)
        canvas.setFont(sans, 8.5)
        canvas.setFillColor(MUTED)
        canvas.drawString(54, 28, "Josh Escobar | IT Engineer")
        canvas.drawRightString(558, 28, str(doc.page))
        canvas.restoreState()

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    doc = SimpleDocTemplate(
        str(OUTPUT), pagesize=letter,
        leftMargin=54, rightMargin=54, topMargin=52, bottomMargin=45,
        title="Josh Escobar | IT Engineer", author="Josh Escobar",
        subject="Professional experience, skills, education, and certifications",
        pageCompression=1,
    )
    doc.build(story, onFirstPage=frame, onLaterPages=frame)
    print(OUTPUT)
    print(f"Built from {len(parser.blocks)} public HTML content blocks.")


if __name__ == "__main__":
    build()
