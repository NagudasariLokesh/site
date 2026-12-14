#!/usr/bin/env python3
"""Generates the t13..t42 invitation templates and registers them in gallery.js.

Run from the project folder:   python3 tools/build_templates.py
Each template = templates/<folder>/index.html (its own colours, fonts, layout, opening
animation and effect) + the shared engine in templates/_shared/.
Edit a design by changing its entry below and running the script again.
"""
import json, re, pathlib, urllib.parse

ROOT = pathlib.Path(__file__).resolve().parent.parent
PATS = {
    'none': ('none', 'auto'),
    'dots': ('radial-gradient(var(--line) 1.3px,transparent 1.6px)', '22px 22px'),
    'diag': ('repeating-linear-gradient(45deg,transparent 0 20px,var(--line) 20px 21px)', 'auto'),
    'grid': ('linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px)', '36px 36px'),
    'cross': ('radial-gradient(circle at 50% 50%,var(--line) 1.5px,transparent 2px),radial-gradient(circle at 0 0,var(--line) 1px,transparent 1.4px)', '30px 30px'),
}

def P(bg, bg2, card, ink, mut, a, a2, ona, line, ph1, ph2, **x):
    d = dict(bg=bg, bg2=bg2, card=card, ink=ink, mut=mut, a=a, a2=a2, ona=ona, line=line, ph1=ph1, ph2=ph2)
    d.update(x); return d

# font: (css name, weights or None, is_single_weight)
def F(name, w=None): return (name, w)

