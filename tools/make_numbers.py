"""The Session 6 money file (Excel, with formulas). Run BEFORE make_templates.py, which adds it to the ZIP.
Sheets: Read me, Startup budget, Price and break-even, Cash flow, Profit, Example (Fresh Fold, made-up)."""
import os
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter as L
from openpyxl.chart import LineChart, Reference
from openpyxl.formatting.rule import FormulaRule
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "docs", "templates", "My-Numbers.xlsx")
NAVY, PALE, IN = "113058", "CAD1E1", "FFF6E0"
F = lambda b=False, c=NAVY, s=11: Font(name="Poppins", size=s, bold=b, color=c)
line = Side(style="thin", color=PALE); BOX = Border(left=line, right=line, top=line, bottom=line); fill = lambda c: PatternFill("solid", fgColor=c)
wb = Workbook(); N = "#,##0;[Red]-#,##0;0"
def sheet(name, title, help, widths):
    w = wb.create_sheet(name); w.sheet_view.showGridLines = False
    for i, x in enumerate(widths): w.column_dimensions[L(i + 1)].width = x
    for r, (t, f) in enumerate(((title, F(True, "FFFFFF", 16)), (help, F(False, "FFFFFF")))):
        w.merge_cells(start_row=r + 1, start_column=1, end_row=r + 1, end_column=len(widths)); c = w.cell(r + 1, 1, t); c.font = f; c.alignment = Alignment(wrap_text=True, vertical="center", indent=1)
        for j in range(len(widths)): w.cell(r + 1, j + 1).fill = fill(NAVY)
    w.row_dimensions[1].height = 32; w.row_dimensions[2].height = 38
    w.page_setup.orientation = "landscape" if len(widths) > 6 else "portrait"; w.page_setup.paperSize = 9; w.page_setup.fitToWidth = 1; w.page_setup.fitToHeight = 0; w.sheet_properties.pageSetUpPr.fitToPage = True
    w.oddFooter.left.text = "Entrepreneurship · Ms. Maria"; return w
def put(w, r, c, v=None, kind="", fmt=N):
    x = w.cell(r, c, v); x.border = BOX; x.font = F(kind in ("head", "sum", "lab")); x.alignment = Alignment(wrap_text=True, vertical="center")
    if kind == "head": x.fill = fill(PALE)
    if kind == "sum": x.fill = fill("EEF1F7")
    if kind == "in": x.fill = fill(IN)
    if kind in ("in", "sum", "out") and not isinstance(v, str) or (isinstance(v, str) and v.startswith("=")): x.number_format = fmt
    return x
def budget(w, v):
    rows = ["Machines and equipment", "Shop and fittings", "Registration and licences", "Phone, computer, software", "First stock", "Opening marketing", "Other"]
    for j, h in enumerate(("One-time costs", "QAR", "Source, or “assumption”")): put(w, 4, j + 1, h, "head")
    for i, x in enumerate(rows): put(w, 5 + i, 1, x, "lab"); put(w, 5 + i, 2, v[i] if v else None, "in"); put(w, 5 + i, 3, None, "in")
    put(w, 12, 1, "Total to open", "sum"); put(w, 12, 2, "=SUM(B5:B11)", "sum"); put(w, 12, 3, None, "sum")
    put(w, 13, 1, "Working capital", "lab"); put(w, 13, 2, v[7] if v else None, "in"); put(w, 13, 3, "Money to live through the first months", "")
    put(w, 14, 1, "Total startup capital", "sum"); put(w, 14, 2, "=B12+B13", "sum"); put(w, 14, 3, None, "sum")
    put(w, 15, 1, "My own money", "lab"); put(w, 15, 2, v[8] if v else None, "in"); put(w, 15, 3, None, "in")
    put(w, 16, 1, "Money I still need", "sum"); put(w, 16, 2, "=B14-B15", "sum"); put(w, 16, 3, None, "sum")
