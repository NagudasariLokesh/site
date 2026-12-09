// ---- Wedding details (edit these to personalise) ----
const W = {
  bride: 'Bhanu', groom: 'Karthik',
  hashtag: '#BhanuWedsKarthik',
  dateLabel: 'December 6th, 2026',
  muhurthamISO: '2026-12-06T10:35:00+05:30',
  venueName: 'Sri Seetha Rama Kalyana Mandapam',
  venueAddress: 'Malakpet, Hyderabad, Telangana 500062',
  mapsQuery: 'Sri Kalyana Mandapam Malakpet Hyderabad',
};
const EVENT = {
  id: 'muhurtham', title: 'Muhurtham',
  startISO: '2026-12-06T10:35:00+05:30',
  endISO: '2026-12-06T12:30:00+05:30',
  note: 'The sacred ceremony — please be seated by 10:00 AM.',
};

const pad = n => String(n).padStart(2, '0');
const stamp = iso => {
  const d = new Date(iso);
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;
};
const googleUrl = e => 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
  action: 'TEMPLATE',
  text: `${e.title} — ${W.bride} weds ${W.groom}`,
  dates: `${stamp(e.startISO)}/${stamp(e.endISO)}`,
  details: `${W.bride} & ${W.groom} — ${e.title}. ${e.note}`,
  location: `${W.venueName}, ${W.venueAddress}`,
  ctz: 'Asia/Kolkata',
});
function downloadIcs(e) {
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VEVENT',
    `UID:${e.id}-${Date.now()}@wedding-invite`,
    `DTSTAMP:${stamp(new Date().toISOString())}`,
    `DTSTART:${stamp(e.startISO)}`, `DTEND:${stamp(e.endISO)}`,
    `SUMMARY:${e.title} — ${W.bride} weds ${W.groom}`,
    `DESCRIPTION:${W.bride} & ${W.groom} — ${e.title}`,
    `LOCATION:${W.venueName}\\, ${W.venueAddress}`,
    'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  a.download = `${W.bride}-weds-${W.groom}-${e.id}.ics`;
  document.body.appendChild(a); a.click(); a.remove();
  URL.revokeObjectURL(a.href);
}
document.getElementById('heroCal').href = googleUrl(EVENT);
document.getElementById('evGoogle').href = googleUrl(EVENT);
document.getElementById('evIcs').onclick = () => downloadIcs(EVENT);
document.getElementById('dir').href =
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(W.mapsQuery);

// ---- Countdown ----
const target = new Date(W.muhurthamISO).getTime();
const cd = document.getElementById('cd');
const units = ['Days', 'Hours', 'Mins', 'Secs'];
cd.innerHTML = units.map(u =>
  `<div class="card-frame cd-box"><div class="cd-num"><b>00</b></div><span class="cd-lab">${u}</span></div>`).join('');
const nums = [...cd.querySelectorAll('b')];
function tick() {
  const ms = Math.max(0, target - Date.now());
  const vals = [Math.floor(ms / 864e5), Math.floor(ms / 36e5) % 24, Math.floor(ms / 6e4) % 60, Math.floor(ms / 1e3) % 60];
  vals.forEach((v, i) => {
    const t = pad(v);
    if (nums[i].textContent !== t) {
      nums[i].textContent = t;
      nums[i].classList.remove('tick'); void nums[i].offsetWidth; nums[i].classList.add('tick');
    }
  });
}
tick(); setInterval(tick, 1000);

// ---- Scroll reveal ----
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
}), { rootMargin: '0px 0px -60px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ---- Falling petals ----
const colors = ['#e8961c', '#d97706', '#e5b32c'];
const petals = document.getElementById('petals');
for (let c = 0; c < 14; c++) {
  const size = 9 + (c * 5 % 9), hue = c % 3, s = document.createElement('span');
  s.style.cssText = `left:${(c * 97 + 13) % 100}%;width:${size}px;height:${size * 1.25}px;` +
    `background:radial-gradient(circle at 35% 30%,${colors[hue]},${colors[(hue + 1) % 3]});` +
    `animation:petal-fall ${9 + (c * 2.13 % 7)}s linear ${-(c * 1.37 % 9)}s infinite`;
  petals.appendChild(s);
}

// ---- Footer marquee ----
const line = Array(6).fill(`${W.hashtag} ✦ ${W.dateLabel} ✦ `).join('');
document.getElementById('marquee').innerHTML = `<span>${line}</span><span>${line}</span>`;