T = [
 dict(id='t13-royal-navy', title='Royal Navy & Gold', group='Royal & Gold', tags='Doors open · Gold sparkles',
  desc='Deep navy with antique gold, a double-door opening, a mandala crest and twinkling gold dust.',
  layout='arch', intro='doors', effect='sparkles', reveal='fade-up', cd='boxes', motif='mandala', motif2='diamond', pat='dots', rad='4px', rad2='6px',
  fd=F('Cinzel', '400;600'), wd=600, fb=F('Cormorant Garamond', '400;600'), fs=F('Great Vibes'), ft=F('Noto Serif Telugu', '400;600'),
  pal=P('#0b1b3a','#0e2147','#102450','#f4ecd6','#b9c0d6','#d9b45c','#f1d98a','#0b1b3a','#d9b45c44','#1d3a78','#0b1b3a', intro='#08142b'),
  g='Aditya', b='Keerthana', te='శుభ వివాహ ఆహ్వానం', date='2027-02-14T10:30', venue='Royal Convention Hall, Hyderabad',
  evs=[('Engagement','2027-02-12T18:00','Lotus Banquet, Hyderabad'),('Sangeet','2027-02-13T19:00','Royal Convention Hall'),('Wedding','2027-02-14T10:30','Royal Convention Hall'),('Reception','2027-02-14T19:30','Royal Convention Hall')]),

 dict(id='t14-blush-rosegold', title='Blush & Rose Gold', group='Pastel & Soft', tags='Envelope · Falling petals',
  desc='Soft blush and rose gold on a printed-card layout, with an envelope that opens and rose petals drifting down.',
  layout='frame', intro='envelope', effect='petals', reveal='zoom', cd='circles', motif='floral', motif2='lotus', pat='dots', rad='30px', rad2='18px',
  fd=F('Playfair Display', '400;600'), wd=600, fb=F('Lato', '400;700'), fs=F('Allura'), ft=F('Noto Sans Telugu', '400;600'),
  pal=P('#f5dfe1','#fbe3e6','#fff9f9','#4a2a30','#8a6a70','#b76e79','#e8b4ba','#ffffff','#b76e7944','#f9d5d9','#f3b8c0'),
  g='Rohit', b='Ananya', te='వివాహ ఆహ్వానం', date='2027-03-06T11:15', venue='Rosewood Gardens, Vijayawada',
  evs=[('Mehendi','2027-03-04T16:00','Rosewood Gardens'),('Haldi','2027-03-05T10:00','Bride\'s Residence, Vijayawada'),('Wedding','2027-03-06T11:15','Rosewood Gardens')]),

 dict(id='t15-peacock-teal', title='Peacock Teal & Copper', group='Colourful', tags='Curtains · Fireflies · Timeline',
  desc='Rich peacock teal with copper accents, a theatre-curtain opening, glowing fireflies and a vertical event timeline.',
  layout='story', intro='curtain', effect='fireflies', reveal='slide', cd='line', motif='paisley', motif2='mandala', pat='diag', rad='10px', rad2='12px',
  fd=F('Rozha One'), wd=400, fb=F('Mulish', '400;700'), fs=F('Parisienne'), ft=F('Ramabhadra'),
  pal=P('#05353b','#04292e','#0a4950','#f1f7f4','#a8cfcc','#e8985a','#f4c08a','#05353b','#e8985a55','#0f7a80','#052b31', intro='#04292e'),
  g='Vamsi', b='Divya', te='పెళ్లి పిలుపు', date='2027-04-09T09:45', venue='Peacock Palace, Visakhapatnam',
  evs=[('Pellikuthuru','2027-04-07T17:00','Bride\'s Home, Visakhapatnam'),('Sangeet','2027-04-08T19:00','Peacock Palace'),('Muhurtham','2027-04-09T09:45','Peacock Palace'),('Reception','2027-04-09T19:00','Peacock Palace')]),

 dict(id='t16-ivory-sage', title='Ivory & Sage — Editorial', group='Nature & Boho', tags='Minimal · Falling leaves',
  desc='A quiet editorial layout in ivory and sage with a hand-drawn leaf motif, left-aligned type and drifting leaves.',
  layout='minimal', intro='none', effect='leaves', reveal='blur', cd='line', motif='leaf', motif2='leaf', pat='none', rad='0', rad2='0',
  fd=F('Libre Baskerville', '400;700'), wd=400, fb=F('Jost', '400;600'), fs=F('Sacramento'), ft=F('Noto Serif Telugu', '400;600'),
  pal=P('#f7f5ec','#eceedd','#fffefa','#2f3a2b','#6c7a63','#6f8a5b','#a9bf93','#ffffff','#6f8a5b44','#cfdcc0','#9db38a'),
  g='Harsha', b='Priya', te='శుభమస్తు', date='2027-05-02T10:00', venue='Green Valley Resort, Guntur',
  evs=[('Welcome Lunch','2027-05-01T13:00','Green Valley Resort'),('Wedding','2027-05-02T10:00','Green Valley Resort'),('Evening Garden Party','2027-05-02T18:30','Green Valley Resort')]),

 dict(id='t17-wine-rose', title='Wine & Rose — Bold Poster', group='Dark & Dramatic', tags='Wax seal · Poster type',
  desc='Burgundy wine and hot rose, giant poster-style names, a wax-seal opening and a rain of rose petals.',
  layout='poster', intro='seal', effect='petals', reveal='slide', cd='solid', motif='lotus', motif2='rings', pat='none', rad='0', rad2='0',
  fd=F('Abril Fatface'), wd=400, fb=F('Nunito', '400;700'), fs=F('Pinyon Script'), ft=F('Mandali'),
  pal=P('#3b0a1c','#2c0714','#4e1226','#fbe8ec','#d9a9b4','#f07a95','#ffb3c4','#2c0714','#f07a9555','#7a1a3a','#3b0a1c', intro='#2c0714'), palette=['#e0476a','#f07a95','#c0304f','#ffb3c4'],
  g='Sai', b='Lakshmi', te='శ్రీ రస్తు శుభమస్తు', date='2027-05-23T07:40', venue='Sri Venkateswara Kalyana Mandapam, Tirupati',
  evs=[('Nischitartham','2027-05-21T17:30','Sri Venkateswara Kalyana Mandapam'),('Haldi','2027-05-22T09:00','Sri Venkateswara Kalyana Mandapam'),('Kalyanam','2027-05-23T07:40','Sri Venkateswara Kalyana Mandapam')]),

 dict(id='t18-art-deco-black', title='Art Deco Black & Gold', group='Dark & Dramatic', tags='Doors · Gold sparkle · Deco frame',
  desc='Glamorous black and gold in an Art Deco printed-card frame with a geometric motif and double-door opening.',
  layout='frame', intro='doors', effect='sparkles', reveal='drop', cd='boxes', motif='geo', motif2='diamond', pat='grid', rad='0', rad2='0',
  fd=F('Poiret One'), wd=400, fb=F('Josefin Sans', '400;600'), fs=F('Monsieur La Doulaise'), ft=F('Suranna'),
  pal=P('#0b0b0b','#131313','#181818','#f3ead2','#a79f88','#d4af37','#f2d98c','#0b0b0b','#d4af3733','#2a2a2a','#0b0b0b', intro='#0b0b0b'),
  g='Nikhil', b='Sravani', te='శుభ లగ్న పత్రిక', date='2027-06-12T19:00', venue='The Grand Deco Ballroom, Bengaluru',
  evs=[('Cocktail Evening','2027-06-11T19:30','The Grand Deco Ballroom'),('Wedding Ceremony','2027-06-12T19:00','The Grand Deco Ballroom'),('After Party','2027-06-12T22:00','The Grand Deco Ballroom')]),

 dict(id='t19-terracotta-boho', title='Terracotta Boho', group='Nature & Boho', tags='Split screen · Leaves',
  desc='Warm terracotta and cream with a sun motif, a split-screen photo panel and drifting dried-leaf colours.',
  layout='split', intro='none', effect='leaves', reveal='fade-up', cd='boxes', motif='sun', motif2='leaf', pat='cross', rad='14px', rad2='16px',
  fd=F('DM Serif Display'), wd=400, fb=F('Quicksand', '400;600'), fs=F('Dancing Script', '400;700'), ft=F('Dhurjati'),
  pal=P('#f7ecdc','#f0dcc2','#fff8ee','#4a2616','#8a6248','#c1623f','#e39a6e','#ffffff','#c1623f44','#e9b38e','#c1623f'), palette=['#c1623f','#e39a6e','#d9a066','#8a5a3a'],
  g='Pranav', b='Meghana', te='కళ్యాణ వైభోగం', date='2027-07-03T10:20', venue='Sunset Farmhouse, Warangal',
  evs=[('Haldi','2027-07-02T10:00','Sunset Farmhouse'),('Music Night','2027-07-02T19:00','Sunset Farmhouse'),('Wedding','2027-07-03T10:20','Sunset Farmhouse')]),

 dict(id='t20-lavender-silver', title='Lavender & Silver', group='Pastel & Soft', tags='Envelope · Bubbles',
  desc='Dreamy lavender and silver with a lotus crest, an opening envelope and floating soap bubbles.',
  layout='arch', intro='envelope', effect='bubbles', reveal='blur', cd='circles', motif='lotus', motif2='floral', pat='dots', rad='40px', rad2='22px',
  fd=F('Italiana'), wd=400, fb=F('Raleway', '400;600'), fs=F('Alex Brush'), ft=F('Noto Sans Telugu', '400;600'),
  pal=P('#f4f0fb','#e9e2f6','#ffffff','#3a2f55','#7a6f99','#8c6fc7','#c3b0ee','#ffffff','#8c6fc744','#d9ccf3','#b3a0e0'),
  g='Kiran', b='Sneha', te='దివ్య ఆశీస్సులతో', date='2027-07-24T12:00', venue='Amethyst Gardens, Mysuru',
  evs=[('Ring Ceremony','2027-07-23T17:00','Amethyst Gardens'),('Wedding','2027-07-24T12:00','Amethyst Gardens'),('Tea Party','2027-07-24T17:00','Amethyst Gardens')]),

 dict(id='t21-haldi-yellow', title='Haldi Yellow — Sunshine', group='Colourful', tags='Wax seal · Marigold petals',
  desc='Bright turmeric yellow with deep orange, a tilted-card timeline layout and falling marigold petals.',
  layout='story', intro='seal', effect='marigold', reveal='rotate', cd='solid', motif='floral', motif2='sun', pat='dots', rad='12px', rad2='14px',
  fd=F('Yeseva One'), wd=400, fb=F('Poppins', '400;600'), fs=F('Kaushan Script'), ft=F('Ramabhadra'),
  pal=P('#fff4c2','#ffe98a','#fffdf0','#4a2a05','#8a5e1a','#e0681a','#ff9d3d','#ffffff','#e0681a55','#ffd34d','#ff9d3d'),
  g='Ravi Teja', b='Pooja', te='శుభ ముహూర్తం', date='2027-08-15T08:30', venue='Surya Function Hall, Rajahmundry',
  evs=[('Pasupu Danchadam','2027-08-13T09:00','Surya Function Hall'),('Haldi','2027-08-14T10:00','Surya Function Hall'),('Wedding','2027-08-15T08:30','Surya Function Hall')]),

 dict(id='t22-mehendi-green', title='Mehendi Green & Gold', group='Colourful', tags='Curtains · Falling leaves',
  desc='Deep mehendi green with antique gold, a printed-card frame, paisley art and a curtain-raise opening.',
  layout='frame', intro='curtain', effect='leaves', reveal='slide', cd='circles', motif='paisley', motif2='leaf', pat='diag', rad='6px', rad2='10px',
  fd=F('Marcellus'), wd=400, fb=F('EB Garamond', '400;600'), fs=F('Satisfy'), ft=F('Peddana'),
  pal=P('#20361e','#182a17','#2a4527','#f3f0d8','#b6c7a4','#d4b04a','#efd47c','#182a17','#d4b04a55','#4a7a3c','#1c3319', intro='#182a17'), palette=['#7a9a5a','#a3b87a','#5f7f46','#d4b04a'],
  g='Chaitanya', b='Bhavana', te='ఆహ్వాన పత్రిక', date='2027-09-05T10:10', venue='Haritha Gardens, Nellore',
  evs=[('Mehendi','2027-09-04T15:00','Haritha Gardens'),('Sangeet','2027-09-04T19:00','Haritha Gardens'),('Wedding','2027-09-05T10:10','Haritha Gardens')]),

 dict(id='t23-sky-pastel', title='Sky Blue & White', group='Pastel & Soft', tags='Minimal · Snow-like sparkle',
  desc='Airy sky blue and white with a wave motif, clean editorial layout and softly falling white flakes.',
  layout='minimal', intro='none', effect='snow', reveal='fade-up', cd='line', motif='waves', motif2='waves', pat='none', rad='0', rad2='0',
  fd=F('Tenor Sans'), wd=400, fb=F('Karla', '400;700'), fs=F('Playball'), ft=F('Noto Sans Telugu', '400;600'),
  pal=P('#eef6fd','#dcecf9','#ffffff','#1f3a56','#5f7f9d','#3f87c7','#9ccaee','#ffffff','#3f87c744','#cfe6f8','#8fc0ea'),
  g='Manoj', b='Swathi', te='శుభ వివాహం', date='2027-09-26T11:00', venue='Blue Lagoon Resort, Kakinada',
  evs=[('Engagement','2027-09-25T17:00','Blue Lagoon Resort'),('Wedding','2027-09-26T11:00','Blue Lagoon Resort'),('Lunch & Blessings','2027-09-26T13:30','Blue Lagoon Resort')]),

 dict(id='t24-coral-sunset', title='Coral Sunset', group='Colourful', tags='Split screen · Floating hearts',
  desc='A sunset coral and peach palette, split-screen photo panel, sun motif and hearts floating up the page.',
  layout='split', intro='doors', effect='hearts', reveal='zoom', cd='solid', motif='sun', motif2='heart', pat='none', rad='26px', rad2='20px',
  fd=F('Gloock'), wd=400, fb=F('Mulish', '400;700'), fs=F('Cookie'), ft=F('Mandali'),
  pal=P('#fff0e8','#ffe0d2','#fffaf6','#4d1f1a','#8f5a52','#f0553f','#ff9a76','#ffffff','#f0553f44','#ffc2a8','#f0553f', intro='#f0553f'),
  g='Tarun', b='Nandini', te='వివాహ మహోత్సవం', date='2027-10-10T17:30', venue='Sunset Point Lawns, Goa',
  evs=[('Beach Welcome','2027-10-09T17:00','Sunset Point Lawns'),('Wedding at Sunset','2027-10-10T17:30','Sunset Point Lawns'),('Dinner & Dance','2027-10-10T20:00','Sunset Point Lawns')]),

 dict(id='t25-teal-coral-modern', title='Modern Teal & Coral', group='Modern & Minimal', tags='Poster type · Confetti',
  desc='A fresh modern look: teal blocks, a coral accent, bold poster typography and a burst of confetti.',
  layout='poster', intro='none', effect='confetti', reveal='slide', cd='boxes', motif='geo', motif2='stars', pat='none', rad='6px', rad2='4px',
  fd=F('Montserrat', '400;500;600;800'), wd=800, fb=F('Montserrat', '400;500;600;800'), fs=F('Caveat', '400;700'), ft=F('Noto Sans Telugu', '400;600'),
  pal=P('#f4f7f6','#e3efec','#ffffff','#0f2f2f','#4d6b6b','#ff6b57','#14a398','#ffffff','#0f2f2f22','#14a398','#0f5f5f'),
  g='Abhi', b='Ritika', te='పెళ్లి వేడుక', date='2027-10-31T16:00', venue='The Loft, Pune',
  evs=[('Bachelor & Bachelorette','2027-10-29T20:00','The Loft'),('Cocktail','2027-10-30T19:00','The Loft'),('Wedding','2027-10-31T16:00','The Loft')]),

 dict(id='t26-mono-editorial', title='Black & White — Editorial', group='Modern & Minimal', tags='Minimal · No effects',
  desc='Pure black and white magazine-style invitation: high-contrast serif type, hairlines and an arch motif.',
  layout='minimal', intro='none', effect='none', reveal='fade-up', cd='line', motif='arch', motif2='arch', pat='none', rad='0', rad2='0',
  fd=F('Bodoni Moda', '400;600'), wd=400, fb=F('Inter', '400;600'), fs=F('Mrs Saint Delafield'), ft=F('Noto Serif Telugu', '400;600'),
  pal=P('#ffffff','#f3f3f3','#ffffff','#111111','#666666','#111111','#777777','#ffffff','#11111122','#e8e8e8','#bdbdbd'),
  g='Siddharth', b='Aishwarya', te='శుభమస్తు', date='2027-11-20T18:00', venue='Gallery 9, Chennai',
  evs=[('Ceremony','2027-11-20T18:00','Gallery 9'),('Dinner','2027-11-20T20:00','Gallery 9')]),

 dict(id='t27-forest-botanical', title='Forest Green Botanical', group='Nature & Boho', tags='Envelope · Fireflies',
  desc='Deep forest green with gold, hand-drawn botanical branches, an opening envelope and glowing fireflies.',
  layout='arch', intro='envelope', effect='fireflies', reveal='fade-up', cd='circles', motif='leaf', motif2='floral', pat='none', rad='40px', rad2='16px',
  fd=F('Cormorant', '400;600'), wd=600, fb=F('Lora', '400;600'), fs=F('Tangerine', '400;700'), ft=F('Noto Serif Telugu', '400;600'),
  pal=P('#12281b','#0d1f14','#193626','#f2efdc','#a9bfa6','#c9a85a','#e8d28d','#0d1f14','#c9a85a55','#2f5d3d','#10261a', intro='#0d1f14'),
  g='Dheeraj', b='Harini', te='శుభ ఆశీస్సులు', date='2027-12-04T11:30', venue='Forest Edge Retreat, Coorg',
  evs=[('Welcome Dinner','2027-12-03T19:00','Forest Edge Retreat'),('Wedding','2027-12-04T11:30','Forest Edge Retreat'),('Bonfire Night','2027-12-04T20:00','Forest Edge Retreat')]),

 dict(id='t28-plum-gold', title='Plum & Gold — Royal Night', group='Royal & Gold', tags='Wax seal · Gold sparkles',
  desc='Opulent plum and gold, a wax-seal opening, a diamond motif, polaroid gallery and shimmering gold dust.',
  layout='story', intro='seal', effect='sparkles', reveal='blur', cd='boxes', motif='diamond', motif2='mandala', pat='diag', rad='8px', rad2='8px',
  fd=F('Prata'), wd=400, fb=F('Source Serif 4', '400;600'), fs=F('Herr Von Muellerhoff'), ft=F('Suranna'),
  pal=P('#2a0f33','#200a28','#3a1846','#f6e9f8','#c7a5cf','#e3b866','#f5d99a','#200a28','#e3b86655','#5b2a6e','#2a0f33', intro='#200a28'),
  g='Srikanth', b='Madhuri', te='రాజ వైభవ వివాహం', date='2028-01-15T20:00', venue='Maharani Palace, Jaipur',
  evs=[('Mehendi','2028-01-13T16:00','Maharani Palace'),('Sangeet','2028-01-14T19:30','Maharani Palace'),('Wedding','2028-01-15T20:00','Maharani Palace'),('Grand Reception','2028-01-16T19:30','Maharani Palace')]),

 dict(id='t29-ruby-kanchi', title='Ruby Red & Zari — Kanchipuram', group='Traditional', tags='Doors · Marigold petals',
  desc='A kanchipuram-silk inspired ruby red and zari gold design, a printed-card frame with temple-door opening and marigold petals.',
  layout='frame', intro='doors', effect='marigold', reveal='fade-up', cd='boxes', motif='mandala', motif2='lotus', pat='diag', rad='6px', rad2='8px',
  fd=F('Cinzel Decorative', '400;700'), wd=700, fb=F('Cormorant Garamond', '400;600'), fs=F('Rouge Script'), ft=F('Ramabhadra'),
  pal=P('#fff3dc','#ffe4b8','#fffaf0','#4a0a14','#8a4b3a','#a3112a','#d99a2b','#ffffff','#a3112a44','#e8b04a','#a3112a', intro='#7d0c20'),
  g='Venkata Ramana', b='Sri Lakshmi', te='శ్రీ సీతారామ కళ్యాణం', date='2028-02-06T06:55', venue='Sri Rama Kalyana Mandapam, Bhadrachalam',
  evs=[('Pelli Kuthuru','2028-02-04T10:00','Bride\'s Residence'),('Vratham','2028-02-05T09:00','Sri Rama Kalyana Mandapam'),('Kalyanam','2028-02-06T06:55','Sri Rama Kalyana Mandapam'),('Reception','2028-02-06T19:00','Sri Rama Kalyana Mandapam')]),

 dict(id='t30-ocean-aqua', title='Ocean Aqua — Beach Wedding', group='Colourful', tags='Curtains · Bubbles · Waves',
  desc='Cool aqua and white with a wave motif, a curtain opening and floating bubbles — made for beach weddings.',
  layout='arch', intro='curtain', effect='bubbles', reveal='drop', cd='circles', motif='waves', motif2='sun', pat='none', rad='40px', rad2='18px',
  fd=F('Philosopher', '400;700'), wd=700, fb=F('Open Sans', '400;600'), fs=F('Courgette'), ft=F('Noto Sans Telugu', '400;600'),
  pal=P('#e6f7f8','#cdeef0','#ffffff','#0b3d4a','#4d8591','#0aa6b7','#7fdbe4','#ffffff','#0aa6b744','#a6e9ef','#0aa6b7'),
  g='Praveen', b='Sowmya', te='వివాహ శుభ ఆహ్వానం', date='2028-02-27T16:30', venue='Blue Bay Beach Resort, Vizag',
  evs=[('Haldi by the Sea','2028-02-26T10:00','Blue Bay Beach Resort'),('Beach Wedding','2028-02-27T16:30','Blue Bay Beach Resort'),('Sundowner','2028-02-27T19:00','Blue Bay Beach Resort')]),

 dict(id='t31-magenta-sangeet', title='Magenta Sangeet Night', group='Colourful', tags='Wax seal · Confetti party',
  desc='A party-ready magenta and gold design for the sangeet, with giant poster type, a seal opening and confetti.',
  layout='poster', intro='seal', effect='confetti', reveal='rotate', cd='solid', motif='stars', motif2='rings', pat='none', rad='30px', rad2='6px',
  fd=F('Fugaz One'), wd=400, fb=F('Work Sans', '400;600'), fs=F('Pacifico'), ft=F('Mandali'),
  pal=P('#240a2e','#1a0722','#34123f','#fff0fa','#d9a8d0','#ff3da5','#ffd23f','#1a0722','#ff3da566','#7a1aa3','#ff3da5', intro='#1a0722'),
  g='Ajay', b='Keerthi', te='సంగీత్ రాత్రి', date='2028-03-18T19:00', venue='Club Opulent, Hyderabad',
  evs=[('Sangeet Night','2028-03-18T19:00','Club Opulent'),('Wedding','2028-03-19T10:30','Club Opulent')]),

 dict(id='t32-vintage-parchment', title='Vintage Parchment', group='Traditional', tags='Envelope · Old-paper card',
  desc='An antique parchment card in sepia browns with a rings motif, old-style type and an opening envelope.',
  layout='frame', intro='envelope', effect='stars', reveal='fade-up', cd='boxes', motif='rings', motif2='floral', pat='diag', rad='2px', rad2='2px',
  fd=F('IM Fell English'), wd=400, fb=F('Crimson Text', '400;600'), fs=F('Mea Culpa'), ft=F('Noto Serif Telugu', '400;600'),
  pal=P('#e9dcc3','#dfcfae','#f4ead3','#3b2a1a','#7a6548','#8a5a2b','#b98a50','#ffffff','#8a5a2b55','#cdb68a','#a98a58'), palette=['#b98a50','#d9b97a','#8a5a2b','#f4ead3'],
  g='Gopal', b='Radha', te='ఆహ్వాన పత్రిక', date='2028-04-09T09:30', venue='Heritage Haveli, Rajahmundry',
  evs=[('Nischayam','2028-04-08T17:00','Heritage Haveli'),('Vivaham','2028-04-09T09:30','Heritage Haveli'),('Vindu','2028-04-09T19:00','Heritage Haveli')]),

 dict(id='t33-copper-charcoal', title='Copper & Charcoal — Urban', group='Modern & Minimal', tags='Split screen · Fireflies',
  desc='A modern urban look in charcoal and copper, a split-screen photo panel and softly glowing lights.',
  layout='split', intro='none', effect='fireflies', reveal='slide', cd='line', motif='geo', motif2='diamond', pat='grid', rad='4px', rad2='4px',
  fd=F('Outfit', '400;600'), wd=600, fb=F('DM Sans', '400;700'), fs=F('Italianno'), ft=F('Noto Sans Telugu', '400;600'),
  pal=P('#1f2326','#181b1d','#2a2f33','#eceae6','#a3a8ac','#d98a5b','#f0b184','#181b1d','#d98a5b44','#3a4147','#1f2326'), palette=['#d98a5b','#f0b184','#ffe2c9'],
  g='Rahul', b='Shruti', te='శుభ ముహూర్తం', date='2028-05-14T19:00', venue='Foundry Loft, Mumbai',
  evs=[('Cocktail','2028-05-13T19:30','Foundry Loft'),('Wedding','2028-05-14T19:00','Foundry Loft')]),

 dict(id='t34-mint-gold', title='Mint & Gold Garden', group='Pastel & Soft', tags='Timeline · Confetti',
  desc='Fresh mint and gold with a floral crest, polaroid gallery, vertical event timeline and falling mint confetti.',
  layout='story', intro='envelope', effect='confetti', reveal='zoom', cd='circles', motif='floral', motif2='leaf', pat='dots', rad='30px', rad2='16px',
  fd=F('Bellefair'), wd=400, fb=F('Cabin', '400;600'), fs=F('Arizonia'), ft=F('Noto Serif Telugu', '400;600'),
  pal=P('#effaf4','#dcf3e7','#ffffff','#214034','#5f8574','#c5a24a','#3fb98a','#ffffff','#3fb98a44','#bfead5','#7fcfa8'), palette=['#3fb98a','#c5a24a','#bfead5','#ffffff'],
  g='Naveen', b='Sirisha', te='శుభ వేడుక', date='2028-06-04T10:45', venue='Garden Court, Coimbatore',
  evs=[('Tea Ceremony','2028-06-03T16:30','Garden Court'),('Wedding','2028-06-04T10:45','Garden Court'),('Garden Lunch','2028-06-04T13:00','Garden Court')]),

 dict(id='t35-indigo-starry', title='Indigo Starry Night', group='Dark & Dramatic', tags='Doors · Twinkling stars',
  desc='A celestial indigo night sky with golden stars, a double-door opening and a star-chart motif.',
  layout='arch', intro='doors', effect='stars', reveal='fade-up', cd='boxes', motif='stars', motif2='sun', pat='none', rad='50px', rad2='14px',
  fd=F('Forum'), wd=400, fb=F('Spectral', '400;600'), fs=F('Petit Formal Script'), ft=F('Noto Serif Telugu', '400;600'),
  pal=P('#14123a','#0e0c2b','#1d1a52','#eceaff','#aaa6d8','#ffd77a','#b9a7ff','#0e0c2b','#ffd77a44','#3a35a0','#14123a', intro='#0e0c2b'),
  g='Vikram', b='Aparna', te='నక్షత్ర వివాహం', date='2028-07-08T21:00', venue='Observatory Lawns, Bengaluru',
  evs=[('Stargazing Dinner','2028-07-07T20:00','Observatory Lawns'),('Wedding Under the Stars','2028-07-08T21:00','Observatory Lawns')]),

 dict(id='t36-peach-blossom', title='Peach Blossom', group='Pastel & Soft', tags='Curtains · Falling petals',
  desc='Warm peach and blush with a lotus crest, a polaroid timeline, a curtain-raise opening and drifting blossom petals.',
  layout='story', intro='curtain', effect='petals', reveal='slide', cd='line', motif='lotus', motif2='floral', pat='dots', rad='24px', rad2='14px',
  fd=F('Vidaloka'), wd=400, fb=F('Hind', '400;600'), fs=F('Bilbo Swash Caps'), ft=F('Gurajada'),
  pal=P('#fff3ea','#ffe3d2','#fffaf6','#5a3328','#9a6e5f','#e58a6a','#f7b79a','#ffffff','#e58a6a44','#ffd9c4','#f2a98a', intro='#f2a98a'), palette=['#f7b79a','#ffd9c4','#e58a6a','#fff0e6'],
  g='Bharath', b='Chandana', te='పెళ్లి సందడి', date='2028-08-19T10:05', venue='Blossom Court, Amaravati',
  evs=[('Mehendi','2028-08-17T16:00','Blossom Court'),('Haldi','2028-08-18T10:00','Blossom Court'),('Wedding','2028-08-19T10:05','Blossom Court'),('Reception','2028-08-19T19:00','Blossom Court')]),

 dict(id='t37-saffron-temple', title='Saffron & Green — Temple Wedding', group='Traditional', tags='Doors · Saffron petals · Poster type',
  desc='Auspicious saffron and temple green on cream, bold poster-style names, a temple-door opening and saffron petals.',
  layout='poster', intro='doors', effect='petals', reveal='fade-up', cd='boxes', motif='lotus', motif2='sun', pat='cross', rad='2px', rad2='2px',
  fd=F('Rufina', '400;700'), wd=700, fb=F('Merriweather', '400;700'), fs=F('Niconne'), ft=F('Lakki Reddy'),
  pal=P('#fff7e6','#ffe9c2','#fffdf6','#3a2a10','#7a5f30','#d9660a','#14732f','#ffffff','#d9660a44','#ffc46b','#d9660a', intro='#d9660a'), palette=['#f28c28','#ffb347','#d9660a','#ffd9a0'],
  g='Subba Rao', b='Annapurna', te='శ్రీ లక్ష్మీ నారాయణ కళ్యాణం', date='2028-09-10T07:15', venue='Sri Lakshmi Narasimha Temple Hall, Annavaram',
  evs=[('Ganapathi Puja','2028-09-09T08:00','Sri Lakshmi Narasimha Temple Hall'),('Kalyanam','2028-09-10T07:15','Sri Lakshmi Narasimha Temple Hall'),('Annadanam','2028-09-10T12:30','Sri Lakshmi Narasimha Temple Hall')]),

 dict(id='t38-champagne-luxe', title='Champagne Luxe', group='Royal & Gold', tags='Wax seal · Gold dust · Editorial',
  desc='Understated champagne and black luxury with a diamond motif, left-aligned editorial type and a wax-seal opening.',
  layout='minimal', intro='seal', effect='sparkles', reveal='zoom', cd='boxes', motif='diamond', motif2='diamond', pat='none', rad='0', rad2='0',
  fd=F('Playfair Display SC', '400;700'), wd=400, fb=F('Questrial'), fs=F('Allison'), ft=F('Noto Serif Telugu', '400;600'),
  pal=P('#f3e7d3','#eadbc0','#faf3e6','#1a1a1a','#6b6350','#9c7a2f','#c9a24b','#ffffff','#9c7a2f44','#e0cfa8','#bfa26a', intro='#1a1a1a'),
  g='Anand', b='Vaishnavi', te='శుభ ఆహ్వానం', date='2028-10-08T18:30', venue='The Champagne Room, Mumbai',
  evs=[('Welcome Toast','2028-10-07T19:00','The Champagne Room'),('Ceremony','2028-10-08T18:30','The Champagne Room'),('Gala Dinner','2028-10-08T20:30','The Champagne Room')]),

 dict(id='t39-red-rose-garden', title='Red Rose Garden', group='Colourful', tags='Curtains · Red rose petals',
  desc='Classic romance in crimson and cream with a heart motif, a curtain-raise opening and red rose petals.',
  layout='arch', intro='curtain', effect='petals', reveal='rotate', cd='circles', motif='heart', motif2='floral', pat='dots', rad='34px', rad2='18px',
  fd=F('Libre Caslon Text', '400;700'), wd=700, fb=F('Nunito Sans', '400;700'), fs=F('Rochester'), ft=F('NTR'),
  pal=P('#fff4f1','#ffe3dc','#ffffff','#4a0d14','#8f5058','#c1121f','#e85d6a','#ffffff','#c1121f33','#ffc2c2','#c1121f', intro='#8a0d19'), palette=['#c1121f','#e85d6a','#9b0f1a','#ff9aa5'],
  g='Sandeep', b='Rachana', te='ప్రేమ వివాహం', date='2028-11-12T11:00', venue='Rose Garden Resort, Ooty',
  evs=[('Engagement','2028-11-11T17:00','Rose Garden Resort'),('Wedding','2028-11-12T11:00','Rose Garden Resort'),('Garden Dinner','2028-11-12T19:00','Rose Garden Resort')]),

 dict(id='t40-grey-blush-modern', title='Grey & Blush — Modern Split', group='Modern & Minimal', tags='Split screen · Floating bubbles',
  desc='A modern slate-grey and blush pairing, split-screen photo panel, geometric motif and soft floating bubbles.',
  layout='split', intro='none', effect='bubbles', reveal='drop', cd='solid', motif='rings', motif2='geo', pat='grid', rad='8px', rad2='8px',
  fd=F('Archivo Black'), wd=400, fb=F('Archivo', '400;600'), fs=F('Shadows Into Light'), ft=F('Noto Sans Telugu', '400;600'),
  pal=P('#eceef0','#dde1e5','#ffffff','#262c33','#6b7580','#d98a99','#8f9aa6','#ffffff','#262c3322','#c9ced4','#8f9aa6'),
  g='Tejas', b='Mounika', te='శుభ దినం', date='2028-12-02T17:00', venue='Studio 54 Venue, Delhi',
  evs=[('Pre-wedding Party','2028-12-01T20:00','Studio 54 Venue'),('Wedding','2028-12-02T17:00','Studio 54 Venue')]),

 dict(id='t41-sunflower-rustic', title='Sunflower Rustic Barn', group='Nature & Boho', tags='Printed card · Autumn leaves',
  desc='A rustic barn-wedding card in sunflower yellow and wood brown with a sun motif and drifting autumn leaves.',
  layout='frame', intro='none', effect='leaves', reveal='slide', cd='circles', motif='sun', motif2='floral', pat='diag', rad='6px', rad2='10px',
  fd=F('Alfa Slab One'), wd=400, fb=F('Bitter', '400;600'), fs=F('Reenie Beanie'), ft=F('Ponnala'),
  pal=P('#e8d9b8','#decba3','#fbf3df','#3b2a14','#7a6240','#d99a00','#8a5a2b','#ffffff','#8a5a2b44','#f2c94c','#c98a00'), palette=['#d99a00','#e8b73a','#8a5a2b','#b9722f'],
  g='Mahesh', b='Jyothi', te='పల్లె పెళ్లి', date='2029-01-20T10:00', venue='Golden Fields Farmhouse, Nashik',
  evs=[('Haldi','2029-01-19T10:00','Golden Fields Farmhouse'),('Wedding','2029-01-20T10:00','Golden Fields Farmhouse'),('Farm Feast','2029-01-20T13:00','Golden Fields Farmhouse')]),

 dict(id='t42-pearl-white-gold', title='Pearl White & Gold', group='Royal & Gold', tags='Envelope · Gold dust · Timeline',
  desc='Elegant pearl white with soft gold, an envelope opening, a wave-line motif, polaroid gallery and gold sparkle.',
  layout='story', intro='envelope', effect='sparkles', reveal='blur', cd='line', motif='waves', motif2='lotus', pat='dots', rad='30px', rad2='12px',
  fd=F('Gilda Display'), wd=400, fb=F('Libre Franklin', '400;600'), fs=F('Imperial Script'), ft=F('Noto Serif Telugu', '400;600'),
  pal=P('#fbf9f4','#f1ede2','#ffffff','#3a352a','#857d68','#b8923a','#e0c27a','#ffffff','#b8923a44','#ece4cf','#d3c7a6'),
  g='Lokesh', b='Pavani', te='శుభ లగ్న పత్రిక', date='2029-02-17T11:45', venue='The Pearl Pavilion, Hyderabad',
  evs=[('Engagement','2029-02-15T18:00','The Pearl Pavilion'),('Sangeet','2029-02-16T19:00','The Pearl Pavilion'),('Wedding','2029-02-17T11:45','The Pearl Pavilion'),('Reception','2029-02-17T19:30','The Pearl Pavilion')]),
]

