/* ════════════════════════════════════════════════════════════
   design.js — habillage de « Mon Budget ».
   Ne change QUE l'apparence (couleurs, lumières, ombres, animations).
   Aucune taille, aucun emplacement, aucun calcul, aucune donnée modifiés.
   Pour revenir à l'ancien design : supprimer la ligne <script src="design.js"> dans index.html.
   ════════════════════════════════════════════════════════════ */
(function(){
'use strict';
try{
if(typeof render!=='function'||typeof sm!=='function')return;
var root=document.documentElement,hero=document.querySelector('.hero');if(!hero)return;
var P='html.dz ';
var st=document.createElement('style');st.id='dz-css';
st.textContent=`
html.dz{--bg:#0B0918;--glass:rgba(154,138,255,.10);--line:rgba(182,170,255,.14);--dim:#B0AACF;--sheet:#15112B;--bar:rgba(27,21,54,.88);--green:#5FE3A1;--red:#FF7385;--orange:#FFB454;--card1:rgba(154,138,255,.15);--card2:rgba(154,138,255,.06);--lift:0 22px 44px -26px rgba(0,0,0,.85);--edge:inset 0 1px 0 rgba(255,255,255,.09)}
html.dz:not(.xmas){--accent:#9D90FF;--violet:#C065F5}
html.dz[data-theme=light]{--bg:#F0EEFA;--glass:rgba(255,255,255,.9);--line:rgba(60,40,150,.10);--text:#17112F;--dim:#625B80;--sheet:#FBFAFF;--bar:rgba(255,255,255,.92);--green:#0B8A55;--red:#D22F45;--orange:#B86A00;--card1:#fff;--card2:#fff;--lift:0 22px 44px -28px rgba(70,45,170,.45);--edge:inset 0 1px 0 #fff}
html.dz[data-theme=light]:not(.xmas){--accent:#5A3FE0;--violet:#A03BE0}
/* fond : halos lents */
html.dz body::before{inset:-15%;animation:dzbg 22s ease-in-out infinite alternate}
html.dz:not(.xmas) body::before{background:radial-gradient(circle at 12% 12%,rgba(104,84,255,.34),transparent 42%),radial-gradient(circle at 92% 62%,rgba(206,80,230,.20),transparent 40%),radial-gradient(circle at 20% 100%,rgba(50,130,255,.18),transparent 42%)}
html.dz[data-theme=light]:not(.xmas) body::before{background:radial-gradient(circle at 12% 12%,rgba(124,104,255,.24),transparent 42%),radial-gradient(circle at 92% 62%,rgba(220,110,240,.16),transparent 40%)}
@keyframes dzbg{to{transform:translate(3%,-3%) scale(1.06)}}
/* en-tête */
html.dz .pill,html.dz .quit,html.dz .nav button{background:linear-gradient(180deg,var(--card1),var(--card2));box-shadow:var(--edge),var(--lift)}
html.dz:not(.xmas) .av{background-image:linear-gradient(135deg,#8E7BFF,#D45CF0);box-shadow:0 0 0 2px rgba(157,144,255,.35),0 4px 14px rgba(142,90,255,.5)}
html.dz .save{box-shadow:0 0 10px var(--green)}
html.dz .nav button{transition:transform .2s,background .2s}html.dz .nav button:active{transform:scale(.9)}
/* disponible global */
html.dz .hero,html.dz .hero.warn,html.dz .hero.bad{background:#15102E;animation:dzup .8s cubic-bezier(.2,.9,.2,1) backwards}
html.dz .hero{box-shadow:0 26px 60px -20px rgba(118,82,255,.8),0 0 0 1px rgba(190,176,255,.18)}
html.dz.xmas .hero{box-shadow:0 26px 60px -20px rgba(31,180,105,.65),0 0 0 1px rgba(255,220,140,.25)}
html.dz .hero.warn{box-shadow:0 26px 60px -20px rgba(255,140,40,.7),0 0 0 1px rgba(255,200,140,.22)}
html.dz .hero.bad{box-shadow:0 26px 60px -20px rgba(255,60,90,.7),0 0 0 1px rgba(255,170,180,.22)}
html.dz .hero::after{display:none}
#dz-liq{display:none;position:absolute;left:0;top:0;width:100%;height:100%;z-index:-1;pointer-events:none}
html.dz #dz-liq{display:block}
html.dz .hero .lab{opacity:1}
html.dz .big{text-shadow:0 2px 20px rgba(14,8,40,.55)}
html.dz .hero .meter{background:rgba(255,255,255,.22);box-shadow:inset 0 1px 2px rgba(0,0,0,.25)}
html.dz .hero .meter i{box-shadow:0 0 16px rgba(255,255,255,.75)}
/* tuiles */
html.dz .tile{background-size:auto;animation:dzup .8s .08s cubic-bezier(.2,.9,.2,1) backwards;box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 20px 40px -22px var(--tg)}
html.dz .tile::before{opacity:.4}
html.dz input::placeholder{color:var(--dim);opacity:.85}
html.dz .tile~.tile{animation-delay:.15s}
html.dz .tile .lab,html.dz .tile .sub{opacity:1}
html.dz .t-pea{--tg:rgba(70,110,255,.95);background:radial-gradient(90% 110% at 100% 0,rgba(86,206,255,.85),transparent 62%),linear-gradient(155deg,#4557EA,#2B1E93)}
html.dz .t-gr{--tg:rgba(20,180,130,.95);background:radial-gradient(90% 110% at 100% 0,rgba(120,245,190,.75),transparent 62%),linear-gradient(155deg,#0C8F68,#05474C)}
html.dz .t-or{--tg:rgba(255,110,70,.95);background:radial-gradient(90% 110% at 100% 0,rgba(255,196,96,.85),transparent 62%),linear-gradient(155deg,#E2502F,#94195A)}
html.dz .t-or.over,html.dz .t-pea.low{--tg:rgba(255,60,90,.95);background:radial-gradient(90% 110% at 100% 0,rgba(255,140,120,.8),transparent 62%),linear-gradient(155deg,#D92B48,#6E1140)}
html.dz .tile>div>svg{filter:drop-shadow(0 0 7px rgba(255,255,255,.75))}
html.dz .tile .meter i{box-shadow:0 0 12px rgba(255,255,255,.7)}
/* cartes et lignes */
html.dz .card,html.dz .st,html.dz .ng{background:linear-gradient(180deg,var(--card1),var(--card2));box-shadow:var(--edge),var(--lift)}
html.dz #v-home .card{animation:dzup .8s .2s cubic-bezier(.2,.9,.2,1) backwards}
html.dz #v-home .card~.card{animation-delay:.27s}
html.dz #v-stats{animation:dzup .6s cubic-bezier(.2,.9,.2,1) backwards}
html.dz .amt{color:var(--text);font-variant-numeric:tabular-nums}html.dz .amt.neg{color:var(--red)}
html.dz .eu{color:var(--text)}html.dz .eu.neg{color:var(--red)}
/* plus de traits entre les lignes (l'espace reste identique) */
html.dz .row,html.dz .nr{border-color:transparent}
html.dz .rec{opacity:1;color:var(--dim);background:var(--glass);transition:background .25s,color .25s,box-shadow .25s,transform .2s}
html.dz .rec.on{color:#fff;background:linear-gradient(135deg,#7A63FF,#B153EE);box-shadow:0 5px 14px -3px rgba(140,90,255,.75)}
html.dz.xmas .rec.on{background:linear-gradient(135deg,#25975C,#12693F);box-shadow:0 5px 14px -3px rgba(47,168,102,.7)}
html.dz .del{opacity:.8;transition:transform .2s,background .2s}html.dz .del:active{background:rgba(255,90,110,.18)}
html.dz .rec:active,html.dz .del:active{transform:scale(.86)}
html.dz .ico{color:var(--accent)}
html.dz .add{border-style:solid;border-color:transparent;background:var(--glass);color:var(--accent);transition:transform .2s}
html.dz[data-theme=light] .add{background:rgba(90,63,224,.08)}
html.dz .add:active{transform:scale(.98)}
/* stats */
html.dz .donut svg{filter:drop-shadow(0 8px 20px rgba(120,90,255,.35))}
html.dz .hb i{background:linear-gradient(90deg,#7A63FF,#D65CF0);box-shadow:0 3px 12px -2px rgba(160,90,255,.6)}
html.dz.xmas .hb i{background:linear-gradient(90deg,#2FA866,#FFD36A);box-shadow:none}
html.dz .chart rect[fill="#4776E6"],html.dz .chart circle[fill="#4776E6"]{fill:#8D7CFF}
html.dz .chart rect[fill="#FF9F0A"]{fill:#F07AD8}
html.dz .leg i[style*="4776E6"]{background:#8D7CFF!important}
html.dz #v-stats .leg i[style*="FF9F0A"]{background:#F07AD8!important}
html.dz .chart [stroke="#4776E6"]{stroke:#8D7CFF}html.dz .chart stop{stop-color:#8D7CFF}
/* barre d'onglets : la pastille glisse */
html.dz .tabs{position:relative;box-shadow:var(--edge),0 24px 54px -14px rgba(4,2,16,.75)}
html.dz[data-theme=light] .tabs{box-shadow:0 24px 54px -16px rgba(70,45,170,.45)}
html.dz .tab{position:relative;z-index:1}html.dz .tab.on{background:none}
html.dz:not(.xmas) .tab.on{color:#fff}
html.dz .tabs::before{content:"";position:absolute;top:8px;bottom:8px;left:8px;width:calc((100% - 22px)/4);border-radius:20px;background:linear-gradient(135deg,#6F57F5,#A548E6);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 8px 22px -4px rgba(140,85,255,.8);transition:transform .5s cubic-bezier(.3,1.4,.5,1)}
html.dz .tabs:has(#t-stats.on)::before{transform:translateX(calc(100% + 2px))}
html.dz.xmas .tabs::before{background:linear-gradient(135deg,#1C7F4E,#0C5537);box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 8px 22px -4px rgba(31,163,99,.6)}
html.dz.xmas .tab.on{color:#FFD36A}
/* fenêtres */
html.dz .modal,html.dz .nm{background:rgba(7,4,20,.62)}
html.dz .sheet{background:radial-gradient(120% 260px at 50% 0,rgba(122,99,255,.24),transparent),var(--sheet);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 -30px 70px rgba(8,4,28,.55)}
html.dz.xmas .sheet{background:radial-gradient(120% 260px at 50% 0,rgba(47,168,102,.22),transparent),var(--sheet)}
html.dz .grab{background:var(--dim);opacity:.55}
html.dz .quick input,html.dz .pf input,html.dz .pup input,html.dz .ni{transition:border-color .2s,box-shadow .2s}
html.dz .quick input:focus,html.dz .pf input:focus,html.dz .pup input:focus,html.dz .ni:focus{box-shadow:0 0 0 4px rgba(140,110,255,.22)}
html.dz:not(.xmas) .quick button,html.dz:not(.xmas) .pf-ok,html.dz:not(.xmas) .pup button:not(.pbtn2){background:linear-gradient(135deg,#6F57F5,#B04CE8);box-shadow:0 8px 20px -6px rgba(140,85,255,.9)}
html.dz .quick.ready button{background:linear-gradient(135deg,#2FC583,#12945F);box-shadow:0 8px 22px -4px rgba(50,215,140,.85)}
html.dz .chips button{box-shadow:var(--edge);transition:transform .2s}html.dz .chips button:active{transform:scale(.94)}
html.dz:not(.xmas) .seg button.on{background:linear-gradient(135deg,#6F57F5,#A548E6);box-shadow:0 6px 16px -4px rgba(140,85,255,.8)}
html.dz .toast{background:var(--sheet);box-shadow:var(--edge),0 18px 44px -8px rgba(8,4,28,.7)}
@keyframes dzup{from{opacity:0;transform:translateY(26px) scale(.985)}}
`;
document.head.appendChild(st);root.classList.add('dz');

/* ---------- Liquide derrière « Disponible global » (décor : ne reçoit aucun clic) ---------- */
var cv=document.createElement('canvas');cv.id='dz-liq';cv.setAttribute('aria-hidden','true');hero.appendChild(cv);
var c=cv.getContext('2d');if(!c)return;
var N=72,y=new Float32Array(N+1),v=new Float32Array(N+1),W=0,H=0,lvl=0,goal=0,net=null,raf=0,last=0,seen=true,k0='';
var bub=[];for(var b=0;b<11;b++)bub.push({x:(b*.187)%1,y:(b*.31)%1,r:.8+(b%4)*.6,s:.12+(b%5)*.06});
/* clair, milieu, profond, lueur droite, lueur gauche */
var PAL={v:['#D9C4FF','#7D66F7','#3B1FA6','238,112,240','96,150,255'],w:['#FFD9A3','#EE7D2B','#8A2D10','255,200,90','255,100,90'],b:['#FFB9BE','#DE3650','#6E0F34','255,120,170','255,130,80'],x:['#FFE9A8','#1FA463','#0A4E3A','255,205,95','60,220,160']};
function calm(){return matchMedia('(prefers-reduced-motion:reduce)').matches}
function pal(){return hero.classList.contains('bad')?PAL.b:hero.classList.contains('warn')?PAL.w:root.classList.contains('xmas')?PAL.x:DT().pal||PAL.v}
/* thème du mois (themes.js) : couleurs et petits décors ajoutés autour du liquide */
function DT(){return window.DZT||{}}
function size(){W=hero.clientWidth;H=hero.clientHeight;var d=Math.min(2,window.devicePixelRatio||1);if(!W)return;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0)}
function splash(p,f){var m=Math.round(p*N);for(var i=-5;i<=5;i++)if(m+i>=0&&m+i<=N)v[m+i]+=f*(1-Math.abs(i)/6)}
function wave(t,base,a,f,s,ph,k){c.beginPath();for(var i=0;i<=N;i++){var x=i/N*W,q=base+Math.sin(x*f+t*s+ph)*a+Math.sin(x*f*2.1-t*s*.7)*a*.35+y[i]*k;i?c.lineTo(x,q):c.moveTo(x,q)}}
function glow(x,q,r,col,al){var g=c.createRadialGradient(x,q,0,x,q,r);g.addColorStop(0,'rgba('+col+','+al+')');g.addColorStop(1,'rgba('+col+',0)');c.fillStyle=g;c.fillRect(0,0,W,H)}
function close(){c.lineTo(W,H);c.lineTo(0,H);c.closePath()}
function draw(t){if(!W)return;var p=pal(),base=H-Math.max(.07,Math.min(1,lvl))*H*.86,g,i;
  c.fillStyle=DT().bg||'#15102E';c.fillRect(0,0,W,H);glow(W*.85,base,W*.62,p[4],.38);if(DT().sky)DT().sky(c,t,W,H,base);
  wave(t,base-7,8,.015,.9,2,.5);close();c.fillStyle='rgba('+p[4]+',.34)';c.fill();
  wave(t,base,6.5,.019,-1.1,0,1);close();g=c.createLinearGradient(0,base-8,0,H);g.addColorStop(0,p[1]);g.addColorStop(1,p[2]);c.fillStyle=g;c.fill();
  c.save();c.clip();glow(W*.8+Math.sin(t*.5)*W*.13,base+24+Math.cos(t*.4)*10,W*.36,p[3],.6);glow(W*.14+Math.cos(t*.42)*W*.1,base+30,W*.33,p[4],.5);
  c.fillStyle='rgba(255,255,255,.42)';for(i=0;i<bub.length;i++){c.beginPath();c.arc(bub[i].x*W+Math.sin(t+i)*4,bub[i].y*H,bub[i].r,0,7);c.fill()}
  c.restore();wave(t,base,6.5,.019,-1.1,0,1);c.strokeStyle=p[0];c.lineWidth=1.6;c.stroke();
  if(DT().front)DT().front(c,t,W,H,function(x){return base+Math.sin(x*.019-t*1.1)*6.5+y[Math.max(0,Math.min(N,Math.round(x/W*N)))]})}
function step(){var i,k;for(i=0;i<=N;i++)v[i]=(v[i]-y[i]*.018)*.98;
  for(k=0;k<3;k++)for(i=0;i<=N;i++)v[i]+=(y[Math.max(0,i-1)]+y[Math.min(N,i+1)]-2*y[i])*.09;
  for(i=0;i<=N;i++)y[i]=Math.max(-28,Math.min(28,y[i]+v[i]));
  lvl+=(goal-lvl)*.05;var top=1-Math.max(.07,Math.min(1,lvl))*.86;for(i=0;i<bub.length;i++){bub[i].y-=bub[i].s/H*1.4;if(bub[i].y<top)bub[i].y=1.04}}
function ok(){return seen&&!document.hidden&&root.classList.contains('dz')&&!document.querySelector('.modal.open,.nm.open')}
function loop(ts){raf=0;if(!ok())return;raf=requestAnimationFrame(loop);if(ts-last<15)return;last=ts;if(!W)size();step();draw(ts/1000)}
/* l'animation s'arrête dès que la carte n'est pas visible (batterie) */
function wake(){if(calm()){if(!W)size();lvl=goal;draw(1.2);return}if(!raf&&ok())raf=requestAnimationFrame(loop)}
function sync(){var s=sm(key()),free=s.rev-s.ch-s.ep-(s.co==null?s.bc:s.co),kk=key();goal=free>0?Math.max(0,Math.min(1,s.net/free)):0;
  if(net!==null&&net!==s.net){var f=kk===k0?Math.max(5,Math.min(13,Math.abs(net-s.net)/8)):7;splash(.22,s.net<net?f:-f);splash(.74,s.net<net?-f:f)}
  net=s.net;k0=kk;wake()}
function touch(e,f){var r=hero.getBoundingClientRect();splash(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),f)}
hero.addEventListener('pointerdown',function(e){touch(e,8)},{passive:true});
hero.addEventListener('pointermove',function(e){touch(e,.8)},{passive:true});
if(window.ResizeObserver)new ResizeObserver(function(){size();if(calm())wake()}).observe(hero);else addEventListener('resize',size);
if(window.IntersectionObserver)new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;wake()}).observe(hero);
document.addEventListener('visibilitychange',wake);
new MutationObserver(wake).observe(document.body,{attributes:true,attributeFilter:['class']});
new MutationObserver(wake).observe(root,{attributes:true,attributeFilter:['class','data-theme']});
/* branchement : on regarde les chiffres après chaque affichage, sans jamais les modifier */
var _r=render;render=function(){_r.apply(this,arguments);try{sync()}catch(e){console.warn('[design]',e)}};
window.DZW=function(){wake()};size();splash(.3,9);if(cur())sync();
}catch(e){console.warn('[design] désactivé :',e)}
})();
