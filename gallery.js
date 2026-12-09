'use strict';

/* ==========================================================
   EDIT THIS BLOCK — your studio details.
   Leave a value as '' to hide that button.
   ========================================================== */
const STUDIO = {
  name: 'MS Albums Photography',
  // SAMPLE DATA — replace every value below with your real details.
  whatsapp: '919999999999',                          // digits only, with country code
  phone: '+91 99999 99999',                          // shown as a Call button
  instagram: 'https://instagram.com/your_studio',    // full link to your page
  email: 'hello@example.com',
  location: 'Your City, Andhra Pradesh'
};

/* ==========================================================
   SETTINGS
   ========================================================== */
const SETTINGS = {
  heroTemplate: 'template-4',    // folder shown inside the phone at the top of the page
  hideDraftsByDefault: false     // true = start with drafts/duplicates hidden
};

/* ==========================================================
   EDIT THIS LIST — one entry per template, in the order shown.
   folder  : folder inside /templates
   style   : filter group (chips are created from these)
   status  : 'live' | 'broken' | 'duplicate'   (anything but 'live' counts as a draft)
   badge   : optional small label on the card
   noPreview: true = show a placeholder instead of a live preview on the card
   Delete an entry here after you delete its folder.
   ========================================================== */
const TEMPLATES = [
  { folder: 'template-4', title: 'Maroon & Gold — Traditional', style: 'Maroon & Gold', tags: 'Telugu · Temple style', status: 'live', badge: 'New',
    desc: 'The current redesign: maroon and gold temple-arch photo frames, toranam, a Telugu blessing and falling marigold petals. (Folder file1-3-v2 is an identical copy.)',
    features: ['Temple-arch photo frames', 'Telugu blessing & traditional wording', 'Live countdown to the muhurtham', 'Events with maps & add-to-calendar', 'Photo gallery with zoom', 'Background music with mute button'] },
  { folder: 'file1-2-decorated-modified-css', title: 'Maroon & Gold — With Decorations', style: 'Maroon & Gold', tags: 'Telugu · Decorated', status: 'live',
    desc: 'The traditional design with ten decoration images: banana trees, hanging garlands, Rama–Sita, kolam border and an elephant with lotus.',
    features: ['Everything in the traditional design', 'Banana-leaf gates and hanging garlands', 'Rama–Sita and kolam artwork', 'Elephant with lotus footer'] },
  { folder: 'file1-1-first-one', title: 'Maroon & Gold — First Version', style: 'Maroon & Gold', tags: 'Telugu · Temple style', status: 'live',
    desc: 'The first version of the traditional redesign, before the decoration images and the centre-line fix on the opening gate.',
    features: ['Temple-arch photo frames', 'Telugu blessing', 'Countdown, events and gallery', 'Background music'] },
  { folder: 'file1-3-v2', title: 'Maroon & Gold — v2 (duplicate)', style: 'Maroon & Gold', tags: 'Same as template-4', status: 'duplicate', badge: 'Duplicate',
    desc: 'Identical to template-4. Delete one of the two.',
    features: ['Identical to template-4'] },
  { folder: 'invitation-working-copy-uncommitted', title: 'Emerald & Gold — Photo Curtains', style: 'Emerald & Gold', tags: 'Scratch card · Countdown', status: 'live',
    desc: 'Dark emerald and gold: photo curtains that open, a scratch-to-reveal date card, countdown, event timeline and a gallery with lightbox.',
    features: ['Photo curtains opening animation', 'Scratch-to-reveal date card', 'Live countdown', 'Event timeline with maps & calendar', 'Gallery with lightbox', 'Background music'] },
  { folder: 'malli-3-added-bg-images', title: 'Malli — With Background Art', style: 'Emerald & Gold', tags: 'Latest malli commit', status: 'live',
    desc: 'The malli project with five background SVG ornaments added: mandala, garland and more.',
    features: ['Everything in the emerald design', 'Mandala and garland background art'] },
  { folder: 'malli-2-made-some-changes', title: 'Malli — Changes', style: 'Emerald & Gold', tags: 'Missing background files', status: 'broken', badge: 'Incomplete',
    desc: 'An intermediate malli commit.',
    warn: 'This version links to background images that only exist in the next commit, so some backgrounds are missing.',
    features: ['Intermediate version — use “Malli — With Background Art” instead'] },
  { folder: 'malli-1-wedding-invitation', title: 'Malli — First Version', style: 'Emerald & Gold', tags: 'First malli commit', status: 'live',
    desc: 'The very first version of the malli project.',
    features: ['Photo curtains and scratch card', 'Countdown, events and gallery', 'Background music'] },
  { folder: 'template-3', title: 'Sage & Gold — Animated', style: 'Sage & Gold', tags: 'Floral gate · Scratch card', status: 'live',
    desc: 'A floral ribbon gate, scratch-to-reveal date card, live countdown, event cards with maps and a photo gallery.',
    features: ['Floral ribbon gate', 'Scratch-to-reveal date card', 'Live countdown', 'Event cards with maps & calendar', 'Photo gallery', 'Background music'] },
  { folder: 'template-2', title: 'Sage & Gold — Classic', style: 'Sage & Gold', tags: 'Missing CSS and JS', status: 'broken', badge: 'Broken', noPreview: true,
    desc: 'The “fixed texting font” commit.',
    warn: 'Its stylesheet and script are not in this folder, so the page shows unstyled.',
    features: ['Intermediate version — use “Sage & Gold — Animated” instead'] },
  { folder: 'template-1', title: 'Sage & Gold — Original', style: 'Sage & Gold', tags: 'Single page · Prasanna Kumar & Satwika', status: 'live',
    desc: 'The first version, in a single file, with the names Prasanna Kumar & Satwika.',
    features: ['Everything in one lightweight page', 'Countdown, events and gallery'] },
  { folder: 'wedding-bhanu-karthik', title: 'Bhanu & Karthik — Shubha Muhurtham', style: 'Cream & Maroon', tags: 'Different template', status: 'live',
    desc: 'A separate traditional template with its own couple photo, garland, mandap footer and textured cream background.',
    features: ['Couple photo hero', 'Garland and mandap artwork', 'Cream and maroon traditional look'] }
];

