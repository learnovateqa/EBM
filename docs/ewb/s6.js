/* Questions only. The answers come from Ms. Maria's Apps Script after the student presses Send. */
window.EWB = window.EWB || {};
window.EWB[6] = {
 "title": "Accounting and Finance",
 "intro": "Practise with small numbers first. Then work out your own.",
 "lab": {
  "text": "Copies your plan for the lowest-cash month into the Lab",
  "map": {
   "cashFix": "B7"
  }
 },
 "parts": [
  {
   "id": "p1",
   "n": 1,
   "t": "Warm-up",
   "d": "Look back at Session 5.",
   "groups": [
    {
     "h": "From last time",
     "items": [
      {
       "type": "write",
       "id": "A1",
       "q": "One cost I found while making my compliance checklist"
      },
      {
       "type": "write",
       "id": "A2",
       "q": "My rent, or the rent of a place like mine, each month (QAR)"
      }
     ]
    }
   ]
  },
  {
   "id": "p2",
   "n": 2,
   "t": "Check your understanding",
   "d": "Tap an answer. Tap again to clear it.",
   "groups": [
    {
     "h": "Check A · Asset, liability or equity?",
     "items": [
      {
       "type": "choose",
       "id": "K1",
       "options": [
        "Asset",
        "Liability",
        "Equity"
       ],
       "items": [
        "Cash in the bank",
        "A loan from the bank",
        "The owner’s share of the business",
        "An oven you own",
        "A supplier’s bill you must pay"
       ]
      }
     ]
    },
    {
     "h": "Check B · Fixed or variable?",
     "items": [
      {
       "type": "choose",
       "id": "K2",
       "options": [
        "Fixed",
        "Variable"
       ],
       "items": [
        "Monthly rent",
        "Flour for each cake",
        "Packaging for each order",
        "Yearly insurance",
        "Delivery fuel for each trip"
       ]
      }
     ]
    },
    {
     "h": "Check C · Which report?",
     "items": [
      {
       "type": "choose",
       "id": "K3",
       "options": [
        "Profit and loss",
        "Balance sheet",
        "Cash flow forecast"
       ],
       "items": [
        "What we owned and owed on 31 March",
        "Did we make a profit in March?",
        "Can we pay the wages in May?"
       ]
      }
     ]
    },
    {
     "h": "Check D · Which pricing strategy?",
     "items": [
      {
       "type": "choose",
       "id": "K4",
       "options": [
        "Cost-based",
        "Competitor-based",
        "Value-based"
       ],
       "items": [
        "“It costs QAR 20, so I add QAR 10.”",
        "“All the shops here charge about QAR 35.”",
        "“It saves the customer a day of work, so it is worth QAR 80.”"
       ]
      }
     ]
    },
    {
     "h": "Check E · Good for profit, cash, or both?",
     "items": [
      {
       "type": "choose",
       "id": "K5",
       "options": [
        "Only profit now",
        "Only cash now",
        "Both"
       ],
       "items": [
        "A hotel buys today and will pay in 60 days.",
        "A customer pays now, and you do the work now.",
        "You receive a bank loan."
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "p3",
   "n": 3,
   "t": "A made-up case",
   "d": "Do the maths in small steps.",
   "groups": [
    {
     "h": "Khalid’s juice stand",
     "items": [
      {
       "type": "note",
       "text": "Khalid sells fresh juice. The price is QAR 12. Fruit, cup and straw cost QAR 5. Rent is QAR 2,100 a month, his helper’s wage is QAR 1,800 and other fixed costs are QAR 300. Last month he sold 700 juices. In summer an office offers to buy 300 juices a month, but it will pay after 60 days.",
       "k": "The case · made-up"
      },
      {
       "type": "fill",
       "id": "C1",
       "text": "Contribution for each juice: 12 − 5 = QAR ___. Fixed costs: 2,100 + 1,800 + 300 = QAR ___."
      },
      {
       "type": "fill",
       "id": "C2",
       "text": "Break-even: 4,200 ÷ 7 = ___ juices a month. With 26 days, about ___ a day."
      },
      {
       "type": "fill",
       "id": "C3",
       "text": "Last month: 700 × 7 = QAR ___ contribution. Profit = QAR ___."
      },
      {
       "type": "write",
       "id": "C4",
       "q": "The office order adds profit. How could it still cause a problem?",
       "lines": 3
      },
      {
       "type": "fill",
       "id": "C5",
       "text": "If the price falls to QAR 11, the contribution is QAR ___ and break-even is ___ juices."
      }
     ]
    }
   ]
  },
  {
   "id": "p4",
   "n": 4,
   "t": "Practise a cash flow",
   "d": "Fill in the empty numbers. Work from left to right.",
   "groups": [
    {
     "h": "6.1 · Three months · made-up",
     "items": [
      {
       "type": "note",
       "text": "Opening cash in month 1 is QAR 8,000. Month 1: in 4,000, out 7,000. Month 2: in 6,000, out 8,500. Month 3: in 9,000, out 8,000."
      },
      {
       "type": "fill",
       "id": "O1",
       "text": "Month 1 closing: 8,000 + 4,000 − 7,000 = ___"
      },
      {
       "type": "fill",
       "id": "O2",
       "text": "Month 2 closing: 5,000 + 6,000 − 8,500 = ___"
      },
      {
       "type": "fill",
       "id": "O3",
       "text": "Month 3 closing: 2,500 + 9,000 − 8,000 = ___"
      },
      {
       "type": "fill",
       "id": "O4",
       "text": "The lowest month is month ___."
      }
     ]
    },
    {
     "h": "6.2 · My price",
     "items": [
      {
       "type": "table",
       "id": "O5",
       "q": "",
       "cols": [
        "QAR",
        "Where I found it"
       ],
       "rowLabels": [
        "What one unit costs me",
        "The lowest competitor price",
        "The highest competitor price",
        "What customers said they would pay",
        "My price"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "p5",
   "n": 5,
   "t": "Project Build 6 — my numbers",
   "d": "Use the Excel template for the full calculation. Copy your main results here.",
   "build": true,
   "groups": [
    {
     "h": "Startup budget",
     "items": [
      {
       "type": "table",
       "id": "B1",
       "q": "",
       "cols": [
        "QAR",
        "Source, or “assumption”"
       ],
       "rowLabels": [
        "Equipment and shop",
        "Registration and licences",
        "First stock",
        "Opening marketing",
        "Technology",
        "Working capital",
        "Total"
       ]
      }
     ]
    },
    {
     "h": "Costs and price",
     "items": [
      {
       "type": "table",
       "id": "B2",
       "q": "",
       "cols": [
        "QAR each month"
       ],
       "rowLabels": [
        "Rent",
        "Wages, with my own",
        "Other fixed costs",
        "Total fixed costs"
       ]
      },
      {
       "type": "table",
       "id": "B3",
       "q": "",
       "cols": [
        "QAR for one unit"
       ],
       "rowLabels": [
        "My price",
        "Variable cost",
        "Contribution"
       ]
      }
     ]
    },
    {
     "h": "Break-even",
     "items": [
      {
       "type": "write",
       "id": "B4",
       "q": "My break-even: fixed costs ÷ contribution = how many each month? How many each day?",
       "lines": 2
      },
      {
       "type": "write",
       "id": "B5",
       "q": "Can I really sell that many? What is my evidence?",
       "lines": 2
      }
     ]
    },
    {
     "h": "Cash flow",
     "items": [
      {
       "type": "table",
       "id": "B6",
       "q": "",
       "cols": [
        "Opening",
        "In",
        "Out",
        "Closing"
       ],
       "rowLabels": [
        "Month 1",
        "Month 2",
        "Month 3"
       ]
      },
      {
       "type": "write",
       "id": "B7",
       "q": "My lowest month, and what I will do about it",
       "lines": 2
      },
      {
       "type": "write",
       "id": "B8",
       "q": "If my biggest cost goes up 20%, what happens?",
       "lines": 2
      }
     ]
    }
   ]
  },
  {
   "id": "p6",
   "n": 6,
   "t": "Exit ticket",
   "d": "Finish these without looking back.",
   "exit": true,
   "groups": [
    {
     "h": "Finish the sentences",
     "items": [
      {
       "type": "fill",
       "id": "E1",
       "text": "Assets = ___ + ___."
      },
      {
       "type": "fill",
       "id": "E2",
       "text": "Break-even = fixed costs ÷ ___."
      },
      {
       "type": "fill",
       "id": "E3",
       "text": "Profit is not ___."
      },
      {
       "type": "fill",
       "id": "E4",
       "text": "Opening cash + money in − money out = ___ cash."
      }
     ]
    },
    {
     "h": "Before you go",
     "items": [
      {
       "type": "write",
       "id": "X1",
       "q": "The idea I understood best today"
      },
      {
       "type": "write",
       "id": "X2",
       "q": "The idea I want to hear again"
      },
      {
       "type": "write",
       "id": "X3",
       "q": "One question I still have"
      }
     ]
    },
    {
     "h": "Words I want to remember",
     "items": [
      {
       "type": "table",
       "id": "X4",
       "q": "",
       "cols": [
        "The word",
        "What it means, in my words"
       ],
       "rows": 4
      }
     ]
    },
    {
     "h": "",
     "items": [
      {
       "type": "note",
       "text": "Finish the Excel file with real prices. Session 7 is Funding and Investment: bring your total startup budget and your lowest cash month.",
       "k": "Before the next session"
      }
     ]
    }
   ]
  }
 ]
};
