/* Questions only. The answers come from Ms. Maria's Apps Script after the student presses Send. */
window.EWB = window.EWB || {};
window.EWB[3] = {
 "title": "Opportunity and Market Research",
 "intro": "Find the evidence for your idea, and decide: go, change it, or stop.",
 "lab": {
  "text": "Copies your target segment, your difference and your SWOT notes into the Lab",
  "map": {
   "target": "B2",
   "usp": "B9"
  }
 },
 "parts": [
  {
   "id": "p1",
   "n": 1,
   "t": "Warm-up",
   "d": "Look back at Session 2.",
   "groups": [
    {
     "h": "From last time",
     "items": [
      {
       "type": "write",
       "id": "A1",
       "q": "The competitor I visited or called"
      },
      {
       "type": "write",
       "id": "A2",
       "q": "One price I found"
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
     "h": "Check A · Primary or secondary?",
     "items": [
      {
       "type": "choose",
       "id": "K1",
       "options": [
        "Primary",
        "Secondary"
       ],
       "items": [
        "You ask 25 people what they pay now.",
        "You read official population statistics.",
        "You count people who pass a shop for one hour.",
        "You read prices on a competitor’s website."
       ]
      }
     ]
    },
    {
     "h": "Check B · Evidence or optimism?",
     "items": [
      {
       "type": "choose",
       "id": "K2",
       "options": [
        "Evidence",
        "Optimism"
       ],
       "items": [
        "“18 of 30 people paid for a test week.”",
        "“This will be very popular.”",
        "“The supplier’s quote is QAR 4 a unit, dated 3 May.”",
        "“Everybody I know loves it.”"
       ]
      }
     ]
    },
    {
     "h": "Check C · Strength, weakness, opportunity or threat?",
     "items": [
      {
       "type": "note",
       "text": "Fresh Fold, the made-up laundry."
      },
      {
       "type": "choose",
       "id": "K3",
       "options": [
        "Strength",
        "Weakness",
        "Opportunity",
        "Threat"
       ],
       "items": [
        "We collect until 11 pm.",
        "We have only one van.",
        "Two new worker buildings open next year.",
        "The price of fuel may go up.",
        "We have no written work steps.",
        "A big laundry may copy us."
       ]
      }
     ]
    },
    {
     "h": "Check D · Which PESTLE area?",
     "items": [
      {
       "type": "choose",
       "id": "K4",
       "options": [
        "Political",
        "Economic",
        "Social",
        "Technological",
        "Legal",
        "Environmental"
       ],
       "items": [
        "Customers’ wages go down.",
        "More people work late in the evening.",
        "A new app makes payment easier.",
        "You need a new licence.",
        "The government starts a plan to support small businesses.",
        "Very hot summers make cooling cost more."
       ]
      }
     ]
    },
    {
     "h": "Check E · Which way to segment?",
     "items": [
      {
       "type": "choose",
       "id": "K5",
       "options": [
        "Demographic",
        "Geographic",
        "Psychographic",
        "Behavioural"
       ],
       "items": [
        "People who live in Al Wakrah",
        "Mothers aged 25 to 40",
        "People who order every Thursday",
        "People who care about nature"
       ]
      }
     ]
    },
    {
     "h": "Check F · Wrong idea or premature execution?",
     "items": [
      {
       "type": "choose",
       "id": "K6",
       "options": [
        "Wrong idea",
        "Premature execution"
       ],
       "items": [
        "Nobody has the problem at any price.",
        "Customers love it, but the money ran out in month two.",
        "Customers want it, but we used the wrong channel to reach them.",
        "It can never be sold at a price that covers the cost."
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
   "d": "The market has answered. What does it say?",
   "groups": [
    {
     "h": "Huda’s after-school cooking club",
     "items": [
      {
       "type": "note",
       "text": "Huda wants to open an after-school cooking club for children in Al Rayyan. She asked 40 parents. 28 said it was a nice idea. Only 6 paid QAR 200 for a test month. Of the parents who said no, 15 told her, “The time is a problem. I cannot drive there at 4 pm.” Two schools asked if she could teach at the school. There are three other children’s clubs nearby. None of them teaches cooking.",
       "k": "The case · made-up"
      },
      {
       "type": "fill",
       "id": "C1",
       "text": "28 of 40 parents is ___ in every 100. 6 of 40 parents is ___ in every 100."
      },
      {
       "type": "write",
       "id": "C2",
       "q": "Which number is the stronger evidence, and why?",
       "lines": 2
      },
      {
       "type": "write",
       "id": "C3",
       "q": "What is the market gap?",
       "lines": 2
      },
      {
       "type": "write",
       "id": "C4",
       "q": "Wrong idea or premature execution? Give your evidence.",
       "lines": 3
      },
      {
       "type": "table",
       "id": "C5",
       "q": "Write Huda’s re-entry brief",
       "cols": [
        "Write here"
       ],
       "rowLabels": [
        "What the study proved",
        "What it left untested",
        "The segment reached, and the one not reached",
        "The price tested, and the price not tested"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "p4",
   "n": 4,
   "t": "Plan your own research",
   "d": "Five short steps.",
   "groups": [
    {
     "h": "4.1 · Your questions",
     "items": [
      {
       "type": "write",
       "id": "O1",
       "q": "Three open questions I will ask customers",
       "count": 3
      }
     ]
    },
    {
     "h": "4.2 · What I found",
     "items": [
      {
       "type": "table",
       "id": "O2",
       "q": "",
       "cols": [
        "Who I asked, or the source",
        "What they said or what it shows",
        "Date"
       ],
       "rows": 5
      }
     ]
    },
    {
     "h": "4.3 · Score the opportunity, 1 to 5",
     "items": [
      {
       "type": "choose",
       "id": "O3",
       "options": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ],
       "items": [
        "Is the need real?",
        "Are there enough customers?",
        "Will they pay a price that makes a profit?",
        "Can I do it, with my skills and money?",
        "Can I do it better than others?"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "p5",
   "n": 5,
   "t": "Project Build 3 — my market research and feasibility report",
   "d": "Use evidence. If you do not have it yet, write “assumption”.",
   "build": true,
   "groups": [
    {
     "h": "Need, segment, method",
     "items": [
      {
       "type": "write",
       "id": "B1",
       "q": "The customer need I have verified, in their own words",
       "lines": 2
      },
      {
       "type": "write",
       "id": "B2",
       "q": "My target segment, and how many people are in it",
       "lines": 2
      },
      {
       "type": "write",
       "id": "B3",
       "q": "My method: how I found out",
       "lines": 2
      }
     ]
    },
    {
     "h": "Three real competitors",
     "items": [
      {
       "type": "note",
       "text": "Use real businesses. Write only facts you have checked, such as a price list you saw."
      },
      {
       "type": "table",
       "id": "B4",
       "q": "",
       "cols": [
        "Real name",
        "What they do better than me",
        "What they do worse than me",
        "Where I found this"
       ],
       "rows": 3
      }
     ]
    },
    {
     "h": "SWOT",
     "items": [
      {
       "type": "table",
       "id": "B5",
       "q": "",
       "cols": [
        "For my business"
       ],
       "rowLabels": [
        "Strengths (inside)",
        "Weaknesses (inside)",
        "Opportunities (outside)",
        "Threats (outside)"
       ]
      }
     ]
    },
    {
     "h": "PESTLE",
     "items": [
      {
       "type": "table",
       "id": "B6",
       "q": "",
       "cols": [
        "One factor",
        "What I will do about it"
       ],
       "rowLabels": [
        "Political",
        "Economic",
        "Social",
        "Technological",
        "Legal",
        "Environmental"
       ]
      }
     ]
    },
    {
     "h": "Feasibility and decision",
     "items": [
      {
       "type": "table",
       "id": "B7",
       "q": "",
       "cols": [
        "Yes, no or not sure? Why?"
       ],
       "rowLabels": [
        "Market",
        "Technical",
        "Financial",
        "Legal"
       ]
      },
      {
       "type": "choose",
       "id": "B8",
       "options": [
        "Go",
        "Change it",
        "Stop"
       ],
       "items": [
        "My decision"
       ]
      },
      {
       "type": "write",
       "id": "B9",
       "q": "For whom, what, and why us (one sentence)",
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
       "text": "Evidence means ___ you can point at, not a paragraph of ___."
      },
      {
       "type": "fill",
       "id": "E2",
       "text": "In SWOT, strengths and weaknesses are ___ the business. Opportunities and threats are ___."
      },
      {
       "type": "fill",
       "id": "E3",
       "text": "Name at least ___ real competitors."
      },
      {
       "type": "fill",
       "id": "E4",
       "text": "A wrong idea needs a new idea. A premature execution needs a rebuilt ___ for the same idea."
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
       "text": "Finish your report. Ask at least five people who do not know you. Session 4 is Business Models and Planning: you will turn this evidence into a Business Model Canvas.",
       "k": "Before the next session"
      }
     ]
    }
   ]
  }
 ]
};
