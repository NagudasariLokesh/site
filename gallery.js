'use strict';

/* ==========================================================
   EDIT THIS BLOCK — your studio details.
   Leave a value as '' to hide that button.
   ========================================================== */
const STUDIO = {
  name: 'MS Albums Photography',
  whatsapp: '918179775966',                          // digits only, with country code (91 = India)
  phone: '+91 81797 75966',                          // shown as a Call button
  // SAMPLE DATA — replace the values below with your real details.
  instagram: 'https://instagram.com/your_studio',    // full link to your page
  email: 'hello@example.com',
  location: 'Your City, Andhra Pradesh'
};

/* ==========================================================
   SETTINGS
   ========================================================== */
const SETTINGS = {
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
    desc: 'Maroon and gold temple-arch photo frames, toranam, a Telugu blessing and falling marigold petals.',
    features: ['Temple-arch photo frames', 'Telugu blessing & traditional wording', 'Live countdown to the muhurtham', 'Events with maps & add-to-calendar', 'Photo gallery with zoom', 'Background music with mute button'] },
  { folder: 'file1-2-decorated-modified-css', title: 'Maroon & Gold — With Decorations', style: 'Maroon & Gold', tags: 'Telugu · Decorated', status: 'live',
    desc: 'The traditional design with ten decoration images: banana trees, hanging garlands, Rama–Sita, kolam border and an elephant with lotus.',
    features: ['Everything in the traditional design', 'Banana-leaf gates and hanging garlands', 'Rama–Sita and kolam artwork', 'Elephant with lotus footer'] },
  { folder: 'file1-1-first-one', title: 'Maroon & Gold — Simple', style: 'Maroon & Gold', tags: 'Telugu · Temple style', status: 'live',
    desc: 'A simpler take on the traditional design, without the extra decoration artwork.',
    features: ['Temple-arch photo frames', 'Telugu blessing', 'Countdown, events and gallery', 'Background music'] },
  { folder: 'invitation-working-copy-uncommitted', title: 'Emerald & Gold — Photo Curtains', style: 'Emerald & Gold', tags: 'Scratch card · Countdown', status: 'live',
    desc: 'Dark emerald and gold: photo curtains that open, a scratch-to-reveal date card, countdown, event timeline and a gallery with lightbox.',
    features: ['Photo curtains opening animation', 'Scratch-to-reveal date card', 'Live countdown', 'Event timeline with maps & calendar', 'Gallery with lightbox', 'Background music'] },
  { folder: 'malli-3-added-bg-images', title: 'Emerald & Gold — With Background Art', style: 'Emerald & Gold', tags: 'Mandala · Garland art', status: 'live',
    desc: 'Emerald and gold with mandala, garland and other ornamental background art.',
    features: ['Everything in the emerald design', 'Mandala and garland background art'] },
  { folder: 'malli-2-made-some-changes', title: 'Emerald & Gold — Classic', style: 'Emerald & Gold', tags: 'Scratch card · Countdown', status: 'live',
    desc: 'Emerald and gold with photo curtains, a scratch-to-reveal card, countdown and gallery.',
    features: ['Photo curtains opening animation', 'Scratch-to-reveal date card', 'Live countdown', 'Event timeline with maps & calendar', 'Gallery with lightbox'] },
  { folder: 'malli-1-wedding-invitation', title: 'Emerald & Gold — Simple', style: 'Emerald & Gold', tags: 'Scratch card · Countdown', status: 'live',
    desc: 'A simpler emerald and gold design with photo curtains and a scratch-to-reveal card.',
    features: ['Photo curtains and scratch card', 'Countdown, events and gallery', 'Background music'] },
  { folder: 'template-3', title: 'Sage & Gold — Animated', style: 'Sage & Gold', tags: 'Floral gate · Scratch card', status: 'live',
    desc: 'A floral ribbon gate, scratch-to-reveal date card, live countdown, event cards with maps and a photo gallery.',
    features: ['Floral ribbon gate', 'Scratch-to-reveal date card', 'Live countdown', 'Event cards with maps & calendar', 'Photo gallery', 'Background music'] },
  { folder: 'template-1', title: 'Sage & Gold — Original', style: 'Sage & Gold', tags: 'Single page · Lightweight', status: 'live',
    desc: 'A light, fast single-page design with countdown, events and gallery.',
    features: ['Everything in one lightweight page', 'Countdown, events and gallery'] },
  { folder: 'wedding-bhanu-karthik', title: 'Bhanu & Karthik — Shubha Muhurtham', style: 'Cream & Maroon', tags: 'Traditional · Couple photo', status: 'live',
    desc: 'A separate traditional template with its own couple photo, garland, mandap footer and textured cream background.',
    features: ['Couple photo hero', 'Garland and mandap artwork', 'Cream and maroon traditional look'] },
  /*NEW-TEMPLATES-START*/
  { folder: "t13-royal-navy", title: "Royal Navy & Gold — Maharaja", style: "Royal & Gold", tags: "Golden bells · Gold rain · Doors", status: 'live',
    desc: "A maharaja-style night: deep navy with gold zari, a garland of golden bells, flickering diyas, a rotating sunburst, falling gold dust and a double-door opening.",
    features: ["Double-door opening animation", "Shower of gold dust", "Hanging golden bells", "Tap-to-light diya lamps", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t14-blush-rosegold", title: "Rani Pink & Gold", style: "Colourful", tags: "Marigold toran · Falling flowers · Envelope", status: 'live',
    desc: "Festive rani-pink and gold zari with a hanging marigold garland, flickering diyas, falling flowers and an envelope that opens with a golden seal.",
    features: ["Envelope-opening animation", "Falling flowers", "Hanging marigold garland", "Tap-to-light diya lamps", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t15-peacock-teal", title: "Peacock Teal & Copper — Fairy Lights", style: "Colourful", tags: "Fairy lights · Mango leaves · Curtains", status: 'live',
    desc: "Rich peacock teal with copper and gold, twinkling fairy lights, a mango-leaf toran, fireflies and a theatre-curtain opening.",
    features: ["Curtain-raise opening animation", "Glowing fireflies", "Mango-leaf toran", "Tap-to-light diya lamps & twinkling lights", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t16-ivory-sage", title: "Ivory & Kumkum Red — Classic", style: "Traditional", tags: "Marigold toran · Marigold petals · Wax seal", status: 'live',
    desc: "Classic ivory and kumkum red with gold, a marigold garland, flickering diyas and falling marigold petals — the look of a traditional Telugu wedding card.",
    features: ["Wax-seal opening animation", "Falling marigold petals", "Hanging marigold garland", "Tap-to-light diya lamps", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t17-wine-rose", title: "Wine & Gold — Bridal Night", style: "Dark & Dramatic", tags: "Marigold toran · Wax seal · Flowers", status: 'live',
    desc: "Deep wine and burnished gold with a bold poster heading, hanging marigolds, flickering diyas, falling flowers and a wax-seal opening.",
    features: ["Wax-seal opening animation", "Falling flowers", "Hanging marigold garland", "Tap-to-light diya lamps", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t18-art-deco-black", title: "Black & Gold — Royal Fireworks", style: "Dark & Dramatic", tags: "Fairy lights · Fireworks · Doors", status: 'live',
    desc: "Black and gold glamour: strings of fairy lights, fireworks bursting across the page, flickering diyas and a double-door opening.",
    features: ["Double-door opening animation", "Fireworks", "Gold ornamental border", "Tap-to-light diya lamps & twinkling lights", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t19-terracotta-boho", title: "Rajasthani Sunset — Orange & Pink", style: "Colourful", tags: "Marigold toran · Marigold petals · Doors", status: 'live',
    desc: "A Rajasthani sunset of burnt orange, hot pink and gold with a full-height photo panel, a marigold garland, diyas and falling marigolds.",
    features: ["Double-door opening animation", "Falling marigold petals", "Hanging marigold garland", "Tap-to-light diya lamps", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t20-lavender-silver", title: "Royal Purple & Gold", style: "Royal & Gold", tags: "Golden bells · Fairy lights · Envelope", status: 'live',
    desc: "Regal purple with gold, golden bells, twinkling lights, sparkling gold dust and an envelope opening — a palace-evening look.",
    features: ["Envelope-opening animation", "Twinkling gold sparkles", "Hanging golden bells", "Tap-to-light diya lamps & twinkling lights", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t21-haldi-yellow", title: "Haldi Yellow — Turmeric Morning", style: "Colourful", tags: "Marigold toran · Marigold petals · Wax seal", status: 'live',
    desc: "A sunny turmeric-and-maroon design for the haldi and pelli kuthuru — marigold garlands, diyas, falling marigolds and a wax-seal opening.",
    features: ["Wax-seal opening animation", "Falling marigold petals", "Hanging marigold garland", "Tap-to-light diya lamps", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t22-mehendi-green", title: "Mehendi Green & Gold", style: "Colourful", tags: "Mango leaves · Falling leaves · Curtains", status: 'live',
    desc: "Deep mehendi green with antique gold, a mango-leaf toran, paisley art, falling leaves and a curtain-raise opening.",
    features: ["Curtain-raise opening animation", "Drifting leaves", "Mango-leaf toran", "Tap-to-light diya lamps", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t23-sky-pastel", title: "Sindoor Red & Gold — Vivaha", style: "Traditional", tags: "Marigold toran · Jasmine petals · Envelope", status: 'live',
    desc: "Sindoor red and gold in an editorial layout with a marigold garland, flickering diyas and falling white jasmine petals.",
    features: ["Envelope-opening animation", "Falling jasmine petals", "Hanging marigold garland", "Tap-to-light diya lamps", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t24-coral-sunset", title: "Peach & Maroon — Sandhya", style: "Colourful", tags: "Marigold toran · Falling flowers · Doors", status: 'live',
    desc: "Warm peach and maroon with gold — a full-height photo panel, a marigold garland, diyas, falling flowers and a double-door opening.",
    features: ["Double-door opening animation", "Falling flowers", "Hanging marigold garland", "Tap-to-light diya lamps", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t25-teal-coral-modern", title: "Turquoise & Pink — Rajasthani Turban", style: "Colourful", tags: "Fairy lights · Confetti · Curtains", status: 'live',
    desc: "Bright turquoise, hot pink and gold with big poster type, fairy lights, a garland and a burst of festive confetti.",
    features: ["Curtain-raise opening animation", "Confetti burst", "Hanging marigold garland", "Tap-to-light diya lamps & twinkling lights", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t26-mono-editorial", title: "Ivory, Maroon & Gold — Minimal Royal", style: "Traditional", tags: "Golden bells · Gold dust · Wax seal", status: 'live',
    desc: "A calm, royal editorial design in ivory with maroon text and gold lines, golden bells, flickering diyas and drifting gold sparkles.",
    features: ["Wax-seal opening animation", "Twinkling gold sparkles", "Hanging golden bells", "Tap-to-light diya lamps", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t27-forest-botanical", title: "Forest Green & Gold — Vana Vivaha", style: "Nature & Boho", tags: "Fairy lights · Mango leaves · Fireflies", status: 'live',
    desc: "Deep forest green with gold — fairy lights, a mango-leaf toran, glowing fireflies, flickering diyas and an envelope opening.",
    features: ["Envelope-opening animation", "Glowing fireflies", "Mango-leaf toran", "Tap-to-light diya lamps & twinkling lights", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t28-plum-gold", title: "Plum & Gold — Royal Night", style: "Royal & Gold", tags: "Golden bells · Fairy lights · Gold rain", status: 'live',
    desc: "Opulent plum and gold with golden bells, twinkling lights, falling gold dust, a diamond motif, a polaroid timeline and a wax-seal opening.",
    features: ["Wax-seal opening animation", "Shower of gold dust", "Hanging golden bells", "Tap-to-light diya lamps & twinkling lights", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t29-ruby-kanchi", title: "Ruby Red & Zari — Kanchipuram", style: "Traditional", tags: "Marigold toran · Marigold petals · Doors", status: 'live',
    desc: "A kanchipuram-silk inspired ruby red and zari gold design in a printed-card frame, with a hanging marigold garland, diyas, falling marigolds and a temple-door opening.",
    features: ["Double-door opening animation", "Falling marigold petals", "Hanging marigold garland", "Tap-to-light diya lamps", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t30-ocean-aqua", title: "Sea Green & Gold — Coastal", style: "Nature & Boho", tags: "Mango leaves · Fairy lights · Jasmine", status: 'live',
    desc: "Deep sea-green with gold for a coastal wedding — fairy lights, a mango-leaf garland, flickering diyas, falling jasmine and a curtain opening.",
    features: ["Curtain-raise opening animation", "Falling jasmine petals", "Mango-leaf toran", "Tap-to-light diya lamps & twinkling lights", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t31-magenta-sangeet", title: "Magenta Sangeet Night", style: "Colourful", tags: "Fairy lights · Fireworks · Wax seal", status: 'live',
    desc: "A party-ready magenta and gold sangeet design with big poster type, fairy lights, fireworks and a wax-seal opening.",
    features: ["Wax-seal opening animation", "Fireworks", "Gold ornamental border", "Tap-to-light diya lamps & twinkling lights", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t32-vintage-parchment", title: "Antique Gold — Heritage", style: "Traditional", tags: "Golden bells · Gold rain · Envelope", status: 'live',
    desc: "A heritage card in antique gold and brown with golden bells, flickering diyas, falling gold dust and an envelope opening.",
    features: ["Envelope-opening animation", "Shower of gold dust", "Hanging golden bells", "Tap-to-light diya lamps", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t33-copper-charcoal", title: "Bronze & Maroon — Heritage Night", style: "Dark & Dramatic", tags: "Fairy lights · Golden bells · Doors", status: 'live',
    desc: "Dark maroon-brown with bronze and gold, a full-height photo panel, fairy lights, golden bells and softly glowing lights.",
    features: ["Double-door opening animation", "Glowing fireflies", "Hanging golden bells", "Tap-to-light diya lamps & twinkling lights", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t34-mint-gold", title: "Pista Green & Gold", style: "Nature & Boho", tags: "Mango leaves · Falling flowers · Envelope", status: 'live',
    desc: "Traditional pista green and gold on a light page, a mango-leaf toran, diyas, falling flowers, a polaroid timeline and an envelope opening.",
    features: ["Envelope-opening animation", "Falling flowers", "Mango-leaf toran", "Tap-to-light diya lamps", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t35-indigo-starry", title: "Indigo & Gold — Starry Night", style: "Dark & Dramatic", tags: "Fairy lights · Twinkling stars · Doors", status: 'live',
    desc: "A celestial indigo night with golden stars, strings of fairy lights, a rotating sunburst and a double-door opening.",
    features: ["Double-door opening animation", "Twinkling stars", "Gold ornamental border", "Tap-to-light diya lamps & twinkling lights", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t36-peach-blossom", title: "Lotus Pink & Gold", style: "Colourful", tags: "Marigold toran · Falling flowers · Curtains", status: 'live',
    desc: "Soft lotus pink with deep magenta and gold, a hanging garland, flickering diyas, falling flowers and a curtain-raise opening.",
    features: ["Curtain-raise opening animation", "Falling flowers", "Hanging marigold garland", "Tap-to-light diya lamps", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t37-saffron-temple", title: "Saffron & Green — Temple Wedding", style: "Traditional", tags: "Marigold toran · Marigold petals · Doors", status: 'live',
    desc: "Auspicious saffron and temple green on cream, bold poster-style names, a marigold garland, diyas and a temple-door opening.",
    features: ["Double-door opening animation", "Falling marigold petals", "Hanging marigold garland", "Tap-to-light diya lamps", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t38-champagne-luxe", title: "Champagne, Gold & Wine", style: "Royal & Gold", tags: "Golden bells · Gold rain · Wax seal", status: 'live',
    desc: "Elegant champagne and gold with wine accents, golden bells, flickering diyas, falling gold dust and a wax-seal opening.",
    features: ["Wax-seal opening animation", "Shower of gold dust", "Hanging golden bells", "Tap-to-light diya lamps", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t39-red-rose-garden", title: "Bridal Red & Gold", style: "Traditional", tags: "Marigold toran · Falling flowers · Curtains", status: 'live',
    desc: "Bridal red and gold with a hanging marigold garland, flickering diyas, a sunburst, falling flowers and a curtain-raise opening.",
    features: ["Curtain-raise opening animation", "Falling flowers", "Hanging marigold garland", "Tap-to-light diya lamps", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t40-grey-blush-modern", title: "Charcoal & Rose Gold — Evening", style: "Dark & Dramatic", tags: "Fairy lights · Sparkles · Wax seal", status: 'live',
    desc: "A dark charcoal evening with rose gold, a full-height photo panel, twinkling fairy lights, flickering diyas and drifting sparkles.",
    features: ["Wax-seal opening animation", "Twinkling gold sparkles", "Gold ornamental border", "Tap-to-light diya lamps & twinkling lights", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t41-sunflower-rustic", title: "Marigold Orange & Maroon", style: "Colourful", tags: "Marigold toran · Falling marigolds · Envelope", status: 'live',
    desc: "A festive marigold-orange and maroon printed card with a hanging garland, flickering diyas, falling marigolds and taped photos.",
    features: ["Envelope-opening animation", "Falling marigold petals", "Hanging marigold garland", "Tap-to-light diya lamps", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] },
  { folder: "t42-pearl-white-gold", title: "Ivory & Gold — Heritage", style: "Royal & Gold", tags: "Golden bells · Gold rain · Envelope", status: 'live',
    desc: "Warm ivory and old gold with golden bells, flickering diyas, a polaroid timeline, falling gold dust and an envelope opening.",
    features: ["Envelope-opening animation", "Shower of gold dust", "Hanging golden bells", "Tap-to-light diya lamps", "Live countdown to the wedding", "Events with maps & add-to-calendar", "Photo gallery with swipe & zoom", "Sample bride, groom & ceremony photos", "Tap effects: petal bursts, lamps, bells", "Welcome message, save-the-date & WhatsApp share", "Background music with mute button"] }
  /*NEW-TEMPLATES-END*/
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

/* load a preview WITHOUT adding a browser history entry, so Back leaves the page
   instead of stepping back through previews (setting iframe.src would add one) */
function showIn(f, url) {
  f.dataset.now = url;
  if (f.contentWindow) f.contentWindow.location.replace(new URL(url, location.href).href);
}

/* ---------- lazy-load card previews ---------- */
/* previews load one at a time (never all at once while scrolling) and unload when far away */
const loadQ = []; let loading = false;
function nextLoad() {
  if (loading) return;
  const f = loadQ.shift(); if (!f) return;
  if (f.dataset.now === f.dataset.src) return nextLoad();
  loading = true;
  const done = () => { clearTimeout(t); f.removeEventListener('load', done); setTimeout(() => { loading = false; nextLoad(); }, 120); };
  const t = setTimeout(done, 1500);
  f.addEventListener('load', done); showIn(f, f.dataset.src);
}
const lazy = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
  const f = e.target.querySelector('iframe');
  if (!f) return;
  if (e.isIntersecting) { if (f.dataset.now !== f.dataset.src && !loadQ.includes(f)) { loadQ.push(f); nextLoad(); } }
  else {
    const i = loadQ.indexOf(f); if (i > -1) loadQ.splice(i, 1);                     // scrolled past before it loaded: skip it
    if (f.dataset.now && f.dataset.now !== 'about:blank') showIn(f, 'about:blank');   // free memory
  }
}), { rootMargin: '150px' }) : null;

/* ---------- state ---------- */
const params = new URLSearchParams(location.search);
const wanted = params.get('style');
const state = { style: TEMPLATES.some(t => t.style === wanted) ? wanted : 'All', hideDrafts: SETTINGS.hideDraftsByDefault };
let visible = [];

function filtered() {
  return TEMPLATES.filter(t => (state.style === 'All' || t.style === state.style) && (!state.hideDrafts || isLive(t)));
}

/* ---------- chips ---------- */
function buildChips() {
  const wrap = $('#chips');
  if (!wrap) return;
  const styles = ['All', ...new Set(TEMPLATES.map(t => t.style))];
  wrap.innerHTML = styles.map(s => `<button type="button" class="chip" data-style="${esc(s)}" aria-pressed="${s === state.style}">${esc(s)}</button>`).join('');
  wrap.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    state.style = b.dataset.style;
    $$('.chip', wrap).forEach(c => c.setAttribute('aria-pressed', c === b));
    renderGrid();
  });
}

/* ---------- grid ---------- */
function cardHtml(t) {
  const badgeCls = t.status === 'broken' ? 'bad' : t.status === 'duplicate' ? 'dup' : t.badge === 'New' ? 'new' : '';
  return `
  <article class="card${isLive(t) ? '' : ' is-bad'}" data-folder="${esc(t.folder)}">
    <div class="shot" role="button" tabindex="0" data-open="${esc(t.folder)}" aria-label="Preview ${esc(t.title)}">
      ${t.badge ? `<span class="badge ${badgeCls}">${esc(t.badge)}</span>` : ''}
      ${t.noPreview
        ? '<div class="ph"><span aria-hidden="true">▶</span><b>Tap to preview</b><small>Opens in a phone</small></div>'
        : !/^t\d\d-/.test(t.folder)
        ? `<img class="thumb" src="assets/thumbs/${esc(t.folder)}.jpg" alt="${esc(t.title)} preview" loading="lazy" width="390" height="844">`
        : `<div class="zoom"><iframe data-src="${esc(tplUrl(t))}?card=1" title="${esc(t.title)} preview" tabindex="-1" aria-hidden="true"></iframe></div>`}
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
  if (!grid) return;
  visible = filtered();
  grid.innerHTML = visible.map(cardHtml).join('');
  $$('.shot', grid).forEach(box => { watchFit(box); if (lazy) lazy.observe(box); else { const f = $('iframe', box); if (f) showIn(f, f.dataset.src); } });
  $('#empty').hidden = visible.length > 0;
  const drafts = TEMPLATES.filter(t => !isLive(t)).length;
  $('#resultCount').textContent = `Showing ${visible.length} of ${TEMPLATES.length} designs` + (drafts && !state.hideDrafts ? ` · ${drafts} marked as draft or duplicate` : '');
}

const grid = $('#grid');
if (grid) grid.addEventListener('click', e => {
  const open = e.target.closest('[data-open]');
  if (open) { openModal(open.dataset.open); return; }
  const pick = e.target.closest('[data-pick]');
  if (pick && !pick.disabled) pickTemplate(pick.dataset.pick);
});
if (grid) grid.addEventListener('keydown', e => {
  const shot = e.target.closest('.shot');
  if (shot && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openModal(shot.dataset.open); }
});

/* ---------- order form: choose a design ---------- */
const fTemplate = $('#fTemplate');
if (fTemplate) fTemplate.innerHTML = '<option value="">Not sure yet — suggest one for me</option>' +
  TEMPLATES.filter(isLive).map(t => `<option value="${esc(t.folder)}">${esc(t.title)}</option>`).join('');

function pickTemplate(folder) {
  if (!fTemplate) {                  // templates page: go to the order form on the home page
    const url = 'index.html?design=' + encodeURIComponent(folder) + '#order';
    if (history.state && history.state.preview) location.replace(url); else location.href = url;
    return;
  }
  closeModal();
  fTemplate.value = folder;
  $('#order').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  setTimeout(() => $('#fGroom').focus({ preventScroll: true }), reduceMotion ? 0 : 600);
}

/* arriving from the templates page with a design already chosen */
if (fTemplate && TEMPLATES.some(t => t.folder === params.get('design') && isLive(t))) fTemplate.value = params.get('design');

/* package buttons -> form */
$$('[data-pkg]').forEach(a => a.addEventListener('click', () => { $('#fPackage').value = a.dataset.pkg; }));

/* ---------- preview modal ---------- */
const modal = $('#modal'), mFrame = $('#mFrame');
let current = null, lastFocus = null;

function openModal(folder, dir = 0) {
  const t = TEMPLATES.find(x => x.folder === folder); if (!t) return;
  current = t;
  if (modal.hidden) {
    lastFocus = document.activeElement; music.suspend();
    history.pushState({ preview: true }, '');      // so Back / swipe-back closes the preview
  }
  modal.classList.toggle('slide-l', false); modal.classList.toggle('slide-r', false);
  if (dir && !reduceMotion) { void modal.offsetWidth; modal.classList.add(dir > 0 ? 'slide-l' : 'slide-r'); }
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
  modal.hidden = false;
  showIn(mFrame, tplUrl(t));
  document.body.classList.add('noscroll');
  watchFit($('#mScreen'));
  requestAnimationFrame(() => fit($('#mScreen')));
  $('.modal-x', modal).focus();
}

function closeModal(fromBack) {
  if (!modal || modal.hidden) return;
  showIn(mFrame, 'about:blank');     // stops the music inside the preview
  modal.hidden = true;
  if (!fromBack && history.state && history.state.preview) history.back();   // drop the entry openModal added
  document.body.classList.remove('noscroll');
  modal.classList.toggle('zoomed', false); modal.classList.toggle('slide-l', false); modal.classList.toggle('slide-r', false);
  $('#mZoom').setAttribute('aria-pressed', 'false');
  music.resume();
  current = null;
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}

function step(dir) {
  const list = visible.length ? visible : TEMPLATES;
  if (!current) return;
  const i = list.indexOf(current);
  const next = list[(i + dir + list.length) % list.length];
  openModal(next.folder, dir);
}

if (modal) {
  /* lightbox: zoom toggle + swipe between designs */
  $('#mZoom').addEventListener('click', e => {
    const on = modal.classList.toggle('zoomed');
    e.currentTarget.setAttribute('aria-pressed', on);
  });
  (function () {
    const box = $('.modal-box', modal);
    let x0 = 0, y0 = 0, t0 = 0, mx = null;
    box.addEventListener('touchstart', e => { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; t0 = Date.now(); }, { passive: true });
    box.addEventListener('touchend', e => {
      const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5 && Date.now() - t0 < 700) step(dx < 0 ? 1 : -1);
    }, { passive: true });
    /* mouse drag also works on the info panel */
    box.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && !e.target.closest('button,a')) mx = e.clientX; });
    box.addEventListener('pointerup', e => {
      if (mx === null) return;
      const dx = e.clientX - mx; mx = null;
      if (Math.abs(dx) > 90) step(dx < 0 ? 1 : -1);
    });
  })();

  addEventListener('popstate', () => closeModal(true));
  addEventListener('pageshow', e => { if (e.persisted) closeModal(true); });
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
}

/* ---------- order form: send on WhatsApp ---------- */
const form = $('#orderForm');
if (form) {
  const formError = $('#formError'), formNote = $('#formNote');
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
}

/* ---------- home: one tile per style, linking to the filtered templates page ---------- */
const moods = $('#moods');
if (moods) {
  const ICONS = { 'Maroon & Gold': '🪔', 'Emerald & Gold': '🌿', 'Sage & Gold': '🌸', 'Cream & Maroon': '💍', 'Royal & Gold': '👑', 'Colourful': '🎉', 'Traditional': '🛕', 'Dark & Dramatic': '🎆', 'Nature & Boho': '🍃' };
  moods.innerHTML = [...new Set(TEMPLATES.map(t => t.style))].map(s => {
    const n = TEMPLATES.filter(t => t.style === s).length;
    return `<a class="mood reveal" href="templates.html?style=${encodeURIComponent(s)}"><span aria-hidden="true">${ICONS[s] || '✦'}</span><b>${esc(s)}</b><small>${n} design${n > 1 ? 's' : ''}</small></a>`;
  }).join('');
}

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
  /* stagger siblings so cards slide up one after another */
  const seen = new Map();
  $$('.reveal').forEach(el => {
    const n = seen.get(el.parentElement) || 0;
    seen.set(el.parentElement, n + 1);
    el.style.setProperty('--i', Math.min(n, 6));
    io.observe(el);
  });
} else {
  $$('.reveal').forEach(el => el.classList.add('in'));
}

/* ---------- contact buttons / footer ---------- */
const cb = $('#contactBtns');
const addBtn = (label, href, fill) => {
  if (!cb) return;                 // contact box is on the home page only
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
if (STUDIO.location) $('#footSub').textContent = STUDIO.location;
$('#year').textContent = new Date().getFullYear();
if ($('#statCount')) $('#statCount').textContent = TEMPLATES.length;

/* floating WhatsApp + call buttons */
if (STUDIO.whatsapp || STUDIO.phone) {
  const wa = $('#fabWa'), call = $('#fabCall');
  if (STUDIO.whatsapp) wa.href = 'https://wa.me/' + STUDIO.whatsapp + '?text=' + encodeURIComponent(`Hi ${STUDIO.name}, I would like to know more about your wedding invitation websites.`); else wa.hidden = true;
  if (STUDIO.phone) call.href = 'tel:' + STUDIO.phone.replace(/\s/g, ''); else call.hidden = true;
  $('#floatContact').hidden = false;
}

/* ---------- background music (starts only when the visitor taps the button) ---------- */
const MUSIC_SRC = 'assets/music.mp3';
const music = (function () {
  const btn = $('#musicBtn');
  const a = new Audio();
  a.loop = true; a.preload = 'metadata'; a.volume = 0;
  let wanted = false, resumeAfter = false, fadeTimer = 0;
  const TARGET = 0.35;
  function fade(to, done) {
    clearInterval(fadeTimer);
    fadeTimer = setInterval(() => {
      const d = to - a.volume;
      if (Math.abs(d) < 0.03) { a.volume = to; clearInterval(fadeTimer); if (done) done(); return; }
      a.volume = Math.min(1, Math.max(0, a.volume + Math.sign(d) * 0.03));
    }, 60);
  }
  function set(on) {
    wanted = on;
    btn.setAttribute('aria-pressed', on);
    btn.setAttribute('aria-label', on ? 'Pause background music' : 'Play background music');
    if (on) { a.play().then(() => fade(TARGET)).catch(() => set(false)); }
    else fade(0, () => a.pause());
  }
  /* show the button only if the file really exists */
  a.addEventListener('loadedmetadata', () => { btn.hidden = false; }, { once: true });
  a.src = MUSIC_SRC; a.load();
  btn.addEventListener('click', () => set(!wanted));
  return {
    suspend() { resumeAfter = wanted; if (wanted) { clearInterval(fadeTimer); a.pause(); a.volume = 0; wanted = false; btn.setAttribute('aria-pressed', 'false'); } },
    resume() { if (resumeAfter) { resumeAfter = false; set(true); } }
  };
})();

/* ---------- hero: parallax + falling petals and sparkles ---------- */
(function () {
  const hero = $('#hero'), bg = $('#heroBg'), cv = $('#heroFx');
  if (!hero || reduceMotion) return;

  /* parallax: background drifts slower than the page, the phone a touch slower than the text */
  let ticking = false, heroOn = true;
  function parallax() {
    ticking = false;
    const y = Math.min(scrollY, hero.offsetHeight);
    bg.style.setProperty('--py', (y * 0.3) + 'px');
    hero.style.setProperty('--py2', (y * -0.06) + 'px');
  }
  addEventListener('scroll', () => { if (!ticking && heroOn) { ticking = true; requestAnimationFrame(parallax); } }, { passive: true });

  /* particles */
  const ctx = cv.getContext('2d');
  const small = matchMedia('(max-width: 700px)').matches;
  const NP = small ? 9 : 16, NS = small ? 14 : 26;
  const PETALS = ['#e8a0a8', '#f2c1c7', '#f0b24a', '#e7873a', '#d96b7a'];
  let W = 0, H = 0, dpr = 1, last = 0, raf = 0, petals = [], sparks = [];
  const rnd = (a, b) => a + Math.random() * (b - a);

  function newPetal(top) { return { x: rnd(0, W), y: top ? rnd(-H, 0) : rnd(0, H), s: rnd(7, 13), vy: rnd(22, 46), sw: rnd(14, 38), ph: rnd(0, 6.28), sp: rnd(.6, 1.4), r: rnd(0, 6.28), vr: rnd(-1.2, 1.2), c: PETALS[(Math.random() * PETALS.length) | 0], a: rnd(.45, .8) }; }
  function newSpark() { return { x: rnd(0, W), y: rnd(0, H), s: rnd(2, 5.5), ph: rnd(0, 6.28), sp: rnd(.8, 2.2), vy: rnd(-4, -12) }; }

  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!petals.length) { petals = Array.from({ length: NP }, () => newPetal(false)); sparks = Array.from({ length: NS }, newSpark); }
  }

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y); ctx.rotate(p.r);
    ctx.globalAlpha = p.a; ctx.fillStyle = p.c;
    ctx.beginPath();
    ctx.moveTo(0, -p.s);
    ctx.bezierCurveTo(p.s * .9, -p.s * .5, p.s * .7, p.s * .7, 0, p.s);
    ctx.bezierCurveTo(-p.s * .7, p.s * .7, -p.s * .9, -p.s * .5, 0, -p.s);
    ctx.fill();
    ctx.restore();
  }
  function drawSpark(s, t) {
    const tw = (Math.sin(t * s.sp + s.ph) + 1) / 2;        // 0..1 twinkle
    const r = s.s * (.4 + tw * .8);
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.globalAlpha = .15 + tw * .75;
    ctx.fillStyle = '#f6dc8d';
    ctx.beginPath();                                        // four-point star
    ctx.moveTo(0, -r * 2); ctx.quadraticCurveTo(0, 0, r * 2, 0);
    ctx.quadraticCurveTo(0, 0, 0, r * 2); ctx.quadraticCurveTo(0, 0, -r * 2, 0);
    ctx.quadraticCurveTo(0, 0, 0, -r * 2); ctx.fill();
    ctx.restore();
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, .05); last = now;
    const t = now / 1000;
    ctx.clearRect(0, 0, W, H);
    for (const s of sparks) {
      s.y += s.vy * dt;
      if (s.y < -10) { s.y = H + 10; s.x = rnd(0, W); }
      drawSpark(s, t);
    }
    for (const p of petals) {
      p.y += p.vy * dt; p.r += p.vr * dt;
      p.x += Math.sin(t * p.sp + p.ph) * p.sw * dt;
      if (p.y > H + 20) Object.assign(p, newPetal(true), { y: -20 });
      drawPetal(p);
    }
  }
  function start() { if (!raf && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function stop() { cancelAnimationFrame(raf); raf = 0; }

  size();
  if ('ResizeObserver' in window) new ResizeObserver(size).observe(hero); else addEventListener('resize', size);
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : (heroOn && start()));
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => { heroOn = es[0].isIntersecting; heroOn ? (start(), parallax()) : stop(); }).observe(hero);
  } else start();
})();

/* ---------- go ---------- */
buildChips();
renderGrid();
