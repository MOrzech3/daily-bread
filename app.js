{
/* ---------- sections, arcade games ---------- */
const SECS = [
  {id:'torah',   a:'Law',   n:'Torah (the Law)',   t:'OT', c:'#2343b0'},
  {id:'history', a:'Hist', n:'History',           t:'OT', c:'#17707f'},
  {id:'wisdom',  a:'Wis',  n:'Wisdom and poetry', t:'OT', c:'#9c5414'},
  {id:'major',   a:'Major',   n:'Major prophets',    t:'OT', c:'#8e2c48'},
  {id:'minor',   a:'Minor',   n:'Minor prophets',    t:'OT', c:'#b8361b'},
  {id:'gospels', a:'Gosp', n:'Gospels',           t:'NT', c:'#d23c22'},
  {id:'acts',    a:'Acts',    n:'Acts',              t:'NT', c:'#9a6400'},
  {id:'paul',    a:'Paul',    n:"Paul's letters",    t:'NT', c:'#3352c4'},
  {id:'general', a:'Gen', n:'General letters',   t:'NT', c:'#1f6f5c'},
  {id:'rev',     a:'Rev',     n:'Revelation',        t:'NT', c:'#6a3399'}
];

const GAMES = [
  {id:'prophets', t:'Prophets and their messages', d:'Match each prophet to the message or vision they are remembered for.', c:'#8e2c48', pairs:[
    ['Isaiah','Swords beaten into plowshares'],
    ['Jeremiah','A new covenant written on the heart'],
    ['Ezekiel','A valley of dry bones comes to life'],
    ['Daniel','Found unharmed in the lions’ den'],
    ['Hosea','God’s faithful love for an unfaithful people'],
    ['Joel','God’s spirit poured out on all flesh'],
    ['Amos','Let justice roll down like waters'],
    ['Jonah','Sent to cry out against Nineveh’s wickedness'],
    ['Micah','Do justice, love kindness, walk humbly'],
    ['Habakkuk','The righteous live by their faith'],
    ['Haggai','Rebuild the house of the LORD'],
    ['Zechariah','Your king comes, humble and riding on a donkey'],
    ['Malachi','Elijah will be sent before the day of the LORD'],
    ['Obadiah','The pride of Edom will be brought low'],
    ['Nahum','The fall of Nineveh'],
    ['Zephaniah','God will rejoice over you with singing']
  ]},
  {id:'letters', t:'Verses and Paul’s letters', d:'Match a well-known verse (NRSV) to the letter of Paul it comes from.', c:'#3352c4', pairs:[
    ['“All things work together for good for those who love God”','Romans'],
    ['“Faith, hope, and love abide, these three”','1 Corinthians'],
    ['“My grace is sufficient for you”','2 Corinthians'],
    ['“The fruit of the Spirit is love, joy, peace…”','Galatians'],
    ['“By grace you have been saved through faith”','Ephesians'],
    ['“I can do all things through him who strengthens me”','Philippians'],
    ['“Clothe yourselves with love, which binds everything together”','Colossians'],
    ['“Rejoice always, pray without ceasing”','1 Thessalonians'],
    ['“Do not be weary in doing what is right”','2 Thessalonians'],
    ['“Let no one despise your youth”','1 Timothy'],
    ['“I have fought the good fight, I have finished the race”','2 Timothy'],
    ['“The grace of God has appeared, bringing salvation to all”','Titus'],
    ['“No longer as a slave but more than a slave, a beloved brother”','Philemon']
  ]},
  {id:'people', t:'Who’s who', d:'Match each person to what they did.', c:'#17707f', pairs:[
    ['Abraham','Set out from Haran with God’s promise of a great nation'],
    ['Moses','Led Israel out of slavery in Egypt'],
    ['Miriam','Led the women in song after crossing the sea'],
    ['Deborah','A prophet and judge who led Israel to victory'],
    ['Ruth','Told Naomi, “Where you go, I will go”'],
    ['Hannah','Prayed for a son and gave Samuel to serve the LORD'],
    ['David','Defeated Goliath with a stone from his sling'],
    ['Esther','A queen who said, “If I perish, I perish”'],
    ['Nehemiah','Rebuilt Jerusalem’s walls in fifty-two days'],
    ['Mary Magdalene','Went to Jesus’ tomb early on the first day of the week'],
    ['Peter','Preached to the crowds at Pentecost'],
    ['Lydia','Believed Paul’s message in Philippi'],
    ['Paul','Met the risen Jesus on the road to Damascus'],
    ['Barnabas','Was sent out with Paul from Antioch']
  ]},
  {id:'places', t:'Where did it happen?', d:'Match each place to the event that happened there.', c:'#9a6400', pairs:[
    ['Eden','Where the LORD God planted a garden'],
    ['Mount Sinai','God gives the Ten Commandments'],
    ['Jericho','The walls fall at the people’s shout'],
    ['Mount Carmel','Elijah faces the prophets of Baal'],
    ['Babylon','Ezekiel sees God’s glory among the exiles'],
    ['Nineveh','A whole city fasts after Jonah’s warning'],
    ['Bethlehem','Jesus is born and laid in a manger'],
    ['Cana','Jesus turns water into wine'],
    ['Emmaus','Two disciples recognize Jesus breaking bread'],
    ['Patmos','John sees the visions of Revelation']
  ]},
  // Advanced-only games: every pair comes from an Advanced lesson's reading.
  {id:'said', adv:true, t:'Who said it?', d:'Advanced: match each saying to the person who spoke it.', c:'#6a3399', pairs:[
    ['“I will not let you go, unless you bless me”','Jacob'],
    ['“God himself will provide the lamb”','Abraham'],
    ['“The LORD forbid that I should give you my ancestral inheritance”','Naboth'],
    ['“There are more with us than there are with them”','Elisha'],
    ['“We do not know what to do, but our eyes are on you”','Jehoshaphat'],
    ['“What is your servant, that you should look upon a dead dog such as I?”','Mephibosheth'],
    ['“Lord, do not hold this sin against them”','Stephen'],
    ['“Half of my possessions I will give to the poor”','Zacchaeus'],
    ['“My soul magnifies the Lord”','Mary'],
    ['“Master, now you are dismissing your servant in peace”','Simeon'],
    ['“My teacher, let me see again”','Bartimaeus'],
    ['“The Lord rebuke you!”','Michael the archangel']
  ]},
  {id:'signs', adv:true, t:'Signs and symbols', d:'Advanced: match each sign or symbol to what it showed.', c:'#1f6f5c', pairs:[
    ['A bronze serpent on a pole','Whoever was bitten and looked at it lived'],
    ['Manna','Bread from heaven the people called “What is it?”'],
    ['The jubilee trumpet','Liberty proclaimed throughout the land'],
    ['A sandal handed over','The nearer relative gives up his right'],
    ['A deed sealed in an earthenware jar','Fields will again be bought in this land'],
    ['The river flowing from the temple','Trees whose leaves are for healing'],
    ['A stone cut out, not by human hands','Becomes a mountain that fills the whole earth'],
    ['Wild olive shoots grafted in','Gentile believers share the rich root'],
    ['A Lamb standing as if slaughtered','The one worthy to open the scroll'],
    ['A woman clothed with the sun','Wears a crown of twelve stars']
  ]}
];

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => ymd(new Date());
const daysAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return ymd(d); };

const BOOKS = [...(window.OT || []), ...(window.NT || [])];
const ADVL = window.ADV || {};
BOOKS.forEach(b => {
  b.sec = SECS.find(s => s.id === b.s);
  b.l.forEach((l, i) => { l.id = b.id + '-' + (i + 1); l.book = b; });
  // Advanced lessons come after the standard ones and only show in Advanced mode.
  b.al = ADVL[b.id] || [];
  b.al.forEach((l, i) => { l.id = b.id + '-a' + (i + 1); l.book = b; l.adv = true; });
});
const ALL = BOOKS.flatMap(b => [...b.l, ...b.al]);
const LID = new Set(ALL.map(l => l.id));
const byBook = Object.fromEntries(BOOKS.map(b => [b.id, b]));
const byLesson = Object.fromEntries(ALL.map(l => [l.id, l]));
const byGame = Object.fromEntries(GAMES.map(g => [g.id, g]));

/* ---------- Standard / Advanced ---------- */
const MODE_KEY = 'daily-bread-mode';
let mode = 'std';
try { if (localStorage.getItem(MODE_KEY) === 'adv') mode = 'adv'; } catch (e) {}
const adv = () => mode === 'adv';
const lessonsOf = b => adv() ? [...b.l, ...b.al] : b.l;
const active = () => BOOKS.flatMap(lessonsOf);
const gamesOn = () => GAMES.filter(g => !g.adv || adv());
const sealColor = b => adv() ? '#a8740f' : b.sec.c;
const track = (n, p) => { try { if (window.dbTrack) window.dbTrack(n, p); } catch (e) {} };
function setMode(m) {
  if (m === mode) return;
  track('mode_switch', {to: m, from: mode});
  mode = m;
  try { localStorage.setItem(MODE_KEY, m); } catch (e) {}
  modeButtons();
  render(false);
}
function modeButtons() {
  document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
  document.documentElement.dataset.level = mode;
}
document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => setMode(b.dataset.mode));
modeButtons();

/* ---------- icons ---------- */
const ICON = {
  check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  book:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5c3-1.3 6-1.3 9 .5 3-1.8 6-1.8 9-.5V19c-3-1.3-6-1.3-9 .5-3-1.8-6-1.8-9-.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 6v13.5" stroke="currentColor" stroke-width="2"/></svg>',
  up:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  down:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  speak:'<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
};
const star = on => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" fill="${on ? 'var(--gold)' : 'var(--line)'}"/></svg>`;
const stars = (n, label) => `<span class="stars" role="img" aria-label="${n} of 3 stars${label ? ' ' + label : ''}">${[1,2,3].map(i => star(i <= n)).join('')}</span>`;