# ---- extra variety per template: photo-frame shape, event-card style, gallery style, divider, section order ----
O1 = ['cd','couple','events','gallery','welcome']
VAR = {
 't13-royal-navy':      dict(gal='strip',    ev='ticket', div='motif', sec='bands', order=O1),
 't14-blush-rosegold':  dict(frame='polaroid', gal='polaroid', ev='rows', div='line', cornerMotif='floral'),
 't15-peacock-teal':    dict(frame='hex',    gal='masonry', ev='cards', div='wave', sec='plain', order=['couple','events','cd','gallery','welcome']),
 't16-ivory-sage':      dict(frame='tall',   gal='masonry', ev='rows', div='none', cdHero=True, order=['couple','events','gallery','welcome']),
 't17-wine-rose':       dict(gal='feature',  ev='rows', div='dots', sec='bands', order=['events','cd','couple','gallery','welcome']),
 't18-art-deco-black':  dict(frame='diamond', gal='strip', ev='ticket', div='motif', cornerMotif='geo'),
 't19-terracotta-boho': dict(gal='feature',  ev='round', div='wave', sec='plain', order=['couple','cd','events','gallery','welcome']),
 't20-lavender-silver': dict(frame='blob',   gal='polaroid', ev='cards', div='dots', cdHero=True, order=['couple','events','gallery','welcome']),
 't21-haldi-yellow':    dict(frame='tape',   gal='masonry', ev='round', div='line', sec='bands'),
 't22-mehendi-green':   dict(frame='oval',   gal='grid', ev='cards', div='motif', cornerMotif='paisley', order=['couple','events','cd','gallery','welcome']),
 't23-sky-pastel':      dict(frame='circle', gal='strip', ev='rows', div='wave', cdHero=True, order=['couple','events','gallery','welcome']),
 't24-coral-sunset':    dict(gal='masonry',  ev='ticket', div='dots', order=['events','couple','cd','gallery','welcome']),
 't25-teal-coral-modern': dict(gal='feature', ev='cards', div='none', sec='plain', cdHero=True, order=['events','couple','gallery','welcome']),
 't26-mono-editorial':  dict(frame='tall',   gal='masonry', ev='rows', div='none', sec='plain', order=['events','couple','cd','gallery','welcome']),
 't27-forest-botanical': dict(frame='oval',  gal='polaroid', ev='round', div='motif', sec='bands'),
 't28-plum-gold':       dict(frame='diamond', gal='strip', ev='cards', div='wave', order=['couple','events','cd','gallery','welcome']),
 't29-ruby-kanchi':     dict(gal='grid',     ev='ticket', div='motif', cornerMotif='mandala'),
 't30-ocean-aqua':      dict(frame='circle', gal='masonry', ev='rows', div='wave', cdHero=True, order=['couple','events','gallery','welcome']),
 't31-magenta-sangeet': dict(gal='polaroid', ev='ticket', div='dots', sec='bands', order=['cd','events','couple','gallery','welcome']),
 't32-vintage-parchment': dict(gal='grid',   ev='cards', div='line', cornerMotif='rings'),
 't33-copper-charcoal': dict(gal='strip',    ev='rows', div='none', sec='plain', order=['couple','events','cd','gallery','welcome']),
 't34-mint-gold':       dict(frame='blob',   gal='feature', ev='cards', div='dots', sec='plain'),
 't35-indigo-starry':   dict(gal='masonry',  ev='round', div='motif', sec='bands', cdHero=True, order=['couple','events','gallery','welcome']),
 't36-peach-blossom':   dict(frame='circle', gal='polaroid', ev='rows', div='wave', order=['couple','cd','events','gallery','welcome']),
 't37-saffron-temple':  dict(gal='grid',     ev='cards', div='line', sec='plain', order=['cd','events','couple','gallery','welcome']),
 't38-champagne-luxe':  dict(frame='tall',   gal='feature', ev='rows', div='none', order=['couple','events','cd','gallery','welcome']),
 't39-red-rose-garden': dict(frame='oval',   gal='strip', ev='ticket', div='dots'),
 't40-grey-blush-modern': dict(gal='masonry', ev='cards', div='none', sec='bands', order=['events','cd','couple','gallery','welcome']),
 't41-sunflower-rustic': dict(frame='tape',  gal='polaroid', ev='ticket', div='wave', cornerMotif='sun'),
 't42-pearl-white-gold': dict(frame='hex',   gal='strip', ev='round', div='motif', order=['couple','events','cd','gallery','welcome']),
}
# Standard Telugu invitation headings (please have a Telugu speaker confirm the wording you prefer)
TE = {
 't13-royal-navy':'శుభ వివాహ ఆహ్వానం','t14-blush-rosegold':'వివాహ ఆహ్వాన పత్రిక','t15-peacock-teal':'పెళ్లి పిలుపు','t16-ivory-sage':'శుభమస్తు',
 't17-wine-rose':'శ్రీ రస్తు శుభమస్తు','t18-art-deco-black':'శుభ లగ్న పత్రిక','t19-terracotta-boho':'కళ్యాణ వైభోగం','t20-lavender-silver':'దివ్య ఆశీస్సులతో',
 't21-haldi-yellow':'శుభ ముహూర్తం','t22-mehendi-green':'ఆహ్వాన పత్రిక','t23-sky-pastel':'శుభ వివాహం','t24-coral-sunset':'వివాహ మహోత్సవం',
 't25-teal-coral-modern':'పెళ్లి వేడుక','t26-mono-editorial':'శుభమస్తు','t27-forest-botanical':'శుభలేఖ','t28-plum-gold':'వివాహ మహోత్సవం',
 't29-ruby-kanchi':'కళ్యాణ ఆహ్వానం','t30-ocean-aqua':'వివాహ శుభ ఆహ్వానం','t31-magenta-sangeet':'సంగీత్ రాత్రి','t32-vintage-parchment':'ఆహ్వాన పత్రిక',
 't33-copper-charcoal':'శుభ ముహూర్తం','t34-mint-gold':'శుభలేఖ','t35-indigo-starry':'దివ్య ఆశీస్సులతో','t36-peach-blossom':'పెళ్లి శుభలేఖ',
 't37-saffron-temple':'మంగళ వివాహ ఆహ్వానం','t38-champagne-luxe':'శుభ ఆహ్వానం','t39-red-rose-garden':'శుభ లగ్న పత్రిక','t40-grey-blush-modern':'వివాహ ఆహ్వాన పత్రిక',
 't41-sunflower-rustic':'పెళ్లి శుభలేఖ','t42-pearl-white-gold':'శుభ లగ్న పత్రిక',
}