/* ==========================================================
   CODE — you normally do not need to edit below this line
   ========================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const tplUrl = t => 'templates/' + t.folder + '/index.html';
const isLive = t => t.status === 'live';
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- scaled iframes (phone / cards) ---------- */
function fit(box) {
  const f = box.querySelector('iframe');
  if (!f || !box.clientWidth) return;
  const s = box.clientWidth / 390;
  f.style.transform = 'scale(' + s + ')';
  f.style.height = (box.clientHeight / s) + 'px';
}
const ro = 'ResizeObserver' in window ? new ResizeObserver(es => es.forEach(e => fit(e.target))) : null;
function watchFit(box) { fit(box); if (ro) ro.observe(box); }
if (!ro) addEventListener('resize', () => $$('.fit, .shot').forEach(fit));

/* ---------- lazy-load card previews ---------- */
const lazy = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const f = e.target.querySelector('iframe');
  if (f && !f.src) f.src = f.dataset.src;
  lazy.unobserve(e.target);
}), { rootMargin: '300px' }) : null;

/* ---------- state ---------- */
const state = { style: 'All', hideDrafts: SETTINGS.hideDraftsByDefault };
let visible = [];

function filtered() {
  return TEMPLATES.filter(t => (state.style === 'All' || t.style === state.style) && (!state.hideDrafts || isLive(t)));
}

/* ---------- chips ---------- */
function buildChips() {
  const wrap = $('#chips');
  const styles = ['All', ...new Set(TEMPLATES.map(t => t.style))];
  wrap.innerHTML = styles.map(s => `<button type="button" class="chip" data-style="${esc(s)}" aria-pressed="${s === state.style}">${esc(s)}</button>`).join('');
  wrap.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    state.style = b.dataset.style;
    $$('.chip', wrap).forEach(c => c.setAttribute('aria-pressed', c === b));
    renderGrid();
  });
}
const hideBox = $('#hideDrafts');
hideBox.checked = state.hideDrafts;
hideBox.addEventListener('change', () => { state.hideDrafts = hideBox.checked; renderGrid(); });

/* ---------- grid ---------- */
function cardHtml(t) {
  const badgeCls = t.status === 'broken' ? 'bad' : t.status === 'duplicate' ? 'dup' : t.badge === 'New' ? 'new' : '';
  return `
  <article class="card${isLive(t) ? '' : ' is-bad'}" data-folder="${esc(t.folder)}">
    <div class="shot" role="button" tabindex="0" data-open="${esc(t.folder)}" aria-label="Preview ${esc(t.title)}">
      ${t.badge ? `<span class="badge ${badgeCls}">${esc(t.badge)}</span>` : ''}
      ${t.noPreview
        ? '<div class="ph"><span aria-hidden="true">⚠</span><b>Preview unavailable</b><small>This version is incomplete</small></div>'
        : `<iframe data-src="${esc(tplUrl(t))}" title="${esc(t.title)} preview" tabindex="-1" aria-hidden="true"></iframe>`}
      <span class="view">Preview</span>
    </div>
    <div class="info">
      <p class="style">${esc(t.style)} · ${esc(t.tags)}</p>
      <h3>${esc(t.title)}</h3>
      <p>${esc(t.desc)}</p>
      <div class="actions">
        <button class="btn dark" type="button" data-open="${esc(t.folder)}">Preview</button>
        <button class="btn dark fill" type="button" data-pick="${esc(t.folder)}"${isLive(t) ? '' : ' disabled title="This version is not complete"'}>Choose this</button>
      </div>
    </div>
  </article>`;
}

