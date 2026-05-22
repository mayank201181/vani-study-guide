/* ============================================================
   Vani's Study Guide — app logic
   Static, no build step. Progress saved in localStorage.
   ============================================================ */

const SUBJECTS = [window.BIOLOGY, window.CHEMISTRY, window.PHYSICS, window.MATHS].filter(Boolean);

const STORE = {
  name:    'bsg_name',
  done:    'bsg_done',     // JSON array of "subjectId/topicId"
  last:    'bsg_last',     // JSON {s, t}
  mock:    'bsg_mock',     // JSON { [testId]: { mcq:{n:letter}, earned:{partKey:marks} } }
};

/* mock-test data */
const MOCKS = (window.MOCKTESTS && window.MOCKTESTS.subjects) || [];

/* ---------- icons ---------- */
const ICON = {
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 12 10 18 20 6"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 6 15 12 9 18"/></svg>',
  learn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  diagram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
  mnemonic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"/></svg>',
  world: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 0 20 15.3 15.3 0 0 1 0-20z"/></svg>',
  trap:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.1 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.1a2 2 0 0 0-3.4 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',
  cards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="13" height="16" rx="2"/><path d="M8 5V3h13v13h-2"/></svg>',
  exam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h12l4 4v12a0 0 0 0 1 0 0H4z"/><path d="M16 4v4h4"/><path d="M9 13l1.5 1.5L13 12"/><path d="M8 17h8"/></svg>',
};

const SECTIONS = [
  { key:'learn',     label:'Learn',          icon:ICON.learn },
  { key:'diagram',   label:'Diagrams',       icon:ICON.diagram },
  { key:'mnemonics', label:'Mnemonics',      icon:ICON.mnemonic },
  { key:'realWorld', label:'Where it\'s used', icon:ICON.world },
  { key:'mistakes',  label:'Exam traps',     icon:ICON.trap },
  { key:'flashcards',label:'Flashcards',     icon:ICON.cards },
];

/* ---------- storage helpers ---------- */
const getName  = () => localStorage.getItem(STORE.name) || '';
const setName  = n => localStorage.setItem(STORE.name, n);
const getDone  = () => { try { return new Set(JSON.parse(localStorage.getItem(STORE.done) || '[]')); } catch { return new Set(); } };
const saveDone = set => localStorage.setItem(STORE.done, JSON.stringify([...set]));
const getLast  = () => { try { return JSON.parse(localStorage.getItem(STORE.last) || 'null'); } catch { return null; } };
const setLast  = (s,t) => localStorage.setItem(STORE.last, JSON.stringify({s,t}));

const getMockAll = () => { try { return JSON.parse(localStorage.getItem(STORE.mock) || '{}'); } catch { return {}; } };
const getMock    = id => { const a = getMockAll(); return a[id] || { mcq:{}, earned:{} }; };
const saveMock   = (id, st) => { const a = getMockAll(); a[id] = st; localStorage.setItem(STORE.mock, JSON.stringify(a)); };

const tid = (s,t) => `${s}/${t}`;

/* ---------- mock lookups ---------- */
const findMockSubject = id => MOCKS.find(s => s.id === id);
const findMockTest    = (sid, tId) => { const s = findMockSubject(sid); return s && s.tests.find(t => t.id === tId); };
const testMaxMarks    = t => t.questions.reduce((a,q) => a + q.marks, 0);
function testScore(t){
  const st = getMock(t.id);
  let earned = 0;
  t.questions.forEach(q => {
    if (q.type === 'mcq') { if (st.mcq[q.n] && st.mcq[q.n] === q.answer) earned += q.marks; }
    else (q.parts||[]).forEach(p => { const k = q.n + p.l; if (st.earned[k] != null) earned += st.earned[k]; });
  });
  return { earned, total: testMaxMarks(t), pct: Math.round(earned / testMaxMarks(t) * 100) };
}
function testAttempted(t){
  const st = getMock(t.id);
  return Object.keys(st.mcq).length > 0 || Object.keys(st.earned).length > 0;
}

