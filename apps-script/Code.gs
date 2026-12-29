/**
 * Entrepreneurship course site: Google Apps Script back end
 * Elevate with Ms. Maria
 *
 * What it does:
 *   1. checks a student code when somebody signs in
 *   2. saves each student's progress and E-workbooks into your Sheet
 *   3. marks the quizzes here, so the answers are never on the website
 *   4. sends the E-workbook answers only after the student has pressed Send
 *   5. answers the Teacher portal when you type your teacher code
 *   6. keeps the batches, links, scores and grades
 *   7. keeps new registrations until you accept them in the Teacher portal
 *
 * The answers are in the variable ANSWERS. They are NOT in the public
 * repository. Ms. Maria has the private copy with the answers inside.
 *
 * SETUP: see SETUP-GOOGLE-SHEET.md.
 */

/* ── CHANGE THIS to something only you know ───────────────────── */
var TEACHER_CODE = 'CHANGE-ME';

/* ── sheet names — leave these alone ──────────────────────────── */
var T_STUDENTS = 'Students';
var T_PROGRESS = 'Progress';
var T_LOG      = 'Submissions';
var T_LINKS    = 'Links';
var T_WORKBOOKS = 'Workbooks';
var T_SCORES    = 'Scores';
var T_BATCHES   = 'Batches';
var T_GRADES    = 'Grades';
var T_REG       = 'Registrations';
var T_DIAG      = 'Student diagnostic';
var T_ENTRY     = 'Entry exam';

var HEAD_STUDENTS = ['Code', 'Name', 'Added', 'Email', 'Phone', 'Batch'];
var HEAD_REG = ['When', 'Code', 'Name', 'Email', 'Phone', 'Device'];   // waiting for you to accept
var HEAD_DIAG = ['When', 'Code', 'Name', 'Score', 'Out of', '%', 'By area (JSON)', 'About and written answers (JSON)', 'By question'];   // by question: 1 right, 0 wrong, ? does not know yet
var VERSION = 11;   // the Teacher portal checks this to know the script is up to date
var HEAD_PROGRESS = ['Updated', 'Code', 'Name', 'Sessions done', 'Project steps',
                     'Cards known', 'Cards total', 'Quizzes taken', 'Best quiz %',
                     'Their business', 'Midterm %', 'Final %', 'Workbooks sent'];
var HEAD_LOG      = ['When', 'Code', 'Name', 'Everything they have saved (JSON)'];
var HEAD_LINKS    = ['Key', 'What it is', 'Link', 'Updated'];
var HEAD_WORKBOOKS = ['Updated', 'Code', 'Name', 'Session', 'Answered', 'Out of', 'Their answers', 'Status'];
var HEAD_SCORES    = ['When', 'Code', 'Name', 'Email', 'What', 'Score', 'Out of', '%', 'Mode', 'Attempt'];
var HEAD_BATCHES   = ['Batch', 'Item', 'Date', 'Time', 'Open', 'Updated'];
var HEAD_GRADES    = ['Updated', 'Code', 'Name', 'What', 'Grade %', 'Comment'];   // What: Unit 1…Unit 4, Session 1…Session 12   // Item: s1…s12, midterm, final · Open: auto, open, closed

/* ── plumbing ─────────────────────────────────────────────────── */

function doGet(e) {
  var action = (e && e.parameter && e.parameter.action) || '';
  if (action === 'links') return json(withBatch(readLinks(), e.parameter.code));
  return json({ ok: true, service: 'Entrepreneurship course site',
                note: 'This address is working. Paste it into config.js.' });
}

function doPost(e) {
  var body = {};
  try { body = JSON.parse(e.postData.contents); } catch (err) { body = {}; }
  var action = String(body.action || '');

  /* one at a time, so two students saving together never overwrite a row */
  var lock = null;
  try {
    if (/^(progress|workbook|quiz|setlinks|teacher|register|diagnostic|entryexam)$/.test(action)) {
      lock = LockService.getScriptLock();
      lock.waitLock(25000);
    }
    if (action === 'signin')   return json(doSignin(body));
    if (action === 'register') return json(doRegister(body));
    if (action === 'progress') return json(doProgress(body));
    if (action === 'teacher')  return json(doTeacher(body));
    if (action === 'links')    return json(withBatch(readLinks(), body.code));
    if (action === 'setlinks') return json(writeLinks(body));
    if (action === 'workbook') return json(saveWorkbook(body));
    if (action === 'answers')  return json(workbookAnswers(body));
    if (action === 'check')    return json(checkOne(body));
    if (action === 'quiz')     return json(markQuiz(body));
    if (action === 'diagnostic') return json(saveDiagnostic(body, 'diag'));
    if (action === 'entryexam') return json(saveDiagnostic(body, 'entry'));
    if (action === 'mygrades') return json(myGrades(body));
    return json({ ok: false, error: 'Unknown action: ' + action });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    if (lock) { try { lock.releaseLock(); } catch (e2) {} }
  }
}

