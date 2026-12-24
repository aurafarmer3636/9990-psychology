// Only named counters leave the page. The summary stays in this tab until the student opens it.
(() => {
  const receiver = 'https://psychology-9990-usage.frozenknot512.chatgpt.site';
  const preference = 'psychology-usage-counts';
  const checkbox = document.getElementById('usage-counts');
  const browserOptOut = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  const openedStudies = new Set();
  const openedMethods = new Set();
  const pending = new Map();
  let attempts = 0;
  let page = '';
  let reachedEnd = false;
  let lastActive = performance.now();
  let lastTick = lastActive;
  let remainder = 0;
  let enabled = false;

  function readPreference() {
    try { return localStorage.getItem(preference) !== 'off'; }
    catch { return false; }
  }
  function applyPreference(on) {
    enabled = on && !browserOptOut;
    checkbox.checked = enabled;
    checkbox.disabled = browserOptOut;
    if (browserOptOut) document.getElementById('usage-notice').textContent = 'Your browser privacy setting has turned off usage counts.';
    pending.clear();
    lastTick = performance.now();
    remainder = 0;
  }
  applyPreference(readPreference());
  checkbox.addEventListener('change', () => {
    applyPreference(checkbox.checked);
    try { localStorage.setItem(preference, enabled ? 'on' : 'off'); }
    catch { document.getElementById('settingsSaved').textContent = 'Applied for this visit only'; }
  });
  window.addEventListener('storage', event => {
    if (event.key === preference || !event.key) applyPreference(readPreference());
  });

  function flush() {
    if (!enabled || !pending.size || location.origin !== 'https://aurafarmer3636.github.io') return;
    const body = JSON.stringify([...pending.values()]);
    pending.clear();
    fetch(receiver + '/count', {
      method:'POST', body, credentials:'omit', keepalive:true, mode:'cors',
      redirect:'error', referrerPolicy:'no-referrer'
    }).catch(() => {});
  }
  function add(metric, item, amount = 1) {
    if (!enabled || !amount) return;
    const key = metric + '|' + item;
    const total = (pending.get(key)?.[2] || 0) + amount;
    pending.set(key, [metric, item, Math.min(total, metric === 'seconds' ? 60 : 12)]);
    if (pending.size >= 28 || total >= 12) flush();
  }
  function tick() {
    const now = performance.now();
    if (page && enabled && lastTick !== null) {
      remainder += Math.max(0, Math.min(now, lastActive + 60000) - lastTick);
      const seconds = Math.floor(remainder / 1000);
      add('seconds', page, seconds);
      remainder -= seconds * 1000;
    }
    lastTick = document.hidden ? null : now;
  }
  function activity() {
    if (performance.now() - lastActive > 60000) tick();
    lastActive = performance.now();
  }
  for (const event of ['keydown','pointerdown','scroll']) {
    window.addEventListener(event, activity, {passive:true});
  }
  window.addEventListener('scroll', () => {
    const height = document.documentElement.scrollHeight;
    if (!reachedEnd && height > innerHeight * 1.15 && scrollY + innerHeight >= height * .9) {
      reachedEnd = true;
      add('finish', page);
    }
  }, {passive:true});
  document.addEventListener('visibilitychange', () => {
    tick();
    if (document.hidden) flush();
    else activity();
  });
  window.addEventListener('pagehide', () => { tick(); flush(); });
  setInterval(() => { tick(); flush(); }, 15000);

  // Resolve URL fragments against the study catalogue before counting them.
  function currentPage() {
    const [route, id, sub] = location.hash.slice(1).split('/');
    const study = key => studies.some(s => s.id === key);
    if (route === 'study' && study(id)) return 'study/' + id;
    if (route === 'method' && methods.some(m => m.id === id)) return 'method/' + id;
    if (route === 'tenmarks' && Object.hasOwn(approaches,id)) return 'tenmarks/' + (study(sub) ? sub : id);
    if (route === 'assessment') return id === 'a2' ? 'assessment/a2' : 'assessment/as';
    if (route === 'biological-practice') return 'practice/' + (['dement','hassett','holzel'].includes(id) ? id : 'dement');
    if (['as','alevel','studies','methods','investigation','approaches','debates','tenmarks'].includes(route)) return route;
    return 'home';
  }
  function visit() {
    const next = currentPage();
    if (next === page) return;
    tick();
    page = next;
    reachedEnd = false;
    remainder = 0;
    const [kind,id] = page.split('/');
    if (kind === 'study') openedStudies.add(id);
    if (kind === 'method') openedMethods.add(id);
    add('views',page);
  }
  // Both hash links and pushState navigation replace the view's immediate children.
  new MutationObserver(visit).observe(view,{childList:true});
  window.addEventListener('hashchange',visit);
  function referral() {
    if (!document.referrer) return 'Direct or unknown';
    const host = new URL(document.referrer).hostname;
    if (host === location.hostname) return 'Internal';
    if (/(^|\.)(google|bing|duckduckgo|yahoo)\./.test(host)) return 'Search';
    if (/(^|\.)(instagram|facebook|tiktok|reddit|messenger|twitter|x)\./.test(host)) return 'Social';
    return 'External';
  }
  function summary() {
    const data = {studies:openedStudies.size, methods:openedMethods.size, attempts};
    document.getElementById('revision-summary').textContent =
      data.studies + '/12 studies · ' + data.methods + '/13 methods · ' + attempts + ' answers marked';
    document.getElementById('revision-login').href = receiver + '/account?' + new URLSearchParams(data);
  }
  document.addEventListener('click', event => {
    const el = event.target.closest('a,button,summary');
    if (!el) return;
    if (el.id === 'open-privacy') {
      document.getElementById('openSettings').click();
      checkbox.closest('section').scrollIntoView({block:'nearest'});
      if (!checkbox.disabled) checkbox.focus({preventScroll:true});
    }
    if (el.id === 'openSettings') { summary(); add('action','Settings'); }
    if (el.id === 'bio-review') add('scheme',page.split('/')[1]);
    if (el.id === 'plan-toggle') add('action','Toggle labels');
    if (el.matches('.plan-sources summary')) add('action','Planning sources');
    if (el.matches('[data-example]')) add('plan',el.dataset.example);
    if (el.matches('.library-tools .filter')) add('filter',activeApproach);
    if (el.matches('.tenmark-answer-toggle[aria-expanded="false"]')) add('evaluation',page.split('/')[1]);
    if (el.matches('#view a[target="_blank"]')) {
      const host = el.hostname;
      add('action',host.endsWith('cambridgeinternational.org') ? 'Syllabus' : host.endsWith('papergrinder.com') ? 'Marking source' : 'Other resource');
    }
  });
  document.addEventListener('change', event => {
    if (event.target.matches('.study-jump select') && event.target.value) add('section',event.target.value);
  },true);
  window.addEventListener('practice-marked', event => {
    attempts = Math.min(attempts + 1,999);
    add('marked',event.detail.id);
    add('result',event.detail.band);
  });
  window.addEventListener('error',event => {
    const kind = {IMG:'Image',SCRIPT:'Script',LINK:'Stylesheet'}[event.target?.tagName];
    add('fault',kind || 'Page error');
  },true);
  visit();
  add('starts','Site loads');
  add('source',referral());
  add('screen',innerWidth < 600 ? 'Small' : innerWidth < 1000 ? 'Medium' : 'Large');
  window.addEventListener('load',() => {
    const elapsed = performance.now();
    add('speed',elapsed < 1000 ? 'Under 1 s' : elapsed < 3000 ? '1–3 s' : 'Over 3 s');
    flush();
  },{once:true});
})();
