/* Questions only. The answers come from Ms. Maria's Apps Script after the student presses Send. */
window.EWB = window.EWB || {};
window.EWB[2] = {
 "title": "Principles of Business Management",
 "intro": "Practise the four functions, then put your own business on one page.",
 "lab": {
  "text": "Copies your mission and your three objectives into the Lab",
  "map": {
   "vision": "B1",
   "mission": "B2",
   "obj1": "B3.0",
   "obj2": "B3.1",
   "obj3": "B3.2",
   "ownership": "O1.0",
   "whyOwn": "O2"
  }
 },
 "parts": [
  {
   "id": "p1",
   "n": 1,
   "t": "Warm-up",
   "d": "Look back at Session 1.",
   "groups": [
    {
     "h": "From last time",
     "items": [
      {
       "type": "write",
       "id": "A1",
       "q": "My business, in one sentence",
       "lines": 2
      },
      {
       "type": "write",
       "id": "A2",
       "q": "One thing I did for my development plan this week"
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
     "h": "Check A · Which function?",
     "items": [
      {
       "type": "choose",
       "id": "K1",
       "options": [
        "Planning",
        "Organising",
        "Leading",
        "Controlling"
       ],
       "items": [
        "You decide to reach 40 orders a day by June.",
        "You thank the team and explain why today matters.",
        "You compare this month’s sales with the target.",
        "You give each driver one area.",
        "You see late orders and change the start time."
       ]
      }
     ]
    },
    {
     "h": "Check B · Strategic or operational?",
     "items": [
      {
       "type": "choose",
       "id": "K2",
       "options": [
        "Strategic",
        "Operational"
       ],
       "items": [
        "Open in a second city in three years.",
        "Order more bags today.",
        "Change from serving families to serving hotels.",
        "Decide who opens the shop tomorrow."
       ]
      }
     ]
    },
    {
     "h": "Check C · Vision, mission, objective or structure?",
     "items": [
      {
       "type": "choose",
       "id": "K3",
       "options": [
        "Vision",
        "Mission",
        "Objective",
        "Structure"
       ],
       "items": [
        "“To create a better everyday life for the many people.” (IKEA)",
        "“Keep late deliveries under 5 in every 100 by 31 May.”",
        "“The drivers report to the delivery supervisor.”",
        "“We teach busy parents to cook healthy food in 20 minutes.”"
       ]
      }
     ]
    },
    {
     "h": "Check D · Which ownership structure?",
     "items": [
      {
       "type": "choose",
       "id": "K4",
       "options": [
        "Sole proprietorship",
        "Partnership",
        "Limited liability company"
       ],
       "items": [
        "One person owns it and carries all the debts.",
        "The company is separate from its owners. They can lose only what they put in.",
        "Two friends share the work, the profit and the risk."
       ]
      }
     ]
    },
    {
     "h": "Check E · Which failure mode?",
     "items": [
      {
       "type": "choose",
       "id": "K5",
       "options": [
        "Pricing without cost data",
        "Marketing without a revenue model",
        "Hiring without a staffing plan",
        "Procurement without a delivery plan",
        "Forecast without a conversion assumption"
       ],
       "items": [
        "“I pay QAR 2,000 for adverts. I do not know what I must sell to earn it back.”",
        "“I chose the cheapest supplier. I did not ask how fast they deliver.”",
        "“My price is the same as the shop next door. I did not check my costs.”",
        "“We will sell 500 a month. I do not know how many people must ask first.”",
        "“We were busy, so I hired my cousin. We have not decided his job.”"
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
   "d": "One decision travels through the whole business.",
   "groups": [
    {
     "h": "Layla’s lunch boxes",
     "items": [
      {
       "type": "note",
       "text": "Layla sells lunch boxes to offices in Doha. The price is QAR 25 and each box costs QAR 15 to make. She sells 40 boxes a day. She has one cook and one driver. A supplier gives her 30 days to pay because she orders a lot of rice and chicken. Layla wants to raise the price to QAR 28. She thinks she will lose 10 customers a day.",
       "k": "The case · made-up"
      },
      {
       "type": "fill",
       "id": "C1",
       "text": "Now she earns QAR ___ on each box before other costs. After the change she earns QAR ___."
      },
      {
       "type": "fill",
       "id": "C2",
       "text": "Now: 40 boxes × QAR 10 = QAR ___ a day. After: 30 boxes × QAR 13 = QAR ___ a day."
      },
      {
       "type": "table",
       "id": "C3",
       "q": "Follow the decision through the business",
       "cols": [
        "What could change?"
       ],
       "rowLabels": [
        "Finance",
        "Marketing",
        "Operations and supplier",
        "Human resources"
       ]
      },
      {
       "type": "write",
       "id": "C4",
       "q": "What is the second cost here?",
       "lines": 2
      },
      {
       "type": "write",
       "id": "C5",
       "q": "What would you tell Layla to do? Give one reason.",
       "lines": 3
      }
     ]
    }
   ]
  },
  {
   "id": "p4",
   "n": 4,
   "t": "Your own business",
   "d": "Think before you write the page.",
   "groups": [
    {
     "h": "4.1 · Ownership",
     "items": [
      {
       "type": "choose",
       "id": "O1",
       "options": [
        "Sole proprietorship",
        "Partnership",
        "Limited liability company"
       ],
       "items": [
        "The structure I think fits my business now"
       ]
      },
      {
       "type": "write",
       "id": "O2",
       "q": "Why? Think about who decides, who pays, and the money you need.",
       "lines": 3
      }
     ]
    },
    {
     "h": "4.2 · The four functions this month",
     "items": [
      {
       "type": "table",
       "id": "O3",
       "q": "",
       "cols": [
        "What I will do"
       ],
       "rowLabels": [
        "Planning",
        "Organising",
        "Leading",
        "Controlling"
       ]
      }
     ]
    },
    {
     "h": "4.3 · Ethics and culture",
     "items": [
      {
       "type": "write",
       "id": "O4",
       "q": "One promise my business will never break"
      },
      {
       "type": "write",
       "id": "O5",
       "q": "One daily habit I want in my team"
      }
     ]
    }
   ]
  },
  {
   "id": "p5",
   "n": 5,
   "t": "Project Build 2 — my business on one page",
   "d": "Vision, mission, objectives and structure. All four must agree.",
   "build": true,
   "groups": [
    {
     "h": "Direction",
     "items": [
      {
       "type": "write",
       "id": "B1",
       "q": "Vision — where my venture is going",
       "lines": 2
      },
      {
       "type": "write",
       "id": "B2",
       "q": "Mission — what we do, for whom, and why",
       "lines": 2
      },
      {
       "type": "write",
       "id": "B3",
       "q": "Three objectives — each with a number and a date",
       "count": 3
      }
     ]
    },
    {
     "h": "Organisation chart — who does what",
     "items": [
      {
       "type": "table",
       "id": "B4",
       "q": "",
       "cols": [
        "Role",
        "Who does it now",
        "Reports to",
        "Main job"
       ],
       "rows": 5
      },
      {
       "type": "note",
       "text": "You can draw this as a real chart in My Business Lab, on the Structure tab."
      }
     ]
    },
    {
     "h": "Check that the page agrees",
     "items": [
      {
       "type": "choose",
       "id": "B5",
       "options": [
        "Yes",
        "Not yet"
       ],
       "items": [
        "My objectives lead to my vision.",
        "My structure can reach my objectives.",
        "My mission names my customer."
       ]
      },
      {
       "type": "write",
       "id": "B6",
       "q": "What I must change",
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
       "text": "The four functions are planning, ___, leading and ___."
      },
      {
       "type": "fill",
       "id": "E2",
       "text": "Vision answers ___. Mission answers ___."
      },
      {
       "type": "fill",
       "id": "E3",
       "text": "Strategy without ___ is a wish."
      },
      {
       "type": "fill",
       "id": "E4",
       "text": "The ___ cost is the one that appears later in a different module."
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
       "text": "Finish your one page. Before Session 3, visit or call one competitor and write down their prices. Session 3 is Opportunity and Market Research.",
       "k": "Before the next session"
      }
     ]
    }
   ]
  }
 ]
};
