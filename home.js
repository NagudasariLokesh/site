'use strict';
/* Homepage only. Runs after gallery.js, which provides STUDIO, TEMPLATES, $, $$, esc, setMenu, reveal and the contact links. */
(function () {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const watch = 'IntersectionObserver' in window;
  const top = $('#top'), nav = $('#nav'), burger = $('#burger');

  /* ---------- header ---------- */
  const solid = () => top.classList.toggle('scrolled', scrollY > 12);
  addEventListener('scroll', solid, { passive: true });
  solid();

  /* Escape returns focus to the menu button (capture: runs before gallery.js closes the menu) */
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) burger.focus(); }, true);
  /* tapping outside, tabbing away or widening the window closes the menu */
  document.addEventListener('click', e => { if (!top.contains(e.target)) setMenu(false); });
  top.addEventListener('focusout', e => { if (e.relatedTarget && !top.contains(e.relatedTarget)) setMenu(false); });
  matchMedia('(min-width: 981px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

  /* highlight the menu link of the section on screen */
  if (watch) {
    const links = $$('#nav a[href^="#"]');
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(a => spy.observe($(a.getAttribute('href'))));
  }

  /* ---------- design count: counts up once ---------- */
  const num = $('#statCount');
  num.textContent = TEMPLATES.length;
  if (watch && !still) {
    const io = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = now => {
        const k = Math.min(1, Math.max(0, (now - t0) / 1200));
        num.textContent = Math.round(TEMPLATES.length * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(num);
  }

  /* ---------- design collection: one tile per style, linking to the filtered templates page ---------- */
  /* the emoji shows only if a style has no picture in assets/styles/ */
  const ICONS = { 'Maroon & Gold': '🪔', 'Emerald & Gold': '🌿', 'Sage & Gold': '🌸', 'Cream & Maroon': '💍', 'Royal & Gold': '👑', 'Colourful': '🎉', 'Traditional': '🛕', 'Dark & Dramatic': '🎆', 'Nature & Boho': '🍃' };
  [...new Set(TEMPLATES.map(t => t.style))].forEach(style => {
    const n = TEMPLATES.filter(t => t.style === style).length;
    const tile = document.createElement('a');
    tile.className = 'mood reveal';
    tile.href = 'templates.html?style=' + encodeURIComponent(style);
    tile.innerHTML = `<span class="mood-shot" aria-hidden="true"><img src="assets/styles/${style.toLowerCase().replace(/[^a-z]+/g, '-')}.jpg" alt="" loading="lazy" width="585" height="1020"></span><b>${esc(style)}</b><small>${n} design${n > 1 ? 's' : ''}</small>`;
    $('img', tile).onerror = () => {
      const icon = document.createElement('span');
      icon.setAttribute('aria-hidden', 'true'); icon.textContent = ICONS[style] || '✦';
      $('.mood-shot', tile).replaceWith(icon);
    };
    $('#moods').appendChild(tile);
    reveal(tile);
  });

  /* ---------- sample envelope: opens itself once when it scrolls into view, then follows taps ---------- */
  const env = $('#env');
  const slides = $$('.iv-slide', env), dots = $$('.iv-dots i', env);
  let at = 0, cycle = 0, first = 0, touched = false, seen = !watch;
  const show = i => {
    at = i % slides.length;
    slides.forEach((s, n) => s.classList.toggle('on', n === at));
    dots.forEach((d, n) => d.classList.toggle('on', n === at));
  };
  const turn = () => {            // pages turn only while the envelope is open and on screen
    clearInterval(cycle);
    if (!still && seen && env.classList.contains('open')) cycle = setInterval(() => show(at + 1), 2800);
  };
  const setOpen = open => {
    if (open) show(0);
    env.classList.toggle('shut', !open && env.classList.contains('open'));
    env.classList.toggle('open', open);
    env.setAttribute('aria-pressed', open);
    env.setAttribute('aria-label', open ? 'Close the sample envelope' : 'Open the sample envelope');
    turn();
  };
  env.addEventListener('click', () => { touched = true; clearTimeout(first); setOpen(!env.classList.contains('open')); });
  if (watch) {
    new IntersectionObserver(es => {
      seen = es[0].intersectionRatio >= 0.5;
      clearTimeout(first);
      if (seen && !touched && !env.classList.contains('open')) first = setTimeout(() => setOpen(true), still ? 0 : 700);
      turn();
    }, { threshold: [0, 0.5] }).observe(env);
  } else setOpen(true);

  /* ---------- order form ---------- */
  const form = $('#orderForm'), formError = $('#formError'), formNote = $('#formNote');
  const fTemplate = $('#fTemplate');
  fTemplate.innerHTML = '<option value="">Not sure yet — suggest one for me</option>' +
    TEMPLATES.filter(isLive).map(t => `<option value="${esc(t.folder)}">${esc(t.title)}</option>`).join('');
  /* arriving from the templates page with a design already chosen */
  const design = new URLSearchParams(location.search).get('design');
  if (TEMPLATES.some(t => t.folder === design && isLive(t))) fTemplate.value = design;
  /* package buttons fill in the form */
  $$('[data-pkg]').forEach(a => a.addEventListener('click', () => { $('#fPackage').value = a.dataset.pkg; }));

  const today = new Date(); today.setHours(0, 0, 0, 0);
  $('#fDate').min = new Date(today.getTime() - today.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const niceDate = v => {
    if (!v) return '';
    const d = new Date(v + 'T00:00:00');
    return isNaN(d) ? v : d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  };

  /* red border on the field, and tell screen readers it is invalid */
  const flag = (el, bad) => {
    el.classList.toggle('invalid', bad);
    if (bad) el.setAttribute('aria-invalid', 'true');
    else { el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); }
  };

  /* returns false, with the message beside the first bad field, if something is missing */
  function validate() {
    let bad = null;
    ['#fGroom', '#fBride', '#fName', '#fPhone'].map(s => $(s)).forEach(el => {
      const empty = !el.value.trim(); flag(el, empty); if (empty && !bad) bad = el;
    });
    const phone = $('#fPhone');
    if (!bad && phone.value.replace(/\D/g, '').length < 10) { flag(phone, true); bad = phone; }
    if (!bad) return true;
    formError.textContent = bad === phone && phone.value.trim() ? 'Please enter a valid 10-digit phone number.' : 'Please fill the fields marked with *.';
    (bad.closest('.row') || bad.closest('label')).after(formError);
    formError.hidden = false;
    bad.setAttribute('aria-describedby', 'formError');
    bad.focus();
    return false;
  }

  function message() {
    const t = TEMPLATES.find(x => x.folder === fTemplate.value);
    const lines = [
      `Hi ${STUDIO.name}, I would like a wedding invitation website.`, '',
      `Design: ${t ? t.title + ' (' + t.folder + ')' : 'Not sure yet — please suggest'}`,
      `Package: ${$('#fPackage').value}`,
      `Groom: ${$('#fGroom').value.trim()}`,
      `Bride: ${$('#fBride').value.trim()}`,
      `Wedding date: ${niceDate($('#fDate').value) || 'To be confirmed'}`,
      `Venue: ${$('#fVenue').value.trim() || 'To be confirmed'}`,
      `My name: ${$('#fName').value.trim()}`,
      `My phone: ${$('#fPhone').value.trim()}`
    ];
    const notes = $('#fNotes').value.trim();
    if (notes) lines.push('', `Notes: ${notes}`);
    return lines.join('\n');
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    formError.hidden = true; formNote.hidden = true;
    if (!validate()) return;
    const text = message();
    if (STUDIO.whatsapp) {
      window.open(waUrl(text), '_blank', 'noopener');
      formNote.textContent = 'WhatsApp should have opened with your details. If it did not, copy this message and send it to us:\n\n' + text;
    } else {
      (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).catch(() => {});
      formNote.textContent = 'Our WhatsApp number is not set up yet. Your message is below — please copy it and send it to us:\n\n' + text;
    }
    formNote.hidden = false;
  });
  form.addEventListener('input', e => {
    flag(e.target, false);
    if (!$('.invalid', form)) formError.hidden = true;
  });

  /* ---------- contact buttons ---------- */
  [['WhatsApp us', STUDIO.whatsapp && waUrl(ENQUIRY), true],
   ['Call', STUDIO.phone && telUrl()],
   ['Instagram', STUDIO.instagram],
   ['Email', STUDIO.email && 'mailto:' + STUDIO.email]].forEach(([label, href, fill]) => {
    if (!href) return;
    const a = document.createElement('a');
    a.className = fill ? 'btn fill' : 'btn';
    a.textContent = label; a.href = href;
    if (href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
    $('#contactBtns').appendChild(a);
  });

  /* ---------- decoration (all of it skipped for visitors who asked for less motion) ---------- */
  const small = matchMedia('(max-width: 700px)').matches;

  /* marigold garland hanging along the top of the hero: strings of flowers that sway */
  const garland = $('#garland');
  function hang() {
    const w = garland.clientWidth, gap = small ? 46 : 62, n = Math.ceil(w / gap) + 1;
    const BEADS = ['#e8873a', '#f0a83a', '#f6c85a', '#e8873a'];
    let g = '';
    for (let i = 0; i < n; i++) {
      const x = i * gap + gap / 2, drop = 38 + ((i * 37) % 5) * 14, beads = Math.floor(drop / 13);
      let b = `<line x1="${x}" y1="0" x2="${x}" y2="${drop}" stroke="#b8862b" stroke-width="1"/>`;
      for (let k = 0; k < beads; k++) b += `<circle cx="${x}" cy="${10 + k * 13}" r="${k % 2 ? 5 : 6}" fill="${BEADS[(i + k) % 4]}"/>`;
      b += `<path d="M${x} ${drop} q-8 10 0 20 q8 -10 0 -20z" fill="#2f7a4d"/>`;     // a mango leaf at the tip
      g += `<g class="sw" style="animation-delay:${-((i * 0.53) % 4).toFixed(2)}s;animation-duration:${(3.6 + (i % 4) * .5).toFixed(1)}s">${b}</g>`;
    }
    garland.innerHTML = `<svg viewBox="0 0 ${w} 130" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="M0 2 H${w}" stroke="#b8862b" stroke-width="3"/>${g}</svg>`;
  }
  hang();
  let hangTimer = 0;
  addEventListener('resize', () => { clearTimeout(hangTimer); hangTimer = setTimeout(hang, 200); });

  if (!still) {
    /* petals and gold sparkles on a canvas; only runs while its section is on screen */
    const PETALS = ['#f0a83a', '#e8873a', '#f6c85a', '#d9546a', '#f2b8c0'];
    const rnd = (a, b) => a + Math.random() * (b - a);
    function particles(section, petalCount, sparkCount) {
      const cv = $('canvas.fx', section), ctx = cv.getContext('2d');
      let W = 0, H = 0, last = 0, raf = 0, on = false, petals = [], sparks = [];
      const newPetal = top => ({ x: rnd(0, W), y: top ? -20 : rnd(0, H), s: rnd(6, 12), vy: rnd(22, 44), sw: rnd(14, 38), ph: rnd(0, 6.28), sp: rnd(.6, 1.4), r: rnd(0, 6.28), vr: rnd(-1.2, 1.2), c: PETALS[(Math.random() * PETALS.length) | 0], a: rnd(.5, .85) });
      const newSpark = () => ({ x: rnd(0, W), y: rnd(0, H), s: rnd(2, 5), ph: rnd(0, 6.28), sp: rnd(.8, 2.2), vy: rnd(-4, -12) });
      function size() {
        const dpr = Math.min(devicePixelRatio || 1, 2);
        W = section.clientWidth; H = section.clientHeight;
        cv.width = W * dpr; cv.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        petals = Array.from({ length: petalCount }, () => newPetal(false));
        sparks = Array.from({ length: sparkCount }, newSpark);
      }
      function frame(now) {
        raf = requestAnimationFrame(frame);
        const dt = Math.min((now - last) / 1000, .05); last = now;
        const t = now / 1000;
        ctx.clearRect(0, 0, W, H);
        for (const s of sparks) {
          s.y += s.vy * dt; if (s.y < -10) { s.y = H + 10; s.x = rnd(0, W); }
          const tw = (Math.sin(t * s.sp + s.ph) + 1) / 2, r = s.s * (.4 + tw * .8);
          ctx.save(); ctx.translate(s.x, s.y); ctx.globalAlpha = .15 + tw * .75; ctx.fillStyle = '#e0a526';
          ctx.beginPath(); ctx.moveTo(0, -r * 2); ctx.quadraticCurveTo(0, 0, r * 2, 0); ctx.quadraticCurveTo(0, 0, 0, r * 2);
          ctx.quadraticCurveTo(0, 0, -r * 2, 0); ctx.quadraticCurveTo(0, 0, 0, -r * 2); ctx.fill(); ctx.restore();
        }
        for (const p of petals) {
          p.y += p.vy * dt; p.r += p.vr * dt; p.x += Math.sin(t * p.sp + p.ph) * p.sw * dt;
          if (p.y > H + 20) Object.assign(p, newPetal(true));
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = p.a; ctx.fillStyle = p.c;
          ctx.beginPath(); ctx.moveTo(0, -p.s); ctx.bezierCurveTo(p.s * .9, -p.s * .5, p.s * .7, p.s * .7, 0, p.s);
          ctx.bezierCurveTo(-p.s * .7, p.s * .7, -p.s * .9, -p.s * .5, 0, -p.s); ctx.fill(); ctx.restore();
        }
      }
      const run = () => { const go = on && !document.hidden; if (go && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } else if (!go) { cancelAnimationFrame(raf); raf = 0; } };
      size();
      if ('ResizeObserver' in window) new ResizeObserver(size).observe(section); else addEventListener('resize', size);
      document.addEventListener('visibilitychange', run);
      if (watch) new IntersectionObserver(es => { on = es[0].isIntersecting; run(); }).observe(section);
      else { on = true; run(); }
    }
    particles($('#hero'), small ? 8 : 16, small ? 14 : 26);
    particles($('#preview'), 0, small ? 10 : 22);

    /* the floating phones lean away from the pointer and drift with the scroll */
    const art = $('.phones');
    let tx = 0, ty = 0, ticking = false;
    const lean = () => { ticking = false; art.style.setProperty('--px', tx.toFixed(3)); art.style.setProperty('--py', ty.toFixed(3)); };
    const push = () => { if (!ticking) { ticking = true; requestAnimationFrame(lean); } };
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      $('#hero').addEventListener('pointermove', e => {
        const r = $('#hero').getBoundingClientRect();
        tx = (e.clientX - r.left) / r.width * 2 - 1; ty = (e.clientY - r.top) / r.height * 2 - 1; push();
      });
    }
    addEventListener('scroll', () => { if (scrollY < innerHeight) { ty = scrollY / innerHeight * 1.6; push(); } }, { passive: true });

    /* the ribbon of function names scrolls slowly (the list is repeated so it never runs out) */
    const ribbon = $('.functions'), track = $('.track', ribbon);
    [...track.children].forEach(c => { const copy = c.cloneNode(true); copy.setAttribute('aria-hidden', 'true'); track.appendChild(copy); });
    ribbon.classList.add('run');

    /* cards catch the light that follows the pointer */
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      document.addEventListener('pointermove', e => {
        const card = e.target.closest && e.target.closest('.mood, .feat, .pkg');
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      }, { passive: true });
    }
  }
})();
