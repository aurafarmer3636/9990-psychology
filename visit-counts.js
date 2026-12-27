// A new reference is created for each visible page load. It lives only in this tab.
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
  let visit, heartbeat, observer;
  const pending = new Set();
  const retries = new Set();
  const sectionTimers = new Map();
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
  function send(event, isRetry = false) {
    if (off() || visit?.id !== event[0] || pending.size >= 24) return;
    const controller = new AbortController();
    pending.add(controller);
    const retryLater = () => {
      if (isRetry || off() || controller.signal.aborted) return;
      const timer = setTimeout(() => {
        retries.delete(timer);
        send(event, true);
      }, 30000);
      retries.add(timer);
    };
    fetch('https://psychology-9990-totals.onrender.com/count', {
      method:'POST', body:JSON.stringify(event), credentials:'omit', referrerPolicy:'no-referrer',
      keepalive:true, cache:'no-store', redirect:'error', signal:controller.signal
    }).then(response => {
      if ([502, 503, 504].includes(response.status)) retryLater();
    }, retryLater).finally(() => pending.delete(controller));
  }
  function record(type, time, ...details) {
    if (!visit || off()) return;
    send([visit.id, visit.sequence++, type, time, visit.page, ...details]);
  }
  function reportVisibleTime() {
    if (!visit || visit.visibleSince === null) return;
    const now = performance.now();
    visit.visibleMs += now - visit.visibleSince;
    visit.visibleSince = now;
    const seconds = Math.floor(visit.visibleMs / 1000);
    if (seconds > visit.reportedSeconds) {
      visit.reportedSeconds = seconds;
      record('time', Date.now(), seconds);
    }
  }
  function stopObserving() {
    observer?.disconnect();
    observer = undefined;
    for (const timer of sectionTimers.values()) clearTimeout(timer);
    sectionTimers.clear();
  }
  function textLabel(value) {
    return Array.from(value.replace(/\s+/g, ' ').trim()).slice(0, 140).join('');
  }
  function observeSections() {
    stopObserving();
    if (typeof IntersectionObserver !== 'function') return;
    const activeVisit = visit;
    const page = visit.page;
    observer = new IntersectionObserver(entries => {
      if (document.hidden || visit !== activeVisit || visit.page !== page) return;
      for (const {target, isIntersecting} of entries) {
        const heading = target.querySelector('.study-section-number + span') || target.querySelector('h2, h3');
        const label = heading && textLabel(heading.textContent);
        if (!isIntersecting) {
          clearTimeout(sectionTimers.get(target));
          sectionTimers.delete(target);
          continue;
        }
        if (!label || visit.seen.has(label) || sectionTimers.has(target)) continue;
        sectionTimers.set(target, setTimeout(() => {
          sectionTimers.delete(target);
          if (document.hidden || visit !== activeVisit || visit.page !== page || visit.seen.has(label)) return;
          const rect = target.getBoundingClientRect();
          const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
          if (visible < Math.min(80, rect.height / 2) || visible <= 0) return;
          visit.seen.add(label);
          record('section', Date.now(), label);
        }, 1200));
      }
    }, {threshold:[0, 0.05, 0.2]});
    const sections = '#view .study-notes .detail-section, #view .method-content .method-block, #view .assessment-grid .method-block, #view .assessment-section';
    for (const node of document.querySelectorAll(sections)) observer.observe(node);
  }
  function start(openedAt = Date.now()) {
    if (off() || document.hidden) return;
    if (!visit) {
      visit = {
        id:crypto.randomUUID(), sequence:0, page:section(), seen:new Set(),
        visibleSince:null, visibleMs:0, reportedSeconds:0
      };
      record('open', openedAt, device(), browser(), source());
      heartbeat = setInterval(reportVisibleTime, 60000);
    }
    if (visit.visibleSince !== null) return;
    visit.visibleSince = performance.now();
    observeSections();
  }
  function trackView() {
    if (!visit || off() || document.hidden) return;
    const next = section();
    if (next === visit.page) return;
    reportVisibleTime();
    visit.page = next;
    visit.visibleMs = 0;
    visit.reportedSeconds = 0;
    visit.seen.clear();
    record('page', Date.now());
    observeSections();
  }
  function pause() {
    if (!visit) return;
    reportVisibleTime();
    visit.visibleSince = null;
    stopObserving();
  }
  function sync() {
    preference.hidden = privacySignal();
    preference.textContent = disabled ? 'Resume visit tracking' : 'Turn off visit tracking';
    state.textContent = privacySignal() ? 'Off by browser preference' : disabled ? 'Off' : 'On';
    if (off()) {
      clearInterval(heartbeat);
      stopObserving();
      for (const retry of retries) clearTimeout(retry);
      retries.clear();
      for (const c of pending) c.abort();
      pending.clear();
      visit = undefined;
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
  window.addEventListener('hashchange', () => queueMicrotask(trackView));
  window.addEventListener('psychology:navigation', () => queueMicrotask(trackView));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return pause();
    start();
    trackView();
  });
  window.addEventListener('pagehide', pause);
  window.addEventListener('pageshow', () => start());
  document.addEventListener('click', event => {
    if (!event.isTrusted || !visit || off() || document.hidden) return;
    const link = event.target.closest?.('a');
    if (!link) return;
    const title = link.closest('.study-reading') && link.querySelector('strong')?.textContent;
    if (title) {
      const type = link.querySelector('.reading-type')?.textContent.replace(/\s*↗\s*$/, '');
      record('resource', Date.now(), textLabel(type ? type+': '+title : title));
    } else if (link.href.includes('cambridgeinternational.org/Images/') && link.href.endsWith('-syllabus.pdf')) {
      record('resource', Date.now(), 'Cambridge syllabus PDF');
    }
  });
  sync();
  start(Math.round(performance.timeOrigin || Date.now()));
})();