function seal(text, color, earned, cls = '') {
  const pts = [];
  for (let i = 0; i < 28; i++) { const r = i % 2 ? 44 : 48, a = i * Math.PI / 14; pts.push((50 + r * Math.cos(a)).toFixed(1) + ',' + (50 + r * Math.sin(a)).toFixed(1)); }
  const t = esc(text), fs = text.length > 5 ? 15 : text.length > 3 ? 19 : 24;
  if (!earned) return `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true"><polygon points="${pts.join(' ')}" fill="none" stroke="var(--line)" stroke-width="3" stroke-dasharray="4 4"/><circle cx="50" cy="50" r="33" fill="var(--panel)"/><text x="50" y="50" dy=".35em" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="800" font-size="${fs}" fill="var(--soft)">${t}</text></svg>`;
  return `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true"><path d="M30 80l-8 18 12-4 6 8 6-20zM70 80l8 18-12-4-6 8-6-20z" fill="${color}" opacity=".8"/><polygon points="${pts.join(' ')}" fill="${color}"/><circle cx="50" cy="50" r="36" fill="none" stroke="var(--gold)" stroke-width="3"/><circle cx="50" cy="50" r="31" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.5"/><path d="M24 36a30 30 0 0118-17" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/><text x="50" y="50" dy=".35em" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="800" font-size="${fs}" fill="#fff">${t}</text></svg>`;
}

/* ---------- progress state ---------- */
const KEY = 'scroll-and-seal-v1';
const blank = () => ({v:1, done:{}, arc:{}, days:[]});
const norm = r => ({v:1, done:(r && r.done) || {}, arc:(r && r.arc) || {}, days:Array.isArray(r && r.days) ? r.days.slice() : []});
let S = blank();
try { const r = JSON.parse(localStorage.getItem(KEY)); if (r) S = norm(r); } catch (e) {}

function merge(a, b) {
  const o = blank();
  for (const k of new Set([...Object.keys(a.done), ...Object.keys(b.done)])) {
    const x = a.done[k], y = b.done[k];
    o.done[k] = !x ? y : !y ? x : {s:Math.max(x.s, y.s), at:x.at > y.at ? x.at : y.at};
  }
  for (const k of new Set([...Object.keys(a.arc), ...Object.keys(b.arc)])) o.arc[k] = Math.max(a.arc[k] || 0, b.arc[k] || 0);
  o.days = [...new Set([...a.days, ...b.days])].sort();
  return o;
}

let ref = null, ready = false, chain = Promise.resolve();
function saveLocal() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function save() {
  saveLocal();
  if (ready && ref) { const data = JSON.parse(JSON.stringify(S)); chain = chain.then(() => ref.set(data)).catch(() => {}); }
}
function setSync(t) { const el = $('#sync'); if (el) el.textContent = t; }

async function connect() {
  const c = window.claude;
  if (!c || !c.use) return;
  try {
    const db = await c.use('db'), u = await c.use('user');
    if (!db || !u) return;
    const id = await u.id();
    if (!id) return;
    ref = db.doc('data/users/' + id + '/progress');
    let timer;
    const snap = await Promise.race([ref.get(), new Promise((_, j) => { timer = setTimeout(() => j(new Error('timeout')), 10000); })]);
    clearTimeout(timer);
    if (snap.metadata && snap.metadata.fromCache) return;
    if (snap.exists) S = merge(S, norm(snap.data()));
    saveLocal();
    try {
      jref = db.doc('data/users/' + id + '/journal');
      const js = await jref.get();
      if (js.exists) J = jMerge(J, js.data());
    } catch (e) { jref = null; }
    ready = true;
    save(); jSave();
    if (!/^(lesson|game|journal)-/.test(route())) render(false);
    setSync('Progress is saved to your Claude account, so it follows you to other devices.');
  } catch (e) {}
}

const isDone = id => !!S.done[id];
const starsOf = id => (S.done[id] && S.done[id].s) || 0;
const bookCount = b => lessonsOf(b).filter(l => isDone(l.id)).length;
const bookDone = b => bookCount(b) === lessonsOf(b).length;
const secBooks = s => BOOKS.filter(b => b.s === s.id);
const secDone = s => secBooks(s).every(bookDone);
const doneCount = () => active().filter(l => isDone(l.id)).length;
const xp = () => Object.entries(S.done).reduce((t, [k, v]) => t + (LID.has(k) ? 10 * v.s : 0), 0) + Object.values(S.arc).reduce((t, v) => t + 5 * v, 0);
function addDay() { const t = today(); if (!S.days.includes(t)) S.days.push(t); }
function streak() {
  const set = new Set(S.days); let n = 0, i = set.has(today()) ? 0 : 1;
  while (set.has(daysAgo(i))) { n++; i++; }
  return n;
}
function nextLesson() {
  let last = null;
  for (const [k, v] of Object.entries(S.done)) if (LID.has(k) && (!last || v.at >= last.at)) last = {k, at:v.at};
  if (last) { const b = byLesson[last.k].book; const n = lessonsOf(b).find(l => !isDone(l.id)); if (n) return n; }
  return active().find(l => !isDone(l.id)) || null;
}
const kind = l => l.q ? 'Quiz' : l.m ? 'Matching game' : 'Put in order';

/* ---------- modal ---------- */
function modal(html) {
  const m = $('#modal');
  $('#mbody').innerHTML = html + '<p style="margin-top:16px"><button class="btn blue" id="mclose">Continue</button></p>';
  m.hidden = false;
  $('#mclose').focus();
  $('#mclose').onclick = closeModal;
}
function closeModal() { $('#modal').hidden = true; }
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#modal').hidden) { e.preventDefault(); closeModal(); } });

/* ---------- views ---------- */
function heroArt(p) {
  const widths = [190, 168, 204, 150, 186, 120, 176, 96];
  const inked = Math.round(p * widths.length);
  const C = 2 * Math.PI * 34;
  const lines = widths.map((w, i) => `<rect x="96" y="${74 + i * 21}" width="${w}" height="8" rx="4" fill="${i < inked ? '#2343b0' : '#d9c79c'}"/>`).join('');
  return `<svg viewBox="0 0 400 330" role="img" aria-label="A scroll whose lines are inked as you learn, sealed with your progress: ${Math.round(p * 100)} percent">
  <defs><linearGradient id="rl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d1a55a"/><stop offset="1" stop-color="#8a6326"/></linearGradient>
  <linearGradient id="pp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fcf6e3"/><stop offset="1" stop-color="#ecdcb2"/></linearGradient></defs>
  <ellipse cx="200" cy="312" rx="160" ry="12" fill="#000" opacity=".25"/>
  <rect x="68" y="44" width="264" height="236" fill="url(#pp)"/>
  <path d="M68 44h264v236H68z" fill="none" stroke="#c9b07a" stroke-width="2"/>
  <rect x="48" y="28" width="304" height="28" rx="14" fill="url(#rl)"/><rect x="48" y="268" width="304" height="28" rx="14" fill="url(#rl)"/>
  <circle cx="48" cy="42" r="15" fill="#6b4a1a"/><circle cx="352" cy="42" r="15" fill="#6b4a1a"/><circle cx="48" cy="282" r="15" fill="#6b4a1a"/><circle cx="352" cy="282" r="15" fill="#6b4a1a"/>
  <rect x="56" y="32" width="288" height="6" rx="3" fill="#fff" opacity=".35"/><rect x="56" y="272" width="288" height="6" rx="3" fill="#fff" opacity=".35"/>
  ${lines}
  <path d="M278 268l-12 48 16-8 10 12 8-46zM318 268l12 48-16-8-10 12-8-46z" fill="#a52a17"/>
  <circle cx="300" cy="238" r="50" fill="#e5482d"/><circle cx="300" cy="238" r="50" fill="none" stroke="#b8361b" stroke-width="4" stroke-dasharray="3 5"/>
  <circle cx="300" cy="238" r="34" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="8"/>
  <circle cx="300" cy="238" r="34" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(C * p).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 300 238)"/>
  <text x="300" y="238" dy=".35em" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="800" font-size="${p >= .995 ? 20 : 24}" fill="#fff">${Math.round(p * 100)}%</text>
  </svg>`;
}

function spine(b) {
  const ls = lessonsOf(b), n = bookCount(b), done = n === ls.length, h = Math.max(118 + b.l.length * 10, b.n.length * 9 + 56);
  const mark = done ? `<svg class="mark" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="12" fill="#e3a81b"/><path d="M7.5 13.5l3.5 3.5 7-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>` : '';
  return `<a class="spine" href="#book-${b.id}" data-name="${esc(b.n.toLowerCase())}" style="--c:${b.sec.c};--h:${h}px;--p:${Math.round(n / ls.length * 100)}%" aria-label="${esc(b.n)}: ${n} of ${ls.length} lessons done${done ? ', badge earned' : ''}"><i class="fill"></i>${mark}<span>${esc(b.n)}</span></a>`;
}

