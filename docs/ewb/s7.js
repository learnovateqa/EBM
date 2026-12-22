/* Questions only. The answers come from Ms. Maria's Apps Script after the student presses Send. */
window.EWB = window.EWB || {};
window.EWB[7] = {
 "title": "Funding and Investment",
 "intro": "Choose one source, ask for the right amount, and practise your first investor pitch.",
 "parts": [
  {
   "id": "p1",
   "n": 1,
   "t": "Warm-up",
   "d": "Look back at Session 6.",
   "groups": [
    {
     "h": "From last time",
     "items": [
      {
       "type": "write",
       "id": "A1",
       "q": "My total startup budget (QAR)"
      },
      {
       "type": "write",
       "id": "A2",
       "q": "My lowest cash month, and the amount"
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
     "h": "Check A · Debt, equity or neither?",
     "items": [
      {
       "type": "note",
       "text": "“Neither” means you do not pay it back and you do not give away ownership."
      },
      {
       "type": "choose",
       "id": "K1",
       "options": [
        "Debt",
        "Equity",
        "Neither"
       ],
       "items": [
        "A bank loan for 24 months",
        "An investor receives 20% of the company",
        "Profit you keep in the business",
        "A grant with rules, normally not paid back"
       ]
      }
     ]
    },
    {
     "h": "Check B · Which source fits best?",
     "items": [
      {
       "type": "choose",
       "id": "K2",
       "options": [
        "Own money",
        "Bank loan",
        "Venture capital",
        "Crowdfunding"
       ],
       "items": [
        "A small home business that needs QAR 3,000",
        "A clinic with steady income that needs a machine",
        "An app that could grow in 20 countries in three years",
        "A new game with 5,000 excited followers"
       ]
      }
     ]
    },
    {
     "h": "Check C · What is weak?",
     "items": [
      {
       "type": "choose",
       "id": "K3",
       "options": [
        "The amount",
        "The value",
        "The risk"
       ],
       "items": [
        "“We need about 50,000 or 150,000.”",
        "“Our business is worth two million.” (no reason)",
        "“There are no risks.”",
        "“We will ask for less than we need.”"
       ]
      }
     ]
    },
    {
     "h": "Check D · Response, owner or trigger?",
     "items": [
      {
       "type": "choose",
       "id": "K4",
       "options": [
        "Response",
        "Owner",
        "Trigger"
       ],
       "items": [
        "Sales are under 20 a day for two weeks.",
        "We reduce opening hours and call old customers.",
        "Huda decides."
       ]
      }
     ]
    },
    {
     "h": "Check E · Which part of the pitch?",
     "items": [
      {
       "type": "choose",
       "id": "K5",
       "options": [
        "Problem",
        "Evidence",
        "Model",
        "Ask"
       ],
       "items": [
        "“25 people already paid.”",
        "“Parents have no safe place for children after 2 pm.”",
        "“We earn QAR 15 on each order.”",
        "“We need QAR 60,000 for two machines and four months of runway.”"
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
   "d": "The bank said no. Why?",
   "groups": [
    {
     "h": "Tariq’s small gym",
     "items": [
      {
       "type": "note",
       "text": "Tariq asked a bank for QAR 80,000. His letter says: “I need 80,000 for equipment and other things. The gym is worth one million riyals. There is no real risk. I can pay you back quickly.” His own forecast shows equipment 60,000, licences 10,000 and working capital 40,000. He has QAR 20,000. In the first months the gym loses QAR 8,000 a month. Break-even is planned for month 5. The bank refused.",
       "k": "The case · made-up"
      },
      {
       "type": "fill",
       "id": "C1",
       "text": "He really needs 60,000 + 10,000 + 40,000 = QAR ___. After his own 20,000, he must ask for QAR ___."
      },
      {
       "type": "fill",
       "id": "C2",
       "text": "Working capital 40,000 ÷ 8,000 lost each month = ___ months of runway."
      },
      {
       "type": "write",
       "id": "C3",
       "q": "Find the three weaknesses in his letter.",
       "lines": 3
      },
      {
       "type": "table",
       "id": "C4",
       "q": "Write one risk properly",
       "cols": [
        "Write here"
       ],
       "rowLabels": [
        "Risk",
        "Response",
        "Owner",
        "Trigger"
       ]
      },
      {
       "type": "write",
       "id": "C5",
       "q": "Rewrite his request in two sentences.",
       "lines": 3
      }
     ]
    }
   ]
  },
  {
   "id": "p4",
   "n": 4,
   "t": "Practise the numbers",
   "d": "Small calculations that investors like to ask for.",
   "groups": [
    {
     "h": "7.1 · Quick maths",
     "items": [
      {
       "type": "fill",
       "id": "O1",
       "text": "You spend QAR 5,000 and earn QAR 1,000 profit from it. ROI = ___%."
      },
      {
       "type": "fill",
       "id": "O2",
       "text": "Cash QAR 36,000. You lose QAR 6,000 a month. Runway = ___ months. At 80% of the cash: ___ months."
      },
      {
       "type": "fill",
       "id": "O3",
       "text": "Yearly profit QAR 20,000 × 3 = a value of QAR ___."
      },
      {
       "type": "fill",
       "id": "O4",
       "text": "You own 100% and sell 20%. You keep ___%."
      }
     ]
    },
    {
     "h": "7.2 · Pitch practice, 2 minutes",
     "items": [
      {
       "type": "note",
       "text": "Give your pitch to a partner. Your partner scores it from 1 to 5."
      },
      {
       "type": "choose",
       "id": "O5",
       "options": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ],
       "items": [
        "The problem is clear",
        "There is evidence that people pay",
        "The money is explained",
        "I know the amount and why",
        "The speaker looks at me, not at the paper"
       ]
      },
      {
       "type": "write",
       "id": "O6",
       "q": "The hardest question my partner asked, and my better answer",
       "lines": 3
      }
     ]
    }
   ]
  },
  {
   "id": "p5",
   "n": 5,
   "t": "Project Build 7 — my funding proposal",
   "d": "Choose one source. Every number must match Session 6.",
   "build": true,
   "groups": [
    {
     "h": "The request",
     "items": [
      {
       "type": "write",
       "id": "B1",
       "q": "I need QAR … to reach this milestone…",
       "lines": 2
      },
      {
       "type": "write",
       "id": "B2",
       "q": "My source, and why it fits my business",
       "lines": 2
      }
     ]
    },
    {
     "h": "The use",
     "items": [
      {
       "type": "table",
       "id": "B3",
       "q": "",
       "cols": [
        "Use",
        "QAR",
        "Result it brings"
       ],
       "rows": 5
      }
     ]
    },
    {
     "h": "Runway and return",
     "items": [
      {
       "type": "write",
       "id": "B4",
       "q": "My runway with 100% and with 80% of the money",
       "lines": 2
      },
      {
       "type": "write",
       "id": "B5",
       "q": "What the lender or investor receives, and when",
       "lines": 2
      }
     ]
    },
    {
     "h": "Risks",
     "items": [
      {
       "type": "table",
       "id": "B6",
       "q": "",
       "cols": [
        "Risk",
        "Response",
        "Owner",
        "Trigger"
       ],
       "rows": 3
      }
     ]
    },
    {
     "h": "Ready for questions",
     "items": [
      {
       "type": "write",
       "id": "B7",
       "q": "My three most important numbers",
       "count": 3
      },
      {
       "type": "write",
       "id": "B8",
       "q": "Three objections I will hear",
       "count": 3
      },
      {
       "type": "write",
       "id": "B9",
       "q": "The proof that answers each one",
       "count": 3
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
       "text": "With ___ you must pay the money back. With ___ you give away a part of the business."
      },
      {
       "type": "fill",
       "id": "E2",
       "text": "Runway = ___ ÷ the money you lose each month."
      },
      {
       "type": "fill",
       "id": "E3",
       "text": "Investors fund ___, not enthusiasm."
      },
      {
       "type": "fill",
       "id": "E4",
       "text": "Every risk needs a response, an owner and a ___."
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
       "text": "The midterm covers Sessions 1 to 7. Study the flashcards and your seven handouts. After it comes Session 8: Marketing, Branding and Digital.",
       "k": "Before the next session"
      }
     ]
    }
   ]
  }
 ]
};
