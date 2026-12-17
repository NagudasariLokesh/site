'use strict';
/* Motion and effects. Runs after gallery.js; everything here is decoration. */
(function () {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* envelope (works with reduced motion too: it just opens without the movement) */
  const env = document.getElementById('env');
  if (env) {
    const slides = env.querySelectorAll('.env-slide'), dots = env.querySelectorAll('.env-dots i');
    let at = 0, cycle = 0;
    const show = i => {
      at = i % slides.length;
      slides.forEach((s, n) => s.classList.toggle('on', n === at));
      dots.forEach((d, n) => d.classList.toggle('on', n === at));
    };
    const set = open => {
      clearInterval(cycle);
      if (open) { show(0); if (!still) cycle = setInterval(() => show(at + 1), 2800); }
      env.classList.toggle('shut', !open && env.classList.contains('open'));
      env.classList.toggle('open', open);
      env.setAttribute('aria-pressed', open);
      env.setAttribute('aria-label', open ? 'Close the sample envelope' : 'Open the sample envelope');
    };
    let timer = setTimeout(() => set(true), still ? 0 : 2400);
    env.addEventListener('click', () => { clearTimeout(timer); set(!env.classList.contains('open')); });
  }

  if (still || !Element.prototype.animate) return;

  /* opening doors, first visit to the home page only */
  let seen = true;
  try { seen = sessionStorage.getItem('intro'); sessionStorage.setItem('intro', '1'); } catch (e) {}
  if (!seen && !location.hash && document.body.classList.contains('home')) {
    const d = document.createElement('div');
    d.className = 'doors'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = '<i></i><i></i><b>MS</b>';
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 1800);
  }

  /* scroll progress bar */
  const bar = document.createElement('div');
  bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  const progress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
  };
  addEventListener('scroll', progress, { passive: true });
  progress();

  /* numbers count up when they scroll into view */
  const nums = [...document.querySelectorAll('.strip b')].filter(b => /^\d+$/.test(b.textContent));
  if (nums.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const end = +e.target.textContent, t0 = performance.now();
      const tick = now => {
        const k = Math.min(1, Math.max(0, (now - t0) / 1400));
        e.target.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }), { threshold: 0.6 });
    nums.forEach(n => io.observe(n));
  }

  /* cards tilt towards the mouse and catch the light */
  if (fine) document.querySelectorAll('.mood, .feat, .pkg').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', x * 100 + '%');
      el.style.setProperty('--my', y * 100 + '%');
      const dx = x - 0.5, dy = y - 0.5;
      el.style.rotate = `${-dy} ${dx} 0 ${Math.hypot(dx, dy) * 12}deg`;
    });
    el.addEventListener('pointerleave', () => { el.style.rotate = ''; });
  });

  /* a little burst of gold wherever the visitor taps */
  addEventListener('click', e => {
    if (!e.clientX && !e.clientY) return;                       // keyboard "clicks"
    if (e.target.closest('input, select, textarea, label')) return;
    for (let i = 0; i < 10; i++) {
      const s = document.createElement('span');
      s.className = 'spark'; s.textContent = i % 2 ? '✦' : '❀'; s.setAttribute('aria-hidden', 'true');
      s.style.left = e.clientX - 7 + 'px'; s.style.top = e.clientY - 9 + 'px';
      document.body.appendChild(s);
      const a = (i / 10) * Math.PI * 2, d = 30 + Math.random() * 40;
      s.animate([
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d + 24}px) rotate(${Math.random() * 240}deg) scale(.3)`, opacity: 0 }
      ], { duration: 700 + Math.random() * 300, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => s.remove();
    }
  });
})();
