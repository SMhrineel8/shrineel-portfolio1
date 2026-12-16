(() => {
if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const clamp = v => Math.max(0, Math.min(1, v));

// Hero: drifting strip built from your own project cards, plus mouse parallax
const cards = $$('.c-card').map(c => `<div class="m-card"><small>${c.querySelector('.c-tag').textContent}</small><b>${c.querySelector('h3').innerHTML}</b><span>${c.querySelector('.c-stack').textContent}</span></div>`).join('');
const strip = document.createElement('div');
strip.className = 'marquee'; strip.setAttribute('aria-hidden', 'true');
strip.innerHTML = `<div>${cards.repeat(6)}</div>`;
$('#hero').prepend(strip);
$('#hero').addEventListener('pointermove', e => {
  const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
  $('.hero-portrait-wrap').style.translate = `${x * 22}px ${y * 14}px`;
  strip.style.translate = `${x * -30}px 0`;
});

// Count-up numbers
const count = el => {
  if (el.dataset.done) return; el.dataset.done = 1;
  const raw = el.textContent, n = parseInt(raw, 10), tail = raw.replace(/^\d+/, ''), pad = raw[0] === '0' ? 2 : 1;
  let start;
  const tick = t => {
    start ??= t; const k = clamp((t - start) / 1200);
    el.textContent = String(Math.round(n * (1 - (1 - k) ** 3))).padStart(pad, '0') + tail;
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

// Arch: fills the screen, then shrinks into place as stats slide in
let pin;
if (matchMedia('(min-width: 901px) and (min-height: 600px)').matches) {
  const wrap = $('.portal-wrap');
  pin = document.createElement('div'); pin.className = 'pin';
  wrap.before(pin); pin.append(wrap);
  wrap.classList.remove('reveal'); $('#about').classList.add('pinned');
}

// About headline: words light up as you scroll
const head = $('.about-headline'), walker = document.createTreeWalker(head, NodeFilter.SHOW_TEXT), texts = [];
while (walker.nextNode()) texts.push(walker.currentNode);
texts.forEach(t => t.replaceWith(...t.textContent.split(/(\s+)/).map(p => {
  if (!p.trim()) return p;
  const s = document.createElement('span'); s.className = 'w'; s.textContent = p; return s;
})));
const words = $$('.w');

const onScroll = () => {
  const q = clamp((innerHeight * .9 - head.getBoundingClientRect().top) / (innerHeight * .5));
  words.forEach((w, i) => w.classList.toggle('on', i < q * words.length));
  if (!pin) return;
  const r = pin.getBoundingClientRect(), p = clamp(-r.top / (r.height - innerHeight));
  const max = Math.max(innerWidth / 340, innerHeight / 440) * 1.25;
  $('.arch-portal').style.transform = `scale(${1 + (max - 1) * (1 - clamp(p / .65)) ** 2})`;
  const o = clamp((p - .55) / .2);
  $$('.stat-float').forEach(el => {
    el.style.opacity = o;
    el.style.translate = `${(1 - o) * (el.className.includes('left') ? -90 : 90)}px 0`;
    if (o > .5) count(el.querySelector('strong'));
  });
};
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll); onScroll();

const whenSeen = (el, fn, threshold = .5) => new IntersectionObserver(e => fn(e[0].isIntersecting), { threshold }).observe(el);
whenSeen($('.big-six'), v => v && count($('.big-six')));
if (!pin) $$('.stat-float strong').forEach(el => whenSeen(el, v => v && count(el)));

// Project cards stack on top of each other
$$('.proj-row').forEach((row, i) => row.style.setProperty('--i', i));

// Carousel: autoplay and swipe
const stage = $('#carouselStage'); let seen = false, hold = false, sx = null;
whenSeen(stage, v => seen = v);
stage.addEventListener('pointerenter', () => hold = true);
stage.addEventListener('pointerleave', () => hold = false);
stage.addEventListener('pointerdown', e => sx = e.clientX);
stage.addEventListener('pointerup', e => {
  if (sx !== null && Math.abs(e.clientX - sx) > 50) updateCarousel(cIdx - Math.sign(e.clientX - sx));
  sx = null;
});
setInterval(() => seen && !hold && updateCarousel(cIdx + 1), 3500);

// Journey dial: advances by itself until you click it
const nodes = $$('.dial-node'), card = $('#journeyCard'); let j = 0, manual = false, jSeen = false;
whenSeen($('#orbitalDial'), v => jSeen = v);
nodes.forEach((n, i) => n.addEventListener('click', e => {
  if (e.isTrusted) manual = true;
  j = i; card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap');
}));
setInterval(() => jSeen && !manual && nodes[(j + 1) % nodes.length].click(), 4000);

// Highlight the current section in the nav
const nav = new IntersectionObserver(es => es.forEach(e => e.isIntersecting &&
  $$('.nav-links a').forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id))), { rootMargin: '-45% 0px -50%' });
$$('main section').forEach(s => nav.observe(s));
})();