def price(w, v):
    for j, h in enumerate(("For one unit", "QAR", "Note")): put(w, 4, j + 1, h, "head")
    def row(r, a, b, k, note=None, fmt=N): put(w, r, 1, a, "sum" if k == "sum" else "lab"); put(w, r, 2, b, k, fmt); put(w, r, 3, note, "sum" if k == "sum" else "")
    D = "#,##0.00"; g = lambda i: v[i] if v else None
    row(5, "Price", g(0), "in", None, D); row(6, "Variable cost", g(1), "in", "Materials, packaging, delivery fuel", D); row(7, "Contribution", "=B5-B6", "sum", "Price minus variable cost", D)
    for j, h in enumerate(("Fixed costs each month", "QAR", "Note")): put(w, 9, j + 1, h, "head")
    for i, x in enumerate(("Rent", "Wages, with my own", "Transport", "Other fixed costs")): row(10 + i, x, g(2 + i), "in")
    row(14, "Total fixed costs", "=SUM(B10:B13)", "sum")
    for j, h in enumerate(("Break-even", "Result", "Note")): put(w, 16, j + 1, h, "head")
    row(17, "Units each month", '=IF(B5="","",IF(B7>0,ROUNDUP(B14/B7,0),"Price is too low"))', "sum", "Fixed costs ÷ contribution"); row(18, "Working days each month", g(6) if v else 26, "in"); row(19, "Units each day", '=IF(ISNUMBER(B17),ROUNDUP(B17/B18,0),"")', "sum")
    row(20, "Units I expect to sell each month", g(7), "in"); row(21, "Profit or loss each month", "=B20*B7-B14", "sum", "Before tax and loan payments")
    row(22, "The 20% test: break-even if fixed costs rise 20%", '=IF(AND(B5<>"",B7>0),ROUNDUP(B14*1.2/B7,0),"")', "sum", "Can I still sell this many?")
def cash(w, months, v, openv):
    put(w, 4, 1, "QAR", "head")
    for m in range(months): put(w, 4, m + 2, f"Month {m + 1}", "head")
    ins = ["Sales, cash received", "Own money and loans received", "Other money in"]; outs = ["Rent", "Wages", "Materials", "Transport", "Marketing", "Equipment and set-up", "Loan payments", "Other money out"]
    labs = [("Opening cash", "sum")] + [(x, "in") for x in ins] + [("Total money in", "sum")] + [(x, "in") for x in outs] + [("Total money out", "sum"), ("Closing cash", "sum")]
    for i, (x, k) in enumerate(labs):
        r = 5 + i; put(w, r, 1, x, "sum" if k == "sum" else "lab")
        for m in range(months):
            c, C, P = m + 2, L(m + 2), L(m + 1)
            f = {5: (openv if m == 0 else f"={P}19"), 9: f"=SUM({C}6:{C}8)", 18: f"=SUM({C}10:{C}17)", 19: f"={C}5+{C}9-{C}18"}.get(r)
            put(w, r, c, f if r in (5, 9, 18, 19) else (v.get(r, [None] * months)[m] if v else None), "in" if (k == "in" or (r == 5 and m == 0)) else "sum")
    e = L(months + 1); put(w, 21, 1, "Lowest closing cash", "sum"); put(w, 21, 2, f"=MIN(B19:{e}19)", "sum"); put(w, 22, 1, "In which month?", "sum"); put(w, 22, 2, f"=INDEX(B4:{e}4,MATCH(B21,B19:{e}19,0))", "sum")
    w.conditional_formatting.add(f"B19:{e}19", FormulaRule(formula=["B19<0"], fill=fill("F6D5D0"), font=Font(name="Poppins", bold=True, color="9B1C1C")))
    w.freeze_panes = "B5"; ch = LineChart(); ch.title = "Closing cash (QAR)"; ch.height, ch.width = 7, 20; ch.legend = None
    ch.add_data(Reference(w, min_col=2, max_col=months + 1, min_row=19), from_rows=True); ch.set_categories(Reference(w, min_col=2, max_col=months + 1, min_row=4)); ch.series[0].graphicalProperties.line.solidFill = NAVY
    ch.series[0].smooth = False; ch.x_axis.delete = False; ch.y_axis.delete = False; w.add_chart(ch, "A25")