# ---- RICH INDIAN FESTIVE PASS: jewel / zari colours, garlands, diyas, lights, gold effects ----
def DECO(toran='marigold', lights=False, diya=True, rays=True, f=('#ffb703', '#fb8500', '#ff5d8f')):
    return dict(toran=toran, lights=lights, diya=diya, rays=rays, f=list(f))
MG = ('#ffb703', '#fb8500', '#ff5d8f')          # marigold + rose
RICH = {
 't13-royal-navy': dict(title='Royal Navy & Gold — Maharaja', group='Royal & Gold', tags='Golden bells · Gold rain · Doors', effect='goldrain', fb=F('Cormorant Garamond','400;600'),
   desc='A maharaja-style night: deep navy with gold zari, a garland of golden bells, flickering diyas, a rotating sunburst, falling gold dust and a double-door opening.',
   deco=DECO('bells', False, True, True)),
 't14-blush-rosegold': dict(title='Rani Pink & Gold', group='Colourful', tags='Marigold toran · Falling flowers · Envelope', effect='flowers',
   desc='Festive rani-pink and gold zari with a hanging marigold garland, flickering diyas, falling flowers and an envelope that opens with a golden seal.',
   pal=P('#5b0b3a','#470829','#6e1247','#fff0f6','#f3bfd6','#f5c451','#ffe08a','#3a0624','#f5c45155','#c2185b','#5b0b3a', intro='#470829'),
   deco=DECO('marigold', False, True, True, ('#ff5fa2', '#c2185b', '#ffb703'))),
 't15-peacock-teal': dict(title='Peacock Teal & Copper — Fairy Lights', tags='Fairy lights · Mango leaves · Curtains', effect='fireflies',
   desc='Rich peacock teal with copper and gold, twinkling fairy lights, a mango-leaf toran, fireflies and a theatre-curtain opening.',
   deco=DECO('mango', True, True, True)),
 't16-ivory-sage': dict(title='Ivory & Kumkum Red — Classic', group='Traditional', tags='Marigold toran · Marigold petals', effect='marigold',
   desc='Classic ivory and kumkum red with gold, a marigold garland, flickering diyas and falling marigold petals — the look of a traditional Telugu wedding card.',
   pal=P('#fff6e5','#fbe8c6','#fffdf6','#4a0d12','#7a4a3a','#b0102a','#d4a017','#ffffff','#b0102a44','#f6d58c','#b0102a'),
   deco=DECO('marigold', False, True, True)),
 't17-wine-rose': dict(title='Wine & Gold — Bridal Night', tags='Marigold toran · Wax seal · Flowers', effect='flowers',
   desc='Deep wine and burnished gold with a bold poster heading, hanging marigolds, flickering diyas, falling flowers and a wax-seal opening.',
   pal=P('#3b0a1c','#2c0714','#4e1226','#fbe8ec','#e3b9c2','#e8b04a','#ffd98a','#2c0714','#e8b04a55','#7a1a3a','#3b0a1c', intro='#2c0714'),
   deco=DECO('marigold', False, True, True, ('#ff6b8b', '#c2185b', '#ffb703'))),
 't18-art-deco-black': dict(title='Black & Gold — Royal Fireworks', tags='Fairy lights · Fireworks · Doors', effect='fireworks',
   desc='Black and gold glamour: strings of fairy lights, fireworks bursting across the page, flickering diyas and a double-door opening.',
   deco=DECO('none', True, True, True)),
 't19-terracotta-boho': dict(title='Rajasthani Sunset — Orange & Pink', group='Colourful', tags='Marigold toran · Marigold petals · Split screen', effect='marigold',
   desc='A Rajasthani sunset of burnt orange, hot pink and gold with a full-height photo panel, a marigold garland, diyas and falling marigolds.',
   pal=P('#3b1205','#2a0c03','#4f1c0a','#fff1e0','#f2c4a0','#ff9f1c','#ffd166','#2a0c03','#ff9f1c55','#e4572e','#3b1205'),
   deco=DECO('marigold', False, True, True, ('#ff9f1c', '#e4572e', '#ff3d81'))),
 't20-lavender-silver': dict(title='Royal Purple & Gold', group='Royal & Gold', tags='Golden bells · Fairy lights · Envelope', effect='sparkles',
   desc='Regal purple with gold, golden bells, twinkling lights, sparkling gold dust and an envelope opening — a palace-evening look.',
   pal=P('#2b0d4a','#1f0836','#3a1763','#f7ecff','#d3bdec','#f2c14e','#ffe08a','#1f0836','#f2c14e55','#6a2fb0','#2b0d4a', intro='#1f0836'),
   deco=DECO('bells', True, True, True)),
 't21-haldi-yellow': dict(title='Haldi Yellow — Turmeric Morning', tags='Marigold toran · Marigold petals · Wax seal', effect='marigold',
   desc='A sunny turmeric-and-maroon design for the haldi and pelli kuthuru — marigold garlands, diyas, falling marigolds and a wax-seal opening.',
   pal=P('#fff0a8','#ffe066','#fffbe0','#4a0d12','#8a4a1a','#c2410c','#e11d48','#ffffff','#c2410c55','#ffc300','#e85d04'),
   deco=DECO('marigold', False, True, True, ('#ff9f1c', '#e85d04', '#ffd60a'))),
 't22-mehendi-green': dict(title='Mehendi Green & Gold', tags='Mango leaves · Falling leaves · Curtains', effect='leaves',
   desc='Deep mehendi green with antique gold, a mango-leaf toran, paisley art, falling leaves and a curtain-raise opening.',
   deco=DECO('mango', False, True, True)),
 't23-sky-pastel': dict(title='Sindoor Red & Gold — Vivaha', group='Traditional', tags='Marigold toran · Jasmine petals', effect='jasmine',
   desc='Sindoor red and gold in an editorial layout with a marigold garland, flickering diyas and falling white jasmine petals.',
   pal=P('#7b1c0e','#5e130a','#93260f','#fff3e0','#f7cfae','#ffc247','#ffe29a','#5e130a','#ffc24755','#e25822','#7b1c0e'),
   deco=DECO('marigold', False, True, True, ('#ffb703', '#e85d04', '#ffffff'))),
 't24-coral-sunset': dict(title='Peach & Maroon — Sandhya', group='Colourful', tags='Marigold toran · Falling flowers · Doors', effect='flowers',
   desc='Warm peach and maroon with gold — a full-height photo panel, a marigold garland, diyas, falling flowers and a double-door opening.',
   pal=P('#ffe5d0','#ffd3b0','#fff4ea','#4a0d12','#8a4a3a','#9b1b30','#c98a1a','#ffffff','#9b1b3044','#ffb88c','#9b1b30', intro='#9b1b30'),
   deco=DECO('marigold', False, True, True, ('#ff8c42', '#d1495b', '#ffb703'))),
 't25-teal-coral-modern': dict(title='Turquoise & Pink — Rajasthani Turban', group='Colourful', tags='Fairy lights · Marigold toran · Confetti', effect='confetti', fd=F('Rakkas'), wd=400, fb=F('Mulish','400;700'),
   desc='Bright turquoise, hot pink and gold with big poster type, fairy lights, a garland and a burst of festive confetti.',
   pal=P('#06484f','#043a40','#0a5d66','#ecfffb','#b4e8de','#ffd166','#ff5c8a','#043a40','#ffd16655','#0aa6b7','#06484f'), palette=['#ffd166','#ff5c8a','#ffffff','#7cf0ff','#ff9f1c'],
   deco=DECO('marigold', True, True, True, ('#ff5c8a', '#d6336c', '#ffd166'))),
 't26-mono-editorial': dict(title='Ivory, Maroon & Gold — Minimal Royal', group='Traditional', tags='Golden bells · Gold dust', effect='sparkles',
   desc='A calm, royal editorial design in ivory with maroon text and gold lines, golden bells, flickering diyas and drifting gold sparkles.',
   pal=P('#fffaf0','#f6ead2','#ffffff','#3b0a14','#7a4a4a','#8b1e2d','#c9a227','#ffffff','#c9a22766','#f1dba5','#c9a227'),
   deco=DECO('bells', False, True, True)),
 't27-forest-botanical': dict(title='Forest Green & Gold — Vana Vivaha', tags='Fairy lights · Mango leaves · Fireflies', effect='fireflies',
   desc='Deep forest green with gold — fairy lights, a mango-leaf toran, glowing fireflies, flickering diyas and an envelope opening.',
   deco=DECO('mango', True, True, True)),
 't28-plum-gold': dict(title='Plum & Gold — Royal Night', tags='Golden bells · Fairy lights · Gold rain', effect='goldrain',
   desc='Opulent plum and gold with golden bells, twinkling lights, falling gold dust, a diamond motif, a polaroid timeline and a wax-seal opening.',
   deco=DECO('bells', True, True, True)),
 't29-ruby-kanchi': dict(title='Ruby Red & Zari — Kanchipuram', tags='Marigold toran · Marigold petals · Doors',
   desc='A kanchipuram-silk inspired ruby red and zari gold design in a printed-card frame, with a hanging marigold garland, diyas, falling marigolds and a temple-door opening.',
   deco=DECO('marigold', False, True, True)),
 't30-ocean-aqua': dict(title='Sea Green & Gold — Coastal', group='Nature & Boho', tags='Mango leaves · Fairy lights · Jasmine', effect='jasmine',
   desc='Deep sea-green with gold for a coastal wedding — fairy lights, a mango-leaf garland, flickering diyas, falling jasmine and a curtain opening.',
   pal=P('#06403a','#04302c','#0a544b','#effaf5','#b3e0d4','#f2c14e','#ffe08a','#04302c','#f2c14e55','#12a38a','#06403a', intro='#04302c'),
   deco=DECO('mango', True, True, True)),
 't31-magenta-sangeet': dict(title='Magenta Sangeet Night', tags='Fairy lights · Fireworks · Wax seal', effect='fireworks', fd=F('Sahitya','400;700'), wd=700,
   desc='A party-ready magenta and gold sangeet design with big poster type, fairy lights, fireworks and a wax-seal opening.',
   deco=DECO('none', True, True, True)),
 't32-vintage-parchment': dict(title='Antique Gold — Heritage', group='Traditional', tags='Golden bells · Gold rain · Envelope', effect='goldrain',
   desc='A heritage card in antique gold and brown with golden bells, flickering diyas, falling gold dust and an envelope opening.',
   deco=DECO('bells', False, True, True)),
 't33-copper-charcoal': dict(title='Bronze & Maroon — Heritage Night', group='Dark & Dramatic', tags='Fairy lights · Golden bells · Split screen', effect='fireflies', fd=F('Yatra One'), wd=400,
   desc='Dark maroon-brown with bronze and gold, a full-height photo panel, fairy lights, golden bells and softly glowing lights.',
   pal=P('#2b0f0a','#200a06','#3b1a12','#f6e6d0','#d9b996','#d4883a','#f2b66d','#200a06','#d4883a55','#7a3a1c','#2b0f0a'), palette=['#f2b66d','#ffd9a0','#ffffff'],
   deco=DECO('bells', True, True, True)),
 't34-mint-gold': dict(title='Pista Green & Gold', group='Nature & Boho', tags='Mango leaves · Falling flowers · Envelope', effect='flowers',
   desc='Traditional pista green and gold on a light page, a mango-leaf toran, diyas, falling flowers, a polaroid timeline and an envelope opening.',
   pal=P('#f0f5d8','#e3ecb8','#fbfde9','#2a3510','#5f6b2e','#8a6d00','#c9a227','#ffffff','#8a6d0044','#cfe08a','#9bbb3a'), palette=['#ffb703','#ff5d8f','#ffffff','#9bbb3a'],
   deco=DECO('mango', False, True, True)),
 't35-indigo-starry': dict(title='Indigo & Gold — Starry Night', tags='Fairy lights · Twinkling stars · Doors', effect='stars',
   desc='A celestial indigo night with golden stars, strings of fairy lights, a rotating sunburst and a double-door opening.',
   deco=DECO('none', True, False, True)),
 't36-peach-blossom': dict(title='Lotus Pink & Gold', group='Colourful', tags='Marigold toran · Falling flowers · Curtains', effect='flowers',
   desc='Soft lotus pink with deep magenta and gold, a hanging garland, flickering diyas, falling flowers and a curtain-raise opening.',
   pal=P('#ffe9f1','#ffd6e6','#fff7fb','#4a0f2a','#8a4a64','#a4134f','#d4a017','#ffffff','#a4134f44','#ffc2d9','#e0407f', intro='#a4134f'), palette=['#ff5d8f','#ffb3cf','#ffffff','#f9c74f'],
   deco=DECO('marigold', False, True, True, ('#ff5d8f', '#c2185b', '#ffb703'))),
 't37-saffron-temple': dict(title='Saffron & Green — Temple Wedding', tags='Marigold toran · Marigold petals · Doors', effect='marigold',
   desc='Auspicious saffron and temple green on cream, bold poster-style names, a marigold garland, diyas and a temple-door opening.',
   deco=DECO('marigold', False, True, True, ('#ff9f1c', '#e85d04', '#14732f'))),
 't38-champagne-luxe': dict(title='Champagne, Gold & Wine', group='Royal & Gold', tags='Golden bells · Gold rain · Wax seal', effect='goldrain',
   desc='Elegant champagne and gold with wine accents, golden bells, flickering diyas, falling gold dust and a wax-seal opening.',
   pal=P('#f3e7d3','#eadbc0','#faf3e6','#2a0a14','#6b4a45','#7b1230','#c9a24b','#ffffff','#7b123044','#e0cfa8','#bfa26a', intro='#2a0a14'),
   deco=DECO('bells', False, True, True)),
 't39-red-rose-garden': dict(title='Bridal Red & Gold', group='Traditional', tags='Marigold toran · Falling flowers · Curtains', effect='flowers',
   desc='Bridal red and gold with a hanging marigold garland, flickering diyas, a sunburst, falling flowers and a curtain-raise opening.',
   pal=P('#6e0b16','#520811','#85121f','#fff1e6','#f6c9b8','#ffcc4d','#ffe49a','#520811','#ffcc4d55','#c1121f','#6e0b16', intro='#520811'), palette=['#ffb703','#fb8500','#ff5d8f','#ffffff'],
   deco=DECO('marigold', False, True, True)),
 't40-grey-blush-modern': dict(title='Charcoal & Rose Gold — Evening', group='Dark & Dramatic', tags='Fairy lights · Sparkles · Split screen', effect='sparkles', fd=F('Ranga','400;700'), wd=700,
   desc='A dark charcoal evening with rose gold, a full-height photo panel, twinkling fairy lights, flickering diyas and drifting sparkles.',
   pal=P('#26202a','#1c171f','#342b38','#f5ebe6','#d9c4c0','#e8a98c','#ffd0bd','#1c171f','#e8a98c55','#5a4a5e','#26202a'),
   deco=DECO('none', True, True, True)),
 't41-sunflower-rustic': dict(title='Marigold Orange & Maroon', group='Colourful', tags='Marigold toran · Golden bells · Printed card', effect='marigold', fd=F('Karma','400;700'), wd=700,
   desc='A festive marigold-orange and maroon printed card with a hanging garland, flickering diyas, falling marigolds and taped photos.',
   pal=P('#ffe0a3','#ffcf70','#fff3d6','#5a1010','#8a4a1a','#b3360b','#e07a00','#ffffff','#b3360b44','#ffb703','#e85d04'),
   deco=DECO('marigold', False, True, True, ('#ff9f1c', '#e85d04', '#ffd60a'))),
 't42-pearl-white-gold': dict(title='Ivory & Gold — Heritage', group='Royal & Gold', tags='Golden bells · Gold rain · Envelope', effect='goldrain',
   desc='Warm ivory and old gold with golden bells, flickering diyas, a polaroid timeline, falling gold dust and an envelope opening.',
   pal=P('#fff9ea','#f5e8c8','#fffdf5','#3a2a0a','#7a6232','#9a6b00','#d4a017','#ffffff','#d4a01766','#f3d98a','#c9951a'),
   deco=DECO('bells', False, True, True)),
}
# every template gets an opening animation (no plain page loads)
INTRO = {'t16-ivory-sage': 'seal', 't19-terracotta-boho': 'doors', 't23-sky-pastel': 'envelope', 't25-teal-coral-modern': 'curtain',
         't33-copper-charcoal': 'doors', 't40-grey-blush-modern': 'seal', 't41-sunflower-rustic': 'envelope'}
