'use strict';
/* MS Albums Photography — shared invitation engine.
   Each template page sets window.INVITE (its content + style choices) and loads this file.
   The look (colors, fonts) comes from the template's own CSS variables. */
(function () {
  const C = window.INVITE; if (!C) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const card = /[?&]card=1/.test(location.search);          // small preview thumbnail: no intro, no music
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const B = document.body;
  B.dataset.layout = C.layout || 'arch';
  B.dataset.intro = card ? 'none' : (C.intro || 'none');
  B.dataset.reveal = C.reveal || 'fade-up';
  if (card) B.dataset.card = '1';          // gallery thumbnail: frozen, no timers or animation loops
  B.dataset.cd = C.cd || 'boxes';
  B.dataset.ev = C.ev || 'cards';          // cards | rows | ticket | round
  B.dataset.gal = C.gal || 'grid';         // grid | strip | polaroid | masonry | feature
  B.dataset.sec = C.sec || 'default';      // default | plain | bands
  if (C.frame) B.dataset.frame = C.frame;  // circle | oval | diamond | hex | blob | tall | polaroid | tape
  const [g, b] = C.names;
  { const h = (getComputedStyle(document.documentElement).getPropertyValue('--bg') || '#000').trim().replace('#', '');
    const L = h.length === 6 ? (parseInt(h.slice(0, 2), 16) * .299 + parseInt(h.slice(2, 4), 16) * .587 + parseInt(h.slice(4, 6), 16) * .114) / 255 : 0;
    B.dataset.tone = L > .55 ? 'light' : 'dark'; }
  const when = new Date(C.date);

  /* ---------- line-art ornaments (drawn in the accent colour) ---------- */
  function motif(kind) {
    const P = [];
    const rot = (n, fn, cx = 100, cy = 100) => { for (let i = 0; i < n; i++) P.push(`<g transform="rotate(${(i * 360 / n).toFixed(2)} ${cx} ${cy})">${fn(i)}</g>`); };
    switch (kind) {
      case 'mandala':
        P.push('<circle cx="100" cy="100" r="94"/><circle cx="100" cy="100" r="16"/><circle cx="100" cy="100" r="60"/>');
        rot(12, () => '<path d="M100 22C113 52 113 72 100 92C87 72 87 52 100 22Z"/>');
        rot(12, () => '<circle cx="100" cy="14" r="4"/>'); rot(24, () => '<path d="M100 8v10"/>'); break;
      case 'floral':
        rot(8, () => '<ellipse cx="100" cy="56" rx="17" ry="38"/>'); P.push('<circle cx="100" cy="100" r="13"/><circle cx="100" cy="100" r="5"/>');
        rot(8, () => '<circle cx="100" cy="14" r="3"/>'); break;
      case 'lotus':
        rot(8, () => '<path d="M100 100C70 80 74 40 100 18C126 40 130 80 100 100Z"/>');
        rot(8, () => '<path d="M100 100C84 92 82 66 100 52C118 66 116 92 100 100Z" transform="rotate(22.5 100 100)"/>');
        P.push('<circle cx="100" cy="100" r="8"/>'); break;
      case 'paisley':
        rot(6, () => '<path d="M100 22C130 22 142 52 128 76C118 94 100 98 96 84C94 74 108 70 108 58C108 46 98 42 100 22Z"/><circle cx="110" cy="52" r="4"/>');
        P.push('<circle cx="100" cy="100" r="10"/>'); break;
      case 'geo':
        for (let i = -3; i <= 3; i++) { P.push(`<path d="M${100 + i * 28} 10L${100 + i * 28 + 90} 190M${100 + i * 28} 10L${100 + i * 28 - 90} 190"/>`); }
        P.push('<rect x="10" y="10" width="180" height="180" rx="4"/><rect x="40" y="40" width="120" height="120" transform="rotate(45 100 100)"/>'); break;
      case 'leaf':
        P.push('<path d="M100 192C100 140 100 80 100 14"/>');
        for (let i = 0; i < 6; i++) { const y = 170 - i * 24; P.push(`<path d="M100 ${y}C70 ${y - 4} 56 ${y - 24} 52 ${y - 36}C80 ${y - 34} 96 ${y - 18} 100 ${y}Z"/><path d="M100 ${y - 10}C130 ${y - 14} 144 ${y - 34} 148 ${y - 46}C120 ${y - 44} 104 ${y - 28} 100 ${y - 10}Z"/>`); } break;
      case 'stars':
        [[100, 40, 20], [50, 100, 13], [150, 90, 15], [80, 150, 11], [140, 156, 17], [30, 30, 8], [170, 30, 9]].forEach(([x, y, r]) =>
          P.push(`<path d="M${x} ${y - r}L${x + r * .3} ${y - r * .3}L${x + r} ${y}L${x + r * .3} ${y + r * .3}L${x} ${y + r}L${x - r * .3} ${y + r * .3}L${x - r} ${y}L${x - r * .3} ${y - r * .3}Z"/>`)); break;
      case 'waves':
        for (let i = 0; i < 7; i++) { const y = 30 + i * 22; P.push(`<path d="M10 ${y}Q40 ${y - 16} 70 ${y}T130 ${y}T190 ${y}"/>`); } break;
      case 'rings':
        [90, 74, 58, 42, 26].forEach(r => P.push(`<circle cx="100" cy="100" r="${r}"/>`)); rot(16, () => '<circle cx="100" cy="22" r="3.5"/>'); break;
      case 'sun':
        P.push('<circle cx="100" cy="100" r="34"/><circle cx="100" cy="100" r="46"/>'); rot(16, i => `<path d="M100 ${i % 2 ? 36 : 22}V54"/>`); break;
      case 'arch':
        [86, 68, 50, 32].forEach((r, i) => P.push(`<path d="M${100 - r} 190V${100 - 0}A${r} ${r} 0 0 1 ${100 + r} 100V190"/>`)); break;
      case 'heart':
        [1, .72, .46].forEach(s => P.push(`<path transform="translate(100 104) scale(${s}) translate(-100 -100)" d="M100 170C40 128 22 90 38 62C52 38 86 42 100 70C114 42 148 38 162 62C178 90 160 128 100 170Z"/>`)); break;
      case 'diamond':
        [88, 68, 48, 28].forEach(r => P.push(`<path d="M100 ${100 - r}L${100 + r} 100L100 ${100 + r}L${100 - r} 100Z"/>`)); rot(8, () => '<circle cx="100" cy="6" r="3"/>'); break;
      default:
        rot(12, () => '<path d="M100 20C108 52 108 70 100 90C92 70 92 52 100 20Z"/>'); P.push('<circle cx="100" cy="100" r="8"/>');
    }
    /* pathLength lets the CSS "draw" every line in, like a rangoli being traced */
    return `<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P.join('').replace(/<(path|circle|ellipse|rect) /g, '<$1 pathLength="1" ')}</svg>`;
  }
  /* ---------- occasion icons for the sample photos (line art) ---------- */
  const ICONS = {
    rings: '<circle cx="38" cy="60" r="22"/><circle cx="62" cy="60" r="22"/><path d="M50 22l8 10-8 9-8-9z"/>',
    haldi: '<path d="M16 54h68c0 22-15 34-34 34S16 76 16 54z"/><path d="M24 54c4-13 17-19 26-19s22 6 26 19"/><path d="M50 35c-7-8-5-17 0-24 5 7 7 16 0 24z"/><path d="M34 70q16 8 32 0"/>',
    mehendi: '<path d="M32 92V58L24 42c-3-5 4-9 8-4l6 8V20c0-6 9-6 9 0v22V12c0-6 9-6 9 0v30V16c0-6 9-6 9 0v34l6-14c3-5 10-2 8 4L68 68v24"/><circle cx="50" cy="66" r="3.2"/><circle cx="41" cy="77" r="2.2"/><circle cx="59" cy="77" r="2.2"/><circle cx="50" cy="84" r="2"/>',
    sangeet: '<ellipse cx="46" cy="58" rx="30" ry="14"/><path d="M16 58v16c0 9 13 16 30 16s30-7 30-16V58"/><path d="M26 64l10 22M46 72v18M66 64L56 86"/><path d="M66 18v24M66 18l18-5v24"/><circle cx="60" cy="42" r="6"/><circle cx="78" cy="37" r="6"/>',
    pelli: '<path d="M10 24Q50 112 90 24"/><circle cx="22" cy="50" r="7"/><circle cx="34" cy="68" r="7"/><circle cx="50" cy="75" r="7"/><circle cx="66" cy="68" r="7"/><circle cx="78" cy="50" r="7"/><path d="M50 75v14M44 90h12"/>',
    kalash: '<path d="M32 48c-9 9-11 20-6 30 4 8 13 13 24 13s20-5 24-13c5-10 3-21-6-30z"/><path d="M32 48h36M37 38h26v10H37z"/><ellipse cx="50" cy="26" rx="11" ry="13"/><path d="M50 13v26"/><path d="M40 34c-13-6-19-14-21-23 10 2 19 9 21 23zM60 34c13-6 19-14 21-23-10 2-19 9-21 23z"/>',
    reception: '<path d="M22 18h22l-3 30c-1 7-4 11-8 11s-7-4-8-11z"/><path d="M33 59v24M22 84h22"/><path d="M56 18h22l-3 30c-1 7-4 11-8 11s-7-4-8-11z"/><path d="M67 59v24M56 84h22"/><path d="M50 4l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>',
    blessing: '<path d="M50 88C30 72 26 52 35 28l15 20 15-20c9 24 5 44-15 60z"/><path d="M50 48v40"/><path d="M26 36c-8 4-12 12-10 22M74 36c8 4 12 12 10 22"/>',
    groom: '<path d="M33 40c-1-15 7-25 17-25s18 10 17 25z"/><path d="M33 40h34M35 31h30"/><path d="M50 15V6M50 6l4 3"/><circle cx="50" cy="52" r="13"/><path d="M22 94c1-18 12-28 28-28s27 10 28 28"/><path d="M42 68l8 10 8-10"/>',
    bride: '<path d="M26 94c-4-30 0-68 24-76 24 8 28 46 24 76"/><circle cx="50" cy="46" r="14"/><circle cx="50" cy="38" r="2.2"/><path d="M38 40c3-7 21-7 24 0"/><path d="M38 62c3 8 21 8 24 0"/><path d="M32 94c1-12 8-18 18-18s17 6 18 18"/>',
    couple: '<circle cx="36" cy="40" r="12"/><circle cx="64" cy="40" r="12"/><path d="M12 92c2-20 12-28 24-28s22 8 24 28M40 92c2-20 12-28 24-28s22 8 24 28"/>'
  };
  const icon = k => `<svg viewBox="0 0 100 100" fill="currentColor" fill-opacity=".14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k] || ICONS.blessing}</svg>`;
  const evKind = n => /engage|nischit|ring/i.test(n) ? 'rings' : /haldi|turmeric/i.test(n) ? 'haldi' : /mehend|mehand|henna/i.test(n) ? 'mehendi' : /sangeet|music|dance/i.test(n) ? 'sangeet' : /pelli ?kuth|kuthuru|bride/i.test(n) ? 'pelli' : /recept|dinner|party/i.test(n) ? 'reception' : /bless|puja|pooja|griha/i.test(n) ? 'blessing' : 'kalash';
  const M = C.motif || 'mandala';
  const ruleRaw = ({
    line: `<div class="rule rich" aria-hidden="true"><i></i><span class="art">${motif('lotus')}</span><i></i></div>`,
    dots: '<div class="rule rdots" aria-hidden="true"><span>●</span><span>●</span><span>●</span></div>',
    motif: `<div class="rule rmotif" aria-hidden="true"><span class="art">${motif(M)}</span></div>`,
    wave: '<div class="rule rwave" aria-hidden="true"><svg viewBox="0 0 160 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2 7Q12 -2 22 7T42 7T62 7T82 7T102 7T122 7T142 7T158 7"/></svg></div>',
    none: ''
  })[C.div || 'line'];
  const rule = ruleRaw.replace('class="rule', 'class="rv rule');

  /* ---------- dates ---------- */
  const fmt = (d, o) => d.toLocaleDateString('en-IN', o);
  const longDate = fmt(when, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const mapUrl = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
  function ics(title, d, where) {
    const p = n => String(n).padStart(2, '0');
    const f = x => `${x.getFullYear()}${p(x.getMonth() + 1)}${p(x.getDate())}T${p(x.getHours())}${p(x.getMinutes())}00`;
    const end = new Date(d.getTime() + 3 * 36e5);
    const t = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VEVENT', 'SUMMARY:' + title, 'DTSTART:' + f(d), 'DTEND:' + f(end), 'LOCATION:' + where, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(t);
  }

  /* ---------- page ---------- */
  const events = (C.events || []).map(e => ({ ...e, dt: new Date(e.d) }));
  const tileData = [['Engagement', 'rings'], ['Haldi', 'haldi'], ['Mehendi', 'mehendi'], ['Sangeet', 'sangeet'], ['Pelli Kuthuru', 'pelli'], ['Muhurtham', 'kalash'], ['Reception', 'reception'], ['Blessings', 'blessing']];
  const tiles = tileData.map(x => x[0]);
  /* real sample photos (from the template's config): [file, alt text, focus point] */
  const PH = C.photos || null;
  const pimg = (i, kind) => !PH ? null : i === 0 ? PH.hero : kind === 'groom' ? PH.groom : kind === 'bride' ? PH.bride : (PH.tiles && PH.tiles[i - 3]) || null;
  const imgTag = (src, i) => src ? `<img src="../../assets/photos/${esc(src[0])}" alt="${esc(src[1])}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" style="object-position:${esc(src[2] || '50% 30%')}">` : '';
  const photo = (i, big, kind) => `<div class="photo ${big ? 'big' : ''}${pimg(i, kind) ? ' has-img' : ''}" style="--k:${i}">${imgTag(pimg(i, kind), i)}<span class="art">${motif(M)}</span><span class="art art2">${motif(i % 2 ? M : (C.motif2 || M))}</span>${kind ? `<span class="ico">${icon(kind)}</span>` : ''}${big && i === 0 ? `<b class="mono"><span>${esc(g[0])}</span><i>&amp;</i><span>${esc(b[0])}</span></b>` : ''}</div>`;

  const intro = {
    envelope: `<div class="env"><div class="env-back"></div><div class="env-letter"><p class="te">${esc(C.telugu)}</p><b>${esc(g)} &amp; ${esc(b)}</b></div><div class="env-front"></div><div class="env-flap"></div><button type="button" class="seal" aria-label="Open the invitation">${esc(g[0])}${esc(b[0])}</button></div><p class="tap">Tap the seal to open</p>`,
    doors: `<div class="door l"><span class="art">${motif(M)}</span></div><div class="door r"><span class="art">${motif(M)}</span></div><div class="door-mid"><p class="te">${esc(C.telugu)}</p><b>${esc(g)} &amp; ${esc(b)}</b><button type="button" class="btn open-btn">Open invitation</button></div>`,
    curtain: `<div class="cur l"></div><div class="cur r"></div><div class="door-mid"><p class="te">${esc(C.telugu)}</p><b>${esc(g)} &amp; ${esc(b)}</b><button type="button" class="btn open-btn">Raise the curtain</button></div>`,
    seal: `<div class="seal-wrap"><p class="te">${esc(C.telugu)}</p><button type="button" class="seal big" aria-label="Open the invitation"><span>${esc(g[0])}<i>&amp;</i>${esc(b[0])}</span></button><p class="tap">Tap the seal</p></div>`,
    none: ''
  }[B.dataset.intro] || '';

  /* ---------- Indian festive decorations ---------- */
  const D = Object.assign({ toran: 'marigold', lights: false, diya: true, rays: true }, C.deco || {});
  if (D.toran) B.dataset.toran = D.toran;
  if (D.lights) B.dataset.lights = '1';
  // a hanging garland (toran): strands of marigolds, mango leaves or bells that sway gently
  function toran(kind) {
    if (!kind || kind === 'none') return '';
    const counts = [1, 2, 3, 2, 4, 2, 3, 2, 1];
    const cls = kind === 'mango' ? 'lf' : kind === 'bells' ? 'bl' : 'fl';
    return `<div class="toran" aria-hidden="true">${counts.map((n, i) => `<span class="st" style="--d:${(i * .37).toFixed(2)}s">${Array.from({ length: n }, (_, j) => `<b class="dr ${cls}${(i + j) % 3 === 0 ? ' alt' : ''}"></b>`).join('')}</span>`).join('')}</div>`;
  }
  // a string of fairy lights that twinkle in turn
  const lightsHtml = () => `<div class="lights" aria-hidden="true"><svg viewBox="0 0 400 30" preserveAspectRatio="none"><path d="M0 3Q25 30 50 3T100 3T150 3T200 3T250 3T300 3T350 3T400 3"/></svg>${Array.from({ length: 8 }, (_, i) => `<i style="--i:${i};left:${(6.25 + i * 12.5)}%"></i>`).join('')}</div>`;
  const LAMP = C.deco && C.deco.lamp || 'brass';
  const flame = (x, y) => `<g transform="translate(${x} ${y})"><g class="flm"><path class="fo" fill="#ff9d1c" d="M0 0C-9-7-8-19 0-31C8-19 9-7 0 0Z"/><path class="fi" fill="#fff6c8" d="M0 -1C-4-5-4-12 0-19C4-12 4-5 0-1Z"/></g></g>`;
  const LAMPS = {
    brass: { y: 40, b: '<path d="M7 41h46c0 15-10 23-23 23S7 56 7 41z" fill="url(#gB)"/><path d="M53 41c4-2 6-5 6-9-4 2-8 5-9 9z" fill="#c98a1e"/><ellipse cx="30" cy="41" rx="23" ry="3.4" fill="#f3cf72"/><path d="M21 63h18v4H21z" fill="#a8721a"/>' },
    clay: { y: 43, b: '<path d="M6 44h48c-2 13-11 19-24 19S8 57 6 44z" fill="#c4592a"/><path d="M54 44c3-1 5-4 5-7-3 1-6 3-8 7z" fill="#a8431c"/><ellipse cx="30" cy="44" rx="24" ry="3.2" fill="#e0794a"/><circle cx="20" cy="54" r="1.8" fill="#ffd97a"/><circle cx="30" cy="57" r="1.8" fill="#ffd97a"/><circle cx="40" cy="54" r="1.8" fill="#ffd97a"/>' },
    hanging: { y: 44, b: '<path d="M30 0V26M30 26L10 44M30 26L50 44" stroke="#e3b64f" stroke-width="1.5" fill="none"/><circle cx="30" cy="4" r="2.5" fill="#e3b64f"/><path d="M8 45h44c0 13-9 20-22 20S8 58 8 45z" fill="url(#gB)"/><ellipse cx="30" cy="45" rx="22" ry="3.2" fill="#f3cf72"/><circle cx="30" cy="67" r="2.4" fill="#e3b64f"/>' },
    standing: { y: 25, b: '<path d="M12 27h36c0 9-8 14-18 14S12 36 12 27z" fill="url(#gB)"/><ellipse cx="30" cy="27" rx="18" ry="2.8" fill="#f3cf72"/><path d="M27 41h6v17h-6z" fill="#c98a1e"/><circle cx="30" cy="48" r="4" fill="#e3b64f"/><path d="M14 68h32c0-7-7-11-16-11S14 61 14 68z" fill="url(#gB)"/>' },
    lotus: { y: 38, b: '<path d="M30 68C14 66 5 55 3 45c11 1 20 9 27 23z" fill="#ff8fb1"/><path d="M30 68C46 66 55 55 57 45c-11 1-20 9-27 23z" fill="#ff8fb1"/><path d="M30 68C20 60 17 50 22 42c6 6 9 14 8 26z" fill="#ffc2d6"/><path d="M30 68C40 60 43 50 38 42c-6 6-9 14-8 26z" fill="#ffc2d6"/><path d="M13 39h34c0 9-8 15-17 15S13 48 13 39z" fill="url(#gB)"/><ellipse cx="30" cy="39" rx="17" ry="2.6" fill="#f3cf72"/>' }
  };
  function lampSvg(kind) {
    const L = LAMPS[kind] || LAMPS.brass;
    return `<svg viewBox="0 -10 60 80" aria-hidden="true"><defs><linearGradient id="gB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d56b"/><stop offset=".55" stop-color="#d9992a"/><stop offset="1" stop-color="#8a5a12"/></linearGradient><radialGradient id="gG"><stop offset="0" stop-color="#ffd27a" stop-opacity=".75"/><stop offset="1" stop-color="#ff9a00" stop-opacity="0"/></radialGradient></defs><circle class="gl" cx="30" cy="${L.y - 14}" r="26" fill="url(#gG)"/>${L.b}${flame(30, L.y)}<circle class="sk s1" fill="#ffd978" opacity="0" cx="26" cy="${L.y - 24}" r="1.2"/><circle class="sk s2" fill="#ffd978" opacity="0" cx="34" cy="${L.y - 24}" r="1"/><circle class="sk s3" fill="#ffd978" opacity="0" cx="30" cy="${L.y - 24}" r="1.1"/><path class="sm" opacity="0" d="M30 ${L.y - 6}c-6-8 6-12 0-22" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>`;
  }
  const diyaHtml = () => `<span class="diya" role="button" tabindex="0" aria-label="Light or put out the lamp" data-lamp="${LAMP}">${lampSvg(LAMP)}</span>`;
  const decoTop = `${D.lights ? lightsHtml() : ''}${toran(D.toran)}`;
  // split a name into letters so they can drop in one by one
  let li0 = 0;
  const letters = s => String(s).split(' ').map(w => `<span class="w">${[...w].map(ch => `<span class="ch" style="--i:${li0++}">${esc(ch)}</span>`).join('')}</span>`).join(' ');

  const cdBlock = `
    <div class="cd-grid rv" id="cdGrid" role="timer" aria-live="off">
      ${['Days', 'Hours', 'Minutes', 'Seconds'].map(l => `<div class="cd-box"><b data-u="${l}">00</b><span>${l}</span></div>`).join('')}
    </div>
    <p class="cd-done" id="cdDone" hidden>Today is the day — see you there!</p>`;

  const hero = `
  <header class="hero" id="top">
    ${D.rays ? '<span class="rays" aria-hidden="true"></span>' : ''}
    <span class="orn o1" aria-hidden="true">${motif(M)}</span><span class="orn o2" aria-hidden="true">${motif(M)}</span>
    ${decoTop}
    ${D.diya ? `<div class="diyas" aria-hidden="true">${diyaHtml()}${diyaHtml()}</div>` : ''}
    <div class="hero-in">
      <div class="hero-frame">${photo(0, true)}</div>
      <div class="hero-text">
        <p class="te rv">${esc(C.telugu)}</p>
        <p class="eyebrow rv">${esc(C.tagline || 'Together with their families')}</p>
        <h1 aria-label="${esc(g)} and ${esc(b)}"><span class="n1" aria-hidden="true">${letters(g)}</span><span class="amp script" aria-hidden="true">&amp;</span><span class="n2" aria-hidden="true">${letters(b)}</span></h1>
        <p class="when rv">${esc(longDate)}</p>
        <p class="where rv">${esc(C.venue)}</p>
        ${C.cdHero ? `<div class="cd-hero">${cdBlock}</div>` : ''}
        <a class="cue" href="#${(C.order || ['cd', 'couple']).filter(k => !(k === 'cd' && C.cdHero))[0]}" aria-label="Scroll down"><span></span></a>
      </div>
    </div>
  </header>`;

  const cdSec = C.cdHero ? '' : `
  <section class="cd" id="cd"><div class="wrap">
    <p class="eyebrow rv">Counting down to</p><h2 class="rv">The Big Day</h2>${rule}${cdBlock}
  </div></section>`;

  const coupleSec = `
  <section class="couple" id="couple"><div class="wrap">
    <p class="eyebrow rv">Meet the couple</p><h2 class="rv">${esc(C.storyTitle || 'Our Story')}</h2>${rule}
    <div class="duo">
      <article class="who rv"><div class="who-img">${photo(1, false, 'groom')}</div><h3>${esc(g)}</h3><p>${esc(C.groomLine || 'Son of the Family')}</p></article>
      <div class="duo-mid rv" aria-hidden="true"><span class="art">${motif('heart')}</span></div>
      <article class="who rv"><div class="who-img">${photo(2, false, 'bride')}</div><h3>${esc(b)}</h3><p>${esc(C.brideLine || 'Daughter of the Family')}</p></article>
    </div>
    <p class="story rv">${esc(C.story)}</p>
  </div></section>`;

  const evSec = `
  <section class="events" id="events"><div class="wrap">
    <p class="eyebrow rv">Join us for</p><h2 class="rv">The Celebrations</h2>${rule}
    <div class="ev-list">
    ${events.map((e, i) => `
      <article class="ev rv" style="--e:${i}">
        <div class="ev-date"><b>${e.dt.getDate()}</b><span>${fmt(e.dt, { month: 'short' })}</span><small>${fmt(e.dt, { weekday: 'short' })}</small></div>
        <div class="ev-body">
          <h3><i class="ei">${icon(evKind(e.n))}</i>${esc(e.n)}</h3>
          <p class="ev-t">${esc(e.dt.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }))}</p>
          <p class="ev-v">${esc(e.v)}</p>
          <div class="ev-act"><a class="btn sm" target="_blank" rel="noopener" href="${mapUrl(e.v)}">Map</a><a class="btn sm ghost" download="${esc(e.n)}.ics" href="${ics(e.n + ' — ' + g + ' & ' + b, e.dt, e.v)}">Add to calendar</a></div>
        </div>
      </article>`).join('')}
    </div>
  </div></section>`;

  const gallerySec = `
  <section class="gallery" id="gallery"><div class="wrap">
    <p class="eyebrow rv">Moments</p><h2 class="rv">Gallery</h2>${rule}
    <div class="tiles">${tiles.map((t, i) => `<button type="button" class="tile rv" style="--k:${i + 3};--t:${i}" data-i="${i}" aria-label="Open photo: ${t}">${photo(i + 3, false, tileData[i][1])}<em>${t}</em></button>`).join('')}</div>
  </div></section>`;

  const mainEv = events.find(e => /wedding|muhurt|vivaha|pelli(?! ?kuth)|kalyan/i.test(e.n));
  const shareUrl = 'https://wa.me/?text=' + encodeURIComponent(`${g} & ${b} are getting married! Join us on ${longDate} at ${C.venue}. ${location.href.split('?')[0]}`);
  const welcomeSec = `
  <section class="rsvp welcome" id="welcome"><div class="wrap">
    <p class="eyebrow rv">With love &amp; blessings</p><h2 class="rv">Welcome to Our Wedding</h2>${rule}
    ${D.diya ? `<div class="diyas row" aria-hidden="true">${diyaHtml()}${diyaHtml()}${diyaHtml()}</div>` : ''}
    <p class="te rv">సుస్వాగతం</p>
    <p class="blessing rv">${esc(C.blessing || 'With the blessings of our elders, we joyfully welcome you and your family to celebrate our wedding. Your presence and good wishes will make our day complete.')}</p>
    <div class="acts rv">
      <a class="btn" target="_blank" rel="noopener" href="${mapUrl(C.venue)}">Get directions</a>
      <a class="btn ghost" download="Save-the-date.ics" href="${ics(g + ' & ' + b + ' — Wedding', mainEv ? mainEv.dt : when, mainEv ? mainEv.v : C.venue)}">Save the date</a>
      <a class="btn ghost" target="_blank" rel="noopener" href="${shareUrl}">Share on WhatsApp</a>
    </div>
    <p class="comp rv">${esc(C.compliments || 'With best compliments from our families, relatives and friends')}</p>
  </div></section>`;

  const foot = `<footer><p class="script">${esc(g)} &amp; ${esc(b)}</p><p>${esc(C.hashtag || '#WeddingBells')}</p><small>Invitation by MS Albums Photography${PH ? ' · <a href="../../assets/photos/CREDITS.txt" target="_blank" rel="noopener">Sample photo credits</a>' : ''}</small></footer>`;

  /* a gold temple-border band between sections (drawn as a repeating pattern in the accent colour) */
  const accent = (getComputedStyle(document.documentElement).getPropertyValue('--a') || '#c9a24b').trim();
  const bandKind = C.band || (['lotus', 'floral', 'mandala', 'paisley', 'leaf', 'sun'].includes(M) ? 'lotus' : M === 'waves' ? 'scallop' : 'diamond');
  const bandShapes = {
    diamond: "<path d='M11 3L19 11L11 19L3 11Z'/><circle cx='11' cy='11' r='2'/><path d='M26 11h14M33 6v10'/>",
    lotus: "<path d='M20 3C11 8 11 15 20 20C29 15 29 8 20 3Z'/><path d='M3 11h9M28 11h9'/><circle cx='20' cy='11' r='1.6'/>",
    scallop: "<path d='M0 5Q6 17 12 5T24 5'/>"
  };
  const bandW = bandKind === 'scallop' ? 24 : 44;
  const bandSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='${bandW}' height='22' viewBox='0 0 ${bandW} 22' fill='none' stroke='${accent}' stroke-width='1.3' stroke-linecap='round' stroke-linejoin='round'>${bandShapes[bandKind]}</svg>`;
  B.style.setProperty('--band', `url("data:image/svg+xml,${encodeURIComponent(bandSvg)}")`);
  const band = '<div class="band" aria-hidden="true"></div>';
  const order = (C.order || ['cd', 'couple', 'events', 'gallery', 'welcome']).map(k => ({ cd: cdSec, couple: coupleSec, events: evSec, gallery: gallerySec, welcome: welcomeSec, rsvp: welcomeSec }[k])).filter(Boolean).join(band);
  const introDeco = `${D.rays ? '<span class="rays" aria-hidden="true"></span>' : ''}<span class="intro-orn" aria-hidden="true">${motif(M)}</span>${decoTop}`;

  B.innerHTML = `
    ${intro ? `<div class="intro ${B.dataset.intro}" id="intro" role="dialog" aria-label="Open the invitation">${introDeco}${intro}</div>` : ''}
    <div class="prog" id="prog" aria-hidden="true"></div>
    <canvas class="fx" id="fx" aria-hidden="true"></canvas>
    <div class="page"><div class="sheet">${['tl', 'tr', 'bl', 'br'].map(c => `<span class="corner ${c}" aria-hidden="true">${motif(C.cornerMotif || 'floral')}</span>`).join('')}${hero}<div class="rest">${order}${band}${foot}</div></div></div>
    <button type="button" class="music" id="music" aria-pressed="false" aria-label="Play music" hidden>♪</button>
    <div class="lb" id="lb" hidden><button class="lb-x" type="button" aria-label="Close">&times;</button><button class="lb-p" type="button" aria-label="Previous">‹</button><div class="lb-img" id="lbImg"></div><button class="lb-n" type="button" aria-label="Next">›</button><p id="lbCap"></p></div>`;
  if (B.dataset.intro !== 'none') B.classList.add('lock'); else B.classList.add('go');   // 'go' starts the name animation

  /* thin gold progress line along the top while scrolling */
  const prog = $('#prog');
  const onScroll = () => { const h = document.documentElement.scrollHeight - innerHeight; prog.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')'; };
  if (!card) addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- scroll reveal ---------- */
  const rv = $$('.rv');
  if ('IntersectionObserver' in window && !reduce && !card) {
    const seen = new Map();
    rv.forEach(el => { const n = seen.get(el.parentElement) || 0; seen.set(el.parentElement, n + 1); el.style.setProperty('--d', Math.min(n, 6) * 90 + 'ms'); });
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    rv.forEach(el => io.observe(el));
  } else rv.forEach(el => el.classList.add('in'));

  /* pause the endless animations of any section that is off screen */
  if ('IntersectionObserver' in window && !card) {
    const idle = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('idle', !e.isIntersecting)), { rootMargin: '120px' });
    $$('header.hero, main > section, section, footer').forEach(el => idle.observe(el));
  }

  /* ---------- countdown ---------- */
  const cdEls = { Days: $('[data-u=Days]'), Hours: $('[data-u=Hours]'), Minutes: $('[data-u=Minutes]'), Seconds: $('[data-u=Seconds]') };
  function tick() {
    if (!cdEls.Days) return;
    let s = Math.floor((when - Date.now()) / 1000);
    if (s <= 0) { $('#cdGrid').hidden = true; $('#cdDone').hidden = false; return; }
    const v = { Days: Math.floor(s / 86400), Hours: Math.floor(s % 86400 / 3600), Minutes: Math.floor(s % 3600 / 60), Seconds: s % 60 };
    for (const k in v) {
      const t = String(v[k]).padStart(2, '0');
      if (cdEls[k].textContent !== t) {
        cdEls[k].textContent = t;
        if (!reduce) { cdEls[k].classList.remove('flip'); void cdEls[k].offsetWidth; cdEls[k].classList.add('flip'); }
      }
    }
  }
  tick(); if (!card) setInterval(tick, 1000);

  /* ---------- gallery lightbox (swipe + keys) ---------- */
  const lb = $('#lb'); let li = 0, x0 = 0;
  function showLb(i) {
    li = (i + tiles.length) % tiles.length;
    $('#lbImg').innerHTML = photo(li + 3, true, tileData[li][1]); $('#lbCap').textContent = tiles[li] + ' · ' + (li + 1) + ' / ' + tiles.length;
  }
  $$('.tile').forEach(t => t.addEventListener('click', () => { showLb(+t.dataset.i); lb.hidden = false; B.classList.add('lock'); }));
  const closeLb = () => { lb.hidden = true; if (!$('#intro') || $('#intro').classList.contains('gone')) B.classList.remove('lock'); };
  lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.lb-x')) closeLb(); else if (e.target.closest('.lb-p')) showLb(li - 1); else if (e.target.closest('.lb-n')) showLb(li + 1); });
  lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) showLb(li + (d < 0 ? 1 : -1)); }, { passive: true });
  document.addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowRight') showLb(li + 1); if (e.key === 'ArrowLeft') showLb(li - 1); });

  /* ---------- music (only starts after the guest taps) ---------- */
  const mBtn = $('#music'); let audio = null, on = false, fadeT = 0;
  if (!card) {
    audio = new Audio(); audio.loop = true; audio.preload = 'metadata'; audio.volume = 0;
    audio.addEventListener('loadedmetadata', () => { mBtn.hidden = false; }, { once: true });
    audio.src = C.music || '../../assets/music.mp3';
  }
  function fade(to, done) { clearInterval(fadeT); fadeT = setInterval(() => { const d = to - audio.volume; if (Math.abs(d) < .03) { audio.volume = to; clearInterval(fadeT); done && done(); return; } audio.volume = Math.min(1, Math.max(0, audio.volume + Math.sign(d) * .03)); }, 60); }
  function setMusic(v) {
    if (!audio) return; on = v; mBtn.setAttribute('aria-pressed', v); mBtn.setAttribute('aria-label', v ? 'Pause music' : 'Play music'); mBtn.textContent = v ? '❚❚' : '♪';
    if (v) audio.play().then(() => fade(.4)).catch(() => setMusic(false)); else fade(0, () => audio.pause());
  }
  mBtn.addEventListener('click', () => setMusic(!on));

  /* ---------- opening animation ---------- */
  const introEl = $('#intro');
  function openIntro() {
    if (!introEl || introEl.classList.contains('open')) return;
    introEl.classList.add('open'); setMusic(true); B.classList.add('go');
    setTimeout(() => { introEl.classList.add('gone'); B.classList.remove('lock'); window.dispatchEvent(new Event('resize')); }, reduce ? 50 : 1700);
  }
  if (introEl) introEl.addEventListener('click', e => { if (e.target.closest('button, .env, .tap') || B.dataset.intro === 'doors' || B.dataset.intro === 'curtain') openIntro(); });

  /* ---------- scroll: parallax layers + speed of the falling flowers ---------- */
  let vel = 0, lastY = scrollY, pend = false, lastSy = -1;
  const pxEls = $$('.hero, .sheet');            // --sy only on these (setting it on <body> restyled the whole page on every scroll)
  if (!reduce && !card) addEventListener('scroll', () => {
    vel += Math.abs(scrollY - lastY); lastY = scrollY;
    if (!pend) { pend = true; requestAnimationFrame(() => { pend = false; const y = Math.min(scrollY, 1200); if (y === lastSy) return; lastSy = y; pxEls.forEach(el => el.style.setProperty('--sy', y)); }); }
  }, { passive: true });

  /* ---------- falling / floating effects ---------- */
  const cv = $('#fx'), ctx = cv.getContext('2d');
  const css = getComputedStyle(document.documentElement);
  const A = (css.getPropertyValue('--a') || '#c9a24b').trim(), A2 = (css.getPropertyValue('--a2') || A).trim();
  const kind = C.effect || 'none';
  const PAL = {
    petals: ['#f4a9b6', '#f8c8d0', '#e98aa0', '#fbe0e4'], marigold: ['#f5a623', '#e8871e', '#f7c948', '#d96b1a'],
    confetti: [A, A2, '#ffffff', '#f2a7b5', '#7cc6c0'], leaves: ['#7a9a5a', '#a3b87a', '#5f7f46', '#c7a94b'], hearts: ['#e8707f', '#f4a3ae', '#d94f66', '#fbc9d0'],
    sparkles: [A, A2, '#fff4c4'], stars: ['#ffffff', '#fff4c4', A], fireflies: [A, '#fff1a8', '#d8ff9a'], lanterns: ['#ffb347', '#ff9a3c', '#ffd27a'], bubbles: ['#ffffff', A, A2], snow: ['#ffffff', '#e6f0ff'],
    flowers: ['#ffb703', '#fb8500', '#ff5d8f', '#ffffff', '#f9c74f'], jasmine: ['#ffffff', '#fff7df', '#fffbe9'],
    goldrain: ['#f6dc8d', '#e3bd63', '#fff4c4', A], fireworks: ['#ffd166', '#ff5d8f', '#7cf0ff', '#9bff9b', '#ffffff', '#ff9f1c']
  };
  const cols = C.palette || PAL[kind] || [A];
  let W = 0, H = 0, dpr = 1, parts = [], raf = 0, last = 0, fwTimer = 0;
  const fw = [];
  const R = (a, z) => a + Math.random() * (z - a);
  const COUNT = { petals: 18, marigold: 22, confetti: 40, leaves: 16, hearts: 16, sparkles: 34, stars: 60, fireflies: 26, lanterns: 10, bubbles: 22, snow: 60, flowers: 24, jasmine: 30, goldrain: 56, fireworks: 0 };
  const rising = ['hearts', 'lanterns', 'bubbles', 'sparkles'].includes(kind) && kind !== 'sparkles';
  function mk(init) {
    const p = { x: R(0, W), y: init ? R(0, H) : (rising ? H + 30 : -30), s: R(5, 11), v: R(24, 52), sw: R(10, 34), ph: R(0, 6.3), sp: R(.6, 1.5), r: R(0, 6.3), vr: R(-1.6, 1.6), c: cols[(Math.random() * cols.length) | 0], a: R(.5, .95) };
    if (kind === 'confetti') { p.s = R(5, 9); p.v = R(40, 90); p.vr = R(-5, 5); }
    if (kind === 'snow') { p.s = R(1.5, 4); p.v = R(18, 40); p.sw = R(8, 20); }
    if (kind === 'stars') { p.s = R(.8, 2.4); p.v = 0; p.x = R(0, W); p.y = R(0, H); p.sp = R(.5, 2.4); }
    if (kind === 'fireflies') { p.s = R(2, 4.5); p.v = R(-8, 8); p.x = R(0, W); p.y = R(0, H); }
    if (kind === 'sparkles') { p.s = R(3, 7); p.v = R(-14, -4); p.y = R(0, H); }
    if (kind === 'lanterns') { p.s = R(11, 20); p.v = R(14, 28); }
    if (kind === 'bubbles') { p.s = R(4, 14); p.v = R(14, 34); }
    if (kind === 'hearts') { p.s = R(6, 12); p.v = R(18, 36); }
    if (kind === 'jasmine') { p.s = R(4, 7); p.v = R(16, 34); }
    if (kind === 'goldrain') { p.s = R(1.2, 3); p.v = R(34, 80); p.sw = R(4, 12); }
    if (kind === 'flowers') { p.s = R(6, 12); }
    return p;
  }
  function size() { dpr = Math.min(devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); if (!parts.length && kind !== 'none') { const n = Math.round(COUNT[kind] * (W < 600 || (navigator.hardwareConcurrency || 8) <= 4 ? .6 : 1) * (card ? .6 : 1)); parts = Array.from({ length: n }, () => mk(true)); } }
  function draw(p, t) {
    ctx.save(); ctx.translate(p.x, p.y); ctx.globalAlpha = p.a; ctx.fillStyle = p.c; ctx.strokeStyle = p.c;
    const s = p.s;
    switch (kind) {
      case 'petals': case 'marigold': case 'flowers': case 'jasmine':
        ctx.rotate(p.r); ctx.beginPath(); ctx.moveTo(0, -s); ctx.bezierCurveTo(s * .9, -s * .5, s * .7, s * .7, 0, s); ctx.bezierCurveTo(-s * .7, s * .7, -s * .9, -s * .5, 0, -s); ctx.fill();
        if (kind === 'marigold' || kind === 'flowers') { ctx.globalAlpha = p.a * .6; ctx.beginPath(); ctx.arc(0, 0, s * .45, 0, 6.3); ctx.fillStyle = '#fff3c0'; ctx.fill(); } break;
      case 'confetti': ctx.rotate(p.r); ctx.scale(1, Math.abs(Math.sin(t * p.sp * 3 + p.ph)) + .15); ctx.fillRect(-s / 2, -s / 3, s, s * .66); break;
      case 'leaves': ctx.rotate(p.r); ctx.beginPath(); ctx.moveTo(0, -s); ctx.quadraticCurveTo(s * 1.1, 0, 0, s); ctx.quadraticCurveTo(-s * 1.1, 0, 0, -s); ctx.fill(); break;
      case 'hearts': ctx.scale(s / 10, s / 10); ctx.beginPath(); ctx.moveTo(0, 4); ctx.bezierCurveTo(-12, -4, -6, -12, 0, -6); ctx.bezierCurveTo(6, -12, 12, -4, 0, 4); ctx.fill(); break;
      case 'sparkles': { const tw = (Math.sin(t * p.sp * 2 + p.ph) + 1) / 2, r = s * (.4 + tw * .8); ctx.globalAlpha = .15 + tw * .8; ctx.beginPath(); ctx.moveTo(0, -r * 2); ctx.quadraticCurveTo(0, 0, r * 2, 0); ctx.quadraticCurveTo(0, 0, 0, r * 2); ctx.quadraticCurveTo(0, 0, -r * 2, 0); ctx.quadraticCurveTo(0, 0, 0, -r * 2); ctx.fill(); break; }
      case 'stars': ctx.globalAlpha = .25 + (Math.sin(t * p.sp + p.ph) + 1) * .35; ctx.beginPath(); ctx.arc(0, 0, s, 0, 6.3); ctx.fill(); break;
      case 'fireflies': { const g2 = ctx.createRadialGradient(0, 0, 0, 0, 0, s * 5); const al = .25 + (Math.sin(t * p.sp * 1.4 + p.ph) + 1) * .35; g2.addColorStop(0, p.c); g2.addColorStop(1, 'transparent'); ctx.globalAlpha = al; ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(0, 0, s * 5, 0, 6.3); ctx.fill(); break; }
      case 'lanterns': { const gl = ctx.createRadialGradient(0, 0, 0, 0, 0, s * 2.4); gl.addColorStop(0, p.c + 'cc'); gl.addColorStop(1, 'transparent'); ctx.globalAlpha = .55; ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(0, 0, s * 2.4, 0, 6.3); ctx.fill(); ctx.globalAlpha = .9; ctx.fillStyle = p.c; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-s * .6, -s * .8, s * 1.2, s * 1.6, s * .35) : ctx.rect(-s * .6, -s * .8, s * 1.2, s * 1.6); ctx.fill(); break; }
      case 'bubbles': ctx.lineWidth = 1.2; ctx.globalAlpha = p.a * .6; ctx.beginPath(); ctx.arc(0, 0, s, 0, 6.3); ctx.stroke(); ctx.globalAlpha = p.a * .25; ctx.fill(); break;
      case 'snow': ctx.beginPath(); ctx.arc(0, 0, s, 0, 6.3); ctx.fill(); break;
      case 'goldrain': ctx.globalAlpha = .25 + Math.abs(Math.sin(t * p.sp * 3 + p.ph)) * .75; ctx.beginPath(); ctx.arc(0, 0, s, 0, 6.3); ctx.fill(); ctx.globalAlpha *= .25; ctx.beginPath(); ctx.arc(0, 0, s * 2.6, 0, 6.3); ctx.fill(); break;
    }
    ctx.restore();
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, .05); last = now; const t = now / 1000;
    const bs = 1 + Math.min(vel / 35, 3); vel *= .92;
    ctx.clearRect(0, 0, W, H);
    if (kind === 'fireworks') {                         // bursts of coloured sparks
      fwTimer -= dt;
      if (fwTimer <= 0) {
        fwTimer = R(.8, 1.7);
        const bx = R(W * .15, W * .85), by = R(H * .1, H * .5), col = cols[(Math.random() * cols.length) | 0], n = W < 600 ? 22 : 34;
        for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + R(-.1, .1), sp = R(60, 150); fw.push({ x: bx, y: by, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, c: col }); }
      }
      for (let i = fw.length - 1; i >= 0; i--) {
        const q = fw[i]; q.vy += 70 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.life -= dt * .7;
        if (q.life <= 0) { fw.splice(i, 1); continue; }
        ctx.globalAlpha = q.life; ctx.fillStyle = q.c; ctx.beginPath(); ctx.arc(q.x, q.y, 2, 0, 6.3); ctx.fill();
      }
      return;
    }
    for (const p of parts) {
      if (kind === 'stars') { /* fixed twinkle */ }
      else if (kind === 'fireflies') { p.x += Math.sin(t * p.sp + p.ph) * 14 * dt; p.y += Math.cos(t * p.sp * .8 + p.ph) * 10 * dt; }
      else if (kind === 'sparkles') { p.y += p.v * dt * bs; if (p.y < -10) { p.y = H + 10; p.x = R(0, W); } }
      else if (rising) { p.y -= p.v * dt * bs; p.x += Math.sin(t * p.sp + p.ph) * p.sw * dt; if (p.y < -40) Object.assign(p, mk(false)); }
      else { p.y += p.v * dt * bs; p.r += p.vr * dt; p.x += Math.sin(t * p.sp + p.ph) * p.sw * dt; if (p.y > H + 30) Object.assign(p, mk(false)); }
      draw(p, t);
    }
  }
  if (kind !== 'none' && !reduce) {
    size(); addEventListener('resize', size);
    const go = () => { if (!raf && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    if (!card) document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else go(); });
    if (card) { frame(performance.now()); cancelAnimationFrame(raf); raf = 0; } else go();   // thumbnails: paint one still frame only
  } else cv.hidden = true;

  /* ---------- taps: petal bursts, lamps, bells, names, long-press ---------- */
  let burst = () => {}, rain = () => {};
  const vib = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) { /* not supported */ } };
  if (!card && !reduce) {
    const tc = document.createElement('canvas'); tc.className = 'fx tapfx'; tc.setAttribute('aria-hidden', 'true'); B.appendChild(tc);
    const tx = tc.getContext('2d'); let TW = 0, TH = 0, tp = [], tRaf = 0, tLast = 0, rainUntil = 0;
    const tsize = () => { const d = Math.min(devicePixelRatio || 1, 2); TW = innerWidth; TH = innerHeight; tc.width = TW * d; tc.height = TH * d; tx.setTransform(d, 0, 0, d, 0, 0); };
    tsize(); addEventListener('resize', tsize);
    const tcols = [A, A2, '#fff4c4', ...(C.palette || PAL[kind] || [])];
    const shape = ['petals', 'marigold', 'flowers', 'jasmine', 'leaves'].includes(kind) ? 'petal' : kind === 'hearts' ? 'heart' : 'star';
    const add = (x, y, o) => tp.push(Object.assign({ x, y, vx: 0, vy: 0, g: 160, life: 1, dec: R(.5, .9), s: R(4, 9), r: R(0, 6.3), vr: R(-4, 4), c: tcols[(Math.random() * tcols.length) | 0], sh: Math.random() < .35 ? 'star' : shape }, o));
    burst = (x, y, n = 16) => { for (let i = 0; i < n; i++) { const a = R(0, 6.283), v = R(70, 230); add(x, y, { vx: Math.cos(a) * v, vy: Math.sin(a) * v - 70 }); } kick(); };
    rain = ms => { rainUntil = performance.now() + ms; kick(); };
    function kick() { if (!tRaf) { tLast = performance.now(); tRaf = requestAnimationFrame(tstep); } }
    function tstep(now) {
      const dt = Math.min((now - tLast) / 1000, .05); tLast = now;
      if (now < rainUntil) for (let i = 0; i < 2; i++) add(R(0, TW), -12, { vx: R(-30, 30), vy: R(80, 190), g: 30, dec: .22, s: R(6, 11), sh: shape === 'star' ? 'petal' : shape });
      tx.clearRect(0, 0, TW, TH);
      for (let i = tp.length - 1; i >= 0; i--) {
        const p = tp[i]; p.vy += p.g * dt; p.vx *= .985; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; p.life -= p.dec * dt;
        if (p.life <= 0 || p.y > TH + 20) { tp.splice(i, 1); continue; }
        tx.save(); tx.translate(p.x, p.y); tx.rotate(p.r); tx.globalAlpha = Math.min(1, p.life * 1.6); tx.fillStyle = p.c; const z = p.s;
        if (p.sh === 'petal') { tx.beginPath(); tx.moveTo(0, -z); tx.bezierCurveTo(z * .9, -z * .5, z * .7, z * .7, 0, z); tx.bezierCurveTo(-z * .7, z * .7, -z * .9, -z * .5, 0, -z); tx.fill(); }
        else if (p.sh === 'heart') { tx.scale(z / 10, z / 10); tx.beginPath(); tx.moveTo(0, 4); tx.bezierCurveTo(-12, -4, -6, -12, 0, -6); tx.bezierCurveTo(6, -12, 12, -4, 0, 4); tx.fill(); }
        else { tx.beginPath(); tx.moveTo(0, -z * 1.6); tx.quadraticCurveTo(0, 0, z * 1.6, 0); tx.quadraticCurveTo(0, 0, 0, z * 1.6); tx.quadraticCurveTo(0, 0, -z * 1.6, 0); tx.quadraticCurveTo(0, 0, 0, -z * 1.6); tx.fill(); }
        tx.restore();
      }
      if (tp.length || now < rainUntil) tRaf = requestAnimationFrame(tstep); else { tRaf = 0; tx.clearRect(0, 0, TW, TH); }
    }
    // tap anywhere: a little burst
    document.addEventListener('pointerdown', e => {
      if (e.target.closest('a, input, #intro, .lb-p, .lb-n, .lb-x, .music, .diya, .st, .tile, .hero h1')) return;
      burst(e.clientX, e.clientY, 14); vib(8);
    });
    // long-press the couple's photo: a shower of blessings
    let lp = 0;
    const hf = $('.hero-frame');
    if (hf) {
      hf.addEventListener('pointerdown', () => { clearTimeout(lp); lp = setTimeout(() => { rain(3200); vib([30, 40, 30]); }, 550); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => hf.addEventListener(ev, () => clearTimeout(lp)));
    }
    // tap the names: a celebration
    const h1 = $('.hero h1');
    if (h1) { h1.style.cursor = 'pointer'; h1.addEventListener('click', () => {
      const r = h1.getBoundingClientRect(); h1.classList.remove('pop'); void h1.offsetWidth; h1.classList.add('pop'); vib([20, 30, 20, 30, 40]);
      [0, 220, 460].forEach(d => setTimeout(() => burst(r.left + R(.15, .85) * r.width, r.top + R(.2, .8) * r.height, 30), d));
    }); }
    // gallery photo: petals from the tile
    $$('.tile').forEach(t => t.addEventListener('click', () => { const r = t.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 22); vib(10); }));
  }
  // tap a lamp to put it out / light it again
  const toggleLamp = d => {
    const off = d.classList.toggle('off'); vib(off ? 8 : [10, 30, 10]);
    if (!off) { const r = d.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height * .3, 10); }
  };
  document.addEventListener('click', e => { const d = e.target.closest('.diya'); if (d) toggleLamp(d); });
  document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('diya')) { e.preventDefault(); toggleLamp(e.target); } });
  // tap the garland: the bells / flowers swing
  document.addEventListener('click', e => { const st = e.target.closest('.st'); if (!st) return; const tn = st.parentElement; tn.classList.add('ring'); vib([20, 40, 20]); clearTimeout(tn._t); tn._t = setTimeout(() => tn.classList.remove('ring'), 2200); });
})();
