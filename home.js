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

  /* ---------- motion (all of it skipped for visitors who asked for less motion) ---------- */
  const small = matchMedia('(max-width: 700px)').matches;
  const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (!still) {
    /* headings: each word rises out of a mask. Text nodes are split; inline elements (the script word) stay whole. */
    const split = el => {
      let n = 0;
      const wrap = node => {
        if (node.nodeType === 3) {
          const frag = document.createDocumentFragment();
          node.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span'), i = document.createElement('i');
            w.className = 'w'; i.style.setProperty('--d', n++); i.textContent = part; w.appendChild(i); frag.appendChild(w);
          });
          node.replaceWith(frag);
        } else if (node.nodeType === 1) {
          const w = document.createElement('span'), i = document.createElement('i');
          w.className = 'w'; i.style.setProperty('--d', n++);
          node.replaceWith(w); i.appendChild(node); w.appendChild(i);
        }
      };
      [...el.childNodes].forEach(wrap);
    };
    const h1 = $('.hero h1');
    split(h1);
    $$('.head h2').forEach(split);
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(() => h1.classList.add('split-in'), 80));

    /* a few petals and gold specks drift through the hero and the envelope section */
    const PETALS = ['#c9923a', '#a8802f', '#d9546a', '#6a1a2c'];
    const rnd = (a, b) => a + Math.random() * (b - a);
    function particles(section, petalCount, sparkCount, sparkColor) {
      const cv = $('canvas.fx', section), ctx = cv.getContext('2d');
      let W = 0, H = 0, last = 0, raf = 0, on = false, petals = [], sparks = [];
      const newPetal = top => ({ x: rnd(0, W), y: top ? -20 : rnd(0, H), s: rnd(5, 9), vy: rnd(18, 36), sw: rnd(14, 34), ph: rnd(0, 6.28), sp: rnd(.6, 1.3), r: rnd(0, 6.28), vr: rnd(-1, 1), c: PETALS[(Math.random() * PETALS.length) | 0], a: rnd(.3, .6) });
      const newSpark = () => ({ x: rnd(0, W), y: rnd(0, H), s: rnd(2, 4), ph: rnd(0, 6.28), sp: rnd(.8, 2), vy: rnd(-4, -10) });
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
          ctx.save(); ctx.translate(s.x, s.y); ctx.globalAlpha = .1 + tw * .7; ctx.fillStyle = sparkColor;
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
    particles($('#hero'), small ? 4 : 7, small ? 8 : 14, '#a8802f');
    particles($('#preview'), 0, small ? 10 : 22, '#e2b04a');

    /* the floating phones lean with the pointer and drift with the scroll */
    const art = $('.phones');
    let tx = 0, ty = 0, ticking = false;
    const lean = () => { ticking = false; art.style.setProperty('--px', tx.toFixed(3)); art.style.setProperty('--py', ty.toFixed(3)); };
    const push = () => { if (!ticking) { ticking = true; requestAnimationFrame(lean); } };
    if (mouse) {
      $('#hero').addEventListener('pointermove', e => {
        const r = $('#hero').getBoundingClientRect();
        tx = (e.clientX - r.left) / r.width * 2 - 1; ty = (e.clientY - r.top) / r.height * 2 - 1; push();
      });
    }
    addEventListener('scroll', () => { if (scrollY < innerHeight) { ty = scrollY / innerHeight * 1.6; push(); } }, { passive: true });

    /* huge outline names slide across; scrolling makes them run faster (the list is repeated so it never ends) */
    const ribbon = $('.functions'), track = $('.track', ribbon);
    [...track.children].forEach(c => { const copy = c.cloneNode(true); copy.setAttribute('aria-hidden', 'true'); track.appendChild(copy); });
    ribbon.classList.add('run');
    let rx = 0, lastY = scrollY, boost = 0, rLast = 0, rRaf = 0, rOn = false;
    const slide = now => {
      rRaf = requestAnimationFrame(slide);
      const dt = Math.min((now - rLast) / 16.7, 3); rLast = now;
      const dy = scrollY - lastY; lastY = scrollY;
      boost += (Math.min(Math.abs(dy), 60) * .12 - boost) * .1;
      rx -= (.45 + boost) * dt;
      const half = track.scrollWidth / 2;
      if (-rx >= half) rx += half;
      track.style.transform = `translate3d(${rx}px,0,0)`;
    };
    const rRun = () => { if (rOn && !rRaf) { rLast = performance.now(); lastY = scrollY; rRaf = requestAnimationFrame(slide); } else if (!rOn) { cancelAnimationFrame(rRaf); rRaf = 0; } };
    if (watch) new IntersectionObserver(es => { rOn = es[0].isIntersecting; rRun(); }).observe(ribbon); else { rOn = true; rRun(); }
  }

  /* the design rail: drag with the mouse (touch screens swipe natively) */
  const rail = $('#moods');
  let down = false, sx = 0, sl = 0, moved = 0;
  rail.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = 0; sx = e.clientX; sl = rail.scrollLeft; });
  addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx));
    if (moved > 6) { rail.classList.add('drag'); rail.scrollLeft = sl - dx; }
  });
  addEventListener('pointerup', () => { down = false; setTimeout(() => rail.classList.remove('drag'), 0); });
  rail.addEventListener('click', e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);

  /* a ring follows the mouse and turns into a label over the designs, and buttons lean towards it */
  if (mouse && !still) {
    const ring = document.createElement('div');
    ring.className = 'cursor'; ring.setAttribute('aria-hidden', 'true'); document.body.appendChild(ring);
    let cx = 0, cy = 0, tx2 = 0, ty2 = 0, going = false;
    const follow = () => {
      cx += (tx2 - cx) * .2; cy += (ty2 - cy) * .2;
      ring.style.transform = `translate(${cx}px,${cy}px)`;
      if (Math.abs(tx2 - cx) + Math.abs(ty2 - cy) > .1) requestAnimationFrame(follow); else going = false;
    };
    document.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      tx2 = e.clientX; ty2 = e.clientY; ring.classList.add('show');
      if (!going) { going = true; requestAnimationFrame(follow); }
      const over = e.target.closest && e.target.closest('.mood, .phones');
      ring.classList.toggle('big', !!over);
      ring.textContent = over ? (over.classList.contains('mood') ? 'View' : 'Open') : '';
      ring.classList.toggle('dark', !!(e.target.closest && e.target.closest('.on-dark')));
    }, { passive: true });
    document.addEventListener('pointerleave', () => ring.classList.remove('show'));

    $$('.btn.fill, .nav-cta').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        b.style.translate = `${((e.clientX - r.left) / r.width - .5) * 10}px ${((e.clientY - r.top) / r.height - .5) * 8}px`;
      });
      b.addEventListener('pointerleave', () => { b.style.translate = ''; });
    });
  }
})();
