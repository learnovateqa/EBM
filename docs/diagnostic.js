/* The diagnostic and the entry exam: what the student page and the Teacher portal both need. No answers here.
   In the entry exam, areas 0 and 1 are English and numbers. Areas 2 to 13 are Sessions 1 to 12. */
const DIAG_AREAS = [
  { s: [], tip: "Give the handout one day before class. Read each question aloud. Sit this student beside a strong reader." },
  { s: [6, 7], tip: "Do the maths on the board in small steps. Let them use a calculator. Start before Session 6." },
  { s: [1], tip: "Use small businesses they know. Spend time on finding the cause of a problem and on SMART goals." },
  { s: [2], tip: "Draw one business on the board and follow one decision through every department." },
  { s: [3], tip: "Practise good and bad questions first. Let them talk to one real customer." },
  { s: [4], tip: "Fill in the customer box and the value box of the Canvas together. Then let them work alone." },
  { s: [5], tip: "Go slowly. Use the checklist, one paper at a time." },
  { s: [6], tip: "Check that they know cost, price and profit before the break-even lesson." },
  { s: [7], tip: "Compare debt and equity with one simple story. Repeat the runway sum." },
  { s: [8], tip: "Start with the customer and the promise. Leave the digital tools for later." },
  { s: [9], tip: "Give more time to the role-play. Let them practise with a partner first." },
  { s: [10], tip: "Ask about good and bad bosses. Practise one feedback talk in pairs." },
  { s: [11], tip: "Do the paper-plane game. Find the slowest step together." },
  { s: [12], tip: "Fill in one line of the risk register together before they work alone." }];
const DIAG_ABOUT = [
  ["idea", "Do you have a business idea?", ["Not yet", "Yes, I have an idea", "I already have a business"]],
  ["job", "Did you work in a business before?", ["No", "Yes, as a worker", "Yes, as a supervisor or manager", "Yes, as an owner"]],
  ["study", "Did you study business before?", ["No", "A short course", "A diploma or degree"]],
  ["read", "Reading English is…", ["Easy for me", "A little hard", "Very hard"]],
  ["speak", "Speaking English in class is…", ["Easy for me", "A little hard", "Very hard"]],
  ["num", "Working with numbers is…", ["Easy for me", "A little hard", "Very hard"]],
  ["tech", "Using a computer is…", ["Easy for me", "A little hard", "Very hard"]],
  ["why", "What do you want most from this course?", ["Start my own business", "Grow my business", "Get a better job", "Learn something new"]]];
const DIAG_RATE = ["New to me", "I know a little", "I can explain it"];   /* saved as r1 to r12, one for each session */
const DIAG_EX = ["starting a business, new ideas", "planning, leading, departments", "customers, SWOT, interviews", "Business Model Canvas, goals", "licences, contracts, records", "costs, price, profit", "loans, investors, budgets", "brand, adverts, social media", "talking to customers, closing a sale", "hiring, teams, feedback", "daily work, stock, AI tools", "growing, danger, business plan"];
const DIAG_WRITE = [
  ["w1", "Think of a business you know well. What does it do, who buys from it, and how does it earn money?"],
  ["w2", "You want to open a small business. What do you do in the first three months?"],
  ["w3", "A shop is full of customers, but at the end of the month there is no money. What are the possible reasons?"],
  ["w4", "A good worker comes late every day. You are the manager. What do you do?"]];
const diagLevel = (r, t) => r / t >= .75 ? 2 : r / t >= .4 ? 1 : 0;
const DIAG_WORDS = ["New for you", "You know some", "Strong start"];
const DIAG_HELP = ["We will help you", "Good base", "Strong start"];   /* English and numbers */
const sessWords = a => a.length ? (a.length > 1 ? "Sessions " + a.slice(0, -1).join(", ") + " and " + a[a.length - 1] : "Session " + a[0]) : "";