function viewHome() {
  const total = active().length, d = doneCount(), p = d / total, nx = nextLesson();
  const badges = BOOKS.filter(bookDone).length, extra = BOOKS.reduce((t, b) => t + b.al.length, 0);
  const cont = nx
    ? `<div class="cont"><small>${d ? 'Pick up where you left off' : 'Start your journey'}</small><b>${esc(nx.t)}</b><span>${nx.adv ? 'Advanced · ' : ''}${esc(nx.book.n)} · ${esc(nx.r)} · ${kind(nx)}</span><a class="btn" href="#lesson-${nx.id}">${d ? 'Continue' : 'Begin with Genesis'}</a></div>`
    : `<div class="cont"><small>Every lesson complete</small><b>You have sealed the whole Bible${adv() ? ' at the Advanced level' : ''}.</b><a class="btn" href="#arcade">Play the arcade</a></div>`;
  const shelf = ['OT', 'NT'].map(t => `<div class="testament"><h3>${t === 'OT' ? 'Old Testament' : 'New Testament'}</h3>${SECS.filter(s => s.t === t).map(s => `<div class="sec"><p>${esc(s.n)}</p><div class="shelf">${secBooks(s).map(spine).join('')}</div></div>`).join('')}</div>`).join('');
  const level = adv()
    ? `<p class="levelnote"><b>Advanced</b> · For readers who already know the main stories: ${extra} extra lessons on lesser-known passages, background, and how the Bible connects across its books. A book’s gold seal needs both its Standard and Advanced lessons.</p>`
    : `<p class="levelnote"><b>Standard</b> · Made for people new to the Bible. Already know the stories? Switch to <b>Advanced</b> at the top for ${extra} deeper lessons.</p>`;
  return `<section class="hero band"><div class="wrap">
    <div><h1>${adv() ? 'Go deeper into the Bible' : 'Learn the Bible one story at a time'}</h1>
    <p class="lead">${adv() ? 'Study the passages behind the famous stories, see how the books speak to one another, and earn a gold seal for every book.' : 'Read a short story from each book, play the activity that goes with it, and earn a wax seal for every book you finish.'}</p>
    ${level}
    ${cont}
    <div class="stats"><div><b>${d}</b><span>of ${total} lessons</span></div><div><b>${badges}</b><span>of ${BOOKS.length} ${adv() ? 'gold seals' : 'seals'}</span></div><div><b>${streak()}</b><span>day streak</span></div><div><b>${xp()}</b><span>points</span></div></div></div>
    <div class="art">${heroArt(p)}</div></div></section>
  <section class="band"><div class="wrap">
    <div class="shelfhead"><div><h2>Choose a book</h2><p style="margin:0;color:var(--soft)">Each book is a level. Finish its lessons to earn its seal.</p></div>
    <input class="search" id="q" type="search" placeholder="Find a book" aria-label="Find a book" autocomplete="off"></div>
    ${shelf}</div></section>
  <section class="band alt"><div class="wrap"><h2>Arcade</h2><p style="color:var(--soft)">Matching games that pull stories from across the whole Bible.</p>
    <div class="cards">${gamesOn().map(gameCard).join('')}</div></div></section>`;
}
function gameCard(g) {
  const s = S.arc[g.id] || 0;
  return `<a class="card" href="#game-${g.id}">${g.adv ? '<span class="tag">Advanced</span>' : ''}<h3>${esc(g.t)}</h3><p>${esc(g.d)}</p>${s ? stars(s, 'best') : ''}<span class="meta">${s ? 'Play again' : 'Play'}</span></a>`;
}

function viewBook(b) {
  const ls = lessonsOf(b), n = bookCount(b), done = n === ls.length;
  const item = l => `<li><a href="#lesson-${l.id}"><span class="dot${isDone(l.id) ? ' done' : ''}">${isDone(l.id) ? ICON.check : ICON.book}</span><span><b>${esc(l.t)}</b><small>${esc(l.r)} · ${kind(l)}</small></span>${isDone(l.id) ? stars(starsOf(l.id)) : '<span class="meta" style="color:var(--verm);font-weight:800">Start</span>'}</a></li>`;
  const advPart = adv() && b.al.length ? `<li class="pathsep"><span class="tag">Advanced</span> Go deeper into ${esc(b.n)}</li>${b.al.map(item).join('')}` : '';
  return `<section class="bookhead band" style="--c:${b.sec.c}"><div class="wrap"><div>
    <a class="back" href="#home">← All books</a>
    <p style="margin:0 0 6px;font-weight:700;opacity:.9">${esc(b.sec.n)} · ${b.sec.t === 'OT' ? 'Old Testament' : 'New Testament'}${adv() ? ' · Advanced' : ''}</p>
    <h1>${esc(b.n)}</h1><p class="lead" style="font-size:18px;max-width:36em">${esc(b.d)}</p>
    <div class="bar" style="--p:${n / ls.length * 100}%"><i></i></div>
    <p style="margin:8px 0 0;font-weight:700">${n} of ${ls.length} lessons · ${done ? (adv() ? 'Gold seal earned' : 'Seal earned') : adv() ? 'Finish every Standard and Advanced lesson to earn the gold seal' : 'Finish every lesson to earn this seal'}</p></div>
    <div class="sealbig">${seal(b.a, done ? (adv() ? '#a8740f' : '#e5482d') : b.sec.c, done)}</div></div></section>
  <section class="band"><div class="wrap"><ol class="path" style="--c:${b.sec.c}">
    ${b.l.map(item).join('')}${advPart}
  </ol></div></section>`;
}

function nrsvLink(r) {
  const q = r.replace(/[–—]/g, '-').replace(/(\d)[ab]\b/g, '$1');
  return 'https://www.biblegateway.com/passage/?search=' + encodeURIComponent(q) + '&version=NRSVUE';
}

function viewLesson(l) {
  const b = l.book;
  const ls = l.adv && !adv() ? [...b.l, ...b.al] : lessonsOf(b);
  const media = (l.video ? `<video controls preload="metadata" src="${esc(l.video)}"></video>` : '') + (l.audio ? `<audio controls preload="metadata" src="${esc(l.audio)}"></audio>` : '');
  return `<section class="band"><div class="lesson" style="--c:${b.sec.c}">
    <a class="crumb" href="#book-${b.id}">← ${esc(b.n)}</a>
    <p style="margin:6px 0;color:${b.sec.c};font-weight:800">${l.adv ? '<span class="tag">Advanced</span> ' : ''}Lesson ${ls.indexOf(l) + 1} of ${ls.length}</p>
    <h1>${esc(l.t)}</h1>
    <div class="ref"><span>Read the full passage: <b>${esc(l.r)}</b></span><a href="${nrsvLink(l.r)}" target="_blank" rel="noopener">Open in the NRSV</a></div>
    ${media ? `<div class="media">${media}</div>` : ''}
    <div class="reading">${l.x.split('\n\n').map(p => `<p>${esc(p)}</p>`).join('')}</div>
    <div class="tools"><button class="btn ghost" id="listen" ${canSpeak() ? '' : 'hidden'}>${ICON.speak}<span>Listen</span></button>
    <button class="btn" id="start">Start the Activity</button>
    <a class="btn ghost" href="#journal-new-${l.id}">Write a reflection</a></div>
    ${jFor(l.id).length ? `<p class="jmine">In your journal: ${jFor(l.id).map(n => `<a href="#journal-${n.id}">${esc(jTitle(n))}</a>`).join(' · ')}</p>` : ''}
    <p class="ttshint" id="ttshint" hidden>No sound? Turn off silent mode on your iPhone or iPad and turn up the volume.</p>
    <p class="ttsmsg" id="ttsmsg" aria-live="polite"></p>
    <div class="act" id="act" hidden></div>
  </div></section>`;
}

function viewArcade() {
  return `<section class="band hero"><div class="wrap" style="display:block"><h1>Arcade</h1><p class="lead">Five quick pairs per round, drawn from across the Bible. Every round is a new mix.</p></div></section>
  <section class="band"><div class="wrap"><div class="cards">${gamesOn().map(gameCard).join('')}</div>${adv() ? '' : '<p style="margin-top:18px;color:var(--soft)">Switch to <b>Advanced</b> at the top for two more games.</p>'}</div></section>`;
}

function viewGame(g) {
  return `<section class="band"><div class="lesson" style="--c:${g.c}">
    <a class="crumb" href="#arcade">← Arcade</a><h1>${esc(g.t)}</h1><p style="color:var(--soft)">${esc(g.d)}</p>
    <div class="act" id="act"></div></div></section>`;
}

function viewProgress() {
  const d = doneCount(), badges = BOOKS.filter(bookDone).length;
  const ms = [
    ['First steps', 'Finish one lesson', d >= 1, 'One'],
    ['Week of study', 'Study seven days in a row', streak() >= 7, '7'],
    ['Sharp mind', 'Earn three stars on 20 lessons', Object.entries(S.done).filter(([k, v]) => LID.has(k) && v.s === 3).length >= 20, '20'],
    ['Arcade explorer', 'Play every arcade game', gamesOn().every(g => S.arc[g.id]), 'Play'],
    ['Old Testament', 'Seal every Old Testament book', BOOKS.filter(b => b.sec.t === 'OT').every(bookDone), 'OT'],
    ['New Testament', 'Seal every New Testament book', BOOKS.filter(b => b.sec.t === 'NT').every(bookDone), 'NT']
  ];
  const cal = Array.from({length:28}, (_, i) => daysAgo(27 - i)).map(x => `<i class="${S.days.includes(x) ? 'on' : ''}" title="${x}"></i>`).join('');
  return `<section class="band"><div class="wrap">
    <h1>My progress</h1>
    <p style="color:var(--soft);font-weight:700">Showing the ${adv() ? 'Advanced' : 'Standard'} level. Switch at the top to see the other.</p>
    <div class="kpis"><div><b>${d}</b><span>of ${active().length} lessons</span></div><div><b>${badges}</b><span>of ${BOOKS.length} ${adv() ? 'gold seals' : 'book seals'}</span></div><div><b>${streak()}</b><span>day streak</span></div><div><b>${xp()}</b><span>points</span></div></div>
    <h2 style="margin-top:36px">By section</h2>
    <div class="secbars">${SECS.map(s => { const ls = secBooks(s).flatMap(lessonsOf), n = ls.filter(l => isDone(l.id)).length; return `<div style="--c:${s.c}"><span>${esc(s.n)}</span><span class="track" role="img" aria-label="${n} of ${ls.length} lessons"><i style="--p:${n / ls.length * 100}%"></i></span><em>${n}/${ls.length}</em></div>`; }).join('')}</div>
    <h2 style="margin-top:36px">Last four weeks</h2>
    <div class="cal" role="img" aria-label="Days you studied in the last 28 days">${cal}</div>
  </div></section>
  <section class="band alt"><div class="wrap">
    <h2>Milestones</h2>
    <div class="badges">${ms.map(([t, h, ok, a]) => `<div class="${ok ? 'got' : ''}" title="${esc(h)}">${seal(a, '#2343b0', ok)}<span>${esc(t)}</span></div>`).join('')}</div>
    <h2 style="margin-top:32px">Section seals</h2>
    <div class="badges">${SECS.map(s => `<div class="${secDone(s) ? 'got' : ''}">${seal(s.a, s.c, secDone(s))}<span>${esc(s.n)}</span></div>`).join('')}</div>
    <h2 style="margin-top:32px">${adv() ? 'Gold book seals' : 'Book seals'}</h2>
    <div class="badges">${BOOKS.map(b => `<a href="#book-${b.id}" class="${bookDone(b) ? 'got' : ''}">${seal(b.a, sealColor(b), bookDone(b))}<span>${esc(b.n)}</span></a>`).join('')}</div>
    <p style="margin-top:36px"><button class="btn ghost" id="reset">Reset my progress</button></p>
  </div></section>`;
}