/* ---------- lookups ---------- */
const findSubject = id => SUBJECTS.find(s => s.id === id);
const findTopic   = (sid,tid_) => { const s = findSubject(sid); return s && s.topics.find(t => t.id === tid_); };
const allTopics   = () => SUBJECTS.flatMap(s => s.topics.map(t => ({s, t})));

function subjectProgress(s){
  const done = getDone();
  const d = s.topics.filter(t => done.has(tid(s.id, t.id))).length;
  return { done:d, total:s.topics.length, pct: s.topics.length ? Math.round(d/s.topics.length*100) : 0 };
}
function overallProgress(){
  const done = getDone();
  const total = allTopics().length;
  const d = allTopics().filter(({s,t}) => done.has(tid(s.id,t.id))).length;
  return { done:d, total, pct: total ? Math.round(d/total*100) : 0 };
}

/* ---------- escaping ---------- */
const esc = str => String(str).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ============================================================
   Boot
   ============================================================ */
function boot(){
  if (!getName()) {
    document.getElementById('name-gate').classList.remove('hidden');
    document.getElementById('name-input').focus();
  } else {
    startApp();
  }
  document.getElementById('name-form').addEventListener('submit', e => {
    e.preventDefault();
    const v = document.getElementById('name-input').value.trim();
    if (!v) return;
    setName(v);
    document.getElementById('name-gate').classList.add('hidden');
    startApp();
  });
}

function startApp(){
  document.getElementById('app').classList.remove('hidden');
  document.getElementById('greeting').textContent = `Hi, ${getName()}!`;
  document.querySelectorAll('[data-nav]').forEach(b => b.addEventListener('click', () => go(b.dataset.nav)));
  document.getElementById('reset-btn').addEventListener('click', () => {
    if (confirm('Reset your name and all progress? This cannot be undone.')) {
      localStorage.removeItem(STORE.name);
      localStorage.removeItem(STORE.done);
      localStorage.removeItem(STORE.last);
      location.hash = '';
      location.reload();
    }
  });
  window.addEventListener('hashchange', router);
  if (!location.hash) location.hash = '#/home';
  else router();
}

const go = hash => { location.hash = hash; };

/* ============================================================
   Router
   ============================================================ */
