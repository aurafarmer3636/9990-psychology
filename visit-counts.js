// Count a visible page opening once. No cookies, visitor IDs or raw URLs.
(() => {
  'use strict';
  if (location.origin !== 'https://aurafarmer3636.github.io' ||
      !location.pathname.startsWith('/9990-psychology/') || window.top !== window ||
      navigator.webdriver || /bot|crawl|spider|preview|headless|lighthouse/i.test(navigator.userAgent)) return;

  const preference = document.getElementById('count-pref');
  const state = document.getElementById('count-state');
  const key = '9990-counts-off';
  const privacySignal = () => navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true;
  let disabled = false;
  try { disabled = localStorage.getItem(key) === '1'; } catch {}
  try { if (sessionStorage.getItem('9990-counts-choice-v1') === 'no') disabled = true; } catch {}
  const off = () => disabled || privacySignal();
  let started = false, previous = '', timer, visitRetry, visibleSeconds = 0, last = 0;
  const pending = new Set();
  const milestones = new Set();
  const pages = new Set(["home","as","alevel","studies","bio","cognitive","learning","social","methods","exams","assessment","a2","dement","hassett","holzel","andrade","baron","pozzulo","bandura","fagen","saavedra","milgram","perry","piliavin","experiments","selfreports","casestudies","observations","correlations","longitudinal","aimsvariables","controlsdata","sampling","ethics","validity","reliability","dataanalysis"]);
  function section() {
    const [route, id] = location.hash.slice(1).split('/');
    if (['study','method','studies','approaches'].includes(route) && pages.has(id)) return id;
    if (route === 'assessment' && id === 'a2') return 'a2';
    if (route === 'approaches') return 'studies';
    return pages.has(route) ? route : 'home';
  }
  function device() {
    const ua = navigator.userAgent;
    if (/iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'ipad';
    if (/iPhone|iPod/.test(ua)) return 'iphone';
    if (/Android/.test(ua)) return /Mobile/.test(ua) ? 'android' : 'tablet';
    if (/Macintosh/.test(ua)) return 'mac';
    if (/Windows/.test(ua)) return 'windows';
    if (/CrOS/.test(ua)) return 'chromeos';
    return /Linux/.test(ua) ? 'linux' : 'other';
  }
  function browser() {
    const ua = navigator.userAgent;
    if (/Edg[AiOS]*\//.test(ua)) return 'edge';
    if (/SamsungBrowser/.test(ua)) return 'samsung';
    if (/Firefox|FxiOS/.test(ua)) return 'firefox';
    if (/Chrome|CriOS/.test(ua)) return 'chrome';
    return /Safari/.test(ua) ? 'safari' : 'other';
  }
  function source() {
    if (!document.referrer) return 'direct';
    const referrer = new URL(document.referrer);
    if (referrer.origin === location.origin) return 'internal';
    const host = referrer.hostname.replace(/^www\./, '');
    if (/^(google\.[a-z.]+|bing\.com|duckduckgo\.com|search\.yahoo\.com)$/.test(host)) return 'search';
    if (/(^|\.)(facebook\.com|instagram\.com|reddit\.com|tiktok\.com|x\.com|twitter\.com|youtube\.com|t\.co)$/.test(host)) return 'social';
    return 'external';
  }
  function send(body, retry = false) {
    if (off() || document.hidden || !started || pending.size >= 12) return;
    const controller = new AbortController();
    pending.add(controller);
    const retryVisit = () => {
      if (retry && !off() && !controller.signal.aborted) {
        visitRetry = setTimeout(() => send(body), 30000);
      }
    };
    fetch('https://psychology-9990-totals.onrender.com/count', {
      method:'POST', body, credentials:'omit', referrerPolicy:'no-referrer',
      keepalive:true, cache:'no-store', redirect:'error', signal:controller.signal
    }).then(response => {
      if ([502, 503, 504].includes(response.status)) retryVisit();
    }, retryVisit).finally(() => pending.delete(controller));
  }
  function trackView() {
    if (!started || document.hidden || off()) return;
    const next = section();
    if (next !== previous) {
      previous = next;
      send('view:' + next);
    }
  }
  function start(openedAt = Date.now()) {
    if (off() || document.hidden) return;
    if (!started) {
      started = true;
      previous = section();
      const visit = ['visit', device(), browser(), previous, openedAt, source(), crypto.randomUUID()];
      send(visit.join(':'), true);
    }
    if (timer || milestones.size === 3) return;
    last = performance.now();
    timer = setInterval(() => {
      const now = performance.now();
      if (!document.hidden && last && now-last <= 10000) visibleSeconds += (now-last)/1000;
      last = now;
      for (const [seconds, label] of [[60,'one'],[300,'five'],[900,'fifteen']]) {
        if (visibleSeconds >= seconds && !milestones.has(label) && !document.hidden) {
          milestones.add(label);
          send('extra:' + label);
        }
      }
      if (milestones.size === 3) clearInterval(timer);
    }, 5000);
  }
  function sync() {
    preference.hidden = privacySignal();
    preference.textContent = disabled ? 'Resume visit counts' : 'Turn off visit counts';
    state.textContent = privacySignal() ? 'Off by browser preference' : disabled ? 'Off' : 'On';
    if (off()) {
      clearInterval(timer);
      clearTimeout(visitRetry);
      timer = null;
      for (const c of pending) c.abort();
      pending.clear();
    }
  }
  preference.onclick = () => {
    disabled = !disabled;
    try {
      if (disabled) localStorage.setItem(key,'1');
      else localStorage.removeItem(key);
    } catch {}
    try {
      if (disabled) sessionStorage.setItem('9990-counts-choice-v1','no');
      else sessionStorage.removeItem('9990-counts-choice-v1');
    } catch {}
    sync();
    start();
  };
  window.addEventListener('storage', event => {
    if (event.key === key && event.newValue === '1') {
      disabled = true;
      sync();
    }
  });
  window.addEventListener('hashchange', trackView);
  window.addEventListener('psychology:navigation', trackView);
  document.addEventListener('visibilitychange', () => {
    last = document.hidden ? 0 : performance.now();
    start();
    if (!document.hidden) trackView();
  });
  document.addEventListener('click', event => {
    if (!event.isTrusted || !started || off()) return;
    const link = event.target.closest?.('a');
    if (!link) return;
    if (link.closest('.study-reading')) send('extra:resource');
    else if (link.href.includes('cambridgeinternational.org/Images/') && link.href.endsWith('-syllabus.pdf')) send('extra:syllabus');
  });
  sync();
  start(Math.round(performance.timeOrigin || Date.now()));
})();
