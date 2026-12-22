/* Questions only. The answers come from Ms. Maria's Apps Script after the student presses Send. */
window.EWB = window.EWB || {};
window.EWB[11] = {
 "title": "Operations, Technology and AI",
 "intro": "Plan the daily work, write one SOP and test it on a real person.",
 "parts": [
  {
   "id": "p1",
   "n": 1,
   "t": "Warm-up",
   "d": "Look back at Session 10.",
   "groups": [
    {
     "h": "From last time",
     "items": [
      {
       "type": "write",
       "id": "A1",
       "q": "What the business owner told me about hiring",
       "lines": 2
      },
      {
       "type": "write",
       "id": "A2",
       "q": "One task I do the same way every day"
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
     "h": "Check A · Input, process or output?",
     "items": [
      {
       "type": "choose",
       "id": "K1",
       "options": [
        "Input",
        "Process",
        "Output"
       ],
       "items": [
        "Flour and eggs",
        "Mix and bake",
        "A cake in a box",
        "The baker’s time"
       ]
      }
     ]
    },
    {
     "h": "Check B · Control or assurance?",
     "items": [
      {
       "type": "choose",
       "id": "K2",
       "options": [
        "Quality control",
        "Quality assurance"
       ],
       "items": [
        "Taste the soup before it leaves the kitchen",
        "Write a recipe so the soup is the same each day",
        "Count the pieces before delivery",
        "Train staff to label bags at the start"
       ]
      }
     ]
    },
    {
     "h": "Check C · Contain, trade or repair?",
     "items": [
      {
       "type": "choose",
       "id": "K3",
       "options": [
        "Contain",
        "Trade",
        "Repair"
       ],
       "items": [
        "Call the ten customers who are waiting",
        "Hire a van for today",
        "Find out why the engine stopped",
        "Stop using the broken machine",
        "Take orders on paper while the system is down"
       ]
      }
     ]
    },
    {
     "h": "Check D · Automate it, or keep a person?",
     "items": [
      {
       "type": "choose",
       "id": "K4",
       "options": [
        "Automate",
        "Keep a person"
       ],
       "items": [
        "Send a receipt",
        "Answer a serious complaint",
        "Remind customers one day before",
        "Decide to refuse a refund"
       ]
      }
     ]
    },
    {
     "h": "Check E · Which dashboard question?",
     "items": [
      {
       "type": "choose",
       "id": "K5",
       "options": [
        "Are we selling?",
        "Are we getting paid?",
        "Are we delivering?",
        "Are we spending to plan?"
       ],
       "items": [
        "Late invoices",
        "Orders each day",
        "Orders on time",
        "Costs against the budget"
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
   "d": "The busiest day of the year.",
   "groups": [
    {
     "h": "Faisal’s lunch kitchen",
     "items": [
      {
       "type": "note",
       "text": "Faisal’s kitchen delivers lunch to offices. Cooking can make 90 meals an hour. Packing can do 40. A company orders 200 meals for 1 pm. The kitchen starts at 9 am. At 10 am the only packing-box supplier calls: no boxes today. There are 100 boxes on the shelf. Faisal spends one hour arguing with the supplier on the phone. The customer hears nothing until 12:45.",
       "k": "The case · made-up"
      },
      {
       "type": "fill",
       "id": "C1",
       "text": "The slowest step is ___. Capacity is ___ meals an hour."
      },
      {
       "type": "fill",
       "id": "C2",
       "text": "200 meals ÷ 40 an hour = ___ hours. If packing starts at 9 am, it ends at ___."
      },
      {
       "type": "write",
       "id": "C3",
       "q": "Was the order possible before the box problem? What should he do when he accepts a big order?",
       "lines": 2
      },
      {
       "type": "table",
       "id": "C4",
       "q": "What should he do at 10 am?",
       "cols": [
        "Write here"
       ],
       "rowLabels": [
        "Contain",
        "Trade",
        "Repair"
       ]
      },
      {
       "type": "fill",
       "id": "C5",
       "text": "He uses 60 boxes a day, delivery takes 2 days, and he wants 40 for safety. Reorder point = ___ boxes."
      }
     ]
    }
   ]
  },
  {
   "id": "p4",
   "n": 4,
   "t": "Write and test an SOP",
   "d": "The best test is a person who has never done it.",
   "groups": [
    {
     "h": "11.1 · Write it",
     "items": [
      {
       "type": "write",
       "id": "O1",
       "q": "The task"
      },
      {
       "type": "table",
       "id": "O2",
       "q": "",
       "cols": [
        "Step",
        "Who",
        "How do I know it is right?"
       ],
       "rows": 6
      }
     ]
    },
    {
     "h": "11.2 · Test it",
     "items": [
      {
       "type": "note",
       "text": "Give it to a partner. Do not speak while they try."
      },
      {
       "type": "write",
       "id": "O3",
       "q": "Where did my partner stop or make a mistake?",
       "lines": 2
      },
      {
       "type": "write",
       "id": "O4",
       "q": "What I changed in the SOP",
       "lines": 2
      }
     ]
    }
   ]
  },
  {
   "id": "p5",
   "n": 5,
   "t": "Project Build 11 — my operations plan",
   "d": "Every promise in your marketing must have a way to happen here.",
   "build": true,
   "groups": [
    {
     "h": "From order to delivery",
     "items": [
      {
       "type": "write",
       "id": "B1",
       "q": "My steps, from the order to the happy customer",
       "count": 6
      },
      {
       "type": "write",
       "id": "B2",
       "q": "My slowest step, and how many customers I can serve a day",
       "lines": 2
      }
     ]
    },
    {
     "h": "Suppliers and stock",
     "items": [
      {
       "type": "table",
       "id": "B3",
       "q": "",
       "cols": [
        "What I need",
        "Main supplier",
        "Second supplier",
        "Reorder point"
       ],
       "rows": 3
      }
     ]
    },
    {
     "h": "Quality and problems",
     "items": [
      {
       "type": "write",
       "id": "B4",
       "q": "My quality promise, and how I check it",
       "lines": 2
      },
      {
       "type": "table",
       "id": "B5",
       "q": "If it breaks",
       "cols": [
        "Contain",
        "Trade",
        "Repair"
       ],
       "rowLabels": [
        "Supplier stops",
        "Technology stops"
       ]
      }
     ]
    },
    {
     "h": "Technology and AI",
     "items": [
      {
       "type": "table",
       "id": "B6",
       "q": "My digital tools",
       "cols": [
        "Tool",
        "Task",
        "Data it holds",
        "Who looks after it"
       ],
       "rows": 3
      },
      {
       "type": "table",
       "id": "B7",
       "q": "One AI-assisted workflow",
       "cols": [
        "Write here"
       ],
       "rowLabels": [
        "Task",
        "What I give it (no private data)",
        "What it makes",
        "Who checks",
        "How the result is used"
       ]
      }
     ]
    },
    {
     "h": "Dashboard and data",
     "items": [
      {
       "type": "table",
       "id": "B8",
       "q": "",
       "cols": [
        "Number",
        "Target",
        "Act when"
       ],
       "rowLabels": [
        "Selling",
        "Getting paid",
        "Delivering",
        "Spending to plan"
       ]
      },
      {
       "type": "write",
       "id": "B9",
       "q": "How I protect customers’ data",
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
       "text": "The ___ step decides the capacity."
      },
      {
       "type": "fill",
       "id": "E2",
       "text": "When something breaks: ___, trade, ___."
      },
      {
       "type": "fill",
       "id": "E3",
       "text": "A report is a document. A dashboard is a ___."
      },
      {
       "type": "fill",
       "id": "E4",
       "text": "AI helps, but ___ answer for every decision."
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
       "text": "Collect all eleven Project Builds in one place. Session 12 is the last one: bring them all, and practise your pitch aloud.",
       "k": "Before the next session"
      }
     ]
    }
   ]
  }
 ]
};
