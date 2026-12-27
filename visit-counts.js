// Optional statistics for this tab. No IDs, raw URLs, answers or visitor profiles.
(() => {
  'use strict';
  if (location.origin !== 'https://aurafarmer3636.github.io' ||
      !location.pathname.startsWith('/9990-psychology/') || window.top !== window ||
      navigator.doNotTrack === '1' || navigator.globalPrivacyControl || navigator.webdriver ||
      /bot|crawl|spider|preview|headless|lighthouse/i.test(navigator.userAgent)) return;

  const notice = document.getElementById('count-choice');
  const preference = document.getElementById('count-pref');
  const key = '9990-counts-choice-v1';
  let choice = '';
  try { choice = sessionStorage.getItem(key) || ''; } catch {}
  let started = false, previous = '', timer, visibleSeconds = 0, last = 0;
  const pending = new Set();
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
  function send(body) {
    if (choice !== 'yes' || document.hidden || !started || pending.size >= 12) return;
    const controller = new AbortController();
    pending.add(controller);
    fetch('https://psychology-9990-totals.onrender.com/count', {
      method:'POST', body, credentials:'omit', referrerPolicy:'no-referrer',
      keepalive:true, cache:'no-store', signal:controller.signal
    }).catch(() => {}).finally(() => pending.delete(controller));
  }
  function trackView() {
    if (!started || document.hidden || choice !== 'yes') return;
    const next = section();
    if (next !== previous) {
      previous = next;
      send('view:' + next);
    }
  }
  function start(event) {
    if (started || choice !== 'yes' || document.hidden || !event.isTrusted) return;
    started = true;
    previous = section();
    send('visit:' + device() + ':' + browser() + ':' + previous);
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
  const milestones = new Set();
  function sync() {
    notice.hidden = choice === 'yes' || choice === 'no';
    preference.hidden = false;
    preference.textContent = choice === 'yes' ? 'Stop sharing visit counts' : 'Review visit counts choice';
  }
  function choose(value, event) {
    if (!event.isTrusted) return;
    choice = value;
    try { sessionStorage.setItem(key, choice); } catch {}
    if (choice === 'yes') start(event);
    else {
      for (const c of pending) c.abort();
      pending.clear();
      clearInterval(timer);
      started = false;
      milestones.clear();
      visibleSeconds = 0;
    }
    sync();
  }
  document.getElementById('count-allow').onclick = e => choose('yes', e);
  document.getElementById('count-decline').onclick = e => choose('no', e);
  preference.onclick = e => {
    if (choice === 'yes') {
      choose('no', e);
      document.getElementById('settingsSaved').textContent = 'Visit counts are off';
    } else {
      choose('', e);
      document.getElementById('settingsPanel').close();
      window.scrollTo({top:0, behavior:'instant'});
      document.getElementById('count-decline').focus({preventScroll:true});
    }
  };
  for (const type of ['pointerdown','keydown','touchstart']) {
    window.addEventListener(type, start, {passive:true, capture:true});
  }
  window.addEventListener('hashchange', trackView);
  window.addEventListener('psychology:navigation', trackView);
  document.addEventListener('visibilitychange', () => {
    last = document.hidden ? 0 : performance.now();
    if (!document.hidden) trackView();
  });
  document.addEventListener('click', event => {
    if (!event.isTrusted || !started) return;
    const link = event.target.closest?.('a');
    if (!link) return;
    if (link.closest('.study-reading')) send('extra:resource');
    else if (link.href.includes('cambridgeinternational.org/Images/') && link.href.endsWith('-syllabus.pdf')) send('extra:syllabus');
  });
  sync();
})();