/* ---------- Bible timeline ---------- */
const TLD = window.TL || {ERAS:[], STOPS:[], art:() => ''};
const TSTOPS = TLD.STOPS.filter(s => byLesson[s.id]);
const byEra = Object.fromEntries(TLD.ERAS.map(e => [e.id, e]));
const tlStop = id => TSTOPS.find(s => s.id === id);
const tlHere = () => { const i = TSTOPS.findIndex(s => !isDone(s.id)); return i < 0 ? TSTOPS.length : i; };

function viewTimeline() {
  const n = TSTOPS.filter(s => isDone(s.id)).length, here = tlHere(), all = TSTOPS.length;
  let lastEra = null, side = 0;
  const rows = TSTOPS.map((s, i) => {
    const l = byLesson[s.id], e = byEra[s.e], done = isDone(s.id);
    let head = '';
    if (s.e !== lastEra) { lastEra = s.e; head = `<div class="era" style="--c:${e.c}"><h2>${esc(e.n)}</h2>${e.d ? `<span>${esc(e.d)}</span>` : ''}</div>`; }
    const lr = side++ % 2 ? 'R' : 'L';
    const state = done ? 'done' : i === here ? 'next' : 'locked';
    const label = done ? `${esc(s.w)}` : `${esc(s.w)} (locked)`;
    const pic = TLD.art(s, e.c, label);
    const card = done
      ? `<div class="card3d"><div class="inner">
          <button class="face front" aria-expanded="false" aria-label="${esc(s.w)}, ${esc(l.t)}. Flip the card to read a recap.">
            <span class="portrait">${pic}</span>
            <span class="ft"><small>Stop ${i + 1} · ${esc(e.n)}</small><b>${esc(s.w)}</b><span>${esc(l.t)} · ${esc(l.r)}</span><em>Tap to flip ↻</em></span>
          </button>
          <div class="face back" inert><small>${esc(l.t)}</small><p>${esc(s.v)}</p>
            <span class="bk"><a href="#lesson-${s.id}">Read it again</a><a href="#journal-new-${s.id}">Journal</a><button class="turn" type="button">Flip back ↻</button></span></div>
        </div></div>`
      : `<a class="card3d lockedcard" href="#lesson-${s.id}" aria-label="Stop ${i + 1}, ${esc(s.w)}: locked. Open the lesson ${esc(l.t)}.">
          <span class="face front"><span class="portrait">${pic}<i class="lock" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2.5" fill="currentColor"/><path d="M8 10V7.5a4 4 0 018 0V10" fill="none" stroke="currentColor" stroke-width="2.4"/></svg></i></span>
          <span class="ft"><small>Stop ${i + 1} · ${esc(e.n)}</small><b>${esc(s.w)}</b><span>${esc(l.t)} · ${esc(l.r)}</span><em>${i === here ? 'Your next stop: start this story →' : 'Finish this story to unlock its card →'}</em></span></span></a>`;
    const pin = `<span class="pin" aria-hidden="true">${done ? ICON.check : i + 1}</span>${i === here ? '<span class="you" aria-hidden="true">You are here</span>' : ''}`;
    return `${head}<div class="stop ${lr} ${state}" id="stop-${s.id}" style="--c:${e.c}">${pin}${card}</div>`;
  }).join('');
  const end = `<div class="era finish" style="--c:#e3a81b"><h2>${n === all ? 'Journey complete!' : 'The journey continues'}</h2><span>${n === all ? 'You’ve unlocked every card on the timeline.' : 'Finish more stories to move along the road.'}</span></div>`;
  return `<section class="band hero"><div class="wrap" style="display:block">
      <h1>Bible timeline</h1>
      <p class="lead">Walk the Bible’s story from creation to the early church. Each stop is a story lesson: finish it to move along the road and unlock a card you can flip for a quick recap.</p>
      <div class="tlprog"><b>${n}</b> of ${all} stops reached<span class="bar" style="--p:${n / all * 100}%"><i></i></span></div>
      ${here < all ? `<button class="btn" id="tljump">Jump to my spot</button>` : ''}
    </div></section>
    <section class="band"><div class="tl" id="tl"><svg class="road" id="road" aria-hidden="true"></svg>
      <div class="era start" style="--c:#1f6f5c"><h2>Start</h2><span>${n ? 'Keep going!' : 'Your journey begins here'}</span></div>
      ${rows}${end}</div>
      <p class="tlfoot">Dates are approximate. Scholars place many of these events differently, and the earliest stories come before recorded history.</p></section>`;
}