function router(){
  updateOverall();
  const parts = location.hash.replace(/^#\//,'').split('/').filter(Boolean);
  window.scrollTo(0,0);
  if (parts[0] === 'subject' && parts[1]) return renderSubject(parts[1]);
  if (parts[0] === 'topic' && parts[1] && parts[2]) return renderTopic(parts[1], parts[2], parts[3] || 'learn');
  if (parts[0] === 'mocks') return renderMockHome();
  if (parts[0] === 'mock' && parts[1] && parts[2]) return renderMockTest(parts[1], parts[2]);
  if (parts[0] === 'mock' && parts[1]) return renderMockSubject(parts[1]);
  renderHome();
}

function updateOverall(){
  const o = overallProgress();
  document.getElementById('overall-fill').style.width = o.pct + '%';
  document.getElementById('overall-pct').textContent = o.pct + '%';
}

/* ============================================================
   Home
   ============================================================ */
function renderHome(){
  const last = getLast();
  const lastTopic = last && findTopic(last.s, last.t);
  const lastSubj = last && findSubject(last.s);

  const cards = SUBJECTS.map(s => {
    const p = subjectProgress(s);
    return `
      <button class="subject-card" data-nav="#/subject/${s.id}" style="--subj:${s.color};--subj-soft:${s.soft}">
        <div class="sc-top">
          <span class="sc-icon" style="background:${s.color}">${s.icon}</span>
          <div>
            <div class="sc-name">${esc(s.name)}</div>
            <div class="sc-count">${s.topics.length} topics${s.note ? ' · ' + esc(s.note) : ''}</div>
          </div>
        </div>
        <p class="sc-blurb">${esc(s.blurb)}</p>
        <div class="sc-progress"><span style="width:${p.pct}%;background:${s.color}"></span></div>
        <div class="sc-pct" style="color:${s.color}">${p.done}/${p.total} done · ${p.pct}%</div>
      </button>`;
  }).join('');

  const resume = lastTopic ? `
    <div class="resume-card">
      <div>
        <div class="rc-label">Pick up where you left off</div>
        <div class="rc-title">${esc(lastSubj.name)} — ${esc(lastTopic.name)}</div>
      </div>
      <button data-nav="#/topic/${last.s}/${last.t}">Resume →</button>
    </div>` : '';

  view().innerHTML = `
    <section class="hero">
      <h1>Hi ${esc(getName())} — let's revise</h1>
      <p>Pick a subject below. Each topic has notes, diagrams, mnemonics, real-world uses, exam traps and flashcards.</p>
    </section>
    ${resume}
    <div class="section-label">Your subjects</div>
    <div class="subject-grid">${cards}</div>
    ${MOCKS.length ? `
    <div class="section-label">Test yourself</div>
    <button class="mock-promo" data-nav="#/mocks">
      <span class="mp-icon">${ICON.exam}</span>
      <span class="mp-body">
        <span class="mp-title">Mock Tests</span>
        <span class="mp-sub">Exam-style practice papers for Physics, Chemistry &amp; Biology — answer, reveal the mark scheme and score yourself.</span>
      </span>
      <span class="tr-arrow">${ICON.arrow}</span>
    </button>` : ''}
  `;
  bindNav();
}

/* ============================================================
   Subject (topic list)
   ============================================================ */
function renderSubject(sid){
  const s = findSubject(sid);
  if (!s) return renderHome();
  const done = getDone();
  const p = subjectProgress(s);

  const rows = s.topics.map(t => {
    const isDone = done.has(tid(s.id, t.id));
    const badge = t.badge ? `<span class="badge">${esc(t.badge)}</span>` : '';
    return `
      <button class="topic-row" data-nav="#/topic/${s.id}/${t.id}">
        <span class="topic-check ${isDone?'done':''}">${ICON.check}</span>
        <span class="tr-body">
          <span class="tr-name">${esc(t.name)}${badge}</span>
          <div class="tr-blurb">${esc(t.blurb || '')}</div>
        </span>
        <span class="tr-arrow">${ICON.arrow}</span>
      </button>`;
  }).join('');

  view().innerHTML = `
    <div class="crumb"><a data-nav="#/home">Home</a><span class="sep">/</span><span>${esc(s.name)}</span></div>
    <div class="subject-head" style="--subj:${s.color};--subj-soft:${s.soft}">
      <span class="sc-icon" style="background:${s.color}">${s.icon}</span>
      <div>
        <h1>${esc(s.name)}</h1>
        <div class="sh-sub">${p.done}/${p.total} topics complete · ${p.pct}%</div>
      </div>
    </div>
    <div class="topic-list">${rows}</div>
  `;
  bindNav();
}

/* ============================================================
   Topic
   ============================================================ */
let FLASH_STATE = { i:0, flipped:false };

function renderTopic(sid, t_id, tab){
  const s = findSubject(sid);
  const t = findTopic(sid, t_id);
  if (!s || !t) return renderHome();
  setLast(sid, t_id);

  const valid = SECTIONS.filter(sec => hasSection(t, sec.key));
  if (!valid.find(v => v.key === tab)) tab = valid[0].key;

  const tabsHtml = valid.map(sec => `
    <button class="tab ${sec.key===tab?'active':''}" data-nav="#/topic/${sid}/${t_id}/${sec.key}">
      ${sec.icon}<span>${sec.label}</span>
    </button>`).join('');

  const done = getDone();
  const isDone = done.has(tid(sid,t_id));
  const idx = s.topics.findIndex(x => x.id === t_id);
  const next = s.topics[idx+1];

  view().innerHTML = `
    <div style="--subj:${s.color};--subj-soft:${s.soft}">
      <div class="crumb">
        <a data-nav="#/home">Home</a><span class="sep">/</span>
        <a data-nav="#/subject/${sid}">${esc(s.name)}</a><span class="sep">/</span>
        <span>${esc(t.name)}</span>
      </div>
      <h1 class="topic-title">${esc(t.name)}</h1>
      <p class="topic-sub">${esc(t.blurb || '')}</p>
      <div class="tabs">${tabsHtml}</div>
      <div class="panel" id="panel"></div>
      <div class="done-bar">
        <button class="mark-btn ${isDone?'done':''}" id="mark-btn">
          ${ICON.check}<span>${isDone ? 'Completed — well done!' : 'Mark this topic as done'}</span>
        </button>
        ${next ? `<a class="next-link" data-nav="#/topic/${sid}/${next.id}">Next: ${esc(next.name)} →</a>`
               : `<a class="next-link" data-nav="#/subject/${sid}">Back to ${esc(s.name)} →</a>`}
      </div>
    </div>
  `;

  renderPanel(t, tab, s);
  bindNav();

  document.getElementById('mark-btn').addEventListener('click', () => {
    const d = getDone();
    const id = tid(sid,t_id);
    if (d.has(id)) d.delete(id); else d.add(id);
    saveDone(d);
    renderTopic(sid, t_id, tab);
  });
}

function hasSection(t, key){
  const v = t[key];
  return v && (typeof v === 'string' ? v.trim() : v.length);
}

function renderPanel(t, tab, s){
  const p = document.getElementById('panel');
  if (tab === 'learn')      p.innerHTML = `<div class="prose">${t.learn}</div>`;
  else if (tab === 'diagram')   p.innerHTML = `<div class="diagram-wrap">${(t.diagram||[]).map(d => `<figure class="figure">${d.svg}<figcaption>${esc(d.caption)}</figcaption></figure>`).join('')}</div>`;
  else if (tab === 'mnemonics') p.innerHTML = (t.mnemonics||[]).map(m => `<div class="mnemonic"><div class="mn-title">${esc(m.title)}</div><div class="mn-text">${m.text}</div></div>`).join('');
  else if (tab === 'realWorld') p.innerHTML = (t.realWorld||[]).map(r => `<div class="rw-item"><span class="rw-dot">${ICON.world}</span><div class="rw-body"><div class="rw-title">${esc(r.title)}</div><div class="rw-text">${r.text}</div></div></div>`).join('');
  else if (tab === 'mistakes')  p.innerHTML = (t.mistakes||[]).map(m => `<div class="mistake"><span class="mk-x">!</span><div class="mk-text">${m}</div></div>`).join('');
  else if (tab === 'flashcards') renderFlashcards(p, t, s);
}

/* ---------- Flashcards ---------- */
function renderFlashcards(p, t, s){
  FLASH_STATE = { i:0, flipped:false };
  const cards = t.flashcards || [];
  p.innerHTML = `
    <div class="flash-head">
      <div class="fh-count" id="fh-count"></div>
      <div style="font-size:13px;color:var(--ink-soft);font-weight:700">Tap card to flip</div>
    </div>
    <div class="flashcard" id="flashcard">
      <div class="flash-inner">
        <div class="flash-face flash-front"><div class="flash-tag">Question</div><div class="flash-q" id="flash-q"></div><div class="flash-hint">Tap to reveal the answer</div></div>
        <div class="flash-face flash-back"><div class="flash-tag">Answer</div><div class="flash-a" id="flash-a"></div></div>
      </div>
    </div>
    <div class="flash-controls">
      <button id="fc-prev">← Previous</button>
      <button id="fc-shuffle">Shuffle</button>
      <button id="fc-next">Next →</button>
    </div>
  `;
  let order = cards.map((_,i)=>i);

  function draw(){
    const c = cards[order[FLASH_STATE.i]];
    document.getElementById('flash-q').innerHTML = c.q;
    document.getElementById('flash-a').innerHTML = c.a;
    document.getElementById('fh-count').textContent = `Card ${FLASH_STATE.i+1} of ${cards.length}`;
    const fc = document.getElementById('flashcard');
    fc.classList.remove('flipped'); FLASH_STATE.flipped = false;
    document.getElementById('fc-prev').disabled = FLASH_STATE.i===0;
    document.getElementById('fc-next').disabled = FLASH_STATE.i===cards.length-1;
  }
  document.getElementById('flashcard').addEventListener('click', () => {
    FLASH_STATE.flipped = !FLASH_STATE.flipped;
    document.getElementById('flashcard').classList.toggle('flipped', FLASH_STATE.flipped);
  });
  document.getElementById('fc-prev').addEventListener('click', () => { if(FLASH_STATE.i>0){FLASH_STATE.i--;draw();} });
  document.getElementById('fc-next').addEventListener('click', () => { if(FLASH_STATE.i<cards.length-1){FLASH_STATE.i++;draw();} });
  document.getElementById('fc-shuffle').addEventListener('click', () => {
    for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
    FLASH_STATE.i=0; draw();
  });
  draw();
}

/* ============================================================
   Mock Tests
   ============================================================ */
function mockIcon(sid){ const s = findSubject(sid); return (s && s.icon) || ICON.exam; }

function renderMockHome(){
  const cards = MOCKS.map(s => {
    const attempted = s.tests.filter(testAttempted).length;
    return `
      <button class="subject-card" data-nav="#/mock/${s.id}" style="--subj:${s.color};--subj-soft:${s.soft}">
        <div class="sc-top">
          <span class="sc-icon" style="background:${s.color}">${mockIcon(s.id)}</span>
          <div><div class="sc-name">${esc(s.name)}</div><div class="sc-count">${s.tests.length} papers</div></div>
        </div>
        <p class="sc-blurb">Exam-style practice papers with full mark schemes.</p>
        <div class="sc-pct" style="color:${s.color}">${attempted}/${s.tests.length} attempted</div>
      </button>`;
  }).join('');
  view().innerHTML = `
    <div class="crumb"><a data-nav="#/home">Home</a><span class="sep">/</span><span>Mock Tests</span></div>
    <section class="hero">
      <h1>Mock Tests</h1>
      <p>Pick a subject, choose a paper, then work through the questions. Reveal the mark scheme to check your answers and watch your score build up. Everything is saved on this device.</p>
    </section>
    <div class="subject-grid">${cards}</div>`;
  bindNav();
}

function renderMockSubject(sid){
  const s = findMockSubject(sid);
  if (!s) return renderMockHome();
  const rows = s.tests.map(t => {
    const att = testAttempted(t);
    const sc = testScore(t);
    const score = att ? `<span class="mt-score">${sc.earned}/${sc.total} · ${sc.pct}%</span>` : '';
    return `
      <button class="topic-row mock-row" data-nav="#/mock/${sid}/${t.id}">
        <span class="mt-tier mt-${t.tier.toLowerCase()}">${esc(t.tier)}</span>
        <span class="tr-body">
          <span class="tr-name">${esc(t.name)}</span>
          <div class="tr-blurb">${testMaxMarks(t)} marks · ~${t.timeMin} min</div>
        </span>
        ${score}
        <span class="tr-arrow">${ICON.arrow}</span>
      </button>`;
  }).join('');
  view().innerHTML = `
    <div class="crumb"><a data-nav="#/home">Home</a><span class="sep">/</span><a data-nav="#/mocks">Mock Tests</a><span class="sep">/</span><span>${esc(s.name)}</span></div>
    <div class="subject-head" style="--subj:${s.color};--subj-soft:${s.soft}">
      <span class="sc-icon" style="background:${s.color}">${mockIcon(s.id)}</span>
      <div><h1>${esc(s.name)} — Mock Tests</h1><div class="sh-sub">${s.tests.length} practice papers</div></div>
    </div>
    <div class="topic-list">${rows}</div>`;
  bindNav();
}

function renderMockTest(sid, tId){
  const s = findMockSubject(sid);
  const t = findMockTest(sid, tId);
  if (!s || !t) return renderMockHome();
  const kidOf = x => x.replace(/[^a-z0-9]/gi, '_');

  const qHtml = t.questions.map(q => {
    if (q.type === 'mcq') {
      const opts = q.options.map(o =>
        `<button class="mcq-opt" data-qn="${q.n}" data-l="${o.l}"><span class="mcq-let">${o.l}</span><span>${esc(o.t)}</span></button>`).join('');
      return `
        <div class="mq" id="mq_${q.n}">
          <div class="mq-head"><span class="mq-n">${q.n}</span><div class="mq-stem">${esc(q.stem)}</div><span class="mq-marks">[${q.marks}]</span></div>
          <div class="mcq-opts" data-mcq="${q.n}">${opts}</div>
          <div class="mcq-fb" id="fb_${q.n}"></div>
        </div>`;
    }
    const parts = q.parts.map(p => {
      const k = q.n + p.l, kid = kidOf(k);
      const scheme = p.scheme.map(x => `<li>${esc(x)}</li>`).join('');
      let btns = '';
      for (let m = 0; m <= p.marks; m++) btns += `<button class="mk-btn" data-k="${k}" data-m="${m}">${m}</button>`;
      return `
        <div class="mq-part">
          <div class="mq-part-head"><span class="mq-pl">${esc(p.l)}</span><div class="mq-prompt">${esc(p.prompt)}${p.calc ? ' <span class="calc-tag">calc</span>' : ''}</div><span class="mq-marks">[${p.marks}]</span></div>
          <textarea class="mq-answer" rows="${p.marks >= 5 ? 5 : 2}" placeholder="Write your answer here (optional)…"></textarea>
          <button class="reveal-btn" data-reveal="${kid}">Reveal mark scheme</button>
          <div class="scheme" id="scheme_${kid}" hidden>
            <div class="scheme-title">Mark scheme</div><ul>${scheme}</ul>
            <div class="selfmark"><span>How many marks did you get?</span><div class="mk-row" data-mkrow="${kid}">${btns}</div></div>
          </div>
        </div>`;
    }).join('');
    return `
      <div class="mq" id="mq_${q.n}">
        <div class="mq-head"><span class="mq-n">${q.n}</span><div class="mq-stem">${esc(q.stem || '')}</div><span class="mq-marks">[${q.marks}]</span></div>
        ${q.context ? `<div class="mq-context">${q.context}</div>` : ''}
        ${parts}
      </div>`;
  }).join('');

  view().innerHTML = `
    <div class="crumb"><a data-nav="#/home">Home</a><span class="sep">/</span><a data-nav="#/mocks">Mock Tests</a><span class="sep">/</span><a data-nav="#/mock/${sid}">${esc(s.name)}</a><span class="sep">/</span><span>${esc(t.name)}</span></div>
    <div style="--subj:${s.color};--subj-soft:${s.soft}">
      <div class="mock-test-head">
        <h1>${esc(t.name)} <span class="mt-tier mt-${t.tier.toLowerCase()}">${esc(t.tier)}</span></h1>
        <p class="topic-sub">${esc(t.intro)} &nbsp;·&nbsp; ${testMaxMarks(t)} marks &nbsp;·&nbsp; ~${t.timeMin} min</p>
      </div>
      <div class="scorebar">
        <div class="sb-left"><span class="sb-num"><b id="mock-earned">0</b> / <span id="mock-total">${testMaxMarks(t)}</span></span><span class="sb-pct" id="mock-pct">0%</span></div>
        <div class="sb-bar"><span id="mock-fill"></span></div>
        <div class="sb-actions"><button class="ghost-btn" id="reveal-all">Reveal all answers</button><button class="ghost-btn" id="reset-test">Reset paper</button></div>
      </div>
      <div class="mq-list">${qHtml}</div>
      <div class="done-bar"><a class="next-link" data-nav="#/mock/${sid}">← Back to ${esc(s.name)} papers</a></div>
    </div>`;

  function setScore(){
    const sc = testScore(t);
    document.getElementById('mock-earned').textContent = sc.earned;
    document.getElementById('mock-pct').textContent = sc.pct + '%';
    document.getElementById('mock-fill').style.width = sc.pct + '%';
  }
  function showMcq(q, reveal){
    const sel = getMock(t.id).mcq[q.n];
    if (!sel && !reveal) return;
    const wrap = document.querySelector(`.mcq-opts[data-mcq="${q.n}"]`);
    wrap.querySelectorAll('.mcq-opt').forEach(b => {
      b.classList.remove('correct','wrong','chosen');
      if (b.dataset.l === q.answer) b.classList.add('correct');
      if (sel && b.dataset.l === sel && sel !== q.answer) b.classList.add('wrong');
      if (sel && b.dataset.l === sel) b.classList.add('chosen');
    });
    const fb = document.getElementById('fb_' + q.n);
    if (sel) {
      const right = sel === q.answer;
      fb.innerHTML = `<div class="fb ${right ? 'fb-right' : 'fb-wrong'}">${right ? '✓ Correct! ' : '✗ The correct answer is ' + q.answer + '. '}${esc(q.explain)}</div>`;
    } else if (reveal) {
      fb.innerHTML = `<div class="fb fb-right">Answer: ${q.answer}. ${esc(q.explain)}</div>`;
    }
  }

  // MCQ option clicks
  view().querySelectorAll('.mcq-opt').forEach(b => {
    b.onclick = () => {
      const qn = +b.dataset.qn, q = t.questions.find(x => x.n === qn);
      const st = getMock(t.id); st.mcq[qn] = b.dataset.l; saveMock(t.id, st);
      showMcq(q, false); setScore();
    };
  });
  // Reveal mark scheme
  view().querySelectorAll('.reveal-btn').forEach(b => {
    b.onclick = () => { document.getElementById('scheme_' + b.dataset.reveal).hidden = false; b.style.display = 'none'; };
  });
  // Self-mark
  view().querySelectorAll('.mk-btn').forEach(b => {
    b.onclick = () => {
      const st = getMock(t.id); st.earned[b.dataset.k] = +b.dataset.m; saveMock(t.id, st);
      b.parentElement.querySelectorAll('.mk-btn').forEach(x => x.classList.toggle('sel', x === b));
      setScore();
    };
  });
  // Reveal all
  document.getElementById('reveal-all').onclick = () => {
    view().querySelectorAll('.scheme').forEach(sc => sc.hidden = false);
    view().querySelectorAll('.reveal-btn').forEach(b => b.style.display = 'none');
    t.questions.forEach(q => { if (q.type === 'mcq') showMcq(q, true); });
  };
  // Reset
  document.getElementById('reset-test').onclick = () => {
    if (confirm('Clear all your answers and score for this paper?')) {
      const a = getMockAll(); delete a[t.id]; localStorage.setItem(STORE.mock, JSON.stringify(a));
      renderMockTest(sid, tId);
    }
  };

  // Restore saved state
  const st = getMock(t.id);
  t.questions.forEach(q => {
    if (q.type === 'mcq') { if (st.mcq[q.n]) showMcq(q, false); return; }
    q.parts.forEach(p => {
      const k = q.n + p.l, kid = kidOf(k);
      if (st.earned[k] != null) {
        const scEl = document.getElementById('scheme_' + kid);
        if (scEl) scEl.hidden = false;
        const rb = view().querySelector(`.reveal-btn[data-reveal="${kid}"]`);
        if (rb) rb.style.display = 'none';
        const row = view().querySelector(`.mk-row[data-mkrow="${kid}"]`);
        if (row) row.querySelectorAll('.mk-btn').forEach(x => x.classList.toggle('sel', +x.dataset.m === st.earned[k]));
      }
    });
  });
  setScore();
  bindNav();
}

/* ---------- helpers ---------- */
function view(){ return document.getElementById('view'); }
function bindNav(){ document.querySelectorAll('[data-nav]').forEach(b => { b.onclick = () => go(b.dataset.nav); }); }

boot();