/* text a student typed must never run as a formula in your Sheet */
function plain(v) {
  var s = String(v === undefined || v === null ? '' : v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function onTheList(code) {
  code = String(code || '').trim().toUpperCase();
  return !!code && rows(sheet(T_STUDENTS, HEAD_STUDENTS)).some(function (r) {
    return String(r[0]).trim().toUpperCase() === code;
  });
}
function isTeacher(b) {
  return TEACHER_CODE !== 'CHANGE-ME' && String(b.teacherCode || '') === TEACHER_CODE;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function book() { return SpreadsheetApp.getActiveSpreadsheet(); }

function sheet(name, head) {
  var sh = book().getSheetByName(name);
  if (!sh) {
    sh = book().insertSheet(name);
    sh.appendRow(head);
    sh.getRange(1, 1, 1, head.length).setFontWeight('bold');
    sh.setFrozenRows(1);
    return sh;
  }
  /* a sheet made by an older version of this script may be missing
     columns that were added later — put the full header back */
  if (sh.getLastColumn() < head.length) {
    sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold');
  }
  return sh;
}

function rows(sh) {
  var v = sh.getDataRange().getValues();
  return v.length > 1 ? v.slice(1) : [];
}

/* ── students ─────────────────────────────────────────────────── */

function doSignin(b) {
  var code = String(b.code || '').trim().toUpperCase();
  if (!code) return { ok: false, error: 'No code given' };
  var sh = sheet(T_STUDENTS, HEAD_STUDENTS);
  var found = rows(sh).filter(function (r) {
    return String(r[0]).trim().toUpperCase() === code;
  })[0];
  if (!found) {
    var waiting = findReg(function (r) { return codeOf(r[1]) === code; });
    return { ok: false, error: waiting ? 'waiting' : 'not on the list' };
  }
  var bn = String(found[5] || '').trim();
  return { ok: true, name: String(found[1] || code), batch: bn, schedule: bn ? (readBatches()[bn] || {}) : null };
}

/* ── registration ─────────────────────────────────────────────── */
/* A new student types a name, contact number and email address, and gets
   a code. The code works only after you accept the student in the portal. */

function codeOf(v) { return String(v || '').trim().toUpperCase(); }
function findReg(test) { return rows(sheet(T_REG, HEAD_REG)).filter(test)[0]; }

function newCode() {
  var abc = 'ACDEFGHJKLMNPQRTUVWXY34679';                  /* no letters that look alike */
  for (;;) {
    var hex = Utilities.getUuid().replace(/-/g, ''), c = 'ENT-';
    for (var i = 0; i < 5; i++) c += abc.charAt(parseInt(hex.substr(i * 2, 2), 16) % abc.length);
    if (!onTheList(c) && !findReg(function (r) { return codeOf(r[1]) === c; })) return c;
  }
}

function doRegister(b) {
  var name = String(b.name || '').replace(/\s+/g, ' ').trim().slice(0, 80);
  var email = String(b.email || '').trim().toLowerCase().slice(0, 120);
  var phone = String(b.phone || '').trim().slice(0, 30);
  var device = String(b.device || '').slice(0, 60);
  if (name.length < 2) return { ok: false, error: 'name' };
  if (!/^[+\d][\d\s()-]*$/.test(phone) || phone.replace(/\D/g, '').length < 7) return { ok: false, error: 'phone' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: 'email' };

  var same = function (v) { return String(v || '').trim().toLowerCase() === email; };
  var before = findReg(function (r) { return same(r[3]); });
  /* the same device pressed Register twice: give the same code back */
  if (before && device && String(before[5]) === device) return { ok: true, version: VERSION, code: codeOf(before[1]) };
  if (before || rows(sheet(T_STUDENTS, HEAD_STUDENTS)).some(function (r) { return same(r[3]); }))
    return { ok: false, error: 'already registered' };

  var sh = sheet(T_REG, HEAD_REG);
  if (rows(sh).length >= 300) return { ok: false, error: 'full' };      /* stops somebody filling your Sheet */
  var code = newCode();
  sh.appendRow([new Date(), code, plain(name), plain(email), "'" + phone, plain(device)]);
  return { ok: true, version: VERSION, code: code };
}

function listRegistrations() {
  return rows(sheet(T_REG, HEAD_REG)).map(function (r) {
    return { when: r[0] ? new Date(r[0]).toISOString() : '', code: codeOf(r[1]), name: String(r[2] || ''),
             email: String(r[3] || ''), phone: String(r[4] || '') };
  });
}

/* accept: move the line to Students, with a batch · decline: take it away */
function settleRegistration(b, accept) {
  var code = codeOf(b.code), sh = sheet(T_REG, HEAD_REG), d = rows(sh);
  for (var i = 0; i < d.length; i++) {
    if (codeOf(d[i][1]) !== code) continue;
    if (accept && !onTheList(code)) {
      sheet(T_STUDENTS, HEAD_STUDENTS).appendRow([code, plain(d[i][2]), new Date(), plain(d[i][3]),
        "'" + String(d[i][4] || ''), plain(String(b.batch || '').trim())]);
    }
    sh.deleteRow(i + 2);
    return { ok: true, version: VERSION, code: code };
  }
  return accept && onTheList(code) ? { ok: true, version: VERSION, code: code }
                                   : { ok: false, error: 'This registration is not in the list any more' };
}

/* ── progress ─────────────────────────────────────────────────── */

function doProgress(b) {
  var code = String(b.code || '').trim().toUpperCase();
  if (!onTheList(code)) return { ok: false, error: 'not on the list' };
  var s = b.summary || {};
  var now = new Date();

  /* one row per student, rewritten each time */
  var sh = sheet(T_PROGRESS, HEAD_PROGRESS);
  var data = rows(sh);
  var line = [now, code, plain(b.name), s.done || 0, s.steps || 0,
              s.cardsKnown || 0, s.cardsTotal || 0, s.quizzes || 0,
              s.bestQuiz || 0, plain(s.business),
              s.midterm === undefined ? '' : s.midterm,
              s.final === undefined ? '' : s.final,
              s.workbooks || 0];
  var at = -1;
  for (var i = 0; i < data.length; i++) {
    if (String(data[i][1]).trim().toUpperCase() === code) { at = i + 2; break; }
  }
  if (at > 0) {
    /* scores also arrive straight from the quiz and exam pages — never let an
       older copy on the student's device lower them or blank them out */
    var old = data[at - 2];
    line[7] = Math.max(Number(line[7]) || 0, Number(old[7]) || 0);      // quizzes taken
    line[8] = Math.max(Number(line[8]) || 0, Number(old[8]) || 0);      // best quiz %
    if (line[10] === '' && old[10] !== '') line[10] = old[10];          // midterm %
    if (line[11] === '' && old[11] !== '') line[11] = old[11];          // final %
    sh.getRange(at, 1, 1, line.length).setValues([line]);
  } else sh.appendRow(line);

  /* and a full history, so nothing is ever lost */
  var lg = sheet(T_LOG, HEAD_LOG);
  lg.appendRow([now, code, plain(b.name), JSON.stringify(b.state || {}).slice(0, 45000)]);
  if (lg.getLastRow() > 6000) lg.deleteRows(2, 2000);          // keep the Sheet fast

  return { ok: true, saved: true };
}

/* ── teacher portal ───────────────────────────────────────────── */

function doTeacher(b) {
  if (TEACHER_CODE === 'CHANGE-ME') return { ok: false, error: 'Change TEACHER_CODE in the Apps Script first' };
  if (!isTeacher(b)) return { ok: false, error: 'wrong teacher code' };
  var op = String(b.op || 'list');

  if (op === 'add') {
    var code = String(b.code || '').trim().toUpperCase();
    var name = String(b.name || '').trim();
    if (!code || !name) return { ok: false, error: 'Need both a code and a name' };
    var sh = sheet(T_STUDENTS, HEAD_STUDENTS);
    var dup = rows(sh).some(function (r) {
      return String(r[0]).trim().toUpperCase() === code;
    }) || !!findReg(function (r) { return codeOf(r[1]) === code; });
    if (dup) return { ok: false, error: 'That code is already in use' };
    sh.appendRow([code, plain(name), new Date(), String(b.email || '').trim(), "'" + String(b.phone || '').trim(),
                  String(b.batch || '').trim()]);
    return { ok: true, added: code, version: VERSION };
  }

  if (op === 'update') {                       /* change a student's name, email or phone */
    var uc = String(b.code || '').trim().toUpperCase();
    var shu = sheet(T_STUDENTS, HEAD_STUDENTS);
    var du = rows(shu);
    for (var u = 0; u < du.length; u++) {
      if (String(du[u][0]).trim().toUpperCase() === uc) {
        var nm = String(b.name || '').trim() || String(du[u][1] || '');
        shu.getRange(u + 2, 2, 1, 1).setValue(nm);
        shu.getRange(u + 2, 4, 1, 2).setValues([[String(b.email || '').trim(), "'" + String(b.phone || '').trim()]]);
        if (b.batch !== undefined) shu.getRange(u + 2, 6, 1, 1).setValue(String(b.batch || '').trim());
        return { ok: true, updated: uc, version: VERSION };
      }
    }
    return { ok: false, error: 'No student with that code' };
  }

  if (op === 'remove') {
    var rc = String(b.code || '').trim().toUpperCase();
    var sh2 = sheet(T_STUDENTS, HEAD_STUDENTS);
    var d2 = rows(sh2);
    for (var j = 0; j < d2.length; j++) {
      if (String(d2[j][0]).trim().toUpperCase() === rc) {
        sh2.deleteRow(j + 2);
        return { ok: true, removed: rc };
      }
    }
    return { ok: false, error: 'No student with that code' };
  }

  if (op === 'workbooks') return { ok: true, version: VERSION, workbooks: listWorkbooks() };
  if (op === 'accept')    return settleRegistration(b, true);
  if (op === 'decline')   return settleRegistration(b, false);
  if (op === 'savebatch') return saveBatch(b);
  if (op === 'delbatch')  return deleteBatch(b);
  if (op === 'diagnostics') return { ok: true, version: VERSION, diagnostics: listDiagnostics('diag'), entry: listDiagnostics('entry') };
  if (op === 'cleardiag') return clearDiagnostic(b);
  if (op === 'scores')    return { ok: true, version: VERSION, scores: listScores() };
  if (op === 'grades')    return { ok: true, version: VERSION, grades: listGrades('') };
  if (op === 'setgrades') return saveGrades(b);

  /* op === 'list' */
  var st = rows(sheet(T_STUDENTS, HEAD_STUDENTS)).map(function (r) {
    return { code: String(r[0]).trim().toUpperCase(), name: String(r[1] || ''),
             email: String(r[3] || ''), phone: String(r[4] || ''), batch: String(r[5] || '').trim() };
  });
  var pr = rows(sheet(T_PROGRESS, HEAD_PROGRESS)).map(function (r) {
    return {
      updated: r[0] ? new Date(r[0]).toISOString() : '',
      code: String(r[1]).trim().toUpperCase(),
      name: String(r[2] || ''),
      done: Number(r[3]) || 0,
      steps: Number(r[4]) || 0,
      cardsKnown: Number(r[5]) || 0,
      cardsTotal: Number(r[6]) || 0,
      quizzes: Number(r[7]) || 0,
      bestQuiz: Number(r[8]) || 0,
      business: String(r[9] || ''),
      midterm: r[10] === '' || r[10] === undefined ? null : Number(r[10]),
      final: r[11] === '' || r[11] === undefined ? null : Number(r[11]),
      workbooks: Number(r[12]) || 0
    };
  });
  return { ok: true, version: VERSION, students: st, progress: pr, batches: readBatches(),
           registrations: listRegistrations() };
}


/* ── e-workbooks ──────────────────────────────────────────────── */
/* One row per student per session, replaced each time they send it
   again, so the row is always their latest. The answers are written out
   as plain text you can read straight in the Sheet. */

function saveWorkbook(b) {
  var code = String(b.code || '').trim().toUpperCase();
  var n = Number(b.n) || 0;
  if (!n || !onTheList(code)) return { ok: false, error: 'not on the list' };

  var sh = sheet(T_WORKBOOKS, HEAD_WORKBOOKS);
  var data = rows(sh);
  /* "Sent" when the student pressed Send; otherwise an automatic draft.
     Once a workbook has been sent, later typing keeps the word Sent. */
  var status = b.status === 'sent' ? 'Sent' : 'Draft — saved automatically';
  var line = [new Date(), code, plain(b.name), n,
              Number(b.answered) || 0, Number(b.total) || 0,
              plain(b.text).slice(0, 45000), status];   // one cell holds 50,000 characters
  for (var i = 0; i < data.length; i++) {
    if (String(data[i][1]).trim().toUpperCase() === code && Number(data[i][3]) === n) {
      if (status !== 'Sent' && String(data[i][7] || '').indexOf('Sent') === 0) line[7] = 'Sent — edited since';
      sh.getRange(i + 2, 1, 1, line.length).setValues([line]);
      return { ok: true, updated: true, version: VERSION };
    }
  }
  sh.appendRow(line);
  return { ok: true, added: true, version: VERSION };
}

function listWorkbooks() {
  return rows(sheet(T_WORKBOOKS, HEAD_WORKBOOKS)).map(function (r) {
    return {
      sent: r[0] ? new Date(r[0]).toISOString() : '',
      code: String(r[1]).trim().toUpperCase(),
      name: String(r[2] || ''),
      n: Number(r[3]) || 0,
      answered: Number(r[4]) || 0,
      total: Number(r[5]) || 0,
      text: String(r[6] || ''),
      status: String(r[7] || 'Sent')
    };
  });
}

/* ── E-workbook answers ───────────────────────────────────────── */
/* Sent to the student's page only when this Sheet shows that the
   student has pressed Send for that session. */
function workbookAnswers(b) {
  var code = String(b.code || '').trim().toUpperCase(), n = Number(b.n) || 0;
  if (!onTheList(code)) return { ok: false, error: 'not on the list' };
  var sent = rows(sheet(T_WORKBOOKS, HEAD_WORKBOOKS)).some(function (r) {
    return String(r[1]).trim().toUpperCase() === code && Number(r[3]) === n &&
           String(r[7] || '').indexOf('Sent') === 0;
  });
  if (!sent) return { ok: false, error: 'not sent yet' };
  var A = (typeof ANSWERS !== 'undefined' && ANSWERS.ewb && ANSWERS.ewb[n]) || null;
  return A ? { ok: true, answers: A } : { ok: false, error: 'no answers for this session' };
}

/* ── quizzes, marked here ─────────────────────────────────────── */
function quizKey(id) {
  return (typeof ANSWERS !== 'undefined' && ANSWERS.quiz && ANSWERS.quiz[String(id)]) || null;
}
/* practice mode: is this one answer right? It never says which one is */
function checkOne(b) {
  var K = quizKey(b.quiz), i = Number(b.i);
  if (!K || K.kind !== 'quiz' || !(i >= 0 && i < K.key.length)) return { ok: false, error: 'no answers for this quiz' };
  return { ok: true, right: K.key[i] === Number(b.pick) };
}
/* An exam opens for a batch in the Teacher portal: "Open", or its date in Qatar time (UTC+3). */
function examOpen(code, id) {
  var sc = withBatch({}, code).schedule, it = sc && sc[id];
  if (!it) return false;
  if (it.open === 'open') return true;
  if (it.open === 'closed' || !it.date) return false;
  var d = String(it.date).split('-').map(Number), h = String(it.time || '00:00').split(':').map(Number);
  return Date.now() >= Date.UTC(d[0], d[1] - 1, d[2], (h[0] || 0) - 3, h[1] || 0);
}
/* the whole quiz: marked, saved in Scores, and only the score goes back.
   An exam can be taken once. To let a student take it again, delete the
   student's line for that exam in the Scores tab of the Sheet. */
function markQuiz(b) {
  var id = String(b.quiz || ''), K = quizKey(id);
  if (!K) return { ok: false, error: 'no answers for this quiz' };
  var code = String(b.code || '').trim().toUpperCase();
  if (code && !onTheList(code)) return { ok: false, error: 'not on the list' };
  var exam = K.kind !== 'quiz';
  if (exam && !code) return { ok: false, error: 'not on the list' };
  if (exam && !examOpen(code, id)) return { ok: false, error: 'exam not open' };
  if (exam && rows(sheet(T_SCORES, HEAD_SCORES)).some(function (r) {
    return String(r[1]).trim().toUpperCase() === code && String(r[4]) === K.name;
  })) return { ok: false, error: 'exam already taken' };
  var picks = b.picks || [], score = 0, topics = {};
  K.key.forEach(function (k, i) {
    var t = K.topic[i];
    topics[t] = topics[t] || { right: 0, total: 0 };
    topics[t].total++;
    if (picks[i] !== null && picks[i] !== undefined && picks[i] !== '' && Number(picks[i]) === k) { score++; topics[t].right++; }
  });
  var total = K.key.length, pct = Math.round(score / total * 100);
  var mode = b.mode === 'practice' && !exam ? 'practice' : 'test';
  var sh = sheet(T_SCORES, HEAD_SCORES);
  var before = rows(sh).filter(function (r) {
    return code && String(r[1]).trim().toUpperCase() === code && String(r[4]) === K.name && String(r[8]) === mode;
  }).length;
  sh.appendRow([new Date(), code, plain(b.name), '', K.name, score, total, pct, mode, before + 1]);
  if (code && mode === 'test') copyScore(code, b.name, K.kind, pct, K.name);
  return { ok: true, version: VERSION, score: score, total: total, pct: pct, topics: topics, attempt: before + 1 };
}
/* ── the diagnostic and the entry exam: before Session 1, one time ─ */
function diagTab(part) { return sheet(part === 'entry' ? T_ENTRY : T_DIAG, HEAD_DIAG); }
/* They are not a grade. They never go to Scores, Progress or Grades. */
function readDiag(r) {
  var area = {}, about = {};
  try { area = JSON.parse(r[6]); } catch (e) {}
  try { about = JSON.parse(r[7]); } catch (e2) {}
  return { when: r[0], code: codeOf(r[1]), name: String(r[2] || ''), score: Number(r[3]) || 0,
           total: Number(r[4]) || 0, pct: Number(r[5]) || 0, topics: area, about: about, marks: String(r[8] || '').replace(/^m/, '') };
}
function saveDiagnostic(b, part) {
  var K = quizKey(part), code = codeOf(b.code);
  if (!K) return { ok: false, error: 'no answers for this quiz' };
  if (!onTheList(code)) return { ok: false, error: 'not on the list' };
  var sh = diagTab(part), old = rows(sh).filter(function (r) { return codeOf(r[1]) === code; })[0], d;
  if (!old) {
    if (!b.picks || b.picks.length !== K.key.length) return { ok: false, error: 'not finished' };
    var score = 0, topics = {}, about = {}, given = b.about || {}, marks = 'm';   // the m keeps it as text in the Sheet
    K.key.forEach(function (k, i) {
      var t = K.topic[i], right = b.picks[i] !== null && b.picks[i] !== '' && Number(b.picks[i]) === k;
      topics[t] = topics[t] || { right: 0, total: 0 };
      topics[t].total++;
      if (right) { score++; topics[t].right++; }
      marks += right ? '1' : Number(b.picks[i]) === K.dk ? '?' : '0';
    });
    Object.keys(given).slice(0, 40).forEach(function (k) { about[String(k).slice(0, 20)] = String(given[k]).slice(0, 1500); });
    old = [new Date(), code, plain(b.name), score, K.key.length, Math.round(score / K.key.length * 100), JSON.stringify(topics), JSON.stringify(about), marks];
    sh.appendRow(old);
    d = readDiag(old);
  } else { d = readDiag(old); d.already = true; }
  return { ok: true, version: VERSION, already: !!d.already, score: d.score, total: d.total, pct: d.pct, topics: d.topics };
}
function listDiagnostics(part) { return rows(diagTab(part)).map(readDiag); }
/* lets one student take the diagnostic or the entry exam again */
function clearDiagnostic(b) {
  var code = codeOf(b.code), sh = diagTab(b.part === 'entry' ? 'entry' : 'diag'), d = rows(sh);
  for (var i = d.length - 1; i >= 0; i--) if (codeOf(d[i][1]) === code) sh.deleteRow(i + 2);
  return { ok: true, version: VERSION, diagnostics: listDiagnostics('diag'), entry: listDiagnostics('entry') };
}

/* best quiz %, midterm % and final % also go into the Progress row */
function copyScore(code, name, kind, pct, what) {
  var sh = sheet(T_PROGRESS, HEAD_PROGRESS), data = rows(sh), at = -1;
  for (var i = 0; i < data.length; i++) {
    if (String(data[i][1]).trim().toUpperCase() === code) { at = i + 2; break; }
  }
  if (at < 0) {
    sh.appendRow([new Date(), code, plain(name), 0, 0, 0, 0, 0, 0, '', '', '', 0]);
    at = sh.getLastRow();
  }
  var row = sh.getRange(at, 1, 1, HEAD_PROGRESS.length).getValues()[0];
  row[0] = new Date();
  if (kind === 'quiz') {
    var taken = {};
    rows(sheet(T_SCORES, HEAD_SCORES)).forEach(function (r) {
      if (String(r[1]).trim().toUpperCase() === code && String(r[8]) === 'test' && /^Session/.test(String(r[4]))) taken[r[4]] = 1;
    });
    row[7] = Object.keys(taken).length;
    row[8] = Math.max(Number(row[8]) || 0, pct);
  }
  if (kind === 'midterm') row[10] = Math.max(Number(row[10]) || 0, pct);
  if (kind === 'final')   row[11] = Math.max(Number(row[11]) || 0, pct);
  row[2] = plain(row[2]); row[9] = plain(row[9]);
  sh.getRange(at, 1, 1, row.length).setValues([row]);
}

function listScores() {
  var all = rows(sheet(T_SCORES, HEAD_SCORES)).map(function (r) {
    return {
      when: r[0] ? new Date(r[0]).toISOString() : '',
      code: String(r[1] || '').trim().toUpperCase(), name: String(r[2] || ''),
      email: String(r[3] || ''), what: String(r[4] || ''),
      score: Number(r[5]) || 0, total: Number(r[6]) || 0, pct: Number(r[7]) || 0,
      mode: String(r[8] || ''), attempt: r[9] === '' ? null : Number(r[9])
    };
  });
  return all.slice(-500);                         // the latest 500 are plenty for the portal
}

/* ── grades ───────────────────────────────────────────────────── */
/* The grades you give yourself, from the Teacher portal's Grades tab.
   One row per student per item (Unit 1…4, Session 1…12), replaced when
   you save again. A grade with no number and no comment is removed.
   Each student sees only their own rows, on their Progress page.     */

function gradeKey(w) {
  var m = String(w || '').trim().match(/^(unit|session)\s*(\d{1,2})$/i);
  if (!m) return '';
  var n = Number(m[2]);
  if (m[1].toLowerCase() === 'unit') return n >= 1 && n <= 4 ? 'Unit ' + n : '';
  return n >= 1 && n <= 12 ? 'Session ' + n : '';
}

function saveGrades(b) {
  var code = String(b.code || '').trim().toUpperCase();
  if (!code) return { ok: false, error: 'Choose a student' };
  var list = b.grades || [];
  var sh = sheet(T_GRADES, HEAD_GRADES);
  var saved = 0, cleared = 0;
  for (var k = 0; k < list.length; k++) {
    var what = gradeKey(list[k].what);
    if (!what) continue;
    var g = list[k].grade, cm = String(list[k].comment || '').slice(0, 2000);
    var num = (g === '' || g === null || g === undefined) ? '' : Math.max(0, Math.min(100, Number(g)));
    if (num !== '' && isNaN(num)) num = '';
    var data = rows(sh), at = -1;
    for (var i = 0; i < data.length; i++) {
      if (String(data[i][1]).trim().toUpperCase() === code && String(data[i][3]) === what) { at = i + 2; break; }
    }
    if (num === '' && !cm) {                       // emptied: take the row away
      if (at > 0) { sh.deleteRow(at); cleared++; }
      continue;
    }
    var line = [new Date(), code, String(b.name || (at > 0 ? data[at - 2][2] : '') || ''), what, num, cm];
    if (at > 0) sh.getRange(at, 1, 1, line.length).setValues([line]);
    else sh.appendRow(line);
    saved++;
  }
  return { ok: true, version: VERSION, saved: saved, cleared: cleared, grades: listGrades(code) };
}

function listGrades(code) {
  code = String(code || '').trim().toUpperCase();
  return rows(sheet(T_GRADES, HEAD_GRADES)).filter(function (r) {
    return !code || String(r[1]).trim().toUpperCase() === code;
  }).map(function (r) {
    return { updated: r[0] ? new Date(r[0]).toISOString() : '',
             code: String(r[1]).trim().toUpperCase(), name: String(r[2] || ''),
             what: String(r[3] || ''), grade: r[4] === '' ? null : Number(r[4]),
             comment: String(r[5] || '') };
  });
}

/* a signed-in student asks for their own grades — their code only */
function myGrades(b) {
  var code = String(b.code || '').trim().toUpperCase();
  if (!code) return { ok: false, error: 'No code given' };
  var known = rows(sheet(T_STUDENTS, HEAD_STUDENTS)).some(function (r) {
    return String(r[0]).trim().toUpperCase() === code;
  });
  if (!known) return { ok: false, error: 'not on the list' };
  return { ok: true, version: VERSION, grades: listGrades(code) };
}

/* ── the link store ───────────────────────────────────────────── */
/* One row per link. The key says where it belongs:
     s1.slides   s1.handout   s1.workbook   s1.quiz   s1.exit
     midterm.slides  midterm.paper  midterm.quiz
     final.slides    final.paper    final.quiz                     */

function readLinks() {
  var sh = sheet(T_LINKS, HEAD_LINKS);
  var out = {};
  rows(sh).forEach(function (r) {
    var k = String(r[0] || '').trim();
    var u = String(r[2] || '').trim();
    if (k && u) out[k] = { label: String(r[1] || '').trim(), url: u };
  });
  return { ok: true, links: out };
}

function writeLinks(b) {
  if (TEACHER_CODE === 'CHANGE-ME') return { ok: false, error: 'Change TEACHER_CODE in the Apps Script first' };
  if (!isTeacher(b)) return { ok: false, error: 'wrong teacher code' };
  var items = b.items || [];
  if (!items.length) return { ok: false, error: 'nothing to save' };

  var sh = sheet(T_LINKS, HEAD_LINKS);
  var data = rows(sh);
  var index = {};
  for (var i = 0; i < data.length; i++) {
    index[String(data[i][0]).trim()] = i + 2;      // sheet row number
  }

  var now = new Date();
  var saved = 0, cleared = 0;
  items.forEach(function (it) {
    var key = String(it.key || '').trim();
    if (!key) return;
    var url = String(it.url || '').trim();
    var label = String(it.label || '').trim();
    var at = index[key];

    if (!url) {                                    // blank means remove it
      if (at) { sh.deleteRow(at); cleared++; reindex(sh, index); }
      return;
    }
    if (at) sh.getRange(at, 1, 1, 4).setValues([[key, label, url, now]]);
    else { sh.appendRow([key, label, url, now]); index[key] = sh.getLastRow(); }
    saved++;
  });
  return { ok: true, saved: saved, cleared: cleared, links: readLinks().links };
}

function reindex(sh, index) {
  var data = rows(sh);
  for (var k in index) delete index[k];
  for (var i = 0; i < data.length; i++) index[String(data[i][0]).trim()] = i + 2;
}

/* ── run this once from the editor to create the tabs ─────────── */
function setUpTheSheet() {
  sheet(T_STUDENTS, HEAD_STUDENTS);
  sheet(T_PROGRESS, HEAD_PROGRESS);
  sheet(T_LOG, HEAD_LOG);
  sheet(T_LINKS, HEAD_LINKS);
  sheet(T_WORKBOOKS, HEAD_WORKBOOKS);
  sheet(T_SCORES, HEAD_SCORES);
  sheet(T_BATCHES, HEAD_BATCHES);
  sheet(T_REG, HEAD_REG);
  sheet(T_DIAG, HEAD_DIAG);
  sheet(T_ENTRY, HEAD_DIAG);
  var sh = book().getSheetByName(T_STUDENTS);
  if (rows(sh).length === 0) sh.appendRow(['ENT-001', 'First Student', new Date()]);
}


/* ── batches and their timetables ────────────────────────────── */
/* One row per batch per item. Item is s1 … s12, midterm or final.
   Open: "auto" (opens on its date and time), "open" (open now), "closed".
   Dates and times are kept as text so the Sheet never turns them into
   something else; anything the Sheet did turn into a date is read back too. */

function cellText(v, fmt) {
  if (v instanceof Date) {
    try { return Utilities.formatDate(v, Session.getScriptTimeZone(), fmt); } catch (e) { return ''; }
  }
  return String(v || '').trim();
}

function readBatches() {
  var out = {};
  rows(sheet(T_BATCHES, HEAD_BATCHES)).forEach(function (r) {
    var bn = String(r[0] || '').trim(), item = String(r[1] || '').trim();
    if (!bn) return;
    out[bn] = out[bn] || {};
    if (item) out[bn][item] = { date: cellText(r[2], 'yyyy-MM-dd'), time: cellText(r[3], 'HH:mm'),
                                open: String(r[4] || 'auto').trim().toLowerCase() || 'auto' };
  });
  return out;
}

function saveBatch(b) {
  var bn = String(b.batch || '').trim();
  if (!bn) return { ok: false, error: 'The batch needs a name' };
  var items = b.items || [];
  var sh = sheet(T_BATCHES, HEAD_BATCHES);
  var data = rows(sh);
  for (var i = data.length - 1; i >= 0; i--) {             /* replace the whole batch */
    if (String(data[i][0]).trim() === bn) sh.deleteRow(i + 2);
  }
  var now = new Date();
  if (!items.length) items = [{ item: '', date: '', time: '', open: 'auto' }];   /* an empty new batch */
  items.forEach(function (it) {
    sh.appendRow([bn, String(it.item || ''), "'" + String(it.date || ''), "'" + String(it.time || ''),
                  String(it.open || 'auto'), now]);
  });
  if (b.oldName && String(b.oldName).trim() !== bn) {      /* renamed: move its students too */
    deleteBatch({ batch: b.oldName, keepStudents: true });
    var st = sheet(T_STUDENTS, HEAD_STUDENTS), sd = rows(st);
    for (var j = 0; j < sd.length; j++)
      if (String(sd[j][5] || '').trim() === String(b.oldName).trim()) st.getRange(j + 2, 6, 1, 1).setValue(bn);
  }
  return { ok: true, version: VERSION, batches: readBatches() };
}

function deleteBatch(b) {
  var bn = String(b.batch || '').trim();
  var sh = sheet(T_BATCHES, HEAD_BATCHES), data = rows(sh);
  for (var i = data.length - 1; i >= 0; i--) if (String(data[i][0]).trim() === bn) sh.deleteRow(i + 2);
  if (!b.keepStudents) {                                   /* its students go back to "no batch" */
    var st = sheet(T_STUDENTS, HEAD_STUDENTS), sd = rows(st);
    for (var j = 0; j < sd.length; j++)
      if (String(sd[j][5] || '').trim() === bn) st.getRange(j + 2, 6, 1, 1).setValue('');
  }
  return { ok: true, version: VERSION, batches: readBatches() };
}

/* the student's own batch and timetable ride along with the links */
function withBatch(res, code) {
  code = String(code || '').trim().toUpperCase();
  if (!code) return res;
  var row = rows(sheet(T_STUDENTS, HEAD_STUDENTS)).filter(function (r) {
    return String(r[0]).trim().toUpperCase() === code;
  })[0];
  var bn = row ? String(row[5] || '').trim() : '';
  res.batch = bn;
  res.schedule = bn ? (readBatches()[bn] || {}) : null;
  return res;
}