function drawRoad() {
  const tl = $('#tl'), svg = $('#road');
  if (!tl || !svg) return;
  const box = tl.getBoundingClientRect();
  const pt = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top]; };
  const pins = [...tl.querySelectorAll('.pin')];
  if (!pins.length) return;
  const start = tl.querySelector('.era.start'), fin = tl.querySelector('.era.finish');
  const P = [pt(start), ...pins.map(pt), pt(fin)];
  const curve = ps => {
    let d = `M${ps[0][0].toFixed(1)} ${ps[0][1].toFixed(1)}`;
    for (let i = 0; i < ps.length - 1; i++) {
      const p0 = ps[i - 1] || ps[i], p1 = ps[i], p2 = ps[i + 1], p3 = ps[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return d;
  };
  const all = curve(P), here = tlHere();
  const walked = here > 0 ? curve(P.slice(0, here + 2 > P.length ? P.length : here + 2)) : '';
  svg.setAttribute('viewBox', `0 0 ${box.width.toFixed(0)} ${box.height.toFixed(0)}`);
  svg.innerHTML = `<path d="${all}" class="r-edge"/><path d="${all}" class="r-base"/>${walked ? `<path d="${walked}" class="r-walk"/>` : ''}<path d="${all}" class="r-dash"/>`;
}
let roadObs = null;
function bindTimeline(r) {
  if (roadObs) { roadObs.disconnect(); roadObs = null; }
  const tl = $('#tl'); if (!tl) return;
  tl.querySelectorAll('.card3d:not(.lockedcard)').forEach(c => {
    const front = c.querySelector('.front'), back = c.querySelector('.back');
    const flip = on => {
      c.classList.toggle('flipped', on);
      front.setAttribute('aria-expanded', String(on));
      front.inert = on; back.inert = !on;
      (on ? back.querySelector('.turn') : front).focus({preventScroll:true});
    };
    front.onclick = () => flip(true);
    back.querySelector('.turn').onclick = () => flip(false);
  });
  const jump = $('#tljump');
  if (jump) jump.onclick = () => { const s = tl.querySelector('.stop.next'); if (s) { s.scrollIntoView({block:'center', behavior:'smooth'}); const a = s.querySelector('a'); if (a) a.focus({preventScroll:true}); } };
  drawRoad();
  if ('ResizeObserver' in window) { roadObs = new ResizeObserver(() => drawRoad()); roadObs.observe(tl); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawRoad);
  const id = r.startsWith('timeline-') ? r.slice(9) : null;
  if (id) {
    const s = document.getElementById('stop-' + id);
    if (s) setTimeout(() => {
      s.scrollIntoView({block:'center'});
      const f = s.querySelector('.card3d:not(.lockedcard) .front');
      if (f) setTimeout(() => f.click(), 350);
    }, 60);
  }
}

/* ---------- journal ---------- */
// Notes stay in this browser (and in the viewer's Claude account when the app runs as an artifact).
// They are never sent to the usage counts.
const JKEY = 'daily-bread-journal-v1';
const JTAGS = ['Insight', 'Question', 'Prayer', 'Gratitude', 'Verse to remember', 'Action step'];
const JPROMPTS = [
  'What stood out to you in this reading, and why?',
  'What does this passage show you about God?',
  'Where do you see yourself in this story?',
  'What question does this reading raise for you?',
  'What is one thing you want to remember from today?',
  'How might this shape the way you live this week?',
  'Write a short prayer in response to what you read.',
  'Who comes to mind as you read this? How could you encourage them?',
  'What surprised you, or felt hard to accept?',
  'What are you thankful for right now?'
];
let J = {v:1, notes:[], del:{}};
try { const r = JSON.parse(localStorage.getItem(JKEY)); if (r && Array.isArray(r.notes)) J = {v:1, notes:r.notes, del:r.del || {}}; } catch (e) {}
let jref = null, jDraft = null, jTimer = null, jFilter = 'all', jSort = 'new', jQuery = '', jPromptAt = 0;
function jSave() {
  let ok = true;
  try { localStorage.setItem(JKEY, JSON.stringify(J)); } catch (e) { ok = false; }
  if (ready && jref) { const d = JSON.parse(JSON.stringify(J)); chain = chain.then(() => jref.set(d)).catch(() => {}); }
  return ok;
}
function jMerge(a, b) {
  const del = {...(a.del || {})};
  for (const [k, v] of Object.entries((b && b.del) || {})) del[k] = Math.max(del[k] || 0, v);
  const m = {};
  for (const n of [...(a.notes || []), ...((b && b.notes) || [])]) if (n && n.id && (!m[n.id] || n.u > m[n.id].u)) m[n.id] = n;
  return {v:1, notes:Object.values(m).filter(n => !(del[n.id] >= n.u)), del};
}
const jGet = id => J.notes.find(n => n.id === id) || (jDraft && jDraft.id === id ? jDraft : null);
const jEmpty = n => !n.t.trim() && !n.b.trim();
const jNewNote = lid => ({id:'n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), t:'', b:'', l:byLesson[lid] ? lid : '', tags:[], pin:false, c:Date.now(), u:Date.now()});
const jDate = ts => new Date(ts).toLocaleDateString(undefined, {year:'numeric', month:'short', day:'numeric'});
const jTitle = n => n.t.trim() || (byLesson[n.l] ? 'Reflection on ' + byLesson[n.l].t : 'Untitled entry');
const jOrder = Object.fromEntries(ALL.map((l, i) => [l.id, i]));
const jFor = lid => J.notes.filter(n => n.l === lid).sort((a, b) => b.u - a.u);
function jPrune() {
  // An entry left with no title and no words is dropped when you leave it.
  const gone = J.notes.filter(jEmpty);
  if (!gone.length) return;
  gone.forEach(n => { J.del[n.id] = Date.now(); });
  J.notes = J.notes.filter(n => !jEmpty(n));
  jSave();
}

function jMatches(n) {
  if (jFilter === 'pinned' && !n.pin) return false;
  if (jFilter.startsWith('tag:') && !n.tags.includes(jFilter.slice(4))) return false;
  if (jFilter === 'ot' || jFilter === 'nt') { const l = byLesson[n.l]; if (!l || l.book.sec.t !== jFilter.toUpperCase()) return false; }
  if (jFilter === 'none' && byLesson[n.l]) return false;
  if (!jQuery) return true;
  const l = byLesson[n.l];
  return [n.t, n.b, n.tags.join(' '), l ? l.t + ' ' + l.book.n + ' ' + l.r : ''].join(' ').toLowerCase().includes(jQuery);
}
function jCard(n) {
  const l = byLesson[n.l];
  const snip = n.b.trim().replace(/\s+/g, ' ');
  return `<a class="jcard" href="#journal-${n.id}">
    <span class="jtop">${n.pin ? '<span class="jpin" title="Pinned">📌</span>' : ''}<b>${esc(jTitle(n))}</b><small>${jDate(n.c)}${n.u - n.c > 60000 ? ' · edited ' + jDate(n.u) : ''}</small></span>
    ${l ? `<span class="jlesson" style="--c:${l.book.sec.c}">${esc(l.book.n)} · ${esc(l.t)}${l.adv ? ' · Advanced' : ''}</span>` : ''}
    ${snip ? `<span class="jsnip">${esc(snip.length > 190 ? snip.slice(0, 190) + '…' : snip)}</span>` : ''}
    ${n.tags.length ? `<span class="jtagline">${n.tags.map(t => `<i>${esc(t)}</i>`).join('')}</span>` : ''}</a>`;
}
function jListHTML() {
  const list = J.notes.filter(jMatches);
  if (!J.notes.length) return '';
  if (!list.length) return `<p class="jnone">No entries match${jQuery ? ' “' + esc(jQuery) + '”' : ''}. <button class="linkish" id="jclear">Show all entries</button></p>`;
  if (jSort === 'bible') {
    const groups = new Map();
    list.slice().sort((a, b) => (jOrder[a.l] ?? 1e9) - (jOrder[b.l] ?? 1e9) || a.c - b.c).forEach(n => {
      const l = byLesson[n.l], k = l ? l.book.n : 'Not linked to a lesson';
      if (!groups.has(k)) groups.set(k, {c:l ? l.book.sec.c : 'var(--soft)', id:l ? l.book.id : '', ns:[]});
      groups.get(k).ns.push(n);
    });
    return [...groups].map(([k, g]) => `<div class="jgroup"><h3 style="--c:${g.c}">${esc(k)}<span>${g.ns.length}</span></h3><div class="jlist">${g.ns.map(jCard).join('')}</div></div>`).join('');
  }
  const by = jSort === 'old' ? (a, b) => a.c - b.c : jSort === 'edit' ? (a, b) => b.u - a.u : (a, b) => b.c - a.c;
  const sorted = list.slice().sort((a, b) => (b.pin - a.pin) || by(a, b));
  return `<div class="jlist">${sorted.map(jCard).join('')}</div>`;
}
function jFilters() {
  const count = f => J.notes.filter(n => f(n)).length;
  const tags = [...new Set([...JTAGS, ...J.notes.flatMap(n => n.tags)])].map(t => [t, count(n => n.tags.includes(t))]).filter(([, c]) => c);
  const chips = [['all', 'All', J.notes.length], ['pinned', 'Pinned', count(n => n.pin)], ['ot', 'Old Testament', count(n => byLesson[n.l] && byLesson[n.l].book.sec.t === 'OT')], ['nt', 'New Testament', count(n => byLesson[n.l] && byLesson[n.l].book.sec.t === 'NT')], ['none', 'Not linked', count(n => !byLesson[n.l])], ...tags.map(([t, c]) => ['tag:' + t, t, c])];
  return chips.filter(([k, , c]) => k === 'all' || c).map(([k, t, c]) => `<button class="chip" data-f="${esc(k)}" aria-pressed="${jFilter === k}">${esc(t)} <span>${c}</span></button>`).join('');
}
function viewJournal() {
  if (jFilter !== 'all') { const q = jQuery; jQuery = ''; const any = J.notes.some(jMatches); jQuery = q; if (!any) jFilter = 'all'; }
  const n = J.notes.length;
  const books = new Set(J.notes.filter(x => byLesson[x.l]).map(x => byLesson[x.l].book.id)).size;
  const days = new Set(J.notes.map(x => ymd(new Date(x.c)))).size;
  const recent = Object.entries(S.done).filter(([k]) => LID.has(k)).sort((a, b) => (b[1].at > a[1].at ? 1 : b[1].at < a[1].at ? -1 : 0)).map(([k]) => byLesson[k]).filter(l => !jFor(l.id).length).slice(0, 3);
  const suggest = recent.length ? `<div class="jsuggest"><p>Reflect on a lesson you finished:</p><div class="row" style="justify-content:flex-start">${recent.map(l => `<a class="btn ghost" href="#journal-new-${l.id}">${esc(l.t)}</a>`).join('')}</div></div>` : '';
  return `<section class="band hero"><div class="wrap" style="display:block">
      <h1>My journal</h1>
      <p class="lead">A private place for your reflections, questions and prayers as you read. Link an entry to a lesson, tag it, pin the ones that matter most, and find any of them again later.</p>
      <div class="stats jstats"><div><b>${n}</b><span>${n === 1 ? 'entry' : 'entries'}</span></div><div><b>${books}</b><span>books reflected on</span></div><div><b>${days}</b><span>${days === 1 ? 'day' : 'days'} of writing</span></div></div>
      <p style="margin-top:18px"><a class="btn" href="#journal-new">New entry</a></p>
    </div></section>
    <section class="band"><div class="wrap jwrap">
      ${suggest}
      ${n ? `<div class="jtools">
        <input class="search" id="jq" type="search" placeholder="Search your journal" aria-label="Search your journal" value="${esc(jQuery)}" autocomplete="off">
        <label class="jsort">Sort <select id="jsort"><option value="new"${jSort === 'new' ? ' selected' : ''}>Newest first</option><option value="old"${jSort === 'old' ? ' selected' : ''}>Oldest first</option><option value="edit"${jSort === 'edit' ? ' selected' : ''}>Recently edited</option><option value="bible"${jSort === 'bible' ? ' selected' : ''}>By book of the Bible</option></select></label>
      </div>
      <div class="chips" id="jchips" role="group" aria-label="Show entries">${jFilters()}</div>
      <div id="jlist">${jListHTML()}</div>`
      : `<div class="jempty"><h2>Your journal is empty</h2><p>Start with what’s on your heart, or open any lesson and choose <b>Write a reflection</b>. Each entry can be linked to a lesson, so you can find your thoughts on every book later.</p><a class="btn" href="#journal-new">Write your first entry</a></div>`}
      <div class="jfoot">
        <p><b>Your journal is private.</b> ${ready ? 'It’s saved on this device and in your Claude account.' : 'It’s saved only in this browser on this device, and is never sent anywhere.'} Clearing your browser data erases it, so keep a backup.</p>
        <div class="row" style="justify-content:flex-start">${n ? '<button class="btn ghost" id="jtxt">Download as text</button><button class="btn ghost" id="jbak">Download a backup</button>' : ''}<button class="btn ghost" id="jres">Restore from a backup</button><input type="file" id="jfile" accept=".json,application/json" hidden></div>
      </div>
    </div></section>`;
}
function viewJournalEdit(n) {
  const saved = !!J.notes.find(x => x.id === n.id);
  const opts = BOOKS.map(b => `<optgroup label="${esc(b.n)}">${[...b.l, ...b.al].map(x => `<option value="${x.id}"${x.id === n.l ? ' selected' : ''}>${esc(x.t)}${x.adv ? ' (Advanced)' : ''}</option>`).join('')}</optgroup>`).join('');
  return `<section class="band"><div class="lesson jedit">
    <a class="crumb" href="#journal">← My journal</a>
    <p class="jmeta">${saved ? 'Started ' + jDate(n.c) : 'New entry'} <span id="jstatus" aria-live="polite"></span></p>
    <label class="jlabel" for="jt">Title</label>
    <input id="jt" class="jinput jtitle" value="${esc(n.t)}" placeholder="${esc(jTitle({...n, t:''}))}" maxlength="120" autocomplete="off">
    <label class="jlabel" for="jl">Linked lesson</label>
    <select id="jl" class="jinput"><option value="">Not linked to a lesson</option>${opts}</select>
    <p class="jlinkinfo" id="jlinkinfo"></p>
    <div class="jlabel" id="jtaglabel">Tags</div>
    <div class="chips" id="jtags" role="group" aria-labelledby="jtaglabel"></div>
    <form class="jaddtag" id="jaddtag"><input id="jnewtag" class="jinput" placeholder="Add your own tag" maxlength="30" aria-label="Add your own tag" autocomplete="off"><button class="btn ghost" type="submit">Add tag</button></form>
    <div class="jlabel">Need a starting point? Tap a prompt to add it.</div>
    <div class="jprompts" id="jprompts"></div>
    <label class="jlabel" for="jb">Your reflection</label>
    <textarea id="jb" class="jinput jbody" placeholder="Write freely. Your entry saves as you type.">${esc(n.b)}</textarea>
    <div class="row jrow"><a class="btn blue" href="#journal">Done</a><button class="btn ghost" id="jpinbtn" aria-pressed="${!!n.pin}">${n.pin ? 'Pinned' : 'Pin to top'}</button><button class="btn ghost jdel" id="jdel"${saved ? '' : ' hidden'}>Delete entry</button></div>
  </div></section>`;
}
function bindJournalEdit(n) {
  const t = $('#jt'), b = $('#jb'), sel = $('#jl'), status = $('#jstatus');
  const touch = () => {
    n.u = Date.now();
    if (!J.notes.includes(n) && !jEmpty(n)) { J.notes.push(n); jDraft = null; $('#jdel').hidden = false; }
    status.textContent = 'Saving…';
    clearTimeout(jTimer);
    jTimer = setTimeout(() => { status.textContent = J.notes.includes(n) ? (jSave() ? 'Saved' : 'Couldn’t save: this browser’s storage is full') : ''; }, 400);
  };
  const grow = () => { b.style.height = 'auto'; b.style.height = Math.max(240, b.scrollHeight + 4) + 'px'; };
  const linkInfo = () => {
    const l = byLesson[n.l];
    $('#jlinkinfo').innerHTML = l ? `${esc(l.book.n)} · ${esc(l.r)} · <a href="#lesson-${l.id}">Open the lesson</a> · <a href="${nrsvLink(l.r)}" target="_blank" rel="noopener">Read it in the NRSV</a>` : '';
    t.placeholder = jTitle({...n, t:''});
  };
  const tags = () => {
    const all = [...new Set([...JTAGS, ...J.notes.flatMap(x => x.tags), ...n.tags])];
    $('#jtags').innerHTML = all.map(x => `<button type="button" class="chip" data-t="${esc(x)}" aria-pressed="${n.tags.includes(x)}">${esc(x)}</button>`).join('');
    $('#jtags').querySelectorAll('.chip').forEach(c => c.onclick = () => {
      const x = c.dataset.t;
      n.tags = n.tags.includes(x) ? n.tags.filter(y => y !== x) : [...n.tags, x];
      c.setAttribute('aria-pressed', String(n.tags.includes(x)));
      touch();
    });
  };
  const prompts = () => {
    const l = byLesson[n.l];
    const own = l ? [`What do you want to carry with you from “${l.t}”?`] : [];
    const pick = [0, 1, 2].map(i => JPROMPTS[(jPromptAt + i) % JPROMPTS.length]);
    $('#jprompts').innerHTML = [...own, ...pick].map(p => `<button type="button" class="jprompt">${esc(p)}</button>`).join('') + '<button type="button" class="linkish" id="jmore">Show other prompts</button>';
    $('#jprompts').querySelectorAll('.jprompt').forEach(p => p.onclick = () => {
      b.value = (b.value.trim() ? b.value.replace(/\s+$/, '') + '\n\n' : '') + p.textContent + '\n';
      n.b = b.value; grow(); touch();
      b.focus(); b.setSelectionRange(b.value.length, b.value.length);
    });
    $('#jmore').onclick = () => { jPromptAt = (jPromptAt + 3) % JPROMPTS.length; prompts(); $('#jmore').focus(); };
  };
  t.oninput = () => { n.t = t.value; touch(); };
  b.oninput = () => { n.b = b.value; grow(); touch(); };
  sel.onchange = () => { n.l = sel.value; linkInfo(); prompts(); touch(); };
  $('#jaddtag').onsubmit = e => {
    e.preventDefault();
    const v = $('#jnewtag').value.trim().replace(/\s+/g, ' ');
    if (!v) return;
    const existing = [...JTAGS, ...J.notes.flatMap(x => x.tags)].find(x => x.toLowerCase() === v.toLowerCase()) || v;
    if (!n.tags.includes(existing)) n.tags.push(existing);
    $('#jnewtag').value = ''; tags(); touch();
  };
  $('#jpinbtn').onclick = () => { n.pin = !n.pin; $('#jpinbtn').setAttribute('aria-pressed', String(n.pin)); $('#jpinbtn').textContent = n.pin ? 'Pinned' : 'Pin to top'; touch(); };
  $('#jdel').onclick = () => {
    modal(`<h2 id="mtitle">Delete this entry?</h2><p>“${esc(jTitle(n))}” will be removed from your journal. This can’t be undone.</p><p><button class="btn" id="jyes">Delete entry</button></p>`);
    $('#mclose').textContent = 'Keep it';
    $('#jyes').onclick = () => { J.notes = J.notes.filter(x => x.id !== n.id); J.del[n.id] = Date.now(); jSave(); closeModal(); location.hash = '#journal'; };
  };
  linkInfo(); tags(); prompts(); grow();
  if (!J.notes.includes(n)) (n.l ? b : t).focus();
}
function jDownload(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], {type}));
  a.download = name; document.body.append(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
function jAsText() {
  const ns = J.notes.slice().sort((a, b) => (jOrder[a.l] ?? 1e9) - (jOrder[b.l] ?? 1e9) || a.c - b.c);
  return 'My Daily Bread journal\nDownloaded ' + jDate(Date.now()) + '\n\n' + ns.map(n => {
    const l = byLesson[n.l];
    return ['==== ' + jTitle(n) + (n.pin ? ' (pinned)' : ''), 'Written ' + jDate(n.c) + (n.u - n.c > 60000 ? ', edited ' + jDate(n.u) : ''),
      l ? 'Lesson: ' + l.book.n + ' · ' + l.t + ' (' + l.r + ')' : '', n.tags.length ? 'Tags: ' + n.tags.join(', ') : '', '', n.b.trim()].filter((x, i) => x || i === 4).join('\n');
  }).join('\n\n\n') + '\n';
}
function bindJournal() {
  const redraw = () => { $('#jlist').innerHTML = jListHTML(); $('#jchips').innerHTML = jFilters(); wire(); };
  const wire = () => {
    document.querySelectorAll('#jchips .chip').forEach(c => c.onclick = () => { jFilter = c.dataset.f; redraw(); const f = document.querySelector(`#jchips .chip[data-f="${CSS.escape(jFilter)}"]`); if (f) f.focus(); });
    const cl = $('#jclear'); if (cl) cl.onclick = () => { jFilter = 'all'; jQuery = ''; $('#jq').value = ''; redraw(); };
  };
  const q = $('#jq');
  if (q) { q.oninput = () => { jQuery = q.value.trim().toLowerCase(); redraw(); }; wire(); }
  const s = $('#jsort'); if (s) s.onchange = () => { jSort = s.value; redraw(); };
  const stamp = ymd(new Date());
  const tx = $('#jtxt'); if (tx) tx.onclick = () => jDownload('daily-bread-journal-' + stamp + '.txt', jAsText(), 'text/plain;charset=utf-8');
  const bk = $('#jbak'); if (bk) bk.onclick = () => jDownload('daily-bread-journal-backup-' + stamp + '.json', JSON.stringify(J, null, 1), 'application/json');
  const f = $('#jfile');
  $('#jres').onclick = () => f.click();
  f.onchange = () => {
    const file = f.files[0]; if (!file) return;
    file.text().then(txt => {
      const d = JSON.parse(txt);
      if (!d || !Array.isArray(d.notes)) throw new Error('bad');
      const clean = d.notes.filter(n => n && typeof n.id === 'string' && typeof n.b === 'string').map(n => ({id:n.id, t:String(n.t || ''), b:n.b, l:byLesson[n.l] ? n.l : '', tags:Array.isArray(n.tags) ? n.tags.map(String).slice(0, 20) : [], pin:!!n.pin, c:+n.c || Date.now(), u:+n.u || Date.now()}));
      const before = J.notes.length;
      // A restored entry comes back even if it was deleted here earlier.
      clean.forEach(n => { if (J.del[n.id]) { delete J.del[n.id]; n.u = Math.max(n.u, Date.now()); } });
      J = jMerge(J, {notes:clean, del:{}}); jSave(); render(false);
      modal(`<h2 id="mtitle">Backup restored</h2><p>${clean.length} ${clean.length === 1 ? 'entry was' : 'entries were'} in the backup. Your journal now has ${J.notes.length} (${J.notes.length - before} new).</p>`);
    }).catch(() => modal('<h2 id="mtitle">That file didn’t work</h2><p>Choose a backup file downloaded from this journal. It ends in .json.</p>'));
  };
}

/* ---------- activities ---------- */
const progLine = (i, n) => `<div class="progressline" aria-hidden="true">${Array.from({length:n}, (_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div>`;

let actLesson = null;   // the lesson whose activity is on screen (for counting answers)
function runQuiz(el, qs, done) {
  let i = 0, ok = 0;
  const draw = () => {
    const [q, ...a] = qs[i];
    const opts = shuffle(a.map((t, k) => ({t, k})));
    el.innerHTML = progLine(i, qs.length) + `<p class="qq">${esc(q)}</p><div class="opts">${opts.map(o => `<button class="opt" data-k="${o.k}">${esc(o.t)}</button>`).join('')}</div><p class="feedback" aria-live="polite"></p><div class="next"></div>`;
    el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      const k = +b.dataset.k, fb = el.querySelector('.feedback');
      if (actLesson) track('answer', {lesson: actLesson, q: i, correct: k === 0, pick: k});
      el.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (x.dataset.k === '0') x.classList.add('ok'); });
      if (k === 0) { ok++; fb.textContent = 'Correct!'; fb.className = 'feedback good'; }
      else { b.classList.add('no'); fb.textContent = 'Not quite. The right answer is marked in green.'; fb.className = 'feedback bad'; }
      const nb = document.createElement('button');
      nb.className = 'btn blue'; nb.textContent = i + 1 < qs.length ? 'Next question' : 'See my result';
      nb.onclick = () => { i++; i < qs.length ? draw() : done(ok / qs.length); };
      el.querySelector('.next').append(nb); nb.focus();
    });
  };
  draw();
}

