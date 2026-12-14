if(/[?&]card=1/.test(location.search)){HTMLMediaElement.prototype.play=function(){return Promise.resolve()};addEventListener('load',function(){setTimeout(function(){var i=document.getElementById('intro');if(i)i.click()},500)})}
window.__go=()=>document.body.classList.add('go');
// ---- procedural botanical illustration (canvas, seeded) ----
const FL=(function(){
function rng(seed){return()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}}
const PAL=[
 {a:'#d9c79f',b:'#f6ecd4',c:'#fffdf6',e:'rgba(140,110,60,.30)'},
 {a:'#d2b88a',b:'#ecdcb7',c:'#fbf1d9',e:'rgba(130,100,50,.32)'},
 {a:'#e2d2bf',b:'#f7ece0',c:'#fffaf3',e:'rgba(150,115,80,.28)'},
 {a:'#cdd5bf',b:'#eef1e4',c:'#ffffff',e:'rgba(90,110,80,.26)'}];
function petal(x,len,wid,p,ruf){
 x.beginPath();x.moveTo(0,0);
 x.bezierCurveTo(-wid*.95,-len*.12,-wid*1.2,-len*.72,-wid*.42,-len*.97);
 x.quadraticCurveTo(-wid*.1,-len*(1.03+(ruf?.04:0)),0,-len*(1.0+(ruf?.02:0)));
 x.quadraticCurveTo(wid*.1,-len*(1.03+(ruf?.04:0)),wid*.42,-len*.97);
 x.bezierCurveTo(wid*1.2,-len*.72,wid*.95,-len*.12,0,0);x.closePath();
 const g=x.createLinearGradient(0,0,0,-len);g.addColorStop(0,p.a);g.addColorStop(.5,p.b);g.addColorStop(1,p.c);
 x.fillStyle=g;x.fill();x.lineWidth=.7;x.strokeStyle=p.e;x.stroke();
 // soft vein
 x.beginPath();x.moveTo(0,-len*.15);x.quadraticCurveTo(wid*.1,-len*.5,0,-len*.82);x.strokeStyle='rgba(120,95,55,.10)';x.lineWidth=.8;x.stroke();
}
function flower(x,cx,cy,R,p,r,peony){
 x.save();x.translate(cx,cy);x.rotate(r()*6.283);
 x.shadowColor='rgba(60,50,25,.38)';x.shadowBlur=R*.28;x.shadowOffsetY=R*.1;
 const rings=peony?6:5;
 for(let i=0;i<rings;i++){const k=i/(rings-1);
  const n=Math.round((peony?11:8)-k*(peony?5:3)),len=R*(1-k*.66),wid=len*(.5-k*.04);
  x.shadowBlur=i==0?R*.28:R*.07;x.shadowOffsetY=i==0?R*.1:R*.02;x.shadowColor=i==0?'rgba(60,50,25,.38)':'rgba(90,70,35,.30)';
  const off=R*.16*(1-k);
  for(let j=0;j<n;j++){x.save();x.rotate(j*6.283/n+i*.62+(r()-.5)*.28);x.translate(0,-off);x.scale(.92+r()*.16,1);petal(x,len*(.92+r()*.14),wid,p,peony);x.restore()}}
 x.shadowColor='transparent';
 // tight centre swirl
 const cg=x.createRadialGradient(0,0,0,0,0,R*.2);cg.addColorStop(0,p.a);cg.addColorStop(1,p.b);x.fillStyle=cg;x.beginPath();x.arc(0,0,R*.19,0,6.283);x.fill();
 x.strokeStyle='rgba(120,92,50,.45)';x.lineWidth=.9;for(let i=0;i<3;i++){x.beginPath();x.arc(0,0,R*(.05+i*.045),i*2,i*2+4.2);x.stroke()}
 x.restore()}
function leaf(x,px,py,ang,L,W,col){
 x.save();x.translate(px,py);x.rotate(ang);
 x.beginPath();x.moveTo(0,0);x.bezierCurveTo(W,-L*.25,W,-L*.75,0,-L);x.bezierCurveTo(-W,-L*.75,-W,-L*.25,0,0);
 const g=x.createLinearGradient(-W,0,W,-L);g.addColorStop(0,col[0]);g.addColorStop(1,col[1]);x.fillStyle=g;
 x.shadowColor='rgba(40,60,35,.28)';x.shadowBlur=3;x.shadowOffsetY=1.5;x.fill();x.shadowColor='transparent';
 x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=.7;x.beginPath();x.moveTo(0,-1);x.lineTo(0,-L*.92);x.stroke();x.restore()}
function spray(x,sx,sy,ang,len,r,sc){
 const cols=[['#7f9677','#b4c3a8'],['#8fa585','#c5d1b9'],['#6f8868','#a3b697']];
 x.save();x.strokeStyle='#7d9274';x.lineWidth=1.6*sc;x.lineCap='round';
 const bend=(r()-.5)*len*.5,ex=sx+Math.sin(ang)*len+bend,ey=sy-Math.cos(ang)*len;
 x.beginPath();x.moveTo(sx,sy);x.quadraticCurveTo(sx+Math.sin(ang)*len*.5+bend,sy-Math.cos(ang)*len*.5,ex,ey);x.stroke();x.restore();
 const n=Math.round(len/17);
 for(let i=1;i<=n;i++){const t=i/n,qx=(1-t)*(1-t)*sx+2*(1-t)*t*(sx+Math.sin(ang)*len*.5+bend)+t*t*ex,qy=(1-t)*(1-t)*sy+2*(1-t)*t*(sy-Math.cos(ang)*len*.5)+t*t*ey;
  const a2=ang+(r()-.5)*.2;const L=(26-t*10)*sc*(.8+r()*.4),W=L*.46,c=cols[(r()*3)|0];
  leaf(x,qx,qy,a2-1.0-r()*.3,L,W,c);leaf(x,qx,qy,a2+1.0+r()*.3,L,W,c)}
 leaf(x,ex,ey,ang,18*sc,8*sc,cols[1])}
function filler(x,cx,cy,r,sc){
 x.save();x.strokeStyle='rgba(120,140,110,.7)';x.lineWidth=.8;
 for(let i=0;i<9;i++){const a=-Math.PI/2+(r()-.5)*2.2,l=(26+r()*34)*sc,ex=cx+Math.cos(a)*l,ey=cy+Math.sin(a)*l;x.beginPath();x.moveTo(cx,cy);x.lineTo(ex,ey);x.stroke();
  x.fillStyle='#fffdf6';x.shadowColor='rgba(60,60,40,.3)';x.shadowBlur=2;for(let k=0;k<3;k++){x.beginPath();x.arc(ex+(r()-.5)*5,ey+(r()-.5)*5,1.6*sc+r()*1.4,0,6.283);x.fill()}}
 x.restore()}
function draw(cv,W,H,seed,opts){
 const dpr=Math.min(2,window.devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';
 const x=cv.getContext('2d');x.scale(dpr,dpr);const r=rng(seed);const o=opts||{};
 const sc=Math.max(.5,Math.min(1.25,W/230));
 // greenery back layer
 const ns=o.sprays||Math.round(H/30);
 for(let i=0;i<ns;i++){const px=W*(.16+r()*.68),py=H*(.14+r()*.72);let ang=(r()-.5)*3.1,len=(70+r()*110)*sc;for(let k=0;k<8;k++){const ex=px+Math.sin(ang)*len,ey=py-Math.cos(ang)*len;if(ex>26&&ex<W-26&&ey>26&&ey<H-26&&px>26)break;len*=.78}spray(x,px,py,ang,len,r,sc)}
 // flowers
 const list=[];const nf=o.flowers||Math.round(H/58);
 for(let i=0;i<nf;i++){const big=r();const R=(big>.7?44+r()*14:big>.35?30+r()*10:20+r()*8)*sc;
  const bias=o.inner==='right'?(.25+r()*.75):(r()*.78);
  const R2=Math.min(R,W*.3,H*.3);list.push({x:Math.max(R2+6,Math.min(W-R2-6,W*bias)),y:Math.max(R2+6,Math.min(H-R2-6,H*(.02+r()*.98))),R:R2,p:PAL[(r()*PAL.length)|0],pe:r()>.5})}
 list.sort((a,b)=>b.R-a.R);list.forEach(f=>flower(x,f.x,f.y,f.R,f.p,r,f.pe));
 for(let i=0;i<(o.fillers||Math.round(H/110));i++)filler(x,W*(.15+r()*.7),H*(.45+r()*.5),r,sc);
 // small buds on top
 for(let i=0;i<Math.round(H/90);i++){flower(x,W*(.1+r()*.8),H*(.1+r()*.8),(10+r()*6)*sc,PAL[(r()*PAL.length)|0],r,false)}
}
return{draw,flower,spray,rng,PAL,leaf,filler};
})();