TAGS = {'t16-ivory-sage': 'Marigold toran · Marigold petals · Wax seal', 't19-terracotta-boho': 'Marigold toran · Marigold petals · Doors',
        't23-sky-pastel': 'Marigold toran · Jasmine petals · Envelope', 't25-teal-coral-modern': 'Fairy lights · Confetti · Curtains',
        't33-copper-charcoal': 'Fairy lights · Golden bells · Doors', 't40-grey-blush-modern': 'Fairy lights · Sparkles · Wax seal',
        't41-sunflower-rustic': 'Marigold toran · Falling marigolds · Envelope', 't26-mono-editorial': 'Golden bells · Gold dust · Wax seal'}
INTRO['t26-mono-editorial'] = 'seal'
T = [dict(t, **RICH.get(t['id'], {})) for t in T]
LAMP = dict(zip(['t%d' % i for i in range(13, 43)],
    ['brass','lotus','hanging','clay','brass','standing','clay','hanging','clay','lotus','standing','brass','hanging','standing','lotus',
     'brass','standing','clay','hanging','brass','standing','lotus','hanging','lotus','clay','standing','brass','hanging','clay','lotus']))
FATHERS = ['K. Venkata Rao', 'P. Srinivasa Reddy', 'M. Satyanarayana', 'G. Ramesh Naidu', 'B. Krishna Murthy', 'S. Nageswara Rao', 'D. Prasad Varma']
MOTHERS = ['Lakshmi', 'Padmavathi', 'Sarada', 'Vijayalakshmi', 'Annapurna', 'Sujatha', 'Kamala']
for _i, t in enumerate(T):
    d = dict(t.get('deco') or DECO()); d['diya'] = True
    d['lamp'] = LAMP[t['id'].split('-')[0]]
    t['deco'] = d
    t['groomLine'] = 'Son of Sri %s & Smt. %s' % (FATHERS[_i % 7], MOTHERS[_i % 7])
    t['brideLine'] = 'Daughter of Sri %s & Smt. %s' % (FATHERS[(_i * 3 + 2) % 7], MOTHERS[(_i * 2 + 3) % 7])