function runMatch(el, pairs, done) {
  const n = pairs.length; let sel = null, miss = 0, got = 0;
  const L = shuffle(pairs.map((p, k) => ({t:p[0], k}))), R = shuffle(pairs.map((p, k) => ({t:p[1], k})));
  const col = (arr, s) => `<div class="col">${arr.map(o => `<button class="opt" data-s="${s}" data-k="${o.k}">${esc(o.t)}</button>`).join('')}</div>`;
  el.innerHTML = `<div class="matchgrid">${col(L, 'L')}${col(R, 'R')}</div><p class="feedback" aria-live="polite">Tap one card on each side to make a pair.</p>`;
  const fb = el.querySelector('.feedback');
  el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    if (b.disabled) return;
    if (!sel || sel.dataset.s === b.dataset.s) {
      if (sel) sel.classList.remove('sel');
      sel = sel === b ? null : b; if (sel) sel.classList.add('sel');
      return;
    }
    if (sel.dataset.k === b.dataset.k) {
      [sel, b].forEach(x => { x.classList.remove('sel'); x.classList.add('ok'); x.disabled = true; });
      got++; fb.textContent = 'A match!'; fb.className = 'feedback good'; sel = null;
      if (got === n) setTimeout(() => done(n / (n + miss)), 650);
    } else {
      miss++; const a = sel; a.classList.remove('sel'); sel = null;
      [a, b].forEach(x => x.classList.add('no', 'shake'));
      fb.textContent = 'Those two don’t go together. Try again.'; fb.className = 'feedback bad';
      setTimeout(() => [a, b].forEach(x => x.classList.remove('no', 'shake')), 600);
    }
  });
}