// petals
(function(){const c=['#e6d2ae','#cfdac6','#f1e4c8','#b7c4ad'],box=document.getElementById('petals');
for(let i=0;i<14;i++){const p=document.createElement('i');p.className='petal';p.style.left=Math.random()*100+'%';p.style.background=c[i%4];p.style.animationDuration=(9+Math.random()*8)+'s';p.style.animationDelay=(-Math.random()*14)+'s';p.style.transform='scale('+(.7+Math.random()*.7)+')';box.appendChild(p)}})();
function drawCl(){const a=document.getElementById('cb'),b=document.getElementById('ct');for(const [c,sd] of [[a,31],[b,57]]){FL.draw(c,120,120,sd,{sprays:4,flowers:3,fillers:1,inner:'left'})}}
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(drawCl);
// floral gate
const intro=document.getElementById('intro');let opened=false;
function drawGate(){const f=Math.min(1,innerHeight/844,innerWidth/390*1.05),set=(id,w,h,seed,o)=>FL.draw(document.getElementById(id),Math.round(w*f),Math.round(h*f),seed,o);
 set('cct',230,140,5,{sprays:5,flowers:5,fillers:1,inner:'left'});set('k1',190,230,23,{sprays:7,flowers:5,fillers:1,inner:'left'});set('k2',190,230,41,{sprays:7,flowers:5,fillers:1,inner:'left'});set('k3',210,250,67,{sprays:8,flowers:6,fillers:2,inner:'left'});set('k4',210,250,89,{sprays:8,flowers:6,fillers:2,inner:'left'})}
