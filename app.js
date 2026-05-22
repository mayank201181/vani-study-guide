/* ============================================================
   Bonnie's Study Guide — app logic
   Static, no build step. Progress saved in localStorage.
   ============================================================ */

const SUBJECTS = [window.BIOLOGY, window.CHEMISTRY, window.PHYSICS, window.MATHS].filter(Boolean);

const STORE = {
  name:    'bsg_name',
  done:    'bsg_done',     // JSON array of "subjectId/topicId"
  last:    'bsg_last',     // JSON {s, t}
};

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

const tid = (s,t) => `${s}/${t}`;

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

/* ---------- helpers ---------- */
function view(){ return document.getElementById('view'); }
function bindNav(){ document.querySelectorAll('[data-nav]').forEach(b => { b.onclick = () => go(b.dataset.nav); }); }

boot();
