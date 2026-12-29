/* Entrepreneurship course site — offline support.

   Network first, cache as the fallback. With a connection, every page and
   file comes fresh from the site, so an upload shows up on the very next
   reload. Without one, the last copy is used so the site still opens.
   (The first version did it the other way round — cache first — which is
   why changes could take a while to appear.) */
const CACHE = "ent-v13";
const SHELL = [
  "index.html", "sessions.html", "session.html", "slides.html", "ewb.html", "quiz.html",
  "lab.html", "study.html", "frameworks.html", "units.html", "quizzes.html", "skills.html", "skills.js", "tools.html", "tools.js", "exams.html",
  "progress.html", "templates.html", "teacher.html", "guide.html", "check.html", "diagnostic.js", "quizzes/diag.js", "quizzes/entry.js", "signin.html", "help.html",
  "install.html", "what-is-entrepreneurship.html",
  ...Array.from({ length: 12 }, (_, i) => [`ewb/s${i + 1}.js`, `quizzes/s${i + 1}.js`]).flat(),
  "app.css", "app.js", "charts.js", "course.js", "config.js", "manifest.json",
  "fonts/poppins-400.woff2", "fonts/poppins-500.woff2", "fonts/poppins-600.woff2", "fonts/poppins-700.woff2",
  "img/i-home.webp", "img/i-sessions.webp", "img/i-business.webp", "img/i-study.webp", "img/i-progress.webp", "img/i-frameworks.webp", "img/i-quiz.webp", "img/i-exam.webp", "img/i-compass.webp", "img/i-teacher.webp", "img/i-help.webp", "img/i-glossary.webp", "img/i-flag.webp", "img/i-slides.webp", "img/i-handout.webp", "img/i-workbook.webp", "img/i-exit.webp", "img/i-install.webp", "img/i-download.webp", "img/i-cv.webp", "img/i-sheet.webp", "img/i-mail.webp",
  "icon-192.png", "icon-512.png", "favicon-32.png", "favicon-16.png", "apple-touch-icon.png",
  "icon-maskable-192.png", "icon-maskable-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE)
    /* cache: "reload" skips the browser's own cache, so this is the new copy */
    .then(c => Promise.allSettled(SHELL.map(u => c.add(new Request(u, { cache: "reload" })))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith("ent-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;     // Canva, fonts, Google Sheet: hands off

  e.respondWith(
    fetch(req, { cache: "no-store" })
      .then(res => {
        if (res.ok && !url.pathname.includes("/weeks/")) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.open(CACHE).then(c => c.match(req, { ignoreSearch: true })
        .then(hit => hit || (req.mode === "navigate" ? c.match("index.html") : Response.error()))))
  );
});