const song=new Audio('assets/song.mp3');song.loop=true;song.volume=0;
function playSong(){try{const p=song.play();if(p&&p.catch)p.catch(()=>{});let v=0;const iv=setInterval(()=>{v=Math.min(.7,v+.035);song.volume=v;if(v>=.7)clearInterval(iv)},150)}catch(e){}}
function openEnv(){if(opened)return;opened=true;playSong();const mb=document.getElementById('mute');mb.hidden=false;intro.classList.add('open');setTimeout(()=>window.__go(),5500);
 setTimeout(()=>{intro.classList.add('gone');document.body.classList.remove('lock')},5100)}
intro.addEventListener('click',openEnv);intro.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openEnv()}});
document.getElementById('mute').addEventListener('click',e=>{const b=e.currentTarget;if(song.paused){song.play().catch(()=>{});b.classList.remove('off');b.setAttribute('aria-label','Pause music')}else{song.pause();b.classList.add('off');b.setAttribute('aria-label','Play music')}});
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(drawGate);
// scratch
(function(){const cv=document.getElementById('cv'),x=cv.getContext('2d'),W=296,H=176;
function paint(){x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);
const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#cfdac6');g.addColorStop(.5,'#ecdcba');g.addColorStop(1,'#d3dfc9');x.fillStyle=g;x.fillRect(0,0,W,H);
x.globalAlpha=.55;x.strokeStyle='#fff';x.lineWidth=1;for(let i=0;i<9;i++){x.beginPath();x.arc(W/2,H/2,16+i*17,0,7);x.stroke()}
x.fillStyle='#fff';for(let i=0;i<40;i++){x.beginPath();x.arc(Math.random()*W,Math.random()*H,Math.random()*2.2+.6,0,7);x.fill()}x.globalAlpha=1;
x.fillStyle='#4f5e4a';x.textAlign='center';x.font='600 22px "Cormorant Garamond",serif';x.fillText('Scratch here',W/2,H/2+2);x.font='400 10px Jost,sans-serif';x.fillText('✦  TO REVEAL THE DATE  ✦',W/2,H/2+24);
x.globalCompositeOperation='destination-out'}paint();if(document.fonts&&document.fonts.load)Promise.all([document.fonts.load('600 22px "Cormorant Garamond"'),document.fonts.load('400 10px Jost')]).then(()=>{if(!window.__scratched)paint()});
let down=false,n=0,done=false;x.globalCompositeOperation='destination-out';
function pos(e){const r=cv.getBoundingClientRect(),t=e.touches?e.touches[0]:e;return[(t.clientX-r.left)*W/r.width,(t.clientY-r.top)*H/r.height]}
function sc(e){if(!down||done)return;e.preventDefault();if(n==0){window.__scratched=1;cv.parentElement.classList.add('hot')}const[a,b]=pos(e);x.beginPath();x.arc(a,b,17,0,7);x.fill();if(++n%12==0)chk()}
function chk(){const d=x.getImageData(0,0,W,H).data;let c=0;for(let i=3;i<d.length;i+=64)if(d[i]<20)c++;if(c/(d.length/64)>.5){done=true;cv.classList.add('done');const sc=cv.parentElement;sc.classList.add('revealed');window.__burst(sc,34,['#c9a96a','#a9b8a2','#f3e2b5','#fffaf2'],'cf');document.getElementById('scn').textContent='See you on 11 December'}}
cv.addEventListener('mousedown',e=>{down=true;sc(e)});addEventListener('mouseup',()=>down=false);cv.addEventListener('mousemove',sc);
cv.addEventListener('touchstart',e=>{down=true;sc(e)},{passive:false});cv.addEventListener('touchmove',sc,{passive:false});cv.addEventListener('touchend',()=>down=false);
window.__autoScratch=()=>{x.fillRect(0,0,W,H);chk()}})();
// countdown
(function(){const T=new Date('2027-12-12T04:00:00+05:30').getTime();function u(){let s=Math.max(0,Math.floor((T-Date.now())/1000));const p=n=>String(n).padStart(2,'0');
[['d',Math.floor(s/86400)],['h',Math.floor(s%86400/3600)],['m',Math.floor(s%3600/60)],['s',s%60]].forEach(([k,v])=>{const el=document.getElementById(k),t=p(v);if(el.textContent!==t){el.textContent=t;el.classList.remove('tick');void el.offsetWidth;if(el.dataset.i)el.classList.add('tick');el.dataset.i=1}});if(!s)document.getElementById('cdn').textContent='The celebration has begun \u2726'}u();setInterval(u,1000)})();
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("show");io.unobserve(e.target)}}),{threshold:.15});document.querySelectorAll(".reveal").forEach(el=>io.observe(el));

