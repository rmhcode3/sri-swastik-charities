// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', false);
}));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Sticky header after scrolling
const hdr = document.getElementById('hdr');
const onScroll = () => hdr.classList.toggle('stuck', window.scrollY > 90);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Scroll reveal
const revealEls = document.querySelectorAll('.pcard, .fcard, .acard, .mem, .qcard, .award, .issue, .job, .about-r, .msg-r, .cs-form');
revealEls.forEach(el => el.classList.add('reveal'));
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
revealEls.forEach(el => io.observe(el));

// Counters
const counters = document.querySelectorAll('[data-count]');
const co = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, target = +el.dataset.count, dur = 1400, t0 = performance.now();
    const tick = t => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.floor(target * p).toLocaleString() + (p === 1 ? '+' : '');
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    co.unobserve(el);
  });
}, { threshold: 0.5 });
counters.forEach(c => co.observe(c));

// Contact form (front-end only; connect to a backend/email service later)
const form = document.getElementById('contact-form');
if (form) {
  const status = form.querySelector('.form-status');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    const ok = d.get('name').trim() && /\S+@\S+\.\S+/.test(d.get('email')) && d.get('message').trim();
    status.className = 'form-status ' + (ok ? 'ok' : 'err');
    status.textContent = ok ? 'Thank you! We will get back to you shortly.' : 'Please fill in your name, a valid email and a message.';
    if (ok) form.reset();
  });
}

// BCI disclaimer gate (shown once per browser)
(function () {
  const gate = document.getElementById('gate');
  if (!gate) return;
  let agreed = false;
  try { agreed = localStorage.getItem('ssc-agreed') === '1'; } catch (e) {}
  if (agreed) return;
  gate.hidden = false;
  document.body.classList.add('locked');
  document.getElementById('gate-agree').addEventListener('click', () => {
    try { localStorage.setItem('ssc-agreed', '1'); } catch (e) {}
    gate.hidden = true;
    document.body.classList.remove('locked');
  });
})();

// Real photos: use images/<name>.jpg when present, otherwise keep the artwork
document.querySelectorAll('[data-photo]').forEach(el => {
  const src = el.dataset.photo, im = new Image();
  im.onload = () => { el.style.setProperty('--ar', (im.naturalWidth / im.naturalHeight).toFixed(4)); el.style.setProperty('--photo', 'url("' + im.src + '")'); el.classList.add('has-photo'); };
  im.src = src;
});

// 3D tilt of illustrations following the mouse
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = document.documentElement;
  window.addEventListener('mousemove', e => {
    const x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5;
    root.style.setProperty('--ry', (-16 + x * 30).toFixed(1) + 'deg');
    root.style.setProperty('--rx', (5 - y * 16).toFixed(1) + 'deg');
  }, { passive: true });
})();
