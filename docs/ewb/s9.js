/* Questions only. The answers come from Ms. Maria's Apps Script after the student presses Send. */
window.EWB = window.EWB || {};
window.EWB[9] = {
 "title": "Sales and Customer Relationships",
 "intro": "Count your funnel, practise a sales talk, and plan the second sale.",
 "parts": [
  {
   "id": "p1",
   "n": 1,
   "t": "Warm-up",
   "d": "Look back at Session 8.",
   "groups": [
    {
     "h": "From last time",
     "items": [
      {
       "type": "write",
       "id": "A1",
       "q": "What people said when they saw my promotional item",
       "lines": 2
      },
      {
       "type": "write",
       "id": "A2",
       "q": "A time when a seller helped me well. What did they do?",
       "lines": 2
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
     "h": "Check A · Which step of the funnel?",
     "items": [
      {
       "type": "choose",
       "id": "K1",
       "options": [
        "Aware",
        "Interested",
        "Decide",
        "Buy"
       ],
       "items": [
        "She sees your poster.",
        "She asks, “How much is it?”",
        "She compares you with two others.",
        "She pays for the first order."
       ]
      }
     ]
    },
    {
     "h": "Check B · Open or closed question?",
     "items": [
      {
       "type": "choose",
       "id": "K2",
       "options": [
        "Open",
        "Closed"
       ],
       "items": [
        "How do you do this today?",
        "Is Tuesday good for you?",
        "What is the most difficult part?",
        "Would you like to pay by card?"
       ]
      }
     ]
    },
    {
     "h": "Check C · Upselling or cross-selling?",
     "items": [
      {
       "type": "choose",
       "id": "K3",
       "options": [
        "Upselling",
        "Cross-selling"
       ],
       "items": [
        "A bigger size of the same coffee",
        "A cake with the coffee",
        "A yearly plan, not a monthly one",
        "A phone case with the phone"
       ]
      }
     ]
    },
    {
     "h": "Check D · Which step for the objection?",
     "items": [
      {
       "type": "choose",
       "id": "K4",
       "options": [
        "Listen",
        "Accept",
        "Ask",
        "Answer"
       ],
       "items": [
        "“Compared with what?”",
        "You stop talking and look at the customer.",
        "“I understand. It is an important decision.”",
        "“We collect it, so you save one hour.”"
       ]
      }
     ]
    },
    {
     "h": "Check E · Good for retention, or not?",
     "items": [
      {
       "type": "choose",
       "id": "K5",
       "options": [
        "Good",
        "Not good"
       ],
       "items": [
        "A message on day 10 with a useful offer",
        "No contact after the sale",
        "You repair a mistake the same day",
        "Ten adverts a day by WhatsApp"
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
   "d": "More adverts, or something else?",
   "groups": [
    {
     "h": "Bilal’s car wash at home",
     "items": [
      {
       "type": "note",
       "text": "Bilal washes cars at people’s homes. Last month 2,000 people saw his advert, 100 asked, 10 bought, and 1 came back. The advert cost QAR 400. A wash costs the customer QAR 50 and brings QAR 30 of contribution. He answers messages the next day. He does not write customers’ names. He wants to spend QAR 1,200 on adverts next month.",
       "k": "The case · made-up"
      },
      {
       "type": "fill",
       "id": "C1",
       "text": "Conversion from “asked” to “bought”: 10 ÷ 100 = ___%. From “bought” to “came back”: 1 ÷ 10 = ___%."
      },
      {
       "type": "fill",
       "id": "C2",
       "text": "Cost per acquisition: 400 ÷ 10 = QAR ___. One wash brings QAR ___."
      },
      {
       "type": "write",
       "id": "C3",
       "q": "Will more adverts help him? Why?",
       "lines": 3
      },
      {
       "type": "write",
       "id": "C4",
       "q": "What two things should he fix first?",
       "lines": 2
      },
      {
       "type": "table",
       "id": "C5",
       "q": "Write one line of his CRM",
       "cols": [
        "Write here"
       ],
       "rowLabels": [
        "Customer",
        "Last wash",
        "Next contact",
        "Offer",
        "Who"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "p4",
   "n": 4,
   "t": "Role-play a sale",
   "d": "Work in threes: seller, customer, watcher. Then change.",
   "groups": [
    {
     "h": "9.1 · Prepare",
     "items": [
      {
       "type": "write",
       "id": "O1",
       "q": "My first open question"
      },
      {
       "type": "write",
       "id": "O2",
       "q": "What I will offer, in one sentence",
       "lines": 2
      },
      {
       "type": "table",
       "id": "O3",
       "q": "Three objections and my answers",
       "cols": [
        "They say",
        "I ask or answer"
       ],
       "rows": 3
      },
      {
       "type": "write",
       "id": "O4",
       "q": "My closing question"
      }
     ]
    },
    {
     "h": "9.2 · The watcher’s notes",
     "items": [
      {
       "type": "choose",
       "id": "O5",
       "options": [
        "Yes",
        "Not yet"
       ],
       "items": [
        "Asked before offering",
        "Listened more than talked",
        "Answered the objection with a fact",
        "Asked for a clear next step",
        "Was honest and polite"
       ]
      },
      {
       "type": "write",
       "id": "O6",
       "q": "One thing I will do better next time",
       "lines": 2
      }
     ]
    }
   ]
  },
  {
   "id": "p5",
   "n": 5,
   "t": "Project Build 9 — my sales and customer acquisition plan",
   "d": "Work backwards from the sales in your forecast.",
   "build": true,
   "groups": [
    {
     "h": "My funnel",
     "items": [
      {
       "type": "table",
       "id": "B1",
       "q": "For one month",
       "cols": [
        "Number of people",
        "How I know or guess"
       ],
       "rowLabels": [
        "Aware",
        "Interested (ask)",
        "Buy",
        "Come back"
       ]
      },
      {
       "type": "write",
       "id": "B2",
       "q": "My conversion rate from “ask” to “buy”. Is it tested or an assumption?",
       "lines": 2
      }
     ]
    },
    {
     "h": "Targets and leads",
     "items": [
      {
       "type": "write",
       "id": "B3",
       "q": "My sales target for the first three months",
       "count": 3
      },
      {
       "type": "table",
       "id": "B4",
       "q": "",
       "cols": [
        "Where I find leads",
        "How many a week",
        "Who does it"
       ],
       "rows": 3
      },
      {
       "type": "write",
       "id": "B5",
       "q": "My cost per acquisition, and what one customer brings",
       "lines": 2
      }
     ]
    },
    {
     "h": "CRM and retention",
     "items": [
      {
       "type": "write",
       "id": "B6",
       "q": "My CRM tool, and what I will write in it",
       "lines": 2
      },
      {
       "type": "table",
       "id": "B7",
       "q": "My retention plan",
       "cols": [
        "When",
        "Message or offer",
        "Who"
       ],
       "rows": 3
      },
      {
       "type": "write",
       "id": "B8",
       "q": "How I will handle a complaint",
       "lines": 2
      }
     ]
    },
    {
     "h": "Numbers I read each week",
     "items": [
      {
       "type": "table",
       "id": "B9",
       "q": "",
       "cols": [
        "Number",
        "Target",
        "Who and which day"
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
       "text": "Conversion rate = people who did it ÷ people who ___ × 100."
      },
      {
       "type": "fill",
       "id": "E2",
       "text": "For an objection: listen, accept, ___, answer."
      },
      {
       "type": "fill",
       "id": "E3",
       "text": "___ is the cheapest revenue a young business can get."
      },
      {
       "type": "fill",
       "id": "E4",
       "text": "Every CRM line needs a next ___."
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
       "text": "Talk to three possible customers. Write each one in your CRM sheet. Session 10 is People and Leadership.",
       "k": "Before the next session"
      }
     ]
    }
   ]
  }
 ]
};