function renderGrid() {
  const grid = $('#grid');
  visible = filtered();
  grid.innerHTML = visible.map(cardHtml).join('');
  $$('.shot', grid).forEach(box => { watchFit(box); if (lazy) lazy.observe(box); else { const f = $('iframe', box); if (f) f.src = f.dataset.src; } });
  $('#empty').hidden = visible.length > 0;
  const drafts = TEMPLATES.filter(t => !isLive(t)).length;
  $('#resultCount').textContent = `Showing ${visible.length} of ${TEMPLATES.length} designs` + (drafts && !state.hideDrafts ? ` · ${drafts} marked as draft or duplicate` : '');
}

$('#grid').addEventListener('click', e => {
  const open = e.target.closest('[data-open]');
  if (open) { openModal(open.dataset.open); return; }
  const pick = e.target.closest('[data-pick]');
  if (pick && !pick.disabled) pickTemplate(pick.dataset.pick);
});
$('#grid').addEventListener('keydown', e => {
  const shot = e.target.closest('.shot');
  if (shot && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openModal(shot.dataset.open); }
});

/* ---------- order form: choose a design ---------- */
const fTemplate = $('#fTemplate');
fTemplate.innerHTML = '<option value="">Not sure yet — suggest one for me</option>' +
  TEMPLATES.filter(isLive).map(t => `<option value="${esc(t.folder)}">${esc(t.title)}</option>`).join('');

function pickTemplate(folder) {
  closeModal();
  fTemplate.value = folder;
  $('#order').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  setTimeout(() => $('#fGroom').focus({ preventScroll: true }), reduceMotion ? 0 : 600);
}

/* package buttons -> form */
$$('[data-pkg]').forEach(a => a.addEventListener('click', () => { $('#fPackage').value = a.dataset.pkg; }));

/* ---------- preview modal ---------- */
const modal = $('#modal'), mFrame = $('#mFrame');
let current = null, lastFocus = null;

function openModal(folder) {
  const t = TEMPLATES.find(x => x.folder === folder); if (!t) return;
  current = t;
  if (modal.hidden) lastFocus = document.activeElement;
  $('#mStyle').textContent = t.style;
  $('#mTitle').textContent = t.title;
  $('#mTags').textContent = t.tags;
  $('#mDesc').textContent = t.desc;
  $('#mFeats').innerHTML = (t.features || []).map(f => `<li>${esc(f)}</li>`).join('');
  const warn = $('#mWarn');
  warn.hidden = isLive(t);
  warn.textContent = t.warn || (t.status === 'duplicate' ? 'This is an exact copy of another design.' : '');
  $('#mOpen').href = tplUrl(t);
  const choose = $('#mChoose');
  choose.disabled = !isLive(t);
  const list = visible.length ? visible : TEMPLATES;
  const i = Math.max(0, list.indexOf(t));
  $('#mPos').textContent = (i + 1) + ' / ' + list.length;
  mFrame.src = tplUrl(t);
  modal.hidden = false;
  document.body.classList.add('noscroll');
  watchFit($('#mScreen'));
  requestAnimationFrame(() => fit($('#mScreen')));
  $('.modal-x', modal).focus();
}

function closeModal() {
  if (modal.hidden) return;
  modal.hidden = true;
  mFrame.removeAttribute('src');     // stops the music inside the preview
  document.body.classList.remove('noscroll');
  current = null;
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}

function step(dir) {
  const list = visible.length ? visible : TEMPLATES;
  if (!current) return;
  const i = list.indexOf(current);
  const next = list[(i + dir + list.length) % list.length];
  openModal(next.folder);
}

modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal(); });
$('#mPrev').addEventListener('click', () => step(-1));
$('#mNext').addEventListener('click', () => step(1));
$('#mChoose').addEventListener('click', () => { if (current && isLive(current)) pickTemplate(current.folder); });

