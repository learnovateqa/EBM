/* The 14 practical training parts of the course brochure: [picture, name, outcome, what you do, sessions].
   A skill is done when all its sessions are marked as done. */
const SKILLS = [
  ["person", "Entrepreneurial Skills Assessment", "Find your strengths as an entrepreneur.", "Score yourself, then make a plan to grow three skills.", [1]],
  ["bulb", "Business Idea Development", "Turn an idea into a business that can work.", "Write your business in two clear sentences.", [1]],
  ["research", "Market Research", "Know your customers and find a gap in the market.", "Choose a customer group and collect real evidence.", [3]],
  ["leader", "Competitor Analysis", "Judge the competition in your market.", "Study three real competitors, side by side.", [3]],
  ["puzzle", "Business Model Canvas", "Build a business model that can last.", "Fill in the nine boxes for your own business.", [4]],
  ["notebook", "Business Plan Development", "Make a professional plan for your business.", "Start your plan in Session 4. Finish it in Session 12.", [4, 12]],
  ["coins", "Financial Planning", "Prepare budgets and money forecasts.", "Work out your startup budget, price, break-even and cash flow.", [6]],
  ["tag_Aa", "Brand Identity Development", "Give your business a professional look and voice.", "Choose your name, look, colours and way of speaking.", [8]],
  ["megaphone", "Digital Marketing", "Create campaigns that bring customers.", "Plan one small campaign with dates and a budget.", [8]],
  ["chat", "Sales & Negotiation", "Win customers and agree a fair deal.", "Practise a sales conversation and answer objections.", [9]],
  ["org", "Human Resource Planning", "Build a team structure that works.", "Draw your organisation chart in Session 2. Plan your staff in Session 10.", [2, 10]],
  ["gears", "Business Operations", "Make daily work run well.", "Write a step-by-step procedure that a new person can follow.", [11]],
  ["robot", "AI Business Applications", "Use AI to do more in less time.", "Use AI for one real task, then check its work.", [11]],
  ["rocket", "Investor Pitch", "Present your business like a professional.", "Give a 2-minute pitch in Session 7 and your 5-minute pitch in Session 12.", [7, 12]]
];
const skillDone = s => s[4].every(isDone);
