/* Questions only. The answers come from Ms. Maria's Apps Script after the student presses Send. */
window.EWB = window.EWB || {};
window.EWB[4] = {
 "title": "Business Models and Planning",
 "intro": "Draw your Business Model Canvas, then write the first page of your plan.",
 "lab": {
  "text": "Copies your value proposition and three objectives into the Lab",
  "map": {
   "usp": "B2",
   "obj1": "B5.0",
   "obj2": "B5.1",
   "obj3": "B5.2"
  }
 },
 "parts": [
  {
   "id": "p1",
   "n": 1,
   "t": "Warm-up",
   "d": "Look back at Session 3.",
   "groups": [
    {
     "h": "From last time",
     "items": [
      {
       "type": "write",
       "id": "A1",
       "q": "My decision was: go, change it, or stop. Because…",
       "lines": 2
      },
      {
       "type": "write",
       "id": "A2",
       "q": "The strongest evidence I have"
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
     "h": "Check A · Which box of the Canvas?",
     "items": [
      {
       "type": "choose",
       "id": "K1",
       "options": [
        "Customer segments",
        "Channels",
        "Revenue streams",
        "Key resources",
        "Key partners",
        "Cost structure"
       ],
       "items": [
        "Parents of children aged 6 to 10",
        "Instagram and a stand at the school",
        "A monthly fee of QAR 200",
        "A kitchen and one trained teacher",
        "The school that gives us a room",
        "Rent, food and wages"
       ]
      }
     ]
    },
    {
     "h": "Check B · B2B or B2C?",
     "items": [
      {
       "type": "choose",
       "id": "K2",
       "options": [
        "B2B",
        "B2C"
       ],
       "items": [
        "You sell coffee to an office every week, by invoice.",
        "You sell one coffee to a person in the street.",
        "You clean three clinics each night.",
        "You repair a neighbour’s phone."
       ]
      }
     ]
    },
    {
     "h": "Check C · Which model?",
     "items": [
      {
       "type": "choose",
       "id": "K3",
       "options": [
        "Online shop",
        "Marketplace",
        "Franchise",
        "Subscription"
       ],
       "items": [
        "Customers pay QAR 60 every month for fruit boxes.",
        "You pay fees to use a known name and system.",
        "Many sellers and buyers meet in one app.",
        "You sell your own bags from your own website."
       ]
      }
     ]
    },
    {
     "h": "Check D · Weak or strong value proposition?",
     "items": [
      {
       "type": "choose",
       "id": "K4",
       "options": [
        "Weak",
        "Strong"
       ],
       "items": [
        "“The best quality at the best price.”",
        "“We help office workers eat a healthy lunch by delivering before 12.”",
        "“We are professional and friendly.”",
        "“We fix phones at your home in one hour, unlike shops that keep them for three days.”"
       ]
      }
     ]
    },
    {
     "h": "Check E · Objective, KPI or task?",
     "items": [
      {
       "type": "choose",
       "id": "K5",
       "options": [
        "Objective",
        "KPI",
        "Task"
       ],
       "items": [
        "Reach 100 regular customers by 30 June.",
        "Number of orders each day",
        "Print the menu.",
        "Complaints in every 100 orders"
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
   "d": "The Canvas looks good. Does it work?",
   "groups": [
    {
     "h": "Yousef’s bike repair van",
     "items": [
      {
       "type": "note",
       "text": "Yousef wants to repair bicycles from a van in Lusail. His Canvas says: customers are “everybody with a bike”. Price: QAR 40 a repair. Each repair uses QAR 10 of parts. The van, fuel and his wage cost QAR 6,000 a month. He can do 5 repairs a day, 26 days a month. In his research, 15 of 20 delivery riders said they lose a full day of work when their bike breaks. Families said they repair a bike once a year.",
       "k": "The case · made-up"
      },
      {
       "type": "fill",
       "id": "C1",
       "text": "After parts, each repair brings QAR ___. The most repairs he can do in a month is ___."
      },
      {
       "type": "fill",
       "id": "C2",
       "text": "130 repairs × QAR 30 = QAR ___. That is less than QAR ___ of monthly costs."
      },
      {
       "type": "write",
       "id": "C3",
       "q": "Which customer segment does the evidence support? Why?",
       "lines": 2
      },
      {
       "type": "write",
       "id": "C4",
       "q": "Is this model viable today? What could he change?",
       "lines": 3
      },
      {
       "type": "write",
       "id": "C5",
       "q": "Write a stronger value proposition for him.",
       "lines": 2
      }
     ]
    }
   ]
  },
  {
   "id": "p4",
   "n": 4,
   "t": "Test your Canvas",
   "d": "Find the weak point before a customer does.",
   "groups": [
    {
     "h": "4.1 · Hidden assumptions",
     "items": [
      {
       "type": "table",
       "id": "O1",
       "q": "",
       "cols": [
        "What must be true?",
        "How will I test it?",
        "By when"
       ],
       "rows": 4
      }
     ]
    },
    {
     "h": "4.2 · Which model fits me?",
     "items": [
      {
       "type": "choose",
       "id": "O2",
       "options": [
        "Yes",
        "Maybe",
        "No"
       ],
       "items": [
        "Sell to people (B2C)",
        "Sell to companies (B2B)",
        "Sell online",
        "Regular payments (subscription)",
        "Join a franchise"
       ]
      },
      {
       "type": "write",
       "id": "O3",
       "q": "My main way to earn money, and why",
       "lines": 2
      }
     ]
    }
   ]
  },
  {
   "id": "p5",
   "n": 5,
   "t": "Project Build 4 — my Business Model Canvas and first plan",
   "d": "Use a few words in each box. Take your facts from Session 3.",
   "build": true,
   "groups": [
    {
     "h": "My Business Model Canvas",
     "items": [
      {
       "type": "table",
       "id": "B1",
       "q": "",
       "cols": [
        "My business"
       ],
       "rowLabels": [
        "Customer segments",
        "Value proposition",
        "Channels",
        "Customer relationships",
        "Revenue streams",
        "Key resources",
        "Key activities",
        "Key partners",
        "Cost structure"
       ]
      }
     ]
    },
    {
     "h": "My value proposition",
     "items": [
      {
       "type": "write",
       "id": "B2",
       "q": "We help [who] to [do what] by [how], unlike [the other choice]",
       "lines": 2
      }
     ]
    },
    {
     "h": "My executive summary, first version",
     "items": [
      {
       "type": "table",
       "id": "B4",
       "q": "",
       "cols": [
        "One or two sentences"
       ],
       "rowLabels": [
        "The problem",
        "My solution",
        "The customers",
        "How I make money",
        "The team",
        "What I need"
       ]
      }
     ]
    },
    {
     "h": "Objectives, roadmap and KPIs",
     "items": [
      {
       "type": "write",
       "id": "B5",
       "q": "Three objectives, each with a number and a date",
       "count": 3
      },
      {
       "type": "table",
       "id": "B6",
       "q": "My first steps",
       "cols": [
        "Date",
        "Step",
        "Who",
        "What I need",
        "Done when"
       ],
       "rows": 4
      },
      {
       "type": "table",
       "id": "B7",
       "q": "My KPIs",
       "cols": [
        "What I measure",
        "Target",
        "How often",
        "Who checks"
       ],
       "rows": 4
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
       "text": "The Canvas shows how your venture ___ and ___ value."
      },
      {
       "type": "fill",
       "id": "E2",
       "text": "If the Canvas and the evidence disagree, the ___ wins."
      },
      {
       "type": "fill",
       "id": "E3",
       "text": "A plan is not viable when its ___ do not agree."
      },
      {
       "type": "fill",
       "id": "E4",
       "text": "A KPI is a ___ you check regularly."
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
       "text": "Finish your Canvas on the template. Show it to one possible customer. Session 5 is Establishment, Legal and Regulatory: check which licence your activity may need.",
       "k": "Before the next session"
      }
     ]
    }
   ]
  }
 ]
};