document.addEventListener('keydown', e => {
  if (modal.hidden) return;
  if (e.key === 'Escape') closeModal();
  else if (e.key === 'ArrowRight') step(1);
  else if (e.key === 'ArrowLeft') step(-1);
  else if (e.key === 'Tab') {                        // keep focus inside the dialog
    const f = $$('button:not([disabled]), a[href]', modal).filter(el => el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* ---------- order form: send on WhatsApp ---------- */
const form = $('#orderForm'), formError = $('#formError'), formNote = $('#formNote');
const today = new Date(); today.setHours(0, 0, 0, 0);
$('#fDate').min = new Date(today.getTime() - today.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);

function niceDate(v) {
  if (!v) return '';
  const d = new Date(v + 'T00:00:00');
  return isNaN(d) ? v : d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

form.addEventListener('submit', e => {
  e.preventDefault();
  formError.hidden = true; formNote.hidden = true;
  const req = ['#fGroom', '#fBride', '#fName', '#fPhone'].map(s => $(s));
  let bad = null;
  req.forEach(el => { const empty = !el.value.trim(); el.classList.toggle('invalid', empty); if (empty && !bad) bad = el; });
  const phone = $('#fPhone').value.replace(/\D/g, '');
  if (!bad && phone.length < 10) { $('#fPhone').classList.add('invalid'); bad = $('#fPhone'); }
  if (bad) {
    formError.textContent = bad === $('#fPhone') && $('#fPhone').value.trim() ? 'Please enter a valid 10-digit phone number.' : 'Please fill the fields marked with *.';
    formError.hidden = false; bad.focus(); return;
  }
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
  const text = lines.join('\n');

  if (STUDIO.whatsapp) {
    window.open('https://wa.me/' + STUDIO.whatsapp + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    formNote.textContent = 'WhatsApp should have opened with your details. If it did not, copy this message and send it to us:\n\n' + text;
  } else {
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).catch(() => {});
    formNote.textContent = 'Our WhatsApp number is not set up yet. Your message is below — please copy it and send it to us:\n\n' + text;
  }
  formNote.hidden = false;
});
$$('input,textarea', form).forEach(el => el.addEventListener('input', () => el.classList.remove('invalid')));

/* ---------- header: mobile menu + active link ---------- */
const burger = $('#burger'), nav = $('#nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) setMenu(false); });

if ('IntersectionObserver' in window) {
  const links = $$('#nav a[href^="#"]');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(a => { const s = $(a.getAttribute('href')); if (s) spy.observe(s); });

  /* scroll reveal */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  $$('.reveal').forEach(el => io.observe(el));

  /* floating button: hide while the order form or the top of the page is in view */
  const fab = $('#floatWa');
  const away = new Set();
  const fabObs = new IntersectionObserver(es => {
    es.forEach(e => e.isIntersecting ? away.add(e.target.id) : away.delete(e.target.id));
    fab.classList.toggle('away', away.size > 0);
  }, { threshold: 0.15 });
  ['hero', 'order'].forEach(id => fabObs.observe($('#' + id)));
} else {
  $$('.reveal').forEach(el => el.classList.add('in'));
}

/* ---------- hero phone ---------- */
const heroT = TEMPLATES.find(t => t.folder === SETTINGS.heroTemplate) || TEMPLATES.find(isLive);
if (heroT) { $('#heroFrame').src = tplUrl(heroT); watchFit($('#heroScreen')); }

/* ---------- contact buttons / footer ---------- */
const cb = $('#contactBtns');
const addBtn = (label, href, fill) => {
  const a = document.createElement('a');
  a.className = 'btn dark' + (fill ? ' fill' : '');
  a.textContent = label; a.href = href;
  if (href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
  cb.appendChild(a);
};
if (STUDIO.whatsapp) addBtn('WhatsApp us', 'https://wa.me/' + STUDIO.whatsapp + '?text=' + encodeURIComponent(`Hi ${STUDIO.name}, I would like to know more about your wedding invitation websites.`), true);
if (STUDIO.phone) addBtn('Call', 'tel:' + STUDIO.phone.replace(/\s/g, ''));
if (STUDIO.instagram) addBtn('Instagram', STUDIO.instagram);
if (STUDIO.email) addBtn('Email', 'mailto:' + STUDIO.email);
if (!cb.children.length) $('#contactNote').hidden = false;
if (STUDIO.location) $('#footSub').textContent = STUDIO.location;
$('#year').textContent = new Date().getFullYear();
$('#statCount').textContent = TEMPLATES.length;
$('#floatWa').hidden = false;

/* ---------- go ---------- */
buildChips();
renderGrid();