function runOrder(el, items, done) {
  let cur = items.map((_, i) => i), tries = 0, marked = false;
  do { cur = shuffle(cur); } while (cur.every((v, i) => v === i) && items.length > 1);
  const draw = (focus) => {
    el.innerHTML = `<ol class="order">${cur.map((v, i) => `<li class="${marked ? (v === i ? 'ok' : 'no') : ''}"><span>${esc(items[v])}</span><button data-i="${i}" data-d="-1" aria-label="Move up" ${i === 0 ? 'disabled' : ''}>${ICON.up}</button><button data-i="${i}" data-d="1" aria-label="Move down" ${i === cur.length - 1 ? 'disabled' : ''}>${ICON.down}</button></li>`).join('')}</ol>
      <p class="feedback" aria-live="polite"></p><button class="btn blue" id="check">Check my order</button>`;
    el.querySelectorAll('.order button').forEach(b => b.onclick = () => {
      const i = +b.dataset.i, d = +b.dataset.d, j = i + d;
      [cur[i], cur[j]] = [cur[j], cur[i]]; marked = false;
      draw([j, d]);
    });
    if (focus) { let f = el.querySelector(`[data-i="${focus[0]}"][data-d="${focus[1]}"]`); if (!f || f.disabled) f = el.querySelector(`[data-i="${focus[0]}"][data-d="${-focus[1]}"]`); if (f) f.focus(); }
    el.querySelector('#check').onclick = () => {
      tries++; marked = true; draw();
      const fb = el.querySelector('.feedback');
      if (cur.every((v, i) => v === i)) {
        fb.textContent = 'Perfect order!'; fb.className = 'feedback good';
        el.querySelector('#check').disabled = true;
        setTimeout(() => done(tries === 1 ? 1 : tries === 2 ? .7 : .4), 700);
      } else { fb.textContent = 'Green items are in the right place. Move the red ones and check again.'; fb.className = 'feedback bad'; }
    };
  };
  draw();
}

function runActivity(el, l, done) {
  const hint = l.q ? 'Choose the best answer.' : l.m ? 'Match each item on the left with its partner on the right.' : 'Use the arrows to put these events in the order they happen.';
  actLesson = l.id;
  el.innerHTML = `<h3>${kind(l)}</h3><p class="hint">${hint}</p><div id="stage"></div>`;
  const st = el.querySelector('#stage');
  if (l.q) runQuiz(st, l.q, done); else if (l.m) runMatch(st, l.m, done); else runOrder(st, l.o, done);
}

const starCount = s => s >= .99 ? 3 : s >= .6 ? 2 : 1;

function finishLesson(l, score) {
  const st = starCount(score), b = l.book, sec = b.sec;
  const hadBook = bookDone(b), hadSec = secDone(sec), prev = starsOf(l.id);
  S.done[l.id] = {s:Math.max(st, prev), at:today()}; addDay(); save();
  track('lesson_complete', {lesson: l.id, book: b.id, stars: st, score: Math.round(score * 100) / 100, adv: !!l.adv, repeat: !!prev});
  const nextInBook = lessonsOf(b).find(x => !isDone(x.id));
  const nx = nextInBook || nextLesson();
  const el = $('#act');
  el.innerHTML = `<div class="result"><h2>${st === 3 ? 'Wonderful!' : st === 2 ? 'Well done!' : 'Lesson complete'}</h2>${stars(st)}
    <p>+${st * 10} points${prev && prev >= st ? ' (your best is kept)' : ''}</p>
    ${tlStop(l.id) && !prev ? `<p class="tlnote">You moved along the Bible timeline and unlocked a new card. <a href="#timeline-${l.id}">See your card</a></p>` : ''}
    <div class="row">${nx ? `<a class="btn" href="#lesson-${nx.id}">${nextInBook ? 'Next lesson' : 'Next book: ' + esc(nx.book.n)}</a>` : ''}
    <a class="btn ghost" href="#journal-new-${l.id}">Write a reflection</a>
    <a class="btn ghost" href="#book-${b.id}">Back to ${esc(b.n)}</a><button class="btn ghost" id="again">Try again</button></div></div>`;
  $('#again').onclick = () => runActivity(el, l, s => finishLesson(l, s));
  el.scrollIntoView({block:'nearest', behavior:'smooth'});
  if (!hadBook && bookDone(b)) {
    track('seal', {book: b.id, gold: adv(), section_done: !hadSec && secDone(sec)});
    const secMsg = !hadSec && secDone(sec) ? `<p><b>You also completed the ${esc(sec.n)} section!</b></p>` : '';
    setTimeout(() => modal(adv()
      ? `${seal(b.a, '#a8740f', true, 'seal')}<h2 id="mtitle">${esc(b.n)}: gold seal</h2><p>You finished every Standard and Advanced lesson in ${esc(b.n)} and earned its gold seal.</p>${secMsg}`
      : `${seal(b.a, '#e5482d', true, 'seal')}<h2 id="mtitle">${esc(b.n)} sealed</h2><p>You finished every lesson in ${esc(b.n)} and earned its seal.</p>${secMsg}`), 500);
  }
}

function playGame(g) {
  const el = $('#act');
  actLesson = null;
  const pool = shuffle(g.pairs), used = new Set(), pick = [];
  for (const p of pool) { if (pick.length === 5) break; if (!used.has(p[1])) { used.add(p[1]); pick.push(p); } }
  el.innerHTML = `<h3>Round of five</h3><div id="stage"></div>`;
  runMatch(el.querySelector('#stage'), pick, score => {
    const st = starCount(score), prev = S.arc[g.id] || 0;
    S.arc[g.id] = Math.max(prev, st); addDay(); save();
    track('game_complete', {game: g.id, stars: st, score: Math.round(score * 100) / 100});
    el.innerHTML = `<div class="result"><h2>${st === 3 ? 'Flawless round!' : 'Round complete'}</h2>${stars(st)}<p>+${st * 5} points</p>
      <div class="row"><button class="btn" id="again">Play another round</button><a class="btn ghost" href="#arcade">All games</a></div></div>`;
    $('#again').onclick = () => playGame(g);
  });
}

