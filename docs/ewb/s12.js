/* Questions only. The answers come from Ms. Maria's Apps Script after the student presses Send. */
window.EWB = window.EWB || {};
window.EWB[12] = {
 "title": "Growth, Risk and Final Project",
 "intro": "Join all your work into one plan, then pitch it in five minutes.",
 "parts": [
  {
   "id": "p1",
   "n": 1,
   "t": "Warm-up",
   "d": "Look back at the whole course.",
   "groups": [
    {
     "h": "How far I have come",
     "items": [
      {
       "type": "write",
       "id": "A1",
       "q": "The Project Build I am most proud of, and why",
       "lines": 2
      },
      {
       "type": "write",
       "id": "A2",
       "q": "The Project Build that is still weak"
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
     "h": "Check A · Which kind of risk?",
     "items": [
      {
       "type": "choose",
       "id": "K1",
       "options": [
        "Financial",
        "Operational",
        "Market"
       ],
       "items": [
        "The oven breaks.",
        "Customers start to prefer another product.",
        "A big customer does not pay.",
        "A new competitor opens."
       ]
      }
     ]
    },
    {
     "h": "Check B · Avoid, reduce, share or accept?",
     "items": [
      {
       "type": "choose",
       "id": "K2",
       "options": [
        "Avoid",
        "Reduce",
        "Share",
        "Accept"
       ],
       "items": [
        "Buy insurance",
        "Say no to a job that is too dangerous",
        "Train staff and check the machine each week",
        "Know that rain may slow one day, and plan for it"
       ]
      }
     ]
    },
    {
     "h": "Check C · Which way to grow?",
     "items": [
      {
       "type": "choose",
       "id": "K3",
       "options": [
        "Sell more of the same",
        "New market",
        "New product",
        "Both new"
       ],
       "items": [
        "The same cakes to more people in the same street",
        "The same cakes in Al Khor",
        "Coffee for the same customers",
        "A cooking school in another country"
       ]
      }
     ]
    },
    {
     "h": "Check D · Which module is weak?",
     "items": [
      {
       "type": "choose",
       "id": "K4",
       "options": [
        "Market research",
        "Finance",
        "People",
        "Operations"
       ],
       "items": [
        "Customers describe the product in different words from the plan.",
        "There is no working capital line.",
        "Nobody can open the shop on Fridays.",
        "We promise one day, but the supplier needs five."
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
        "Evidence",
        "Team",
        "Capital",
        "Return"
       ],
       "items": [
        "“30 people already paid.”",
        "“We need QAR 40,000 for a van and stock.”",
        "“I worked in this trade for six years.”",
        "“You receive your money back in 18 months.”"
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
   "d": "Read the whole plan side by side.",
   "groups": [
    {
     "h": "Amal’s plan for a tailoring studio",
     "items": [
      {
       "type": "note",
       "text": "Amal’s pitch says: “We will make 20 dresses a week, at QAR 150 each.” Her market research says that customers paid up to QAR 120. The staffing plan has one tailor who can make 12 dresses a week. The finance plan uses 20 dresses at QAR 150. The launch roadmap says: “Open soon. Do marketing. Find staff.” There is no risk register. She wants to open a second studio in six months.",
       "k": "The case · made-up"
      },
      {
       "type": "fill",
       "id": "C1",
       "text": "The plan’s sales: 20 × 150 = QAR ___ a week. With the evidence: 12 × 120 = QAR ___ a week."
      },
      {
       "type": "table",
       "id": "C2",
       "q": "Find three places where the parts disagree",
       "cols": [
        "What does not agree?",
        "Which session should she repair?"
       ],
       "rows": 3
      },
      {
       "type": "write",
       "id": "C3",
       "q": "Which module drags the others down? Why?",
       "lines": 2
      },
      {
       "type": "table",
       "id": "C4",
       "q": "Rewrite one line of her roadmap",
       "cols": [
        "Write here"
       ],
       "rowLabels": [
        "Date",
        "Owner",
        "Resources",
        "Completion test"
       ]
      },
      {
       "type": "write",
       "id": "C5",
       "q": "Is she ready to open a second studio? What should come first?",
       "lines": 2
      }
     ]
    }
   ]
  },
  {
   "id": "p4",
   "n": 4,
   "t": "Practise the pitch",
   "d": "Five minutes. Then two hard questions.",
   "groups": [
    {
     "h": "12.1 · My five minutes",
     "items": [
      {
       "type": "table",
       "id": "O1",
       "q": "",
       "cols": [
        "My words, short"
       ],
       "rowLabels": [
        "The problem and the customer",
        "The evidence",
        "The model",
        "The team",
        "The money and the return",
        "My last sentence"
       ]
      }
     ]
    },
    {
     "h": "12.2 · A partner scores me",
     "items": [
      {
       "type": "choose",
       "id": "O2",
       "options": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ],
       "items": [
        "The problem is clear",
        "The evidence is real",
        "The numbers agree with the plan",
        "The voice is clear and slow",
        "Five minutes or less",
        "The answers are honest"
       ]
      },
      {
       "type": "write",
       "id": "O3",
       "q": "Two things I will change before the final pitch",
       "count": 2
      }
     ]
    }
   ]
  },
  {
   "id": "p5",
   "n": 5,
   "t": "Project Build 12 — my full business plan and 5-minute pitch",
   "d": "Finish these pages, then put all twelve parts together.",
   "build": true,
   "groups": [
    {
     "h": "Risk register",
     "items": [
      {
       "type": "table",
       "id": "B1",
       "q": "",
       "cols": [
        "Risk",
        "Score (1 to 25)",
        "Response",
        "Owner",
        "Trigger"
       ],
       "rows": 5
      }
     ]
    },
    {
     "h": "Continuity",
     "items": [
      {
       "type": "table",
       "id": "B2",
       "q": "",
       "cols": [
        "My plan"
       ],
       "rowLabels": [
        "The work that must not stop",
        "What we need for it",
        "Plan B",
        "Who does what in the first hour"
       ]
      }
     ]
    },
    {
     "h": "Growth",
     "items": [
      {
       "type": "write",
       "id": "B3",
       "q": "The way I will grow first, and why",
       "lines": 2
      },
      {
       "type": "write",
       "id": "B4",
       "q": "If I sell 20% more, what breaks first?",
       "lines": 2
      },
      {
       "type": "write",
       "id": "B5",
       "q": "My scale-change trigger (a number)"
      },
      {
       "type": "write",
       "id": "B6",
       "q": "How my business is good for people and the environment",
       "lines": 2
      }
     ]
    },
    {
     "h": "Launch roadmap",
     "items": [
      {
       "type": "table",
       "id": "B7",
       "q": "",
       "cols": [
        "Date",
        "Step",
        "Owner",
        "Resources",
        "Completion test"
       ],
       "rows": 6
      }
     ]
    },
    {
     "h": "One plan that agrees",
     "items": [
      {
       "type": "choose",
       "id": "B8",
       "options": [
        "Yes",
        "I must repair it"
       ],
       "items": [
        "The same customer is in every part",
        "The same price is in every part",
        "The staff can make the sales I forecast",
        "The money I ask for is the same as my budget",
        "My business can survive a bad month"
       ]
      },
      {
       "type": "write",
       "id": "B9",
       "q": "My three tasks for the next seven days: one talk, one form, one commitment",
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
       "text": "Each roadmap entry has a date, an owner, resources and a ___ test."
      },
      {
       "type": "fill",
       "id": "E2",
       "text": "Expansion without a risk plan is ___."
      },
      {
       "type": "fill",
       "id": "E3",
       "text": "A pitch is an ___, not a summary."
      },
      {
       "type": "fill",
       "id": "E4",
       "text": "A business must open its doors, serve a customer, collect payment, and survive a ___ month."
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
       "text": "Finish your full plan. Practise your pitch aloud five times. Then do your three tasks in the next seven days. I am proud of your work. — Ms. Maria",
       "k": "Before the next session"
      }
     ]
    }
   ]
  }
 ]
};
