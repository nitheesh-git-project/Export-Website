// Languages. English is the page itself; every other language is a small file (lang/hi.js and so on) that is only
// loaded when a visitor picks it. The choice is remembered in the visitor's browser. ?lang=ta opens a page in Tamil.
window.Lang = (() => {
  const all = { en: 'English', hi: 'हिन्दी', ta: 'தமிழ்', kn: 'ಕನ್ನಡ', ml: 'മലയാളം', te: 'తెలుగు' };
  const me = document.currentScript.dataset, html = document.documentElement, KEY = me.brand + '-lang', fonts = JSON.parse(me.fonts);
  const short = { en: 'EN', hi: 'हि', ta: 'த', kn: 'ಕ', ml: 'മ', te: 'తె' };
  const words = { en: {} }, hooks = [], units = [];
  let code = 'en', want = 'en';

  // A piece of text is looked up by its English wording. {B} is the brand, ₹# is any price, and <0>..</0> marks bold or small words inside a sentence.
  const tidy = (s) => s.replace(/\s+/g, ' ').trim();
  const look = (s) => {
    const rupees = [], key = tidy(s).replaceAll(me.name, '{B}').replace(/₹\d+(?:,\d+)*/g, (m) => { rupees.push(m); return '₹#'; });
    return (words[code][key] ?? key).replaceAll('{B}', me.name).replace(/₹#/g, () => rupees.shift()).replace(/(\d) (?=[^\x00-\x7f])/g, '$1\u00a0');
  };
  const t = (s, v = {}) => look(s).replace(/\{(\w+)\}/g, (m, k) => v[k] ?? m);
  const title = (s) => s.split(' | ').map((x) => t(x)).join(' | ');

  // ---------- find every piece of text once, while the page is still in English
  const INLINE = new Set(['A', 'B', 'STRONG', 'EM', 'SPAN', 'BR', 'SMALL', 'I']), SKIP = 'script, style, svg, pre, [translate=no]';
  const letters = (s) => /[a-z]/i.test(s);
  const outline = (el) => {
    const kids = [], walk = (e) => [...e.childNodes].map((c) => {
      if (c.nodeType === 3) return c.data; if (c.nodeType !== 1) return '';
      const i = kids.push(c) - 1; return letters(c.textContent) ? `<${i}>${walk(c)}</${i}>` : `<${i}/>`;
    }).join('');
    const raw = walk(el); return { el, raw, key: tidy(raw), kids };
  };
  const scan = (el) => {
    if (el.matches(SKIP)) { if (el.getAttribute('aria-label')) units.push({ el, attr: 'aria-label', key: el.getAttribute('aria-label') }); return; }
    for (const a of ['alt', 'aria-label', 'placeholder', 'title', 'data-l']) if (letters(el.getAttribute(a) || '')) units.push({ el, attr: a, key: el.getAttribute(a) });
    if (el.tagName === 'OPTION' && !el.hasAttribute('value')) el.value = el.text; // what a form sends stays the same in every language
    const own = [...el.childNodes].filter((c) => c.nodeType === 3 && letters(c.data));
    if (own.length && [...el.querySelectorAll('*')].every((x) => INLINE.has(x.tagName))) { units.push(outline(el)); for (const c of el.querySelectorAll('[aria-label]')) units.push({ el: c, attr: 'aria-label', key: c.getAttribute('aria-label') }); return; }
    own.forEach((n) => units.push({ node: n, key: tidy(n.data), a: /^\s/.test(n.data) ? ' ' : '', z: /\s$/.test(n.data) ? ' ' : '' }));
    [...el.children].forEach(scan);
  };
  const fill = ({ el, kids }, text) => {
    const stack = [[el, []]], re = /<(\/?)(\d+)(\/?)>|[^<]+/g;
    for (const [m, end, i, solo] of text.matchAll(re)) {
      const top = stack[stack.length - 1];
      if (!i) top[1].push(m); else if (solo) top[1].push(kids[i]); else if (end) { stack.pop(); top[0].replaceChildren(...top[1]); } else { top[1].push(kids[i]); stack.push([kids[i], []]); }
    }
    el.replaceChildren(...stack[0][1]);
  };
  const apply = () => {
    for (const u of units) if (u.attr) u.el.setAttribute(u.attr, t(u.key)); else if (u.node) u.node.data = u.a + t(u.key) + u.z; else fill(u, code === 'en' ? u.raw : t(u.key));
    html.lang = code; document.title = title(me.title || (me.title = document.title));
    hooks.forEach((f) => f());
  };

  // ---------- switch
  const show = () => { delete html.dataset.wait; };
  const fetchWords = (c, done) => {
    if (fonts[c] && !document.querySelector('[data-font=' + c + ']')) {
      const l = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?' + fonts[c] + '&display=swap' });
      l.dataset.font = c; document.head.append(l);
    }
    if (words[c]) return done();
    const s = Object.assign(document.createElement('script'), { src: 'lang/' + c + '.js' }); s.onload = done; s.onerror = () => { if (want === c) want = code; show(); }; document.head.append(s);
  };
  let ready = false;
  const settle = () => { if (!ready || !words[want]) return; code = want; apply(); show(); };
  const set = (c) => { if (!all[c]) return; want = c; try { localStorage.setItem(KEY, c); } catch { /* private mode */ } if (c === 'en') settle(); else fetchWords(c, settle); };

  let first = new URLSearchParams(location.search).get('lang');
  if (!all[first]) try { first = localStorage.getItem(KEY); } catch { /* private mode */ }
  if (all[first] && first !== 'en') { html.dataset.wait = '1'; setTimeout(show, 2500); set(first); }

  return {
    all, short, t, title, set, get code() { return code; },
    load: (c, w) => { words[c] = w; },
    // app.js calls this once the page is there; f runs now and after every change
    start: (f) => { scan(document.body); hooks.push(f); ready = true; if (want === 'en') f(); else settle(); },
    english: (f) => { const c = code; code = 'en'; try { return f(); } finally { code = c; } },
    keys: () => units.map((u) => [u.key, u.attr || (u.el || u.node.parentElement).tagName.toLowerCase()]),
  };
})();
