/* Questions only. The answers come from Ms. Maria's Apps Script after the student presses Send. */
window.EWB = window.EWB || {};
window.EWB[10] = {
 "title": "People and Leadership",
 "intro": "Plan the people your business needs, and practise leading them.",
 "lab": {
  "text": "Copies who does each job into the Lab",
  "map": {
   "fnMarketing": "B2.0.0",
   "fnOps": "B2.1.0",
   "fnFin": "B2.2.0",
   "fnHr": "B2.3.0"
  }
 },
 "parts": [
  {
   "id": "p1",
   "n": 1,
   "t": "Warm-up",
   "d": "Think about work.",
   "groups": [
    {
     "h": "People I have worked with",
     "items": [
      {
       "type": "write",
       "id": "A1",
       "q": "The best boss or teacher I had. What did they do?",
       "lines": 2
      },
      {
       "type": "write",
       "id": "A2",
       "q": "One thing that makes me want to do good work"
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
     "h": "Check A · Which step of hiring?",
     "items": [
      {
       "type": "choose",
       "id": "K1",
       "options": [
        "Recruitment",
        "Selection",
        "Onboarding",
        "Training"
       ],
       "items": [
        "You ask each person the same questions.",
        "You put the job online.",
        "You show the new person the team and the safety rules.",
        "You teach someone a new machine."
       ]
      }
     ]
    },
    {
     "h": "Check B · Which leadership style?",
     "items": [
      {
       "type": "choose",
       "id": "K2",
       "options": [
        "Autocratic",
        "Democratic",
        "Laissez-faire"
       ],
       "items": [
        "“Everybody out of the building, now!”",
        "“What should we add to the menu? Let us vote.”",
        "“You are the expert. Plan it your way.”"
       ]
      }
     ]
    },
    {
     "h": "Check C · Clear or unclear delegation?",
     "items": [
      {
       "type": "choose",
       "id": "K3",
       "options": [
        "Clear",
        "Not clear"
       ],
       "items": [
        "“Do something about the website.”",
        "“Please post three photos by Thursday. Show me on Wednesday.”",
        "“Get two quotes under QAR 500 by Monday.”",
        "“Help with the customers when you can.”"
       ]
      }
     ]
    },
    {
     "h": "Check D · Which box?",
     "items": [
      {
       "type": "choose",
       "id": "K4",
       "options": [
        "Do it now",
        "Plan it",
        "Give it to someone",
        "Stop it"
       ],
       "items": [
        "An angry customer is in the shop.",
        "Next year’s staffing plan",
        "Print a form that is needed today",
        "Read old messages for an hour"
       ]
      }
     ]
    },
    {
     "h": "Check E · Helpful feedback, or not?",
     "items": [
      {
       "type": "choose",
       "id": "K5",
       "options": [
        "Helpful",
        "Not helpful"
       ],
       "items": [
        "“You never listen.”",
        "“Two bags had no name today. What happened?”",
        "“Thank you. The new shelf saves us ten minutes.”",
        "“Everybody is unhappy with you.”"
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
   "d": "Busy does not mean ready.",
   "groups": [
    {
     "h": "Noura’s flower shop",
     "items": [
      {
       "type": "note",
       "text": "Noura’s shop is open 12 hours a day, 7 days a week. She has one full-time assistant who works 48 hours. Noura works all the other hours. After one busy week she promises jobs to two friends at QAR 3,000 a month each. Her forecast shows a profit of QAR 3,500 a month before the new wages. She has no job descriptions. One friend starts on Sunday, and nobody has time to show her the work. After three days the friend leaves.",
       "k": "The case · made-up"
      },
      {
       "type": "fill",
       "id": "C1",
       "text": "The shop is open 12 × 7 = ___ hours a week. The assistant covers 48. Noura covers ___."
      },
      {
       "type": "fill",
       "id": "C2",
       "text": "Two new wages cost QAR ___ a month. The profit before them is QAR 3,500. The result is a loss of QAR ___."
      },
      {
       "type": "write",
       "id": "C3",
       "q": "What does the course book call this plan? Why?",
       "lines": 2
      },
      {
       "type": "write",
       "id": "C4",
       "q": "Why did the friend probably leave?",
       "lines": 2
      },
      {
       "type": "write",
       "id": "C5",
       "q": "Write a better plan for Noura.",
       "lines": 3
      }
     ]
    }
   ]
  },
  {
   "id": "p4",
   "n": 4,
   "t": "Lead a difficult moment",
   "d": "Work with a partner. One is the owner, one is the worker.",
   "groups": [
    {
     "h": "10.1 · Feedback",
     "items": [
      {
       "type": "note",
       "text": "Made-up: a good worker has been late three times this week."
      },
      {
       "type": "table",
       "id": "O1",
       "q": "",
       "cols": [
        "What I will say"
       ],
       "rowLabels": [
        "What I saw",
        "The effect",
        "My question",
        "The next step"
       ]
      }
     ]
    },
    {
     "h": "10.2 · Delegation",
     "items": [
      {
       "type": "table",
       "id": "O2",
       "q": "A task I will give to someone",
       "cols": [
        "Write here"
       ],
       "rowLabels": [
        "The result",
        "By when",
        "The limits",
        "Help they can get",
        "When I will check"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "p5",
   "n": 5,
   "t": "Project Build 10 — my staffing plan",
   "d": "If you work alone at the start, write your own name. Then plan the first person you will add.",
   "build": true,
   "groups": [
    {
     "h": "Roles, numbers, timing",
     "items": [
      {
       "type": "table",
       "id": "B1",
       "q": "",
       "cols": [
        "Role",
        "How many",
        "Full-time, part-time or contract",
        "When (sales level)",
        "Wage each month (QAR)"
       ],
       "rows": 4
      },
      {
       "type": "table",
       "id": "B2",
       "q": "Who does it on day one?",
       "cols": [
        "Name"
       ],
       "rowLabels": [
        "Marketing",
        "Operations",
        "Finance",
        "People"
       ]
      },
      {
       "type": "write",
       "id": "B3",
       "q": "Do these people cover all my opening hours? Show the maths.",
       "lines": 2
      },
      {
       "type": "write",
       "id": "B4",
       "q": "Are the wages the same as in my Session 6 budget?"
      }
     ]
    },
    {
     "h": "One full job description",
     "items": [
      {
       "type": "table",
       "id": "B5",
       "q": "",
       "cols": [
        "Write here"
       ],
       "rowLabels": [
        "Job title",
        "Main purpose",
        "Tasks",
        "Reports to",
        "Skills",
        "Hours and pay"
       ]
      }
     ]
    },
    {
     "h": "Performance and first week",
     "items": [
      {
       "type": "table",
       "id": "B6",
       "q": "Performance indicators for this role",
       "cols": [
        "What I measure",
        "Target"
       ],
       "rows": 3
      },
      {
       "type": "write",
       "id": "B7",
       "q": "The first day and the first week",
       "lines": 3
      }
     ]
    },
    {
     "h": "How I will lead",
     "items": [
      {
       "type": "write",
       "id": "B8",
       "q": "My workplace rule: what every worker can expect from me",
       "lines": 2
      },
      {
       "type": "write",
       "id": "B9",
       "q": "The first task I will delegate, and when"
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
       "text": "A headcount plan that does not agree with the financial plan is a ___ list."
      },
      {
       "type": "fill",
       "id": "E2",
       "text": "The three styles are autocratic, ___ and laissez-faire."
      },
      {
       "type": "fill",
       "id": "E3",
       "text": "Praise in ___. Correct in ___."
      },
      {
       "type": "fill",
       "id": "E4",
       "text": "When you delegate, you give the task and the ___ to do it."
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
       "text": "Ask one business owner, “What was your best and worst hiring decision?” Session 11 is Operations, Technology and AI.",
       "k": "Before the next session"
      }
     ]
    }
   ]
  }
 ]
};
