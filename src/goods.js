// The product pages for small packs: pictures, type, price for 100 g, quantity and the WhatsApp order.
// Prices, the basket and the film for each type stay in app.js, which wires the same form.
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const shop = JSON.parse($('#shop-data').textContent), { t } = Lang;
  const rupees = (n) => '₹' + n.toLocaleString('en-IN'), grams = (s) => parseFloat(s) * (s.endsWith('kg') ? 1000 : 1);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  $$('.goods').forEach((top) => {
    const page = top.closest('main'), form = $('form[data-buy]', top), out = $('[data-qty]', form), bar = $('.keep', top);
    page.after(bar); // outside <main> it can stay at the bottom of the screen
    const kind = () => form.elements.variant.value, item = () => shop.items[[form.dataset.buy, kind(), form.elements.size.value].join('-')];
    let count = 1;

    // ---------- pictures: swipe, arrows or the small pictures below
    const track = $('.track', top), shown = () => [...track.children].filter((x) => !x.hidden);
    const at = () => Math.round(track.scrollLeft / (track.clientWidth || 1));
    const to = (i, smooth = true) => track.scrollTo({ left: Math.max(0, Math.min(shown().length - 1, i)) * track.clientWidth, behavior: smooth && !calm.matches ? 'smooth' : 'instant' });
    const mark = () => {
      const i = at(), all = shown();
      const no = $('.place-no', top); no.textContent = `${i + 1} / ${all.length}`; no.classList.toggle('off', !!all[i]?.matches('.g-vs, .g-checks, .g-weights'));
      $('.prev', top).disabled = i === 0; $('.next-pic', top).disabled = i === all.length - 1;
      $$('.thumbs button', top).forEach((b) => { if (+b.dataset.to === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    };
    let last = -1; track.addEventListener('scroll', () => { const i = at(); if (i !== last) { last = i; mark(); } }, { passive: true });
    $('.prev', top).addEventListener('click', () => to(at() - 1)); $('.next-pic', top).addEventListener('click', () => to(at() + 1));
    $$('.thumbs button', top).forEach((b) => b.addEventListener('click', () => to(+b.dataset.to)));
    track.addEventListener('keydown', (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); to(at() + d); } });
    new ResizeObserver(() => to(Math.max(0, last), false)).observe(track); // turning the phone keeps the picture in place

    // ---------- type, weight and quantity
    const order = () => {
      const it = item(), make = () => [t('Hello {B}, I would like to order:'), `${count} x ${t(it.name)}, ${t(it.size)}`, t('Price') + ': ' + rupees(it.price * count), t('Please tell me the delivery charge for my PIN code.')].join('\n');
      return make() + (Lang.code === 'en' ? '' : '\n\n---\n' + Lang.english(make));
    };
    const show = () => {
      const it = item(); if (!it) return;
      [...$$('[data-kind]', page), ...$$('[data-kind]', bar)].forEach((n) => { n.hidden = n.dataset.kind !== kind(); });
      $('[data-per]', form).textContent = it.price ? t(`${rupees(Math.round(it.price / grams(it.size) * 100))} for 100 g, GST included`) : '';
      $('[data-chosen]', bar).textContent = t(it.size) + (it.price ? ', ' + rupees(it.price * count) : '');
      out.textContent = count; $('[data-less]', form).disabled = count < 2; $('[data-more]', form).disabled = count > 19;
      const wa = $('[data-order]', form); wa.hidden = !it.price; $('.ad', bar).hidden = !it.price; if (it.price) wa.href = 'https://wa.me/' + shop.whatsapp + '?text=' + encodeURIComponent(order());
      mark();
    };
    const many = (d) => { count = Math.max(1, Math.min(20, count + d)); show(); };
    $('[data-less]', form).addEventListener('click', () => many(-1)); $('[data-more]', form).addEventListener('click', () => many(1));
    form.addEventListener('change', show);
    // app.js puts one packet in the basket each time the form is sent, so three packets send it three times
    let again = false;
    form.addEventListener('submit', () => { if (again) return; again = true; for (let i = 1; i < count; i++) form.dispatchEvent(new Event('submit', { cancelable: true })); again = false; });
    new MutationObserver(show).observe(document.documentElement, { attributeFilter: ['lang'] });

    // ---------- "what will you make?" picks the type for the dish and goes back up to it
    $$('[data-pick]', page).forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault(); const r = $$('[name=variant]', form).find((x) => x.value === a.dataset.pick);
      r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); to(0, false);
      r.focus({ preventScroll: true }); scrollTo({ top: 0, behavior: calm.matches ? 'instant' : 'smooth' });
    }));

    // ---------- phones: the bar with the chosen pack shows once the big button has left the screen at the top
    // the round WhatsApp button waits until then too, as the page's own WhatsApp button is on the screen
    const fab = $('.fab');
    new IntersectionObserver((es) => { const e = es[es.length - 1]; bar.hidden = e.isIntersecting || !e.boundingClientRect.height; form.toggleAttribute('data-near', e.isIntersecting); fab?.classList.toggle('rest', !!$('form[data-near]')); }, { rootMargin: '0px 0px 1000000px 0px' }).observe($('.by', form));
    show();
  });

  // the private preview has the product pages and the basket only: every other link says so
  $$('[data-away]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault(); const box = $('.toast'); $('p', box).textContent = 'Only the new product pages are in this preview. The rest of the site stays as it is.'; box.hidden = false; setTimeout(() => { box.hidden = true; }, 5000);
  }));
}
