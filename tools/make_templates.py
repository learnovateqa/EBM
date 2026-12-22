"""Blank Word templates (Poppins, 11pt or larger) and a PDF of each.
Run: python3 tools/make_templates.py   (needs python-docx, LibreOffice and the Poppins font)"""
import os, subprocess, zipfile
from docx import Document
from docx.shared import Pt, RGBColor, Cm
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "docs", "templates"); os.makedirs(OUT, exist_ok=True)
NAVY, STEEL, WHITE = RGBColor(0x11, 0x30, 0x58), RGBColor(0x2C, 0x53, 0x7F), RGBColor(255, 255, 255)
def font(r, size=11, bold=False, col=NAVY):
    r.font.name = "Poppins"; r.font.size = Pt(size); r.bold = bold; r.font.color.rgb = col
    f = r._element.get_or_add_rPr().get_or_add_rFonts()
    for a in ("w:ascii", "w:hAnsi", "w:cs", "w:eastAsia"): f.set(qn(a), "Poppins")
def shade(c, hexa):
    s = OxmlElement("w:shd"); s.set(qn("w:val"), "clear"); s.set(qn("w:color"), "auto"); s.set(qn("w:fill"), hexa); c._element.get_or_add_tcPr().append(s)
def borders(t):
    b = OxmlElement("w:tblBorders")
    for k in ("top", "left", "bottom", "right", "insideH", "insideV"):
        x = OxmlElement("w:" + k)
        for a, v in (("val", "single"), ("sz", "6"), ("space", "0"), ("color", "CAD1E1")): x.set(qn("w:" + a), v)
        b.append(x)
    t._tbl.tblPr.append(b)
class T:
    def __init__(s, title, sess, intro, one=False):
        d = s.d = Document(); sec = d.sections[0]
        sec.page_width, sec.page_height = Cm(21), Cm(29.7); sec.left_margin = sec.right_margin = Cm(2); sec.top_margin = sec.bottom_margin = Cm(1.8)
        st = d.styles["Normal"]; st.font.name = "Poppins"; st.font.size = Pt(11); st.paragraph_format.space_after = Pt(6)
        d.core_properties.author = "Ms. Maria"; d.core_properties.title = title
        t = d.add_table(rows=1, cols=1); t.autofit = False; c = t.rows[0].cells[0]; c.width = Cm(17); shade(c, "113058")
        q = c.paragraphs[0]; q.paragraph_format.space_before = Pt(10); font(q.add_run(sess), 11, col=RGBColor(0xCA, 0xD1, 0xE1))
        q = c.add_paragraph(); font(q.add_run(title), 24, True, WHITE); q.paragraph_format.line_spacing = 1.0
        q = c.add_paragraph(); font(q.add_run(intro), 11, col=WHITE); q.paragraph_format.space_after = Pt(10)
        d.add_paragraph().paragraph_format.space_after = Pt(0)
        if one: s.tb([["My name", "", "Date", ""]], None, [3, 7, 2.5, 4.5])
        else: s.tb([["My name", ""], ["My business", ""], ["Date", ""]], None, [5, 12])
        font(sec.footer.paragraphs[0].add_run("Entrepreneurship · Ms. Maria · Learnovate Qatar"), 11, col=STEEL)
    def h(s, t, help=None):
        q = s.d.add_heading(level=2); q.paragraph_format.space_before = Pt(12); q.paragraph_format.keep_with_next = True; font(q.add_run(t), 15, True)
        if help: q = s.d.add_paragraph(); font(q.add_run(help), 11, col=STEEL); q.paragraph_format.keep_with_next = True
    def tb(s, rows, head, widths, tall=0.9):
        t = s.d.add_table(rows=0, cols=len(widths)); t.autofit = False; borders(t)
        for i, r in enumerate(([head] if head else []) + rows):
            row = t.add_row(); hd = bool(head) and i == 0; row.height = Cm(0.8 if hd else tall)
            tp = row._tr.get_or_add_trPr(); tp.append(OxmlElement("w:cantSplit"))
            if hd: tp.append(OxmlElement("w:tblHeader"))
            for j, x in enumerate(r):
                c = row.cells[j]; c.width = Cm(widths[j]); q = c.paragraphs[0]; q.paragraph_format.space_after = Pt(2)
                font(q.add_run(x), 11, hd or (j == 0 and bool(x)))
                if hd: shade(c, "CAD1E1")
                elif j == 0 and x: shade(c, "EEF1F7")
        for j, w in enumerate(widths): t.columns[j].width = Cm(w)
        s.d.add_paragraph().paragraph_format.space_after = Pt(2)
    def box(s, tall): s.tb([[""]], None, [17], tall)
    def save(s, n): s.d.save(os.path.join(OUT, n + ".docx")); NAMES.append(n)
