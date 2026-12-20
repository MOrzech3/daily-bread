/* Daily Bread: anonymous usage counts.
   Sends small events (visits, lessons, time spent) to the parish's Supabase project.
   No cookies, no names, no emails. Each device gets a random id kept on that device.
   Runs only on the public site; anyone can opt out with the footer link. */
(function () {
  const SUPABASE_URL = 'https://jwbowpkvdynkeufvmzmi.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_Oi23ukjuZU6nBDZ46XCB8g_5bc38L5g';   // public by design: it can only ADD events
  const OPT_KEY = 'daily-bread-no-count';

  const noop = () => {};
  window.dbTrack = noop;
  window.dbTrackOptOut = null;

  // where events go: the live site → Supabase; a local test (?track=local) → this server
  const local = /^(127\.0\.0\.1|localhost)$/.test(location.hostname) && /[?&]track=local\b/.test(location.search);
  const live = location.hostname === 'morzech3.github.io' && SUPABASE_URL && SUPABASE_KEY;
  if (!local && !live) return;

  let ls; try { ls = window.localStorage; ls.setItem('db-t', '1'); ls.removeItem('db-t'); } catch (e) { return; }
  window.dbTrackOptOut = on => { if (on === undefined) return ls.getItem(OPT_KEY) === '1'; if (on) ls.setItem(OPT_KEY, '1'); else ls.removeItem(OPT_KEY); };
  if (ls.getItem(OPT_KEY) === '1' || navigator.globalPrivacyControl === true) return;

  const endpoint = local ? location.origin + '/rest/v1/events' : SUPABASE_URL + '/rest/v1/events';
  const headers = local ? {'Content-Type': 'application/json'} :
    {'Content-Type': 'application/json', apikey: SUPABASE_KEY, Prefer: 'return=minimal'};

  const rid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2)).replace(/-/g, '').slice(0, 24);
  const now = Date.now();

  // device id (kept), visit id (new after 30 minutes away)
  let vid = ls.getItem('db-vid'), returning = !!vid;
  if (!vid) { vid = rid(); ls.setItem('db-vid', vid); ls.setItem('db-first', new Date(now).toISOString()); }
  let sess = null; try { sess = JSON.parse(ls.getItem('db-sess')); } catch (e) {}
  const fresh = !sess || now - sess.last > 30 * 60 * 1000;
  if (fresh) {
    const n = (+ls.getItem('db-visits') || 0) + 1; ls.setItem('db-visits', String(n));
    sess = {id: rid(), last: now, prevLast: sess ? sess.last : null, n};
  }
  const touch = () => { sess.last = Date.now(); ls.setItem('db-sess', JSON.stringify(sess)); };
  touch();

  const mode = () => (document.documentElement.dataset.level === 'adv' ? 'adv' : 'std');
  const route = () => decodeURIComponent(location.hash.slice(1)) || 'home';
  const clip = (s, n = 80) => (s == null ? null : String(s).slice(0, n));

  // queue + send in small batches; keepalive lets the last batch leave as the page closes
  let q = [];
  function send() {
    if (!q.length) return;
    const body = JSON.stringify(q.splice(0, 50));
    try { fetch(endpoint, {method: 'POST', headers, body, keepalive: true, mode: 'cors', credentials: 'omit'}).catch(noop); } catch (e) {}
    if (q.length) send();
  }
  let curRoute = route();
  function track(name, props = {}, at) {
    try {
      q.push({vid, sid: sess.id, name, route: clip(at || route()), mode: mode(), props});
      touch();
      if (q.length >= 20) send();
    } catch (e) {}
  }
  setInterval(send, 5000);

  // visit start: where from and on what
  if (fresh) {
    const ua = navigator.userAgent, p = new URLSearchParams(location.search);
    const os = /iPhone|iPod/.test(ua) ? 'iOS' : /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'iPadOS' :
      /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac OS X/.test(ua) ? 'macOS' : /CrOS/.test(ua) ? 'ChromeOS' : /Linux/.test(ua) ? 'Linux' : 'Other';
    const browser = /FBAN|FBAV/.test(ua) ? 'Facebook app' : /Instagram/.test(ua) ? 'Instagram app' : /musical_ly|TikTok|BytedanceWebview/i.test(ua) ? 'TikTok app' :
      /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /SamsungBrowser/.test(ua) ? 'Samsung Internet' : /Firefox|FxiOS/.test(ua) ? 'Firefox' :
      /CriOS|Chrome/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : 'Other';
    const w = Math.min(screen.width, screen.height), touchDev = navigator.maxTouchPoints > 0;
    const device = touchDev && w < 600 ? 'phone' : touchDev && w < 1100 ? 'tablet' : 'desktop';
    let ref = '(direct)';
    try { if (document.referrer) { const h = new URL(document.referrer).hostname.replace(/^www\.|^m\.|^l\./, ''); if (h !== location.hostname) ref = h; } } catch (e) {}
    const firstSeen = ls.getItem('db-first');
    track('session_start', {
      ref, utm_source: clip(p.get('utm_source'), 40), utm_medium: clip(p.get('utm_medium'), 40),
      utm_campaign: clip(p.get('utm_campaign'), 60), utm_content: clip(p.get('utm_content'), 60),
      landing: clip(route().split('-')[0], 20), returning, visit_n: sess.n,
      days_since_first: firstSeen ? Math.floor((now - Date.parse(firstSeen)) / 864e5) : 0,
      days_since_last: sess.prevLast ? Math.floor((now - sess.prevLast) / 864e5) : null,
      device, os, browser, screen: `${screen.width}x${screen.height}`, dpr: Math.round((devicePixelRatio || 1) * 10) / 10,
      lang: clip(navigator.language, 12), tz: clip(Intl.DateTimeFormat().resolvedOptions().timeZone, 40),
      standalone: !!(matchMedia('(display-mode: standalone)').matches || navigator.standalone),
      theme: matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    });
  }

  // engaged time: counts while the page is visible and someone touched it in the last 2 minutes
  // (or a reading is playing); reported every 30 s and when the page is hidden
  let engaged = 0, lastAct = Date.now(), lastTick = Date.now();
  ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(t => addEventListener(t, () => { lastAct = Date.now(); }, {passive: true, capture: true}));
  const reading = () => { const b = document.getElementById('listen'); return !!(b && b.getAttribute('aria-pressed') === 'true'); };
  setInterval(() => {
    const t = Date.now(), dt = (t - lastTick) / 1000; lastTick = t;
    if (document.visibilityState === 'visible' && (t - lastAct < 120000 || reading()) && dt < 5) engaged += dt;
  }, 1000);
  function flushTime() { const s = Math.round(engaged); if (s >= 1) { engaged -= s; track('time', {sec: Math.min(s, 600)}, curRoute); } }
  setInterval(flushTime, 30000);
  // the time goes to the page it was spent on, then the new page starts counting
  addEventListener('hashchange', () => { flushTime(); curRoute = route(); }, true);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { flushTime(); send(); } else { lastTick = Date.now(); lastAct = Date.now(); } });
  addEventListener('pagehide', () => { flushTime(); send(); });

  // links that leave the app (the parish site, the NRSV passage)
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href^="http"]');
    if (!a) return;
    try { const u = new URL(a.href); if (u.hostname !== location.hostname) track('outbound', {host: u.hostname.replace(/^www\./, ''), path: clip(u.pathname, 60)}); } catch (err) {}
  }, true);
  addEventListener('error', e => track('error', {msg: clip(e.message, 120), at: clip((e.filename || '').split('/').pop() + ':' + e.lineno, 60)}));

  window.dbTrack = track;
})();
