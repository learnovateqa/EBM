/* Questions only. The answers come from Ms. Maria's Apps Script after the student presses Send. */
window.EWB = window.EWB || {};
window.EWB[5] = {
 "title": "Establishment, Legal and Regulatory",
 "intro": "Make your own compliance checklist, with the right questions for the right office.",
 "lab": {
  "text": "Copies your legal form and your reason into the Lab",
  "map": {
   "ownership": "O1.0",
   "whyOwn": "B1"
  }
 },
 "parts": [
  {
   "id": "p1",
   "n": 1,
   "t": "Warm-up",
   "d": "Look back at Session 4.",
   "groups": [
    {
     "h": "From last time",
     "items": [
      {
       "type": "write",
       "id": "A1",
       "q": "What my business sells, and to whom",
       "lines": 2
      },
      {
       "type": "write",
       "id": "A2",
       "q": "One legal question I already have"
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
     "h": "Check A · Which legal form?",
     "items": [
      {
       "type": "choose",
       "id": "K1",
       "options": [
        "Sole proprietorship",
        "Partnership",
        "Limited liability company"
       ],
       "items": [
        "One owner, and personal money is at risk.",
        "Owners normally risk only what they put in.",
        "Two people share the work, the profit and usually the debts.",
        "The letters W.L.L. come after the name."
       ]
      }
     ]
    },
    {
     "h": "Check B · CR, licence or special approval?",
     "items": [
      {
       "type": "choose",
       "id": "K2",
       "options": [
        "Commercial registration",
        "Commercial licence",
        "Special approval"
       ],
       "items": [
        "It shows the company exists.",
        "It allows the activity at this address.",
        "A food business needs a health check.",
        "A bank asks for the company’s “identity card”."
       ]
      }
     ]
    },
    {
     "h": "Check C · What protects it?",
     "items": [
      {
       "type": "choose",
       "id": "K3",
       "options": [
        "Trademark",
        "Copyright",
        "Patent",
        "Trade secret"
       ],
       "items": [
        "Your logo",
        "A song you wrote",
        "A new machine you invented",
        "Your grandmother’s spice mix, known only to you"
       ]
      }
     ]
    },
    {
     "h": "Check D · Which part of the contract?",
     "items": [
      {
       "type": "choose",
       "id": "K4",
       "options": [
        "What",
        "Money",
        "Time",
        "Problems"
       ],
       "items": [
        "“QAR 2 for each towel, paid in 30 days.”",
        "“Wash and iron 200 towels a week.”",
        "“From 1 March for one year.”",
        "“If a towel is damaged, the laundry pays QAR 15.”"
       ]
      }
     ]
    },
    {
     "h": "Check E · Good governance or not?",
     "items": [
      {
       "type": "choose",
       "id": "K5",
       "options": [
        "Good",
        "Not good"
       ],
       "items": [
        "You write why you chose a supplier.",
        "You hire your sister and tell nobody.",
        "You review the business every three months with the same agenda.",
        "You keep the rules only in your head."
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
   "d": "Good idea. Many missing papers.",
   "groups": [
    {
     "h": "Mona and Dalia’s cake shop",
     "items": [
      {
       "type": "note",
       "text": "Mona and Dalia want to open a cake shop. Mona puts in QAR 40,000. Dalia puts in no money but will work every day. They agree by phone. They pay a deposit for a small shop because it is cheap. Later they learn that food production is not allowed at that address. They print 500 boxes with the name “Sweet Doha”. Another shop already uses the name. They ask a cousin to start work on Sunday, 10 hours a day, six days a week, with no contract.",
       "k": "The case · made-up"
      },
      {
       "type": "table",
       "id": "C1",
       "q": "Find five problems. What should they do instead?",
       "cols": [
        "The problem",
        "What to do"
       ],
       "rows": 5
      },
      {
       "type": "fill",
       "id": "C2",
       "text": "The cousin would work ___ hours a week. The normal limit is ___."
      },
      {
       "type": "write",
       "id": "C3",
       "q": "How could they share the profit fairly? Write two sentences for their agreement.",
       "lines": 3
      },
      {
       "type": "write",
       "id": "C4",
       "q": "Which conflict of interest should they write down?",
       "lines": 2
      }
     ]
    }
   ]
  },
  {
   "id": "p4",
   "n": 4,
   "t": "Plan your questions",
   "d": "Do not guess. Prepare what to ask, and whom.",
   "groups": [
    {
     "h": "5.1 · My legal form",
     "items": [
      {
       "type": "choose",
       "id": "O1",
       "options": [
        "Sole proprietorship",
        "Partnership",
        "Limited liability company",
        "Not sure yet"
       ],
       "items": [
        "My first choice"
       ]
      },
      {
       "type": "write",
       "id": "O2",
       "q": "Two questions I must ask before I decide",
       "count": 2
      }
     ]
    },
    {
     "h": "5.2 · Who can answer?",
     "items": [
      {
       "type": "table",
       "id": "O3",
       "q": "",
       "cols": [
        "My question",
        "Which official office or website?",
        "Answer and date"
       ],
       "rows": 4
      }
     ]
    }
   ]
  },
  {
   "id": "p5",
   "n": 5,
   "t": "Project Build 5 — my establishment and compliance checklist",
   "d": "This is your checklist, not a classmate’s. Write “I must check” when you are not sure.",
   "build": true,
   "groups": [
    {
     "h": "Legal form",
     "items": [
      {
       "type": "write",
       "id": "B1",
       "q": "My legal form, and why it fits",
       "lines": 2
      },
      {
       "type": "write",
       "id": "B2",
       "q": "My exact business activities",
       "count": 3
      },
      {
       "type": "write",
       "id": "B3",
       "q": "Three possible trade names",
       "count": 3
      }
     ]
    },
    {
     "h": "Registration and approvals",
     "items": [
      {
       "type": "table",
       "id": "B4",
       "q": "",
       "cols": [
        "What I need",
        "Where",
        "Who",
        "By when"
       ],
       "rowLabels": [
        "Trade name",
        "Commercial registration",
        "Commercial licence",
        "Special approvals",
        "Tax registration",
        "Bank account"
       ]
      }
     ]
    },
    {
     "h": "Place, people, contracts",
     "items": [
      {
       "type": "table",
       "id": "B5",
       "q": "My location check",
       "cols": [
        "Yes, no or must check"
       ],
       "rowLabels": [
        "My activity is allowed there",
        "Customers can reach it",
        "Power, water and internet are enough",
        "I can pay the total cost",
        "I read the lease"
       ]
      },
      {
       "type": "table",
       "id": "B6",
       "q": "One contract I need",
       "cols": [
        "What we will write"
       ],
       "rowLabels": [
        "Who",
        "What",
        "Money and payment",
        "How long",
        "If something goes wrong"
       ]
      },
      {
       "type": "write",
       "id": "B7",
       "q": "How I will protect my name, designs or recipes",
       "lines": 2
      }
     ]
    },
    {
     "h": "Compliance calendar and governance",
     "items": [
      {
       "type": "table",
       "id": "B8",
       "q": "",
       "cols": [
        "Rule",
        "Date",
        "Who",
        "Proof"
       ],
       "rows": 5
      },
      {
       "type": "write",
       "id": "B9",
       "q": "My conflict-of-interest rule, in one sentence",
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
       "text": "The ___ says the company exists. The ___ says what it may do, and where."
      },
      {
       "type": "fill",
       "id": "E2",
       "text": "The normal working limit is ___ hours a day and ___ hours a week."
      },
      {
       "type": "fill",
       "id": "E3",
       "text": "Owners of an LLC normally risk only the ___ they put in."
      },
      {
       "type": "fill",
       "id": "E4",
       "text": "A compliance calendar has the rule, the date, the ___ and the proof."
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
       "text": "Check two of your questions on an official website this week. Write the date. Session 6 is Accounting and Finance: bring prices for your equipment, rent and materials.",
       "k": "Before the next session"
      }
     ]
    }
   ]
  }
 ]
};
