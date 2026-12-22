/* ──────────────────────────────────────────────────────────────
   config.js: the only file you normally edit by hand.
   This file is public. Do not put your teacher code in it.
   ────────────────────────────────────────────────────────────── */

const CONFIG = {

  /* 1. Your Google Apps Script link. It ends in /exec.
        Paste it between the quotes after you deploy the script.
        Until then the site opens, but quizzes cannot give a score and
        E-workbook answers cannot open, because the marking is done there. */
  scriptUrl: "https://script.google.com/macros/s/AKfycby1_66ilUfs1vyjBhKuLmab4P51YRyQJNx-0x6eKs5Modj-huYVJ_9rZ-eb_nQAEXftyQ/exec",

  /* 2. Students, only for testing before the Sheet is connected.
        After that, add students in the Teacher portal. */
  roster: [
    { code: "ENT-001", name: "Test Student" }
  ],

  /* 3. Shown on the site. */
  centre: "Learnovate Qatar"
};
