/* Questions only. The answers come from Ms. Maria's Apps Script after the student presses Send. */
window.EWB = window.EWB || {};
window.EWB[1] = {
 "title": "Entrepreneurship and Innovation",
 "intro": "Practise today’s ideas, choose your business, and make your personal development plan.",
 "lab": {
  "text": "Copies what your business does, who it serves and your first goal into the Lab",
  "map": {
   "provides": "B1",
   "customer": "B2"
  }
 },
 "parts": [
  {
   "id": "p1",
   "n": 1,
   "t": "Warm-up",
   "d": "No right or wrong answers. Just start.",
   "groups": [
    {
     "h": "Your starting point",
     "items": [
      {
       "type": "write",
       "id": "A1",
       "q": "One small business I use every week"
      },
      {
       "type": "write",
       "id": "A2",
       "q": "The problem it solves for me"
      },
      {
       "type": "write",
       "id": "A3",
       "q": "Why I joined this course",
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
     "h": "Check A · Which type of entrepreneur?",
     "items": [
      {
       "type": "choose",
       "id": "K1",
       "options": [
        "Small business",
        "Scalable startup",
        "Social",
        "Corporate"
       ],
       "items": [
        "A man opens one good tailor shop in his area.",
        "A team builds an app and wants to open in ten countries.",
        "A centre trains people who need work, and pays its bills from its courses.",
        "A hotel worker creates a new booking service inside the hotel."
       ]
      }
     ]
    },
    {
     "h": "Check B · Creativity or innovation?",
     "items": [
      {
       "type": "choose",
       "id": "K2",
       "options": [
        "Creativity",
        "Innovation"
       ],
       "items": [
        "You draw ten ideas for a new lunch box.",
        "A shop sells a new lunch box, and customers buy it every day.",
        "You imagine a car that washes itself.",
        "A clinic lets patients book by phone message, and they use it."
       ]
      }
     ]
    },
    {
     "h": "Check C · Push or pull?",
     "items": [
      {
       "type": "choose",
       "id": "K3",
       "options": [
        "Push",
        "Pull"
       ],
       "items": [
        "My company closed.",
        "I want to be my own boss.",
        "I love baking and people ask for my cakes.",
        "My pay is too low for my family."
       ]
      }
     ]
    },
    {
     "h": "Check D · Which SMART part is missing?",
     "items": [
      {
       "type": "choose",
       "id": "K4",
       "options": [
        "Measurable",
        "Time-bound",
        "Relevant"
       ],
       "items": [
        "“Save QAR 3,000.”",
        "“Get better at English by 30 June.”",
        "A laundry owner writes: “Learn to play the guitar by 30 June, one hour a day.”"
       ]
      }
     ]
    },
    {
     "h": "Check E · VENTURE",
     "items": [
      {
       "type": "choose",
       "id": "K5",
       "options": [
        "Vision and Value Creation",
        "Explore and Evaluate",
        "Navigate Resources",
        "Utilise Technology and Marketing",
        "Run and Refine Operations",
        "Expand and Evolve"
       ],
       "items": [
        "You ask 30 people if they need your service.",
        "You find out which licence you need.",
        "You write what your venture is for and who it serves.",
        "You write the daily steps for your staff.",
        "You plan a second branch.",
        "You plan your social media."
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
   "d": "Read the case. Then use today’s tools.",
   "groups": [
    {
     "h": "Omar’s bicycle repair van",
     "items": [
      {
       "type": "note",
       "text": "Omar repairs bicycles in a small van in Doha. Many delivery riders are his customers. In the last month, eight customers waited more than two days. Riders lose money when they wait. Omar works alone. He keeps no list of parts. He often stops a repair because he does not have the right part, and then drives across the city to buy one.",
       "k": "The case · made-up"
      },
      {
       "type": "write",
       "id": "C1",
       "q": "Say the problem clearly, in one sentence",
       "lines": 2
      },
      {
       "type": "table",
       "id": "C2",
       "q": "Ask “why?” until you reach the cause",
       "cols": [
        "Because…"
       ],
       "rowLabels": [
        "Why do customers wait?",
        "Why does that happen?",
        "Why does that happen?"
       ]
      },
      {
       "type": "write",
       "id": "C3",
       "q": "Three possible solutions",
       "count": 3
      },
      {
       "type": "write",
       "id": "C4",
       "q": "Which one should he do first, and why?",
       "lines": 3
      },
      {
       "type": "write",
       "id": "C5",
       "q": "One small innovation for Omar. Use one SCAMPER question.",
       "lines": 2
      }
     ]
    }
   ]
  },
  {
   "id": "p4",
   "n": 4,
   "t": "Choose your business",
   "d": "You will build this same business until Session 12.",
   "groups": [
    {
     "h": "4.1 · Three ideas",
     "items": [
      {
       "type": "table",
       "id": "O1",
       "q": "",
       "cols": [
        "The business idea",
        "The problem it solves"
       ],
       "rows": 3
      }
     ]
    },
    {
     "h": "4.2 · Test your best idea",
     "items": [
      {
       "type": "choose",
       "id": "O2",
       "options": [
        "Yes",
        "Not yet"
       ],
       "items": [
        "It is real, not imagined.",
        "It is mine. I want to run it.",
        "It solves a problem for real people.",
        "I am ready to change it when the evidence tells me to."
       ]
      },
      {
       "type": "write",
       "id": "O3",
       "q": "The idea I choose, and why",
       "lines": 2
      }
     ]
    }
   ]
  },
  {
   "id": "p5",
   "n": 5,
   "t": "Project Build 1 — my business and me",
   "d": "This is the first part of your portfolio.",
   "build": true,
   "groups": [
    {
     "h": "My business in two sentences",
     "items": [
      {
       "type": "write",
       "id": "B1",
       "q": "What my venture does"
      },
      {
       "type": "write",
       "id": "B2",
       "q": "Who it is for"
      },
      {
       "type": "write",
       "id": "B3",
       "q": "Sentence 1 — what it does and for whom",
       "lines": 2
      },
      {
       "type": "write",
       "id": "B4",
       "q": "Sentence 2 — why I believe the market needs it",
       "lines": 2
      }
     ]
    },
    {
     "h": "My entrepreneurial skills assessment",
     "items": [
      {
       "type": "note",
       "text": "Be honest. Nobody marks this. 1 = I need a lot of practice. 2 = I need some practice. 3 = I am good at this. 4 = I can teach it."
      },
      {
       "type": "choose",
       "id": "B5",
       "options": [
        "1",
        "2",
        "3",
        "4"
       ],
       "items": [
        "Seeing problems and opportunities",
        "Having new ideas",
        "Solving problems",
        "Making decisions",
        "Talking to customers",
        "Planning my time",
        "Looking after money",
        "Using technology",
        "Leading other people",
        "Continuing after a bad day"
       ]
      }
     ]
    },
    {
     "h": "My personal development plan",
     "items": [
      {
       "type": "write",
       "id": "B6",
       "q": "My two strengths"
      },
      {
       "type": "table",
       "id": "B7",
       "q": "Three skills I will build",
       "cols": [
        "The skill",
        "My SMART goal",
        "How I will do it",
        "By when"
       ],
       "rows": 3
      }
     ]
    },
    {
     "h": "My first Skills Gap Self-Audit",
     "items": [
      {
       "type": "write",
       "id": "B8",
       "q": "One decision I must make soon, for example my first price"
      },
      {
       "type": "note",
       "text": "Score each part. 2 = I know what it needs and I have evidence. 1 = I know what it needs, but I have no evidence yet. 0 = I did not realise this was part of the decision."
      },
      {
       "type": "choose",
       "id": "B9",
       "options": [
        "2",
        "1",
        "0"
       ],
       "items": [
        "Customers",
        "Competitors",
        "Costs and cash",
        "Rules and licences",
        "Brand and marketing",
        "People and daily work"
       ]
      },
      {
       "type": "write",
       "id": "B10",
       "q": "My zeros. What will I do about them first?",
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
       "text": "Entrepreneurship is seeing a ___, building a business to solve it, and taking the ___."
      },
      {
       "type": "fill",
       "id": "E2",
       "text": "SMART means Specific, Measurable, ___, Relevant and ___."
      },
      {
       "type": "fill",
       "id": "E3",
       "text": "Learn, ___, Build, ___."
      },
      {
       "type": "fill",
       "id": "E4",
       "text": "Competence is the ability to answer a ___ question under ___ conditions."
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
       "text": "Finish Project Build 1 if it is not complete. Session 2 is Principles of Business Management: your vision, mission, objectives and structure on one page.",
       "k": "Before the next session"
      }
     ]
    }
   ]
  }
 ]
};
