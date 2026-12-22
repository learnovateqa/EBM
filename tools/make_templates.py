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
# ── Session 4 ──
from docx.enum.section import WD_ORIENT
t = T("Business Model Canvas", "Project Build 4", "Nine boxes, a few words in each. The boxes must agree with each other.", one=True)
s = t.d.sections[0]; s.orientation = WD_ORIENT.LANDSCAPE; s.page_width, s.page_height = Cm(29.7), Cm(21); s.top_margin = s.bottom_margin = Cm(1.1)
t.d.tables[0].rows[0].cells[0].width = Cm(25.7); t.d.tables[0].columns[0].width = Cm(25.7)
for p_ in t.d.tables[0].rows[0].cells[0].paragraphs: p_.paragraph_format.space_before = Pt(2); p_.paragraph_format.space_after = Pt(2)
g = t.d.add_table(rows=3, cols=10); g.autofit = False; borders(g)
for r_, h_ in zip(g.rows, (4.1, 4.1, 2.9)):
    r_.height = Cm(h_)
    for c_ in r_.cells: c_.width = Cm(2.57)
def cell(a, b, title, help):
    c_ = a.merge(b); q = c_.paragraphs[0]; q.paragraph_format.space_after = Pt(0); font(q.add_run(title), 11, True); q = c_.add_paragraph(); q.paragraph_format.space_after = Pt(0); font(q.add_run(help), 11, col=STEEL)