/* ---------- text to speech ---------- */
let tts = null, ttsState = 'idle', ttsOff = false;
const speaking = () => ttsState !== 'idle';
const TTS_MSG = {
  no_gesture: 'Tap Listen once more to start the reading.',
  busy: 'The microphone is in use. Try again in a moment.',
  rate_limited: 'Too many readings just now. Please try again in a minute.',
  upstream_error: 'The voice service didn’t respond. Please tap Listen to try again.',
  interrupted: 'The reading was interrupted. Tap Listen to start again.',
  time_limit: 'The reading was paused too long and has ended.',
  not_granted: 'Reading aloud is turned off for this page. You can turn it back on in the page’s Permissions menu.',
  unavailable: 'Reading aloud isn’t available right now.'
};
// Fallback when the Claude voice isn't offered in this view (Safari, Firefox, phones, local copies):
// the browser's own speech engine. Never used when the viewer has turned reading aloud off.
const web = ('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window) ? window.speechSynthesis : null;
let webRun = 0, webHeld = [];
const canSpeak = () => !ttsOff && !!(tts || web);
const isApple = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
const isPhone = isApple || /Android/i.test(navigator.userAgent);
function webVoice() {
  // On phones, let the device pick its own English voice: naming one can choose a voice that isn't downloaded and plays silence.
  if (isPhone) return null;
  const vs = web.getVoices().filter(v => /^en(-|_|$)/i.test(v.lang));
  return vs.find(v => v.localService && /en-US/i.test(v.lang)) || vs.find(v => v.localService) || null;
}
function webRead(l) {
  const run = ++webRun, voice = webVoice();
  // Short pieces (one sentence each): some browsers cut off long utterances part-way.
  const parts = [l.t + '.', ...l.x.split('\n\n').flatMap(p => p.match(/[^.!?]+[.!?]+[”"’]*\s*|[^.!?]+$/g) || [p])].map(s => s.trim()).filter(Boolean);
  // Keep every utterance referenced until it is spoken: phone browsers may otherwise discard queued ones.
  webHeld = parts.map((text, i) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voice ? voice.lang : 'en-US'; if (voice) u.voice = voice;
    u.rate = 1;
    u.onstart = () => { if (run === webRun) { ttsSay(''); ttsState = 'speaking'; ttsButton(); } };
    u.onend = () => { if (run === webRun && i === parts.length - 1) { webHeld = []; ttsState = 'idle'; ttsButton(); } };
    u.onerror = e => {
      if (run !== webRun) return;
      if (e.error === 'canceled' || e.error === 'interrupted') return;
      webRun++; webHeld = []; ttsState = 'idle'; ttsButton();
      ttsSay(e.error === 'not-allowed' ? 'Tap Listen once more to start the reading.' : 'Your device couldn’t read this aloud. Check that your sound is on and not muted, then tap Listen again.');
    };
    return u;
  });
  ttsState = 'starting'; ttsButton();
  const go = () => { if (run !== webRun) return; try { web.resume(); } catch (e) {} webHeld.forEach(u => web.speak(u)); };
  // Clearing the queue right before speaking makes some phones drop the new speech,
  // so only clear when something is already queued, then wait a moment before speaking.
  if (web.speaking || web.pending) { web.cancel(); setTimeout(go, 250); } else go();
  // Slow to start (common the first time on a phone): tell the viewer, but keep waiting.
  setTimeout(() => { if (run === webRun && ttsState === 'starting') ttsSay('Getting your device’s voice ready… If you hear nothing, check that your sound is on and not muted.'); }, 5000);
}
if (web) { web.getVoices(); try { web.addEventListener('voiceschanged', () => web.getVoices()); } catch (e) {} }
function ttsSay(msg) { const s = $('#ttsmsg'); if (s) s.textContent = msg || ''; }
function ttsButton() {
  const b = $('#listen'); if (!b) return;
  b.hidden = !canSpeak();
  // iPhones and iPads mute the browser's own voice in silent mode.
  const hint = $('#ttshint'); if (hint) hint.hidden = !(isApple && !tts && canSpeak());
  const label = ttsState === 'starting' ? 'Starting…' : ttsState === 'idle' ? 'Listen' : 'Stop';
  b.querySelector('span').textContent = label;
  b.setAttribute('aria-pressed', String(speaking()));
}
function ttsFail(code) {
  if (code === 'not_granted' || code === 'unavailable') ttsOff = true;
  ttsSay(TTS_MSG[code] || TTS_MSG.upstream_error);
  ttsButton();
}
function ttsStop() {
  if (!speaking()) return;
  if (tts) tts.stop().catch(() => {});
  if (web) { webRun++; web.cancel(); webHeld = []; ttsSay(''); ttsState = 'idle'; ttsButton(); }
}
function ttsRead(l) {
  ttsSay('');
  if (!tts) { if (web) webRead(l); return; }
  // One line per paragraph: shorter lines start faster and stay well under the 2,000-character limit.
  const lines = [{text: l.t + '.'}, ...l.x.split('\n\n').map(p => ({text: p}))];
  tts.speak(lines, {language: 'en'}).catch(e => {
    const code = e && e.code;
    if (code === 'stopped') { if (e.reason && TTS_MSG[e.reason]) ttsFail(e.reason); return; }
    if (code === 'invalid_argument') { ttsSay(TTS_MSG.upstream_error); return; }
    ttsFail(code);
  });
}
(async () => {
  try { const c = window.claude; tts = c && c.use ? await c.use('tts') : null; } catch (e) { tts = null; }
  if (!tts) return;
  if (web && speaking()) { webRun++; web.cancel(); ttsState = 'idle'; }
  try {
    tts.onState(({state, reason}) => {
      ttsState = state;
      if (state === 'idle' && reason && reason !== 'completed' && reason !== 'stopped' && reason !== 'replaced' && reason !== 'hidden' && reason !== 'viewer_stopped') ttsFail(reason);
      ttsButton();
    });
  } catch (e) {}
  ttsButton();
})();

/* ---------- router ---------- */
const route = () => decodeURIComponent(location.hash.slice(1)) || 'home';
let lastRoute = null;

function render(scroll = true) {
  let r = route(); const app = $('#app');
  if (!r.startsWith('journal-n')) { jPrune(); jDraft = null; }
  let v = 'home', html;
  if (r.startsWith('book-') && byBook[r.slice(5)]) { html = viewBook(byBook[r.slice(5)]); v = 'home'; }
  else if (r.startsWith('lesson-') && byLesson[r.slice(7)]) { html = viewLesson(byLesson[r.slice(7)]); v = 'home'; }
  else if (r === 'arcade') { html = viewArcade(); v = 'arcade'; }
  else if (r.startsWith('game-') && byGame[r.slice(5)]) { html = viewGame(byGame[r.slice(5)]); v = 'arcade'; }
  else if (r === 'progress') { html = viewProgress(); v = 'progress'; }
  else if (r === 'timeline' || r.startsWith('timeline-')) { html = viewTimeline(); v = 'timeline'; }
  else if (r === 'journal-new' || r.startsWith('journal-new-')) {
    jDraft = jNewNote(r.slice(12));
    history.replaceState(null, '', '#journal-' + jDraft.id); r = route();
    html = viewJournalEdit(jDraft); v = 'journal';
  }
  else if (r.startsWith('journal-') && jGet(r.slice(8))) { html = viewJournalEdit(jGet(r.slice(8))); v = 'journal'; }
  else if (r.startsWith('journal')) { html = viewJournal(); v = 'journal'; }
  else html = viewHome();
  if (r !== lastRoute) { ttsStop(); track('view'); }
  app.innerHTML = html;
  document.querySelectorAll('[data-nav]').forEach(a => { if (a.dataset.nav === v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  bind(r);
  if (scroll && r !== lastRoute) window.scrollTo(0, 0);
  lastRoute = r;
}

function bind(r) {
  const q = $('#q');
  if (q) q.oninput = () => { const t = q.value.trim().toLowerCase(); document.querySelectorAll('.spine').forEach(s => s.hidden = !!t && !s.dataset.name.includes(t)); };
  if (r.startsWith('lesson-')) {
    const l = byLesson[r.slice(7)]; if (!l) return;
    $('#start').onclick = () => { track('lesson_start', {lesson: l.id, book: l.book.id, adv: !!l.adv, done_before: isDone(l.id)}); const el = $('#act'); el.hidden = false; $('#start').hidden = true; runActivity(el, l, s => finishLesson(l, s)); el.scrollIntoView({block:'start', behavior:'smooth'}); };
    const lb = $('#listen');
    if (lb) lb.onclick = () => {
      if (!canSpeak()) return;
      if (speaking()) { ttsStop(); return; }
      track('listen', {lesson: l.id, engine: tts ? 'claude' : 'web'});
      ttsRead(l);
    };
    ttsButton();
  }
  if (r.startsWith('game-')) { const g = byGame[r.slice(5)]; if (g) playGame(g); }
  if (r.startsWith('journal-') && jGet(r.slice(8))) bindJournalEdit(jGet(r.slice(8)));
  else if (r.startsWith('journal')) bindJournal();
  if (r === 'timeline' || r.startsWith('timeline-')) bindTimeline(r);
  else if (roadObs) { roadObs.disconnect(); roadObs = null; }
  if (r === 'progress') $('#reset').onclick = () => {
    modal(`<h2 id="mtitle">Reset all progress?</h2><p>This clears every lesson, star, seal and streak${ready ? ' on this device and in your account' : ' on this device'}. It cannot be undone. Your journal entries are kept.</p><p><button class="btn" id="yesreset">Yes, reset everything</button></p>`);
    $('#mclose').textContent = 'Keep my progress';
    $('#yesreset').onclick = () => { track('reset', {lessons_done: Object.keys(S.done).length}); S = blank(); save(); closeModal(); render(false); };
  };
}

// footer note about anonymous counting, with a way to opt out (only where counting runs)
(function countingNote() {
  const el = $('#counting'), opt = window.dbTrackOptOut;
  if (!el || typeof opt !== 'function') return;
  const gpc = navigator.globalPrivacyControl === true;
  const draw = () => {
    const off = gpc || opt();
    el.innerHTML = off
      ? (gpc ? 'Your browser asks sites not to track, so your visits aren’t counted.' : 'Your visits aren’t being counted. <button class="linkish" id="countbtn">Count my visits again</button>')
      : 'Daily Bread counts visits and lesson activity anonymously (no names, emails or cookies) to learn what helps people. <button class="linkish" id="countbtn">Don’t count my visits</button>';
    const b = $('#countbtn'); if (b) b.onclick = () => { opt(!opt()); draw(); };
  };
  el.hidden = false; draw();
})();
window.addEventListener('hashchange', () => render());
track('app_open', {lessons_done: Object.keys(S.done).filter(k => LID.has(k)).length, seals: BOOKS.filter(bookDone).length, streak: streak(), days_active: S.days.length, games_played: Object.keys(S.arc).length});
render();
connect();
}