# ---- real sample photos (assets/photos, credits in CREDITS.txt) ----
PHOTO_ALT = {0:'Bride in bridal jewellery',3:'Bride in traditional jewellery',4:'Smiling bride',5:'Bride in red bridal dress',7:'Bride with a warm smile',8:'Bride holding a kalash',1:'Bride with nose ring and veil',13:'Bride in a red dupatta',
 18:'Groom with flower garlands',19:'Groom in turban and garlands',20:'Groom in a traditional wedding crown',58:'Couple wearing wedding garlands',21:'Couple in traditional wedding attire',47:'Couple exchanging garlands',46:'Couple with flower garlands',31:'Couple at the haldi ceremony',10:'Bride and groom',
 44:'Engagement ring on a thali',42:'Exchanging rings',45:'Wedding rings in the palm',43:'Hands with a wedding ring',32:'Haldi ceremony hands',28:'Haldi on the palms',30:'Applying haldi',29:'Haldi ceremony',37:'Bridal mehendi',35:'Mehendi on the hand',38:'Mehendi design',36:'Applying mehendi',60:'Henna hands with bangles',
 50:'Drummers playing at the wedding',62:'Classical dance performance',64:'Evening music and celebration',41:'Flower garlands in the bride\'s hands',53:'Garlands at the ceremony',49:'Kalash with lamp and coconut',23:'Wedding ceremony at the mandap',48:'Decorated kalash',61:'Decorated wedding stage',57:'Wedding lights in Telugu',56:'Illuminated wedding welcome arch',55:'Marigold decoration',52:'Diya with flowers',51:'Aarti plate',16:'Bride\'s hands with a diya',54:'Flower-decorated bed'}