wb.remove(wb.active)
w = sheet("Read me", "My numbers", "Project Build 6 · Entrepreneurship · Ms. Maria", [6, 90])
for i, x in enumerate(("Type only in the light yellow boxes. The other boxes calculate by themselves.", "Start with “Startup budget”, then “Price and break-even”, then “Cash flow”.", "Write where each number comes from. If you do not know yet, write “assumption”.",
    "In “Cash flow”, write the month when the money really moves, not the month of the sale.", "If the closing cash turns red, you have a gap. Change the plan before it happens.", "Look at the “Example” sheets. They show Fresh Fold, a made-up laundry.", "Save a copy with your own name.")): put(w, 4 + i, 1, i + 1, "lab"); put(w, 4 + i, 2, x); w.row_dimensions[4 + i].height = 34
budget(sheet("Startup budget", "Startup budget", "All the money you need before the business can pay for itself.", [40, 18, 46]), None)
price(sheet("Price and break-even", "Price and break-even", "How much must you sell to stop losing money?", [46, 20, 42]), None)
cash(sheet("Cash flow", "Cash flow forecast, 12 months", "When does the money arrive, and when does it leave?", [42] + [13] * 12), 12, None, None)
w = sheet("13 weeks", "13-week rolling cash statement", "One column for each week. Each Sunday, delete the old week and add a new one at the end.", [34] + [12] * 13)
put(w, 4, 1, "QAR", "head")
for m in range(13): put(w, 4, m + 2, f"Week {m + 1}", "head")
for r in range(5, 18):
    lab = {5: "Opening cash", 10: "Total money in", 16: "Total money out", 17: "Closing cash"}.get(r); put(w, r, 1, lab or None, "sum" if lab else "in")
    for m in range(13):
        C, P = L(m + 2), L(m + 1); f = {5: None if m == 0 else f"={P}17", 10: f"=SUM({C}6:{C}9)", 16: f"=SUM({C}11:{C}15)", 17: f"={C}5+{C}10-{C}16"}.get(r); put(w, r, m + 2, f, "sum" if lab and not (r == 5 and m == 0) else "in")
for r, x in ((6, "Money in: write the customer"), (11, "Money out: write the bill")): w.cell(r, 1, x)
w.freeze_panes = "B5"
budget(sheet("Example budget", "Example: Fresh Fold (made-up)", "A made-up laundry. The numbers are for teaching only.", [40, 18, 46]), [40000, 12000, 8000, 2000, 3000, 5000, 0, 30000, 50000])
price(sheet("Example break-even", "Example: Fresh Fold (made-up)", "Price QAR 25, variable cost QAR 10, fixed costs QAR 15,000 a month.", [46, 20, 42]), [25, 10, 5000, 7500, 2000, 500, 26, 1200])
cash(sheet("Example cash flow", "Example: Fresh Fold (made-up)", "Three months. The lowest cash is in month 2.", [42, 16, 16, 16]), 3, {6: [10000, 18000, 27000], 10: [5000] * 3, 11: [7500] * 3, 12: [4000, 7200, 10800], 13: [2000] * 3, 14: [3000, 800, 0], 17: [500, 500, 200]}, 30000)
wb.properties.creator = "Ms. Maria"; wb.properties.title = "My numbers"; wb.save(OUT)
# Let LibreOffice calculate once, so phones that only preview the file show the example numbers too.
import subprocess, tempfile, shutil
with tempfile.TemporaryDirectory() as d:
    subprocess.run(["soffice", f"-env:UserInstallation=file://{d}/p", "--headless", "--convert-to", "xlsx:Calc MS Excel 2007 XML", "--outdir", d, OUT], check=True, capture_output=True)
    shutil.copy(os.path.join(d, "My-Numbers.xlsx"), OUT)
