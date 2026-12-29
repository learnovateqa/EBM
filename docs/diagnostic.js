/* The starting check: what the student page and the Teacher portal both need. No answers here. */
const DIAG_AREAS = [
  { s: [], tip: "Give the handout one day before class. Read each question aloud. Sit this student beside a strong reader." },
  { s: [6, 7], tip: "Do the maths on the board in small steps. Let them use a calculator. Start before Session 6." },
  { s: [1, 3], tip: "Give more time to the customer questions. Let them talk to one real customer." },
  { s: [2, 4], tip: "Give more examples of clear goals. Fill in the first box of the Canvas together." },
  { s: [5], tip: "Go slowly in Session 5. Use the checklist, one paper at a time." },
  { s: [6, 7], tip: "Check that they know cost, price and profit before the break-even lesson." },
  { s: [8, 9], tip: "Give more time to the role-play. Let them practise with a partner first." },
  { s: [10, 11, 12], tip: "Use examples from their own job. Most students know more here than they think." }];
const DIAG_ABOUT = [
  ["idea", "Do you have a business idea?", ["Not yet", "Yes, I have an idea", "I already have a business"]],
  ["read", "Reading English is…", ["Easy for me", "A little hard", "Very hard"]],
  ["speak", "Speaking English in class is…", ["Easy for me", "A little hard", "Very hard"]],
  ["num", "Working with numbers is…", ["Easy for me", "A little hard", "Very hard"]],
  ["tech", "Using a computer is…", ["Easy for me", "A little hard", "Very hard"]],
  ["why", "What do you want most from this course?", ["Start my own business", "Grow my business", "Get a better job", "Learn something new"]]];
const diagLevel = (r, t) => r / t >= .75 ? 2 : r / t >= .4 ? 1 : 0;
const DIAG_WORDS = ["New for you", "You know some", "Strong start"];
const DIAG_HELP = ["We will help you", "Good base", "Strong start"];   /* English and numbers */
const sessWords = a => a.length ? (a.length > 1 ? "Sessions " + a.slice(0, -1).join(", ") + " and " + a[a.length - 1] : "Session " + a[0]) : "";