HERO = [58,21,47,46,31,10,0,3,5,8,13,7]
BRIDE = [0,3,4,5,7,8,1,13]; GROOM = [18,19,20]
TILEPOOL = [[44,42,45,43],[32,28,30,29],[37,35,38,36,60],[50,62,64],[41,53,46],[49,23,47,48],[61,57,56,55],[52,51,16,54]]
def _ph(i, pos='50% 30%'): return ['p%02d.jpg' % i, PHOTO_ALT[i], pos]
for _k, t in enumerate(T):
    hero = HERO[(_k * 5) % 12]
    bride = next(b for b in (BRIDE[(_k * 3 + j) % 8] for j in range(8)) if b != hero)
    tiles = []
    for c, pool in enumerate(TILEPOOL):
        v = pool[(_k + c) % len(pool)]
        if v == hero: v = pool[(pool.index(v) + 1) % len(pool)]
        tiles.append(_ph(v, '50% 50%'))
    t['photos'] = {'hero': _ph(hero, '50% 22%'), 'groom': _ph(GROOM[_k % 3], '50% 20%'), 'bride': _ph(bride, '50% 25%'), 'tiles': tiles}
for t in T:
    if t['id'] in INTRO: t['intro'] = INTRO[t['id']]
    if t['id'] in TAGS: t['tags'] = TAGS[t['id']]

