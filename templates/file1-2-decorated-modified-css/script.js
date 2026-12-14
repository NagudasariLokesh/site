'use strict';
if(/[?&]card=1/.test(location.search)){HTMLMediaElement.prototype.play=function(){return Promise.resolve()};addEventListener('load',function(){setTimeout(function(){var i=document.getElementById('intro');if(i)i.click()},500)})}
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- config ---------- */
// Sumuhurtham: early hours of Sunday 12 Dec 2027 (Saturday night), 4 AM IST
const WEDDING_TIME = new Date('2027-12-12T04:00:00+05:30').getTime();
const SONG_SRC = 'assets/song.mp3';
const SONG_VOLUME = 0.7;

/* ---------- music ---------- */
const song = new Audio(SONG_SRC);
song.loop = true; song.preload = 'auto'; song.volume = 0;
const muteBtn = $('#mute');
let fade;
function playSong() {
  song.play().then(() => {
    clearInterval(fade);
    fade = setInterval(() => {
      song.volume = Math.min(SONG_VOLUME, song.volume + 0.05);
      if (song.volume >= SONG_VOLUME) clearInterval(fade);
    }, 120);
    muteBtn.hidden = false;
  }).catch(() => { muteBtn.hidden = false; muteBtn.classList.add('off'); });
}
muteBtn.addEventListener('click', () => {
  if (song.paused) { song.volume = SONG_VOLUME; song.play(); muteBtn.classList.remove('off'); muteBtn.setAttribute('aria-label', 'Pause music'); }
  else { song.pause(); muteBtn.classList.add('off'); muteBtn.setAttribute('aria-label', 'Play music'); }
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) song.pause();
  else if (!muteBtn.classList.contains('off') && !muteBtn.hidden) song.play().catch(() => {});
});

/* ---------- intro ---------- */
const intro = $('#intro');
let opened = false;
function openInvite() {
  if (opened) return; opened = true;
  intro.classList.add('open');
  playSong();
  setTimeout(() => { intro.classList.add('done'); document.body.classList.remove('lock'); startPetals(); }, reduceMotion ? 0 : 1500);
}
intro.addEventListener('click', openInvite);
intro.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openInvite(); } });

/* ---------- scroll reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.15 });
$$('.reveal').forEach(el => io.observe(el));

/* ---------- countdown ---------- */
const pad = n => String(n).padStart(2, '0');
function tick() {
  let diff = Math.max(0, WEDDING_TIME - Date.now());
  const d = Math.floor(diff / 864e5); diff %= 864e5;
  const h = Math.floor(diff / 36e5); diff %= 36e5;
  const m = Math.floor(diff / 6e4);
  const s = Math.floor((diff % 6e4) / 1e3);
  $('#d').textContent = pad(d); $('#h').textContent = pad(h);
  $('#m').textContent = pad(m); $('#s').textContent = pad(s);
}
tick(); setInterval(tick, 1000);

/* ---------- lightbox ---------- */
const lb = $('#lb'), lbImg = $('img', lb), lbCap = $('figcaption', lb);
$$('.zoom').forEach(b => b.addEventListener('click', () => {
  lbImg.src = b.dataset.src; lbImg.alt = b.dataset.cap; lbCap.textContent = b.dataset.cap; lb.hidden = false;
}));
const closeLb = () => { lb.hidden = true; lbImg.removeAttribute('src'); };
lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.lb-x')) closeLb(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) closeLb(); });

/* ---------- falling marigold petals ---------- */
function startPetals() {
  if (reduceMotion) return;
  const cv = $('#petals'), ctx = cv.getContext('2d');
  const colors = ['#f2b632', '#e8870e', '#d9461a', '#e3bd63'];
  let w, h;
  const size = () => { w = cv.width = innerWidth; h = cv.height = innerHeight; };
  size(); addEventListener('resize', size);
  const n = innerWidth < 600 ? 14 : 26;
  const mk = initial => ({
    x: Math.random() * w, y: initial ? Math.random() * h : -20,
    r: 4 + Math.random() * 5, vy: 0.5 + Math.random() * 0.9, vx: -0.3 + Math.random() * 0.6,
    a: Math.random() * 6.28, va: (Math.random() - 0.5) * 0.04, c: colors[Math.random() * colors.length | 0]
  });
  const ps = Array.from({ length: n }, () => mk(true));
  (function frame() {
    if (!document.hidden) {
      ctx.clearRect(0, 0, w, h);
      ps.forEach((p, i) => {
        p.y += p.vy; p.x += p.vx + Math.sin(p.a) * 0.4; p.a += p.va;
        if (p.y > h + 20) ps[i] = mk(false);
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a);
        ctx.fillStyle = p.c; ctx.globalAlpha = 0.8;
        ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, 6.283); ctx.fill();
        ctx.restore();
      });
    }
    requestAnimationFrame(frame);
  })();
}
