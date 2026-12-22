/* Questions only. The answers come from Ms. Maria's Apps Script after the student presses Send. */
window.EWB = window.EWB || {};
window.EWB[8] = {
 "title": "Marketing, Branding and Digital",
 "intro": "Build your brand on one page, then plan one small campaign.",
 "lab": {
  "text": "Copies your product, price, place and promotion into the Lab",
  "map": {
   "pProduct": "B1.0.0",
   "pPrice": "B1.1.0",
   "pPlace": "B1.2.0",
   "pPromo": "B1.3.0"
  }
 },
 "parts": [
  {
   "id": "p1",
   "n": 1,
   "t": "Warm-up",
   "d": "Think as a customer.",
   "groups": [
    {
     "h": "My own choices",
     "items": [
      {
       "type": "write",
       "id": "A1",
       "q": "A brand I trust, and why",
       "lines": 2
      },
      {
       "type": "write",
       "id": "A2",
       "q": "The last thing I bought because of a post or an advert"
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
     "h": "Check A · Which P?",
     "items": [
      {
       "type": "choose",
       "id": "K1",
       "options": [
        "Product",
        "Price",
        "Place",
        "Promotion",
        "People",
        "Process",
        "Physical evidence"
       ],
       "items": [
        "Free returns in seven steps",
        "QAR 90 for four orders",
        "Kind, trained staff",
        "We deliver to your office",
        "A clean shop and a printed receipt",
        "A post with a customer’s story",
        "A cake with no sugar"
       ]
      }
     ]
    },
    {
     "h": "Check B · Weak or strong USP?",
     "items": [
      {
       "type": "note",
       "text": "Think: true, important, hard to copy."
      },
      {
       "type": "choose",
       "id": "K2",
       "options": [
        "Weak",
        "Strong"
       ],
       "items": [
        "“Quality you can trust”",
        "“Phone fixed in one hour, or you do not pay”",
        "“Number one in Qatar”",
        "“The only cooking class inside your child’s school”"
       ]
      }
     ]
    },
    {
     "h": "Check C · Which channel?",
     "items": [
      {
       "type": "choose",
       "id": "K3",
       "options": [
        "Google Ads",
        "SEO",
        "WhatsApp Business",
        "Google Business Profile"
       ],
       "items": [
        "You pay to appear when people search.",
        "You write helpful pages that appear in normal results.",
        "A map shows your hours and reviews.",
        "You use labels and quick replies in chats."
       ]
      }
     ]
    },
    {
     "h": "Check D · Traditional or digital?",
     "items": [
      {
       "type": "choose",
       "id": "K4",
       "options": [
        "Traditional",
        "Digital"
       ],
       "items": [
        "A poster by the lift",
        "An Instagram video",
        "A stand at a school fair",
        "An online advert"
       ]
      }
     ]
    },
    {
     "h": "Check E · Can AI do it, or must a person decide?",
     "items": [
      {
       "type": "choose",
       "id": "K5",
       "options": [
        "AI can help",
        "A person decides"
       ],
       "items": [
        "Write five versions of a post",
        "Choose who the customer is",
        "Put 100 comments into groups",
        "Decide what the brand promises"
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
   "d": "Two campaigns. Which one worked?",
   "groups": [
    {
     "h": "Rana’s home bakery",
     "items": [
      {
       "type": "note",
       "text": "Rana sells birthday cakes. Each cake brings QAR 60 of contribution. She tried two campaigns. Campaign 1: Instagram advert, QAR 500. 8,000 people saw it, 90 asked, 5 bought. Campaign 2: leaflets at two nurseries, QAR 150. 200 parents took one, 24 asked, 10 bought. Rana says, “Instagram is better. 8,000 people saw us!”",
       "k": "The case · made-up"
      },
      {
       "type": "fill",
       "id": "C1",
       "text": "Campaign 1 cost 500 ÷ 5 = QAR ___ for each customer. Campaign 2 cost 150 ÷ 10 = QAR ___."
      },
      {
       "type": "fill",
       "id": "C2",
       "text": "Each cake brings QAR 60. On the first cake, campaign 1 loses QAR ___ for each customer. Campaign 2 earns QAR ___."
      },
      {
       "type": "write",
       "id": "C3",
       "q": "Is Rana right? Use the numbers.",
       "lines": 3
      },
      {
       "type": "write",
       "id": "C4",
       "q": "90 people asked on Instagram and only 5 bought. What would you check?",
       "lines": 2
      },
      {
       "type": "write",
       "id": "C5",
       "q": "Write one better goal for her next campaign.",
       "lines": 2
      }
     ]
    }
   ]
  },
  {
   "id": "p4",
   "n": 4,
   "t": "Make one promotional item",
   "d": "A poster, a post or a leaflet. One idea only.",
   "groups": [
    {
     "h": "8.1 · Plan it",
     "items": [
      {
       "type": "table",
       "id": "O1",
       "q": "",
       "cols": [
        "My item"
       ],
       "rowLabels": [
        "Who is it for?",
        "The problem in their words",
        "My promise (USP)",
        "What should they do next?",
        "Where will they see it?"
       ]
      }
     ]
    },
    {
     "h": "8.2 · Make it, then check it",
     "items": [
      {
       "type": "note",
       "text": "Make it in Canva or on paper. You can ask an AI tool for five versions of the text. Choose one and correct it."
      },
      {
       "type": "choose",
       "id": "O2",
       "options": [
        "Yes",
        "Not yet"
       ],
       "items": [
        "I understand it in five seconds",
        "Every fact and price is true",
        "It uses my colours and tone",
        "It says what to do next",
        "I have permission for the photo"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "p5",
   "n": 5,
   "t": "Project Build 8 — my brand and digital marketing strategy",
   "d": "It must fit your segment from Session 3 and your price from Session 6.",
   "build": true,
   "groups": [
    {
     "h": "My 7Ps",
     "items": [
      {
       "type": "table",
       "id": "B1",
       "q": "",
       "cols": [
        "For my business"
       ],
       "rowLabels": [
        "Product",
        "Price",
        "Place",
        "Promotion",
        "People",
        "Process",
        "Physical evidence"
       ]
      }
     ]
    },
    {
     "h": "My brand identity",
     "items": [
      {
       "type": "table",
       "id": "B2",
       "q": "",
       "cols": [
        "My brand"
       ],
       "rowLabels": [
        "Name",
        "USP",
        "Colours and logo idea",
        "Tone of voice (three words)"
       ]
      },
      {
       "type": "write",
       "id": "B3",
       "q": "For [customers], we are the [type of business] that [difference]",
       "lines": 2
      }
     ]
    },
    {
     "h": "My digital marketing strategy",
     "items": [
      {
       "type": "table",
       "id": "B4",
       "q": "",
       "cols": [
        "Channel",
        "Why my customers are there",
        "Budget (QAR)",
        "Start and end",
        "What I will measure"
       ],
       "rows": 3
      },
      {
       "type": "table",
       "id": "B5",
       "q": "My content for one week",
       "cols": [
        "Day",
        "Post or message",
        "What to do next"
       ],
       "rows": 4
      },
      {
       "type": "write",
       "id": "B6",
       "q": "How I will use AI tools, and who checks the result",
       "lines": 2
      },
      {
       "type": "write",
       "id": "B7",
       "q": "How I will ask for consent before I send messages",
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
       "text": "The 4Ps are product, price, ___ and ___."
      },
      {
       "type": "fill",
       "id": "E2",
       "text": "A good USP is true, important and hard to ___."
      },
      {
       "type": "fill",
       "id": "E3",
       "text": "Cost for each customer = campaign cost ÷ new ___."
      },
      {
       "type": "fill",
       "id": "E4",
       "text": "AI drafts. ___ decide."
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
       "text": "Show your promotional item to three possible customers. Ask, “What do you think I sell?” Session 9 is Sales and Customer Relationships.",
       "k": "Before the next session"
      }
     ]
    }
   ]
  }
 ]
};
