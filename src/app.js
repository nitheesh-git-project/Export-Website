// Shared behaviour for both brands: films, crack-it-open slider, basket, checkout, quote and farmer forms.
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const shop = JSON.parse($('#shop-data').textContent);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const small = matchMedia('(max-width: 700px)');
  const rupees = (n) => '₹' + n.toLocaleString('en-IN');

  // ---------- films: load near the screen, play only while visible
  const films = $$('video[data-film]');
  const setFilm = (v, on) => {
    const b = v.parentElement.querySelector('.playpause');
    if (on) { const p = v.play(); if (p) p.catch(() => {}); } else v.pause();
    if (b) { b.dataset.on = on ? '1' : ''; b.setAttribute('aria-label', on ? 'Pause film' : 'Play film'); }
  };
  // Skip the fade-in the first time, so a film never opens on black.
  const load = (v) => { if (!v.src) { v.addEventListener('loadedmetadata', () => { v.currentTime = .6; }, { once: true }); v.src = v.dataset.film + (small.matches ? '-s' : '') + '.mp4'; v.muted = true; } };
  const near = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting) { load(v); if (!v.dataset.held && !still.matches) setFilm(v, true); } else if (v.src) v.pause();
  }), { rootMargin: '160px' });
  films.filter((v) => !v.closest('.views')).forEach((v) => near.observe(v));
  $$('.playpause').forEach((b) => b.addEventListener('click', () => {
    const v = b.parentElement.querySelector('video'), on = !b.dataset.on;
    load(v); v.dataset.held = on ? '' : '1'; setFilm(v, on);
  }));

  // ---------- look inside each one: the films play in turn and melt into each other, until someone picks a crop
  const inside = $('.inside');
  if (inside) {
    const FADE = 900, picks = $$('.crops input', inside), reel = picks.map((r) => $(`article.${r.value} video`, inside));
    let auto = !still.matches, seen = false;
    const at = () => Math.max(0, picks.findIndex((r) => r.checked));
    const ready = (v) => { if (still.matches) return; v.preload = 'auto'; load(v); };
    const bar = (v) => { if (v) inside.style.setProperty('--played', Math.min(1, v.currentTime / (v.duration - FADE / 1000)) || 0); };
    const mode = () => { inside.dataset.auto = auto ? '1' : ''; };
    const start = (v) => { ready(v); v.dataset.held = ''; if (seen && !still.matches) setFilm(v, true); };
    const change = (from, to) => {
      inside.style.setProperty('--played', 0);
      setTimeout(() => { if (at() !== from) { setFilm(reel[from], false); if (reel[from].readyState) reel[from].currentTime = .4; } }, FADE + 100);
      start(reel[to]);
    };
    let last = at(); mode();
    reel.forEach((v, i) => v.addEventListener('timeupdate', () => {
      if (!auto || i !== at() || !v.duration) return;
      bar(v);
      const next = (i + 1) % reel.length;
      if (v.currentTime > 1.5) ready(reel[next]);
      // the next film must be ready to play, otherwise this one simply goes round again
      if (!v.paused && v.currentTime > v.duration - FADE / 1000 && reel[next].readyState > 2) { picks[next].checked = true; last = next; change(i, next); }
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
  for (const id in basket) if (!shop.items[id] || !(basket[id] > 0)) delete basket[id];
  const count = () => Object.values(basket).reduce((a, b) => a + b, 0);
  const total = () => Object.entries(basket).reduce((a, [id, n]) => a + n * shop.items[id].price, 0);
  const delivery = () => (total() >= shop.delivery.freeFrom ? 0 : shop.delivery.charge);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(basket)); } catch { /* private mode */ } draw(); };
  const set = (id, n) => { n = Math.max(0, Math.min(99, n)); if (n) basket[id] = n; else delete basket[id]; save(); };

  const toast = $('.toast'); let timer;
  const say = (text) => { $('p', toast).textContent = text; toast.hidden = false; clearTimeout(timer); timer = setTimeout(() => { toast.hidden = true; }, 5000); };

  $$('form[data-buy]').forEach((f) => {
    const id = () => [f.dataset.buy, f.elements.variant.value, f.elements.size.value].join('-');
    const shot = $('.shot img, img.pack', f.closest('article, section'));
    const show = () => {
      $('[data-price]', f).textContent = rupees(shop.items[id()].price);
      $$('[data-for]', f).forEach((n) => { n.textContent = rupees(shop.items[[f.dataset.buy, f.elements.variant.value, n.dataset.for].join('-')].price); });
      const src = $('[name=variant]:checked', f).dataset.pack; if (shot && shot.getAttribute('src') !== src) shot.src = src; };
    f.addEventListener('change', show); show();
    f.addEventListener('submit', (e) => {
      e.preventDefault(); const it = shop.items[id()];
      set(id(), (basket[id()] || 0) + 1); say(it.name + ', ' + it.size + ' added to your basket');
    });
  });

  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  function draw() {
    const c = count();
    $$('[data-count]').forEach((n) => { n.textContent = c; });
    const list = $('[data-lines]'); if (!list) return;
    list.replaceChildren(...Object.entries(basket).map(([id, n]) => {
      const it = shop.items[id], b = (t, label, fn) => { const x = el('button', { type: 'button', textContent: t, onclick: () => { const at = [...list.children].indexOf(x.closest('li')), i = $$('button', x.closest('li')).indexOf(x); fn(); const li = list.children[Math.min(at, list.children.length - 1)]; if (li) $$('button', li)[i]?.focus(); } }); x.setAttribute('aria-label', label); return x; };
      const what = it.name + ', ' + it.size;
      return el('li', {}, el('img', { src: it.img, alt: '', width: 72, height: 93 }),
        el('div', { className: 'what' }, el('strong', { textContent: it.product }), el('span', { textContent: it.variant + ', ' + it.size }), el('span', { textContent: rupees(it.price) + ' each' })),
        el('div', { className: 'stepper' }, b('−', 'One less: ' + what, () => set(id, n - 1)), el('output', { textContent: n }), b('+', 'One more: ' + what, () => set(id, n + 1))),
        el('strong', { className: 'sum', textContent: rupees(it.price * n) }));
    }));
    const { freeFrom } = shop.delivery, sum = total(), send = delivery();
    $('[data-total]').textContent = rupees(sum);
    $('[data-delivery]').textContent = send ? rupees(send) : 'Free';
    $('[data-pay]').textContent = rupees(sum + send);
    $('[data-free]').textContent = send ? 'Add ' + rupees(freeFrom - sum) + ' more and delivery is free.' : '';
    $$('[data-full]').forEach((n) => { n.hidden = !c; });
    $$('[data-empty]').forEach((n) => { n.hidden = !!c; });
    $('[data-done]').hidden = true;
  }

  const wa = (text) => 'https://wa.me/' + shop.whatsapp + '?text=' + encodeURIComponent(text);
  const hello = 'Hello ' + shop.name + ', ';
  // The basket is only emptied when the buyer says the order was sent.
  const checkout = $('form[data-checkout]'), done = $('[data-done]');
  if (checkout) {
    checkout.addEventListener('submit', (e) => {
      e.preventDefault(); if (!count()) return;
      const g = (k) => checkout.elements[k].value.trim(), send = delivery();
      const lines = Object.entries(basket).map(([id, n]) => n + ' x ' + shop.items[id].name + ', ' + shop.items[id].size);
      const text = hello + 'I would like to order:\n' + lines.join('\n') + '\nDelivery ' + (send ? rupees(send) : 'free') + '\nTotal ' + rupees(total() + send) + '\n\n' + [g('name'), g('phone'), g('address'), g('city') + ' ' + g('pin')].join('\n');
      $('a', done).href = wa(text); $('pre', done).textContent = text;
      done.hidden = false; $('h2', done).focus({ preventScroll: true }); done.scrollIntoView({ block: 'center' });
    });
    checkout.addEventListener('input', () => { done.hidden = true; });
    $('[data-sent]').addEventListener('click', () => { basket = {}; checkout.reset(); save(); $('[data-empty] a').focus(); });
  }

  // ---------- quote and farmer forms: write the message, then hand it to WhatsApp or email
  const write = {
    quote: (g, f) => [hello + 'please send me a price.', ['For', f.dataset.about], ['Crop', g('product') && g('product') + (g('grade') ? ', ' + g('grade') : '')], ['Pack', g('pack')], ['Quantity', g('qty') && g('qty') + ' ' + g('unit')], ['Deliver to', g('dest')], ['Name', g('name') + (g('company') ? ', ' + g('company') : '')], ['Phone', g('phone')], ['Country', g('country')]],
    farm: (g) => [hello + 'I have a crop to sell.', ['Crop', g('product')], ['Quantity', g('qty') && g('qty') + ' ' + g('unit')], ['Condition', g('state')], ['Ready', g('ready')], ['Place', g('place')], ['Name', g('name')], ['Phone', g('phone')]],
  };
  $$('form[data-quote], form[data-farm]').forEach((f) => {
    const out = $('[data-message]', f), note = $('[data-note]', f), kind = 'farm' in f.dataset ? 'farm' : 'quote', grade = f.elements.grade;
    const g = (k) => (f.elements[k]?.value || '').trim();
    const text = () => write[kind](g, f).map((x) => (Array.isArray(x) ? x[1] && x[0] + ': ' + x[1] : x)).filter(Boolean).join('\n');
    let crop = null;
    const show = () => {
      if (grade && g('product') !== crop) { crop = g('product'); grade.replaceChildren(grade.options[0], ...(shop.grades[crop] || []).map((t) => new Option(t))); grade.selectedIndex = 0; }
      out.textContent = text(); note.textContent = '';
      $('[data-wa]', f).href = wa(text());
      $('[data-mail]', f).href = 'mailto:' + shop.email + '?subject=' + encodeURIComponent(kind === 'farm' ? 'Crop to sell' : 'Price request') + '&body=' + encodeURIComponent(text());
    };
    // the first thing still missing is named, in place, before anything opens
    const ready = () => {
      const bad = [...f.elements].find((e) => e.name && e.willValidate && !e.checkValidity()); if (!bad) return true;
      note.textContent = bad.name === 'product' ? 'Please pick a crop first.' : 'Please fill in: ' + bad.closest('label').firstChild.textContent.trim().toLowerCase() + '.';
      bad.focus(); return false;
    };
    f.addEventListener('input', show); f.addEventListener('change', show); f.addEventListener('submit', (e) => e.preventDefault()); show();
    for (const a of $$('[data-wa], [data-mail]', f)) a.addEventListener('click', (e) => { if (!ready()) e.preventDefault(); });
    $('[data-copy]', f).addEventListener('click', async () => {
      if (!ready()) return;
      try { await navigator.clipboard.writeText(text()); note.textContent = 'Message copied.'; } catch { $('.see', f).open = true; note.textContent = 'Could not copy. Select the message below and copy it.'; }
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
    const go = (first) => {
      const want = location.hash.slice(1), page = pages.find((p) => p.dataset.page === want) || pages[0];
      pages.forEach((p) => { p.hidden = p !== page; });
      $$('#nav a, .brand').forEach((a) => { if (a.hash === '#' + page.dataset.page) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
      document.title = page.dataset.title; scrollTo(0, 0); if (!first) { toast.hidden = true; const h = $('h1', page); h.tabIndex = -1; h.focus({ preventScroll: true }); }
    };
    addEventListener('hashchange', () => go()); go(true);
    // the private preview hands the product list over through its own save dialog
    if (window.claude?.use) for (const a of $$('a[download]')) a.addEventListener('click', async (e) => {
      e.preventDefault();
      const saver = await window.claude.use('downloads');
      if (!saver) { a.textContent = 'Open this page in a browser to save it'; return; }
      try { await saver.save({ filename: a.href.split('/').pop(), data: await (await fetch(a.href)).blob() }); } catch (err) { if (err.code !== 'declined') a.textContent = 'Could not save. Please try again'; }
    });
  }
  draw();
}
