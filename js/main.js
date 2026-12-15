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

// Scroll reveal
const revealEls = document.querySelectorAll('.card, .member, .post, .prose, .job, .form, .hero-card');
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
const status = form && form.querySelector('.form-status');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(form);
  const ok = d.get('name').trim() && /\S+@\S+\.\S+/.test(d.get('email')) && d.get('message').trim();
  status.className = 'form-status ' + (ok ? 'ok' : 'err');
  status.textContent = ok ? 'Thank you! We will get back to you shortly.' : 'Please fill in your name, a valid email and a message.';
  if (ok) form.reset();
});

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

// Awards slider
(function () {
  const slider = document.getElementById('slider');
  if (!slider) return;
  const slides = [...slider.querySelectorAll('.slide')];
  let i = 0, timer;
  const show = n => { slides[i].classList.remove('on'); i = (n + slides.length) % slides.length; slides[i].classList.add('on'); };
  const start = () => { clearInterval(timer); timer = setInterval(() => show(i + 1), 4500); };
  slider.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { show(i + +b.dataset.dir); start(); }));
  start();
})();

// Quick call-back form (front-end only)
document.querySelectorAll('form[data-quick]').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  const st = f.querySelector('.form-status'), d = new FormData(f);
  const ok = d.get('name').trim() && d.get('phone').trim();
  st.className = 'form-status ' + (ok ? 'ok' : 'err');
  st.textContent = ok ? 'Thank you! We will call you back shortly.' : 'Please enter your name and phone number.';
  if (ok) f.reset();
}));