// ---- motion layer ----
(function(){
const bk=document.getElementById('bk');for(let i=0;i<16;i++){const b=document.createElement('i');b.className='bk';const z=10+Math.random()*34;b.style.cssText='left:'+Math.random()*100+'%;bottom:-40px;width:'+z+'px;height:'+z+'px;animation-duration:'+(9+Math.random()*9)+'s;animation-delay:'+(-Math.random()*12)+'s';bk.appendChild(b)}
document.querySelectorAll('.grid .ph').forEach((p,i)=>p.style.setProperty('--i',i));
document.querySelectorAll('.cd div').forEach((p,i)=>p.style.setProperty('--i',i));
window.__go=()=>document.body.classList.add('go');
const bar=document.getElementById('bar');addEventListener('scroll',()=>{const h=document.documentElement.scrollHeight-innerHeight;bar.style.width=(h>0?scrollY/h*100:0)+'%'},{passive:true});
window.__burst=(host,n,cols,cls)=>{const r=host.getBoundingClientRect();for(let i=0;i<n;i++){const d=document.createElement('i');d.className=cls;const a=Math.random()*6.283,m=60+Math.random()*(cls==='cf'?150:120);d.style.setProperty('--dx',Math.cos(a)*m+'px');d.style.setProperty('--dy',(Math.sin(a)*m-(cls==='cf'?40:0))+'px');d.style.background=cols[i%cols.length];d.style.left=(cls==='cf'?'50%':'50%');d.style.top='50%';d.style.animationDelay=Math.random()*.2+'s';host.appendChild(d);setTimeout(()=>d.remove(),2400)}};
})();