E, NAMES = "", []
t = T("Personal Development Plan", "Project Build 1", "Choose three skills. Write one SMART goal for each. A SMART goal has a number and a date.")
t.h("My business in two sentences"); t.box(2.6)
t.h("My strengths", "Two things I already do well."); t.tb([["1", E], ["2", E]], None, [1.2, 15.8])
t.h("Three skills I will build"); t.tb([[E] * 4 for _ in range(3)], ["Skill", "My SMART goal", "How I will do it", "By when"], [3.6, 6, 4.6, 2.8], 2.4)
t.h("Who can help me?"); t.box(1.6); t.h("My check", "Come back to this page every month."); t.tb([[E] * 3 for _ in range(4)], ["Date", "What changed?", "What next?"], [3, 7, 7])
t.save("Personal-Development-Plan")
t = T("My Business on One Page", "Project Build 2", "All four parts must agree. Strategy without structure is a wish.", one=True)
t.h("Direction"); t.tb([["Vision: where is my venture going?", E], ["Mission: why does it exist?", E]], None, [5, 12], 1.9)
t.h("Objectives"); t.tb([[str(i), E, E] for i in (1, 2, 3)], ["", "What success looks like, with a number", "By when"], [1.2, 12, 3.8], 1.0)
t.h("Organisational structure: who does what"); t.tb([[E] * 4 for _ in range(5)], ["Role", "Name", "Reports to", "Main job"], [4, 3.6, 3.6, 5.8], 0.9)
t.save("My-Business-on-One-Page")
t = T("Market Research and Feasibility Report", "Project Build 3", "Use evidence: data you can point at. If you have no evidence yet, write the word “assumption”.")
t.h("1. The customer need I have verified", "Use the customers’ own words."); t.box(2.6); t.h("2. The segment", "Who are they, where are they, and how many?"); t.box(2.2)
t.h("3. My method", "How did I find out?"); t.tb([[E] * 4 for _ in range(4)], ["What I did", "Who or where", "How many", "Date"], [5, 5.4, 3, 3.6])
t.h("4. What I found"); t.box(4); t.h("5. SWOT"); t.tb([["Strengths (inside)", E], ["Weaknesses (inside)", E], ["Opportunities (outside)", E], ["Threats (outside)", E]], None, [5, 12], 1.8)
t.h("6. PESTLE"); t.tb([[x, E, E] for x in "Political Economic Social Technological Legal Environmental".split()], ["Area", "One factor", "What I will do about it"], [4.2, 6.4, 6.4], 1.4)
t.h("7. Feasibility"); t.tb([[x, E, E] for x in ("Market", "Technical", "Financial", "Legal")], ["Area", "Yes, no or not sure", "Why? My evidence"], [3.4, 4.6, 9], 1.4)
t.h("8. My decision", "Go, change it, or stop. Why?"); t.box(2.6); t.h("9. My sources", "Name, link or place, and date."); t.box(2.6)
t.save("Market-Research-and-Feasibility-Report")
t = T("Competitor Analysis", "Project Build 3", "Name at least three real competitors. Write only facts you have checked.")
t.h("My competitors"); t.tb([[x, E, E, E] for x in ("Real name", "What they sell", "Price", "Place and hours", "Better than me", "Worse than me", "Where I found this, and the date")], ["", "Competitor 1", "Competitor 2", "Competitor 3"], [3.8, 4.4, 4.4, 4.4], 1.6)
t.h("The gap", "What do customers need that none of them does well?"); t.box(2.2); t.h("My position", "For whom, what, and why us? One sentence."); t.box(1.8)
t.save("Competitor-Analysis")
subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "--outdir", OUT] + [os.path.join(OUT, n + ".docx") for n in NAMES], check=True, capture_output=True)
with zipfile.ZipFile(os.path.join(OUT, "All-Templates.zip"), "w", zipfile.ZIP_DEFLATED) as z:
    for n in NAMES: z.write(os.path.join(OUT, n + ".docx"), n + ".docx")
