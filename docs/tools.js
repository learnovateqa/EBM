/* The 14 business tools of the course brochure:
   [id, picture, name, what it is for, a first task, session, button words, link] */
const TOOLS = [
  ["excel", "pie", "Microsoft Excel", "Budgets, money plans and reports.", "Open the My Numbers template and type your own costs.", 6, "Get the template", "templates.html"],
  ["word", "contract", "Microsoft Word", "Business proposals and documents.", "Download the Business Plan template and fill in one section.", 12, "Get the template", "templates.html"],
  ["powerpoint", "laptop", "Microsoft PowerPoint", "Presentations and investor pitches.", "Make three slides: the problem, your solution, your price.", 12, "Open PowerPoint", "https://www.microsoft365.com/launch/powerpoint"],
  ["canva", "tag_Aa", "Canva", "Logos, posters and social media pictures.", "Make one poster with your business name, two colours and one message.", 8, "Open Canva", "https://www.canva.com/"],
  ["ai", "robot", "ChatGPT & AI Tools", "Research, planning and faster work.", "Ask for five questions for your customers. Check each one. Never type private customer details.", 11, "Open ChatGPT", "https://chatgpt.com/"],
  ["forms", "clipboard", "Google Forms", "Customer surveys and market research.", "Write five short questions and send them to ten possible customers.", 3, "Open Google Forms", "https://forms.google.com/"],
  ["trends", "bars", "Google Trends", "See what people search for, and when.", "Search for your product. Choose Qatar. Which months are high?", 3, "Open Google Trends", "https://trends.google.com/"],
  ["meta", "social", "Meta Business Suite", "Manage Facebook and Instagram in one place.", "Plan three posts for one week. Write the day, the picture and the message.", 8, "Open Business Suite", "https://business.facebook.com/"],
  ["ads", "megaphone", "Google Ads", "The basics of online advertising.", "On paper, write five words that a customer types to find you. You do not need to pay.", 8, "See Google Ads", "https://ads.google.com/"],
  ["whatsapp", "phone", "WhatsApp Business", "Talk to customers and sell.", "Write your business profile and one quick reply to “How much is it?”", 8, "See WhatsApp Business", "https://business.whatsapp.com/"],
  ["profile", "mappin", "Google Business Profile", "Help people near you find your business.", "Find a shop near you on Google Maps. List what its profile shows.", 8, "See Business Profile", "https://www.google.com/business/"],
  ["crm", "people", "CRM Applications", "Keep customer and sales details in order.", "Make a simple list with four columns: name, need, last contact, next step.", 9, "", ""],
  ["canvas", "puzzle", "Business Model Canvas", "Plan how your business works, on one page.", "Fill in the nine boxes for your own business.", 4, "Get the template", "templates.html"],
  ["trello", "calendar", "Trello or Similar Tools", "Plan projects and tasks.", "Make three lists: To do, Doing, Done. Add five tasks from your launch roadmap.", 12, "Open Trello", "https://trello.com/"]
];
const toolTried = t => (state.tools || []).includes(t[0]);
function setTool(id, v) {
  state.tools = (state.tools || []).filter(x => x !== id);
  if (v) state.tools.push(id);
  save();
}