# ---- readability: nudge colours until text meets WCAG AA (4.5:1) ----
def _lum(h):
    h = h.lstrip('#'); r, g, b = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    f = lambda c: c / 12.92 if c <= .03928 else ((c + .055) / 1.055) ** 2.4
    return .2126 * f(r) + .7152 * f(g) + .0722 * f(b)
def _cr(a, b):
    la, lb = _lum(a), _lum(b)
    if la < lb: la, lb = lb, la
    return (la + .05) / (lb + .05)
def _mix(c, t, k):
    c = c.lstrip('#'); t = t.lstrip('#')
    return '#' + ''.join('%02x' % round(int(c[i:i+2], 16) * (1 - k) + int(t[i:i+2], 16) * k) for i in (0, 2, 4))
def readable(color, bgs, minr=4.5):
    """Darken (on light pages) or lighten (on dark pages) `color` until it reads on every background."""
    dark = sum(_lum(b) for b in bgs) / len(bgs) < .4
    target = '#ffffff' if dark else '#000000'
    for k in [i / 40 for i in range(0, 41)]:
        c = _mix(color, target, k)
        if all(_cr(c, b) >= minr for b in bgs): return c
    return target
def text_on(bg, prefer):
    for c in (prefer, '#ffffff', '#111111'):
        if _cr(c, bg) >= 4.5: return c
    return '#ffffff' if _cr('#ffffff', bg) > _cr('#111111', bg) else '#111111'

def gfont(f):
    n, w = f
    q = n.replace(' ', '+')
    return q + (':wght@' + w if w else '')

def build(t):
    pal = dict(t['pal'])
    surfaces = [pal['bg'], pal['bg2'], pal['card']]
    pal['mut'] = readable(pal['mut'], surfaces)
    pal['a'] = readable(pal['a'], surfaces)
    pal['ona'] = text_on(pal['a'], pal['ona'])
    t = dict(t); t['te'] = TE.get(t['id'], t['te'])
    fonts = []
    for k in ('fd', 'fb', 'fs', 'ft'):
        s = gfont(t[k])
        if s not in fonts: fonts.append(s)
    href = 'https://fonts.googleapis.com/css2?' + '&'.join('family=' + f for f in fonts) + '&display=swap'
    pat, patsz = PATS[t['pat']]
    q = lambda f: "'" + f[0] + "'"
    hero_bg = f"radial-gradient(circle at 50% 0,{pal['ph1']}66,transparent 62%),radial-gradient(circle at 0 100%,{pal['ph2']}33,transparent 55%)"
    css = ':root{' + ';'.join([
        f"--bg:{pal['bg']}", f"--bg2:{pal['bg2']}", f"--card:{pal['card']}", f"--ink:{pal['ink']}", f"--mut:{pal['mut']}",
        f"--a:{pal['a']}", f"--a2:{pal['a2']}", f"--on-a:{pal['ona']}", f"--line:{pal['line']}", f"--ph1:{pal['ph1']}", f"--ph2:{pal['ph2']}",
        f"--intro-bg:{pal.get('intro', pal['bg2'])}", f"--hero-bg:{hero_bg}", f"--pat:{pat}", f"--patsz:{patsz}",
        f"--fd:{q(t['fd'])},serif", f"--fb:{q(t['fb'])},Georgia,serif", f"--fs:{q(t['fs'])},cursive", f"--ft:{q(t['ft'])},'Noto Serif Telugu',serif",
        f"--wd:{t['wd']}", f"--rad:{t['rad']}", f"--rad2:{t['rad2']}"]
        + ([f"--m1:{t['deco']['f'][0]}", f"--m2:{t['deco']['f'][1]}", f"--m3:{t['deco']['f'][2]}"] if t.get('deco') else [])) + '}'
    cfg = {
        'layout': t['layout'], 'intro': t['intro'], 'effect': t['effect'], 'reveal': t['reveal'], 'cd': t['cd'],
        'motif': t['motif'], 'motif2': t['motif2'], 'names': [t['g'], t['b']], 'telugu': t['te'],
        'date': t['date'], 'venue': t['venue'],
        'events': [{'n': n, 'd': d, 'v': v} for n, d, v in t['evs']],
        'story': f"With the blessings of God and our elders, {t['g']} and {t['b']} are joining hands to begin a new life together. We cordially invite you and your family to bless the couple with your presence.",
        'blessing': f"We are filled with joy to welcome you to the wedding of {t['g']} and {t['b']}. Come with your family, share our happiness and bless the couple — your presence is the greatest gift.",
        'tagline': 'With our elders\' blessings',
        'groomLine': t.get('groomLine', 'The Groom'), 'brideLine': t.get('brideLine', 'The Bride'),
        'compliments': 'With best compliments from our families, relatives and friends',
        'hashtag': '#' + t['g'].split()[0] + 'Weds' + t['b'].split()[0],
        'mark': '✦',
    }
    if 'palette' in t: cfg['palette'] = t['palette']
    if t.get('photos'): cfg['photos'] = t['photos']
    if t.get('deco'): cfg['deco'] = {k: v for k, v in t['deco'].items() if k != 'f'}
    cfg.update(VAR.get(t['id'], {}))
    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{t['g']} &amp; {t['b']} · Wedding Invitation</title>
<meta name="theme-color" content="{pal['bg']}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="{href}" rel="stylesheet">
<link rel="stylesheet" href="../_shared/invite.css">
<style>{css}</style>
</head>
<body>
<noscript><p style="padding:2rem;text-align:center">Please enable JavaScript to view this invitation.</p></noscript>
<script>window.INVITE={json.dumps(cfg, ensure_ascii=False)};</script>
<script src="../_shared/invite.js"></script>
</body>
</html>
"""
    d = ROOT / 'templates' / t['id']; d.mkdir(parents=True, exist_ok=True)
    (d / 'index.html').write_text(html, encoding='utf-8')

def js_entry(t):
    feats = [
        {'doors': 'Double-door opening animation', 'envelope': 'Envelope-opening animation', 'curtain': 'Curtain-raise opening animation', 'seal': 'Wax-seal opening animation', 'none': 'Opens straight to the invitation'}[t['intro']],
        {'sparkles': 'Twinkling gold sparkles', 'petals': 'Falling flower petals', 'marigold': 'Falling marigold petals', 'leaves': 'Drifting leaves', 'fireflies': 'Glowing fireflies', 'hearts': 'Floating hearts', 'bubbles': 'Floating bubbles', 'confetti': 'Confetti burst', 'flowers': 'Falling flowers', 'jasmine': 'Falling jasmine petals', 'goldrain': 'Shower of gold dust', 'fireworks': 'Fireworks', 'stars': 'Twinkling stars', 'snow': 'Softly falling flakes', 'none': 'Clean, effect-free page'}[t['effect']],
        ({'marigold': 'Hanging marigold garland', 'mango': 'Mango-leaf toran', 'bells': 'Hanging golden bells', 'none': 'Gold ornamental border'}[t['deco']['toran']] if t.get('deco') else 'Ornamental border'),
        'Tap-to-light diya lamps & twinkling lights' if t.get('deco') and t['deco'].get('lights') else 'Tap-to-light diya lamps',
        'Live countdown to the wedding', 'Events with maps & add-to-calendar', 'Photo gallery with swipe & zoom', 'Sample bride, groom & ceremony photos', 'Tap effects: petal bursts, lamps, bells', 'Welcome message, save-the-date & WhatsApp share', 'Background music with mute button']
    return "  { folder: %s, title: %s, style: %s, tags: %s, status: 'live',\n    desc: %s,\n    features: %s }" % (
        json.dumps(t['id']), json.dumps(t['title'], ensure_ascii=False), json.dumps(t['group']), json.dumps(t['tags'], ensure_ascii=False),
        json.dumps(t['desc'], ensure_ascii=False), json.dumps(feats, ensure_ascii=False))

def main():
    for t in T: build(t)
    gp = ROOT / 'gallery.js'; s = gp.read_text(encoding='utf-8')
    block = '/*NEW-TEMPLATES-START*/\n' + ',\n'.join(js_entry(t) for t in T) + '\n  /*NEW-TEMPLATES-END*/'
    s2 = re.sub(r'/\*NEW-TEMPLATES-START\*/.*?/\*NEW-TEMPLATES-END\*/', lambda m: block, s, flags=re.S)
    gp.write_text(s2, encoding='utf-8')
    print('built', len(T), 'templates')

if __name__ == '__main__':
    main()