G = g.cell
cell(G(0, 0), G(1, 1), "8 Key partners", "Who helps us?"); cell(G(0, 2), G(0, 3), "7 Key activities", "What must we do well?"); cell(G(1, 2), G(1, 3), "6 Key resources", "What do we need?")
cell(G(0, 4), G(1, 5), "2 Value proposition", "What problem do we solve? Why us?"); cell(G(0, 6), G(0, 7), "4 Relationships", "How do we keep them?"); cell(G(1, 6), G(1, 7), "3 Channels", "How do we reach them?")
cell(G(0, 8), G(1, 9), "1 Customer segments", "Who do we serve?"); cell(G(2, 0), G(2, 4), "9 Cost structure", "What do we pay for?"); cell(G(2, 5), G(2, 9), "5 Revenue streams", "How do we earn money?")
t.save("Business-Model-Canvas")
KEYS = ["Date", "Step", "Owner", "What it needs", "Done when"]
# ── Session 5 ──
t = T("Establishment and Compliance Checklist", "Project Build 5", "This is for your business only. Check every rule on the official website, and write the date you checked.")
t.h("1. My legal form", "Which form, and why?"); t.box(2.2); t.h("2. My activities and names"); t.tb([["My exact activities", E], ["Trade name, first choice", E], ["Second choice", E], ["Third choice", E]], None, [5, 12], 1.0)
t.h("3. Registration and approvals"); t.tb([[x, E, E, E] for x in ("Trade name", "Commercial registration (CR)", "Commercial licence", "Special approvals", "Tax registration", "Bank account")], ["What", "Where and what they ask for", "By when", "Done"], [5, 7, 3, 2], 1.3)
t.h("4. My location"); t.tb([[x, E] for x in ("My activity is allowed there", "Customers can reach it", "Power, water and internet are enough", "I can pay the total cost", "I read the lease")], ["Check", "Yes, no, or what I must ask"], [7, 10], 0.9)
t.h("5. Contracts I need"); t.tb([[x, E] for x in ("Who", "What", "Money and payment", "How long", "If something goes wrong")], ["Part", "What we will write"], [5, 12], 1.2)
t.h("6. Compliance calendar"); t.tb([[E] * 4 for _ in range(6)], ["Rule", "Date", "Who", "Proof"], [6, 3.6, 3.4, 4])
t.h("7. Good governance"); t.tb([["Where I write my decisions", E], ["The dates of my reviews (every three months)", E], ["My conflict-of-interest rule", E]], None, [6, 11], 1.3)
t.save("Compliance-Checklist")
# ── Session 7 ──
t = T("Funding Proposal", "Project Build 7", "Choose one source. Every number must be the same as in your money file from Session 6.")
t.h("1. The request", "How much do I need, and which milestone does it reach?"); t.box(2.2); t.h("2. The problem, the customer and the evidence", "Who paid or promised to pay?"); t.box(3.4)
t.h("3. How the business makes money"); t.tb([["Price", E], ["Variable cost", E], ["Fixed costs each month", E], ["Break-even", E]], None, [6, 11], 0.9)
t.h("4. My source, and why it fits"); t.box(2.4); t.h("5. How I will use the money"); t.tb([[E] * 3 for _ in range(6)] + [["Total", E, E]], ["Use", "QAR", "Result it brings"], [6, 3.6, 7.4])
t.h("6. Runway and return"); t.tb([["Runway with 100% of the money", E], ["Runway with 80% of the money", E], ["What the lender or investor receives, and when", E], ["How I found the value of the business (equity only)", E]], None, [7, 10], 1.3)
t.h("7. Risks"); t.tb([[E] * 4 for _ in range(4)], ["Risk", "Response", "Owner", "Trigger"], [4.4, 5.6, 2.8, 4.2], 1.4)
t.save("Funding-Proposal")
# ── Session 8 ──
t = T("Brand and Digital Marketing Strategy", "Project Build 8", "Your brand on one page, then one small campaign you can measure.")
t.h("1. My 7Ps"); t.tb([[x, E] for x in ("Product", "Price", "Place", "Promotion", "People", "Process", "Physical evidence")], None, [4.5, 12.5], 1.1)
t.h("2. My brand identity"); t.tb([[x, E] for x in ("Name", "USP: true, important, hard to copy", "Logo idea, colours and font", "Tone of voice, in three words")], None, [5.5, 11.5], 1.4); t.h("My position", "For [customers], we are the [type of business] that [difference]."); t.box(1.8)
t.h("3. My channels"); t.tb([[E] * 4 for _ in range(3)], ["Channel", "Why my customers are there", "Budget (QAR)", "Start and end"], [3.8, 6.6, 3, 3.6], 1.4)
t.h("4. My content calendar"); t.tb([[x, E, E, E] for x in ("Week 1", "Week 2", "Week 3", "Week 4")], ["", "What I will post", "Who it helps, and how", "What to do next"], [2.4, 5.4, 5.2, 4], 1.5)
t.h("5. Results"); t.tb([[x, E, E] for x in ("People who saw it", "People who asked", "New customers", "Total cost (QAR)", "Cost for each new customer")], ["Measure", "Target", "Real"], [7, 5, 5], 0.9)
t.h("6. AI tools and consent", "How do I use AI, and who checks it? How do I ask before I send messages?"); t.box(2.4)
t.save("Brand-and-Marketing-Strategy")
# ── Session 9 ──
t = T("Sales and Customer Acquisition Plan", "Project Build 9", "Work backwards from the sales in your forecast.")
t.h("1. My funnel for one month"); t.tb([[x, E, E, E] for x in ("Aware: they see us", "Interested: they ask", "Buy: first order", "Come back")], ["Step", "Target", "Real", "Conversion %"], [6.2, 3.6, 3.6, 3.6])
t.h("2. My targets"); t.tb([["Month " + str(i), E, E] for i in (1, 2, 3)], ["", "Sales target", "People I must talk to"], [4, 6.5, 6.5])
t.h("3. Where I find leads"); t.tb([[E] * 3 for _ in range(4)], ["Source", "How many each week", "Who does it"], [7, 5, 5])
t.h("4. My sales conversation"); t.tb([["My first open question", E], ["What I offer", E], ["Objection 1, and my answer", E], ["Objection 2, and my answer", E], ["My closing question", E]], None, [5.5, 11.5], 1.5)
t.h("5. My CRM", "Copy this table to a sheet. Ask for consent. Keep only what you need."); t.tb([[E] * 5 for _ in range(6)], ["Customer", "Last order", "Next contact", "Offer", "Who"], [4.4, 3, 3.2, 4, 2.4])
t.h("6. How I keep customers"); t.box(2.6); t.save("Sales-and-Customer-Plan")
# ── Session 10 ──
t = T("Staffing Plan", "Project Build 10", "The wages here must be the same as in your money file.")
t.h("1. Roles, numbers and timing"); t.tb([[E] * 5 for _ in range(6)], ["Role", "How many", "Full-time, part-time, contract", "When (sales level)", "Wage each month"], [4, 2.4, 4, 3.6, 3], 1.1)
t.h("2. Who works when?", "Write names. Check the opening hours and the legal limit of hours."); t.tb([[x, E, E, E] for x in "Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split()], ["Day", "Morning", "Afternoon", "Evening"], [3.5, 4.5, 4.5, 4.5])
t.h("3. Checks"); t.tb([["All opening hours are covered", E], ["Wages agree with the budget", E], ["The first task I will delegate", E], ["If this person leaves: who does the work?", E]], None, [7, 10], 1.2)
t.save("Staffing-Plan")
t = T("Job Description", "Project Build 10", "Write this before you advertise the job.", one=True)
t.tb([[x, E] for x in ("Job title", "Main purpose", "Reports to", "Skills needed", "Hours and place", "Pay")], None, [4.5, 12.5], 1.1)
t.h("Tasks"); t.tb([[str(i), E] for i in range(1, 7)], None, [1.2, 15.8]); t.h("How the work will be judged"); t.tb([[E, E] for _ in range(3)], ["Performance indicator", "Target"], [10, 7]); t.save("Job-Description")
# ── Session 11 ──
t = T("Operations Plan", "Project Build 11", "Every promise in your marketing needs a way to happen here.")
t.h("1. From order to delivery"); t.tb([[str(i), E, E, E] for i in range(1, 7)], ["", "Step", "Who", "How long"], [1.2, 9.3, 3.5, 3]); t.h("My slowest step, and how many customers I can serve a day"); t.box(1.6)
t.h("2. Suppliers and stock", "Reorder point = use each day × days to deliver + safety."); t.tb([[E] * 4 for _ in range(3)], ["What I need", "Main supplier", "Second supplier", "Reorder point"], [4.6, 4.4, 4.4, 3.6], 1.1)
t.h("3. My quality promise, and how I check it"); t.box(2.0); t.h("4. When something breaks"); t.tb([[x, E, E, E] for x in ("Supplier stops", "Quality drops", "Someone leaves", "Technology fails")], ["", "Contain: stop the damage", "Trade: keep serving", "Repair: fix the cause"], [3.2, 4.6, 4.6, 4.6], 1.6)
t.h("5. Digital and AI tools"); t.tb([[E] * 4 for _ in range(4)], ["Tool", "Task", "Data it holds", "Who checks it"], [4, 5, 4, 4], 1.1)
t.h("6. My dashboard"); t.tb([[x, E, E, E] for x in ("Are we selling?", "Are we getting paid?", "Are we delivering?", "Are we spending to plan?")], ["Question", "Number", "Target", "Act when"], [5.6, 4.4, 3.2, 3.8]); t.tb([["The day we read it, and who", E], ["How we protect customers’ data", E]], None, [6, 11], 1.2)
t.save("Operations-Plan")
t = T("Standard Operating Procedure", "Project Build 11", "Write the steps as your best person does them. Then test them with a new person.", one=True)
t.tb([["Task", E], ["Who does it, and when", E], ["Tools and materials", E]], None, [5, 12]); t.h("Steps"); t.tb([[str(i), E, E] for i in range(1, 9)], ["", "What to do", "How do I know it is right?"], [1.2, 9.3, 6.5], 1.1)
t.h("Test"); t.tb([["Tested by, and date", E], ["What we changed", E]], None, [5, 12], 1.0); t.save("Standard-Operating-Procedure")
# ── Session 12 ──
t = T("Risk and Launch Roadmap", "Project Build 12", "Review the risks every month. Each step has a date, an owner, what it needs, and a completion test.")
t.h("1. Risk register", "Score = how likely (1 to 5) × how bad (1 to 5)."); t.tb([[E] * 5 for _ in range(6)], ["Risk", "Score", "Response", "Owner", "Trigger"], [4.4, 1.9, 5, 2.5, 3.2], 1.3)
t.h("2. Continuity plan"); t.tb([[x, E] for x in ("The work that must not stop", "What we need for it", "Plan B", "The first hour: who does what?")], None, [5.5, 11.5], 1.4)
t.h("3. Growth"); t.tb([["How I will grow first, and why", E], ["If I sell 20% more, what breaks first?", E], ["My scale-change trigger (a number)", E]], None, [6, 11], 1.4)
t.h("4. Launch roadmap"); t.tb([[E] * 5 for _ in range(8)], KEYS, [2.5, 5, 2.5, 3.4, 3.6], 1.1)
t.h("5. My first seven days"); t.tb([["One conversation", E, E], ["One official form", E, E], ["One commitment of money or time", E, E]], ["Task", "What exactly?", "Day and time"], [5.5, 8, 3.5], 1.1); t.save("Risk-and-Launch-Roadmap")
t = T("Pitch Outline", "Project Build 12", "Five minutes. An argument with evidence, not a summary.", one=True)
t.tb([[a, b, E] for a, b in (("0:00", "The problem and the customer"), ("1:00", "The evidence that they will pay"), ("2:00", "How it works and how it earns"), ("3:00", "The team and the first months"), ("4:00", "The money, its use and the return"), ("4:45", "One last sentence"))], ["Time", "Part", "My words, short"], [1.8, 5.2, 10], 1.9)
t.h("Ready for questions"); t.tb([[str(i), E, E, E] for i in (1, 2, 3)], ["", "Important number", "Objection I expect", "My proof"], [1.2, 4.8, 5.4, 5.6], 1.3); t.save("Pitch-Outline")
t = T("Business Plan", "Your complete plan, Sessions 1 to 12", "Copy your twelve Project Builds here. The price, the customer, the staff and the money must be the same in every part.")
for h_, sub, ht in (("1. Executive summary", "Write this last. Problem, solution, customers, how you make money, team, and what you need.", 6), ("2. The business and its direction", "Vision, mission, objectives and structure. Sessions 1 and 2.", 5),
    ("3. Market and competitors", "The need, the segment, your method, competitors and SWOT. Session 3.", 6), ("4. Business model", "Your Canvas and value proposition. Session 4.", 5), ("5. Legal and compliance", "Legal form, registration, licences, contracts and dates. Session 5.", 4.5)):
    t.h(h_, sub); t.box(ht)
t.h("6. Financial plan", "Copy the results from your money file. Session 6."); t.tb([[x, E, E] for x in ("Startup budget", "Price and variable cost", "Fixed costs each month", "Break-even each month", "Lowest cash month")], ["", "Result", "Source, or “assumption”"], [5, 5, 7])
for h_, sub, ht in (("7. Funding", "How much, from whom, for what, and the return. Session 7.", 4), ("8. Marketing and brand", "7Ps, brand identity, channels, budget and measures. Session 8.", 5), ("9. Sales and customers", "Funnel, targets, CRM and how you keep customers. Session 9.", 4.5),
    ("10. People", "Roles, numbers, dates and cost. Session 10.", 4), ("11. Operations and technology", "Process, suppliers, quality, tools and dashboard. Session 11.", 5), ("12. Risk and growth", "Main risks, plan B, growth choice and the scale-change trigger. Session 12.", 4.5)): t.h(h_, sub); t.box(ht)
t.h("Launch roadmap"); t.tb([[E] * 5 for _ in range(6)], KEYS, [2.5, 5, 2.5, 3.4, 3.6], 1.1)
t.h("Last check"); t.tb([[x, E] for x in ("Can it open its doors?", "Can it serve a customer?", "Can it collect payment?", "Can it survive a bad month?")], ["Does this describe a business that…", "Yes, or what I must repair"], [7, 10], 1.0); t.save("Business-Plan")
subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "--outdir", OUT] + [os.path.join(OUT, n + ".docx") for n in NAMES], check=True, capture_output=True)
with zipfile.ZipFile(os.path.join(OUT, "All-Templates.zip"), "w", zipfile.ZIP_DEFLATED) as z:
    for n in NAMES: z.write(os.path.join(OUT, n + ".docx"), n + ".docx")
    z.write(os.path.join(OUT, "My-Numbers.xlsx"), "My-Numbers.xlsx")
