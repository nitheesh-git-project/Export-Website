// Shared behaviour for both brands: films, crack-it-open slider, basket, checkout, quote and farmer forms.
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const shop = JSON.parse($('#shop-data').textContent);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const small = matchMedia('(max-width: 700px)');
  const { t } = Lang; // every line a visitor reads goes through t(), so it follows the chosen language
  const redo = []; // what must be written again when the language changes
  const rupees = (n) => '₹' + n.toLocaleString('en-IN');

  // ---------- films: load near the screen, play only while visible
  const films = $$('video[data-film]');
  const setFilm = (v, on) => {
    const b = v.parentElement.querySelector('.playpause');
    const show = (o) => { if (b) { b.dataset.on = o ? '1' : ''; b.setAttribute('aria-label', t(o ? 'Pause film' : 'Play film')); } };
    show(on);
    // a phone may refuse to play on its own (low power mode): then the button offers it
    if (on) { const p = v.play(); if (p) p.catch(() => { if (v.paused && v.isConnected) { show(false); if (v.dataset.end) v.poster = v.dataset.end; } }); } else v.pause();
  };
  // Skip the fade-in the first time, so a film never opens on black.
  const load = (v) => { if (!v.src) { if (!v.parentElement.matches('[data-kinds]')) v.addEventListener('loadedmetadata', () => { v.currentTime = .6; }, { once: true }); v.src = v.dataset.film + (small.matches ? '-s' : '') + '.mp4'; v.muted = true; } };
  const near = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting) { load(v); if (!v.dataset.held && !still.matches) setFilm(v, true); } else if (v.src) v.pause();
  }), { rootMargin: '160px' });
  films.filter((v) => !v.closest('.views')).forEach((v) => near.observe(v));
  // One film per type: the new film fades in over the old one, from its first picture, so the stage is never empty.
  // A film that cannot play (low power mode, less motion) shows how it ends: the halves, or the pieces.
  const looks = {}, look = (src) => looks[src] ||= Object.assign(new Image(), { src });
  const swap = (box, name, end) => {
    const old = $$('video', box).pop(); if (old.dataset.film === name) return;
    const v = old.cloneNode(); v.removeAttribute('src'); delete v.dataset.held; v.dataset.film = name; v.dataset.end = end; const first = look(still.matches ? end : name + '-poster.webp'); v.poster = first.getAttribute('src'); v.style.opacity = 0; old.after(v);
    first.decode().catch(() => {}).then(() => {
      if (v !== $$('video', box).pop()) return; // another type was picked meanwhile
      v.style.opacity = ''; near.unobserve(old); near.observe(v);
      const clear = () => { const all = $$('video', box); all.slice(0, Math.max(0, all.indexOf(v))).forEach((x) => { near.unobserve(x); x.pause(); x.remove(); }); };
      v.addEventListener('transitionend', clear, { once: true }); setTimeout(clear, 2000); // the old film stays until the new one is fully in
    });
  };
  $$('.playpause').forEach((b) => b.addEventListener('click', () => {
    const v = $$('video', b.parentElement).pop(), on = !b.dataset.on;
    load(v); v.dataset.held = on ? '' : '1'; setFilm(v, on);
  }));

  // ---------- the first screen: five sacks fill up once, and the picture of the full sacks stays. It pours again when the visitor comes back up to it
  const scene = $('.pour .scene');
  if (scene) {
    const v = $('video', scene); let wait, again = false;
    const full = () => { clearTimeout(wait); scene.classList.add('full'); };
    const run = () => {
      const src = matchMedia('(prefers-reduced-data: reduce)').matches || navigator.connection?.saveData ? '' : getComputedStyle($('.wide', scene)).display === 'none' ? v.dataset.tall : v.dataset.wide;
      if (still.matches || !src) return full();
      if (v.getAttribute('src') !== src) { v.src = src; v.muted = true; }
      // a slow line or a phone that will not play films: show the full sacks instead
      clearTimeout(wait); wait = setTimeout(() => { if (!scene.classList.contains('on') || v.currentTime < .1) { v.pause(); full(); } }, 8000);
      const p = v.play(); if (p) p.catch(() => { if (v.paused && !again) full(); });
    };
    v.addEventListener('playing', () => { clearTimeout(wait); scene.classList.add('on'); });
    v.addEventListener('ended', full); v.addEventListener('error', full);
    new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) { again = scene.classList.contains('full') && !!v.src; if (v.src) v.pause(); clearTimeout(wait); return; }
      if (e.intersectionRatio < .3) return;
      if (again) { again = false; v.currentTime = 0; scene.classList.remove('full'); run(); } else if (!scene.classList.contains('full')) run();
    }), { threshold: [0, .3] }).observe(scene);
  }

  // ---------- look inside each one: the films play in turn and melt into each other, until someone picks a crop
  const inside = $('.inside');
  if (inside) {
    const FADE = 900, picks = $$('.crops input', inside), reel = picks.map((r) => $(`article.${r.value} video`, inside));
    let auto = !still.matches, seen = false;
    const at = () => Math.max(0, picks.findIndex((r) => r.checked));
    const ready = (v) => { if (still.matches) return; v.preload = 'auto'; load(v); };
    // Phones load nothing until a film is told to play, so the next one is started unseen and paused again.
    const warm = (v) => {
      ready(v);
      if (v.dataset.warm || v.readyState > 2) return;
      v.dataset.warm = '1';
      const p = v.play(); if (p) p.then(() => { if (reel[at()] !== v || !seen) v.pause(); }).catch(() => {});
    };
    const bar = (v) => { if (v) inside.style.setProperty('--played', Math.min(1, v.currentTime / (v.duration - FADE / 1000)) || 0); };
    const mode = () => { inside.dataset.auto = auto ? '1' : ''; };
    const start = (v) => { ready(v); v.dataset.held = ''; if (seen && !still.matches) setFilm(v, true); };
    const change = (from, to) => {
      inside.style.setProperty('--played', 0);
      setTimeout(() => { if (at() !== from) { setFilm(reel[from], false); if (reel[from].readyState) reel[from].currentTime = .4; } }, FADE + 100);
      start(reel[to]);
    };
    let last = at(); mode();
    // the next crop's turn; a film that has not started after 7 seconds is passed over
    const turn = (from) => {
      const to = (from + 1) % reel.length;
      picks[to].checked = true; last = to; change(from, to);
      setTimeout(() => { if (auto && seen && at() === to && reel[to].readyState < 3 && !reel[to].dataset.held) turn(to); }, 7000);
    };
    reel.forEach((v, i) => v.addEventListener('timeupdate', () => {
      if (!auto || i !== at() || !v.duration) return;
      bar(v);
      const next = (i + 1) % reel.length;
      if (v.currentTime > 1.5) warm(reel[next]);
      // always move on: on a slow line the next film shows its still picture until it plays
      if (!v.paused && v.currentTime > v.duration - FADE / 1000) turn(i);
    }));
    const stay = () => { auto = false; mode(); };
    picks.forEach((r, i) => { r.addEventListener('click', stay); r.addEventListener('change', () => { stay(); if (i !== last) { const from = last; last = i; change(from, i); } }); });
    new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) ready(reel[at()]); }, { rootMargin: '500px' }).observe(inside);
    new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; const v = reel[at()]; if (!seen) reel.forEach((o) => o.src && o.pause()); else if (!v.dataset.held) start(v); }, { threshold: .3 }).observe($('.views', inside));
    still.addEventListener('change', () => { if (still.matches) { stay(); reel.forEach((v) => v.src && setFilm(v, false)); } });
  }

  // ---------- slider that cracks the product open
  $$('[data-scrub]').forEach((box) => {
    const v = $('video', box), r = $('input', box); let ready = false, busy = false;
    const seek = () => { if (!ready || busy) return; const t = r.value / 1000 * (v.duration - .06); if (Math.abs(t - v.currentTime) > .02) { busy = true; v.currentTime = t; } };
    v.addEventListener('seeked', () => { busy = false; seek(); });
    v.addEventListener('loadeddata', () => { ready = true; seek(); });
    new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { o.disconnect(); v.src = v.dataset.src; v.load(); } }, { rootMargin: '400px' }).observe(box);
    r.addEventListener('input', seek);
  });

  // ---------- basket, kept in this browser only
  const KEY = shop.brand + '-basket';
  let basket = {};
  try { basket = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { /* private mode */ }
  for (const id in basket) if (!shop.items[id]?.price || !(basket[id] > 0)) delete basket[id];
  const count = () => Object.values(basket).reduce((a, b) => a + b, 0);
  const total = () => Object.entries(basket).reduce((a, [id, n]) => a + n * shop.items[id].price, 0);
  // Couriers charge by the half kilo, box included (about a tenth more). One half kilo costs "small". Three, which is a 1 kg packet in its box, cost "kg".
  const grams = { '50 g': 50, '100 g': 100, '200 g': 200, '250 g': 250, '500 g': 500, '1 kg': 1000 };
  const delivery = () => {
    const halves = Math.ceil(Object.entries(basket).reduce((a, [id, n]) => a + n * grams[shop.items[id].size], 0) * 11 / 5000);
    return halves && Math.ceil((shop.delivery.small + (halves - 1) * (shop.delivery.kg - shop.delivery.small) / 2) / 5) * 5;
  };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(basket)); } catch { /* private mode */ } draw(); };
  const set = (id, n) => { n = Math.max(0, Math.min(99, n)); if (n) basket[id] = n; else delete basket[id]; save(); };

  const toast = $('.toast'); let timer;
  const say = (text) => { $('p', toast).textContent = text; toast.hidden = false; clearTimeout(timer); timer = setTimeout(() => { toast.hidden = true; }, 5000); };

  $$('form[data-buy]').forEach((f) => {
    const item = (size) => shop.items[[f.dataset.buy, f.elements.variant.value, size].join('-')];
    const id = () => [f.dataset.buy, f.elements.variant.value, f.elements.size.value].join('-');
    const weigh = (s) => grams[s.value.replace('-', ' ')];
    const shot = $('.shot img, img.pack', f.closest('article, section')), box = $('.film[data-kinds]', f.closest('article, section'));
    const show = () => {
      // some types do not come in every size: hide those, and move to the nearest one
      const all = $$('[name=size]', f), now = all.find((s) => s.checked);
      all.forEach((s) => { s.closest('label').hidden = !item(s.value); });
      if (!item(now.value)) all.filter((s) => item(s.value)).sort((a, b) => Math.abs(weigh(a) - weigh(now)) - Math.abs(weigh(b) - weigh(now)))[0].checked = true;
      const { price } = shop.items[id()], out = $('[data-price]', f);
      out.textContent = price ? rupees(price) : t('Price on request'); out.classList.toggle('noprice', !price);
      $('[type=submit]', f).hidden = !price; $('[data-ask]', f).hidden = !!price;
      $$('[data-for]', f).forEach((n) => { const p = item(n.dataset.for)?.price; n.textContent = p ? rupees(p) : ''; });
      const { pack, leaf, reel, end, l } = $('[name=variant]:checked', f).dataset; if (shot && shot.getAttribute('src') !== pack) shot.src = pack;
      if (box) { swap(box, reel, end); $$('video', box).pop().setAttribute('aria-label', l); }
      shot?.closest('.shot')?.style.setProperty('--leaf', leaf); };
    f.addEventListener('change', show); show();
    if (box) { redo.push(show); addEventListener('load', () => setTimeout(() => $$('[data-reel]', f).forEach((r) => look(r.dataset.reel + '-poster.webp')), 1200)); }
    f.addEventListener('submit', (e) => {
      e.preventDefault(); const it = shop.items[id()]; if (!it.price) return;
      set(id(), (basket[id()] || 0) + 1); say(t('{what} added to your basket', { what: t(it.name) + ', ' + t(it.size) }));
    });
  });

  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  function draw() {
    const c = count();
    $$('[data-count]').forEach((n) => { n.textContent = c; });
    const list = $('[data-lines]'); if (!list) return;
    list.replaceChildren(...Object.entries(basket).map(([id, n]) => {
      const it = shop.items[id], b = (sign, label, fn) => { const x = el('button', { type: 'button', textContent: sign, onclick: () => { const at = [...list.children].indexOf(x.closest('li')), i = $$('button', x.closest('li')).indexOf(x); fn(); const li = list.children[Math.min(at, list.children.length - 1)]; if (li) $$('button', li)[i]?.focus(); } }); x.setAttribute('aria-label', label); return x; };
      const what = t(it.name) + ', ' + t(it.size);
      return el('li', {}, el('img', { src: it.img, alt: '', width: 72, height: 93 }),
        el('div', { className: 'what' }, el('strong', { textContent: t(it.product) }), el('span', { textContent: t(it.variant) + ', ' + t(it.size) }), el('span', { textContent: t('{price} each', { price: rupees(it.price) }) })),
        el('div', { className: 'stepper' }, b('−', t('One less: {what}', { what }), () => set(id, n - 1)), el('output', { textContent: n }), b('+', t('One more: {what}', { what }), () => set(id, n + 1))),
        el('strong', { className: 'sum', textContent: rupees(it.price * n) }));
    }));
    const sum = total(), send = delivery();
    $('[data-total]').textContent = rupees(sum);
    $('[data-delivery]').textContent = rupees(send);
    $('[data-pay]').textContent = rupees(sum + send);
    $$('[data-full]').forEach((n) => { n.hidden = !c; });
    $$('[data-empty]').forEach((n) => { n.hidden = !!c; });
    $('[data-done]').hidden = true;
  }

  redo.push(draw);

  const wa = (text) => 'https://wa.me/' + shop.whatsapp + '?text=' + encodeURIComponent(text);
  // Messages are written in the visitor's language, with the same message in English below it, so anyone on the team can answer.
  const both = (make) => make() + (Lang.code === 'en' ? '' : '\n\n---\n' + Lang.english(make));
  // The basket is only emptied when the buyer says the order was sent.
  const checkout = $('form[data-checkout]'), done = $('[data-done]');
  if (checkout) {
    checkout.addEventListener('submit', (e) => {
      e.preventDefault(); if (!count()) return;
      const g = (k) => checkout.elements[k].value.trim(), send = delivery();
      const text = both(() => [t('Hello {B}, I would like to order:'), ...Object.entries(basket).map(([id, n]) => n + ' x ' + t(shop.items[id].name) + ', ' + t(shop.items[id].size)),
        t('Delivery') + ': ' + rupees(send), t('Total') + ': ' + rupees(total() + send), '', g('name'), g('phone'), g('address'), g('city') + ' ' + g('pin')].join('\n'));
      $('a', done).href = wa(text); $('pre', done).textContent = text;
      done.hidden = false; $('h2', done).focus({ preventScroll: true }); done.scrollIntoView({ block: 'center' });
    });
    checkout.addEventListener('input', () => { done.hidden = true; });
    $('[data-sent]').addEventListener('click', () => { basket = {}; checkout.reset(); save(); $('[data-empty] a').focus(); });
  }

  // ---------- quote and farmer forms: write the message, then hand it to WhatsApp or email
  const write = {
    quote: (g, f) => [t('Hello {B}, please send me a price.'), ['For', t(f.dataset.about)], ['Crop', g('product') && t(g('product')) + (g('grade') ? ', ' + t(g('grade')) : '')], ['Pack', t(g('pack'))], ['Quantity', g('qty') && g('qty') + ' ' + t(g('unit'))], ['Deliver to', g('dest')], ['Name', g('name') + (g('company') ? ', ' + g('company') : '')], ['Phone', g('phone')], ['Country', g('country')]],
    farm: (g) => [t('Hello {B}, I have a crop to sell.'), ['Crop', t(g('product'))], ['Quantity', g('qty') && g('qty') + ' ' + t(g('unit'))], ['Condition', g('state')], ['Ready from', g('ready')], ['Place', g('place')], ['Name', g('name')], ['Phone', g('phone')]],
  };
  $$('form[data-quote], form[data-farm]').forEach((f) => {
    const out = $('[data-message]', f), note = $('[data-note]', f), kind = 'farm' in f.dataset ? 'farm' : 'quote', grade = f.elements.grade;
    const g = (k) => (f.elements[k]?.value || '').trim();
    const text = () => both(() => write[kind](g, f).map((x) => (Array.isArray(x) ? x[1] && t(x[0]) + ': ' + x[1] : x)).filter(Boolean).join('\n'));
    let crop = null, tongue = '';
    const show = () => {
      if (grade && (g('product') !== crop || tongue !== Lang.code)) {
        const at = g('product') === crop ? grade.selectedIndex : 0; crop = g('product'); tongue = Lang.code;
        grade.replaceChildren(grade.options[0], ...(shop.grades[crop] || []).map((x) => new Option(t(x), x))); grade.selectedIndex = at;
      }
      out.textContent = text(); note.textContent = '';
      $('[data-wa]', f).href = wa(text());
      $('[data-mail]', f).href = 'mailto:' + shop.email + '?subject=' + encodeURIComponent(t(kind === 'farm' ? 'Crop to sell' : 'Price request')) + '&body=' + encodeURIComponent(text());
    };
    // the first thing still missing is named, in place, before anything opens
    const ready = () => {
      const bad = [...f.elements].find((e) => e.name && e.willValidate && !e.checkValidity()); if (!bad) return true;
      note.textContent = bad.name === 'product' ? t('Please pick a crop first.') : t('Please fill in: {field}.', { field: bad.closest('label').firstChild.textContent.trim().toLowerCase() });
      bad.focus(); return false;
    };
    f.addEventListener('input', show); f.addEventListener('change', show); f.addEventListener('submit', (e) => e.preventDefault()); redo.push(show);
    for (const a of $$('[data-wa], [data-mail]', f)) a.addEventListener('click', (e) => { if (!ready()) e.preventDefault(); });
    $('[data-copy]', f).addEventListener('click', async () => {
      if (!ready()) return;
      try { await navigator.clipboard.writeText(text()); note.textContent = t('Message copied.'); } catch { $('.see', f).open = true; note.textContent = t('Could not copy. Select the message below and copy it.'); }
    });
  });

  // ---------- menu on phones
  const menu = $('.menu'), nav = $('#nav');
  const shut = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); };
  menu.addEventListener('click', () => { const o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(o)); });
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) { shut(); document.activeElement?.blur(); } });
  addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (nav.classList.contains('open')) { shut(); menu.focus(); } else if (document.activeElement?.closest('.sub')) document.activeElement.blur(); });

  // ---------- single-file preview: every page is in the document, the hash picks one
  const pages = $$('[data-page]');
  if (pages.length > 1) {
    const name = () => { document.title = Lang.title((pages.find((p) => !p.hidden) || pages[0]).dataset.title); };
    redo.push(name);
    const go = (first) => {
      const want = location.hash.slice(1), page = pages.find((p) => p.dataset.page === want) || pages[0];
      pages.forEach((p) => { p.hidden = p !== page; });
      $$('#nav a, .brand').forEach((a) => { if (a.hash === '#' + page.dataset.page) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
      name(); scrollTo(0, 0); if (!first) { toast.hidden = true; const h = $('h1', page); h.tabIndex = -1; h.focus({ preventScroll: true }); }
    };
    addEventListener('hashchange', () => go()); go(true);
    // the private preview hands the product list over through its own save dialog
    if (window.claude?.use) for (const a of $$('a[download]')) a.addEventListener('click', async (e) => {
      e.preventDefault();
      const saver = await window.claude.use('downloads');
      if (!saver) { a.textContent = t('Open this page in a browser to save it'); return; }
      try { await saver.save({ filename: a.href.split('/').pop(), data: await (await fetch(a.href)).blob() }); } catch (err) { if (err.code !== 'declined') a.textContent = t('Could not save. Please try again'); }
    });
  }

  // ---------- language button
  const box = $('.lang'), pick = $('button', box), langs = $('.langs', box);
  const fold = (open) => { langs.hidden = !open; pick.setAttribute('aria-expanded', String(open)); };
  pick.addEventListener('click', () => { shut(); fold(langs.hidden); if (!langs.hidden) $('[aria-current]', langs)?.focus(); });
  addEventListener('click', (e) => { if (!box.contains(e.target)) fold(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !langs.hidden) { fold(false); pick.focus(); } });
  box.addEventListener('focusout', (e) => { if (e.relatedTarget && !box.contains(e.relatedTarget)) fold(false); });
  $$('[data-lang]').forEach((b) => b.addEventListener('click', () => { Lang.set(b.dataset.lang); if (langs.contains(b)) { fold(false); pick.focus(); } }));
  redo.push(() => {
    $$('[data-lang]').forEach((b) => { if (b.dataset.lang === Lang.code) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    $('.tongue', pick).textContent = Lang.all[Lang.code]; $('.short', pick).textContent = Lang.short[Lang.code];
    $$('.playpause').forEach((b) => b.setAttribute('aria-label', t(b.dataset.on ? 'Pause film' : 'Play film')));
    $$('a[download]').forEach((a) => { a.dataset.pdfEn ??= a.getAttribute('href'); a.href = a.getAttribute('data-pdf-' + Lang.code) || a.dataset.pdfEn; });
    toast.hidden = true;
  });
  Lang.start(() => redo.forEach((f) => f()));
}
