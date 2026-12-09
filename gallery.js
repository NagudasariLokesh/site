'use strict';

/* ==========================================================
   EDIT THIS BLOCK — your studio details.
   Leave a value as "" to hide that button.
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
   EDIT THIS LIST — one entry per template, in the order shown.
   `folder` must match a folder inside /templates.
   Delete an entry here after you delete its folder.
   ========================================================== */
const TEMPLATES = [
  { folder: 'template-4', title: 'Maroon & Gold — Traditional (latest)', tags: 'Telugu · Temple style', badge: 'New', desc: 'The current redesign: maroon and gold temple-arch photo frames, toranam, Telugu blessing and falling marigold petals. (Folder file1-3-v2 is an identical copy.)' },
  { folder: 'file1-2-decorated-modified-css', title: 'Maroon & Gold — With Decorations', tags: 'Telugu · Decorated', desc: 'The traditional design with the ten decoration images: banana trees, garlands, Rama–Sita, kolam and elephant.' },
  { folder: 'file1-1-first-one', title: 'Maroon & Gold — First Version', tags: 'Telugu · Temple style', desc: 'The first version of the traditional redesign, before the decoration images and the centre-line fix.' },
  { folder: 'file1-3-v2', title: 'Maroon & Gold — v2 (duplicate)', tags: 'Same as template-4', badge: 'Duplicate', desc: 'Identical to template-4. Delete one of the two.' },
  { folder: 'invitation-working-copy-uncommitted', title: 'Emerald & Gold — Photo Curtains', tags: 'Scratch card · Countdown', desc: 'Your earlier uncommitted version: photo curtains, scratch-to-reveal date, countdown, event timeline and gallery.' },
  { folder: 'malli-3-added-bg-images', title: 'Malli — With Background Art', tags: 'Latest malli commit', desc: 'The malli project with five background SVG ornaments added (mandala, garland and more).' },
  { folder: 'malli-2-made-some-changes', title: 'Malli — Changes (incomplete)', tags: 'Missing background files', badge: 'Incomplete', desc: 'Intermediate malli commit. It links to background images that only exist in the next commit, so some backgrounds will be missing.' },
  { folder: 'malli-1-wedding-invitation', title: 'Malli — First Version', tags: 'First malli commit', desc: 'The very first version of the malli project.' },
  { folder: 'template-3', title: 'Sage & Gold — Animated', tags: 'Floral gate · Scratch card', desc: 'Floral ribbon gate, scratch-to-reveal date card, live countdown, event cards with maps and a photo gallery.' },
  { folder: 'template-2', title: 'Sage & Gold — Classic (broken)', tags: 'Missing CSS and JS', badge: 'Broken', desc: 'The \'fixed texting font\' commit. Its stylesheet and script are not in the folder, so it shows unstyled.' },
  { folder: 'template-1', title: 'Sage & Gold — Original', tags: 'Single page · Prasanna Kumar & Satwika', desc: 'The first version, in a single file, with the names Prasanna Kumar & Satwika.' },
  { folder: 'wedding-bhanu-karthik', title: 'Bhanu & Karthik — Shubha Muhurtham', tags: 'Different template', desc: 'A separate template with its own couple photo, garland, mandap footer and textured background.' }
];

/* ---------- build cards ---------- */
const grid = document.getElementById('grid');
const enc = encodeURIComponent;

function waLink(text) {
  return 'https://wa.me/' + STUDIO.whatsapp + '?text=' + enc(text);
}

TEMPLATES.forEach(t => {
  const url = 'templates/' + t.folder + '/index.html';
  const card = document.createElement('article');
  card.className = 'card';

  const choose = STUDIO.whatsapp
    ? `<a class="btn dark fill" target="_blank" rel="noopener" href="${waLink(`Hi ${STUDIO.name}, I like "${t.title}" (${t.folder}). I would like an invitation website in this template.`)}">Choose this</a>`
    : '';

  card.innerHTML = `
    <a class="shot" href="${url}" target="_blank" rel="noopener" aria-label="Open ${t.title} demo">
      ${t.badge ? `<span class="badge ${t.badge === 'New' ? 'new' : ''}">${t.badge}</span>` : ''}
      <iframe src="${url}" title="${t.title} preview" loading="lazy" tabindex="-1" aria-hidden="true"></iframe>
      <span class="view">View live demo</span>
    </a>
    <div class="info">
      <p class="tags">${t.tags}</p>
      <h3>${t.title}</h3>
      <p>${t.desc}</p>
      <div class="actions">
        <a class="btn dark" target="_blank" rel="noopener" href="${url}">Live demo</a>
        ${choose}
      </div>
    </div>`;
  grid.appendChild(card);
});

/* scale each iframe preview to the width of its card */
function fitPreviews() {
  document.querySelectorAll('.shot').forEach(box => {
    const f = box.querySelector('iframe');
    const s = box.clientWidth / 390;
    f.style.transform = 'scale(' + s + ')';
    f.style.height = (box.clientHeight / s) + 'px';
  });
}
fitPreviews();
addEventListener('resize', fitPreviews);
addEventListener('load', fitPreviews);

/* ---------- contact buttons ---------- */
const cb = document.getElementById('contactBtns');
const add = (label, href, fill) => {
  const a = document.createElement('a');
  a.className = 'btn dark' + (fill ? ' fill' : '');
  a.textContent = label; a.href = href;
  if (href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
  cb.appendChild(a);
};
if (STUDIO.whatsapp) add('WhatsApp us', waLink(`Hi ${STUDIO.name}, I would like to know more about your wedding invitation websites.`), true);
if (STUDIO.phone) add('Call', 'tel:' + STUDIO.phone.replace(/\s/g, ''));
if (STUDIO.instagram) add('Instagram', STUDIO.instagram);
if (STUDIO.email) add('Email', 'mailto:' + STUDIO.email);
if (!cb.children.length) document.getElementById('contactNote').hidden = false;

if (STUDIO.location) document.getElementById('footSub').textContent = STUDIO.location;
document.getElementById('year').textContent = new Date().getFullYear();
