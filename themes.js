/* ════════════════════════════════════════════════════════════
   themes.js — un thème par mois + deux surprises (19 janvier, 24 juin).
   Uniquement sur le compte ci-dessous. Décembre garde le thème de Noël.
   Ne change QUE l'apparence : aucune taille, aucun emplacement, aucun calcul.
   Pour tout retirer : supprimer la ligne <script src="themes.js"> dans index.html.
   ════════════════════════════════════════════════════════════ */
(function(){
'use strict';
const SZ_UID='j2gmK01qHhbVpEzgdAuUET1knjf2';
/* ---------- Les deux surprises : textes modifiables ici ---------- */
const FETES={
  love:{m:0,d:19,an:2013,theme:12,titre:n=>n+' ans ensemble',texte:'Déjà '+'{n}'+' ans que je partage ma vie avec toi, et je signe pour toutes les suivantes. Je t’aime.',signe:'Thomas',bouton:'Je t’aime aussi'},
  bday:{m:5,d:24,an:1997,theme:13,titre:n=>'Joyeux anniversaire !',texte:'{n} ans, et chaque année à tes côtés est plus belle que la précédente. Que cette journée te ressemble : douce et lumineuse.',signe:'Thomas',bouton:'Merci mon amour'}};
const GARDE=60;   /* la surprise attend jusqu'à 60 jours qu'elle ouvre l'app */
const RESTE=7;    /* puis le décor de fête reste 7 jours (et au moins jusqu'à la fin du mois) */
const COMPTE=10;  /* compte à rebours avant l'anniversaire, en jours */

const root=document.documentElement;
const svg=(w,h,b,k)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w*(k||1)}" height="${h*(k||1)}">${b}</svg>`;
const uri=s=>'data:image/svg+xml,'+encodeURIComponent(s);
/* ---------- Petites formes réutilisées ---------- */
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const heart=(x,y,s,f)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 9C-12 0-9-9-4.500-9-1.800-9 0-6.500 0-5 0-6.500 1.800-9 4.500-9 9-9 12 0 0 9z" fill="${f}"/>`;
const flower=(x,y,s,f,c,n)=>`<g transform="translate(${x} ${y}) scale(${s})">${rep(n||5,i=>`<ellipse cx="0" cy="-5.200" rx="3.500" ry="4.800" fill="${f}" transform="rotate(${i*360/(n||5)})"/>`)}<circle r="2.400" fill="${c}"/></g>`;
const star=(x,y,s,f)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-9 2.300-2.800 9-2.600 3.700 1.600 5.600 8 0 4.200-5.600 8-3.700 1.600-9-2.600-2.300-2.800z" fill="${f}"/>`;
const leaf=(x,y,s,a,f,v)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0C6-5 7-13 0-20-7-13-6-5 0 0z" fill="${f}"/><path d="M0 0V-15" stroke="${v||'rgba(255,255,255,.35)'}" stroke-width=".9"/></g>`;
const maple=(x,y,s,a,f)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0-12 2.500-6.500 5.500-8.500 5-3 11-4 8.500-.5 10 2 4 4.500 4.500 7 .7 6 .7 12H-.7V6L-4.500 7-4 4.500-10 2-8.500-.5-11-4-5-3-5.500-8.500-2.500-6.500z" fill="${f}"/></g>`;
const flake=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="${f}" stroke-width="1.700" stroke-linecap="round" fill="none">${rep(6,i=>`<path d="M0 0V-10M0-6.500-2.700-9M0-6.500 2.700-9" transform="rotate(${i*60})"/>`)}</g>`;
const bell=(x,y,s,a)=>`<g transform="translate(${x} ${y}) rotate(${a||0}) scale(${s})"><path d="M0-6C5-6 5.500 0 6.500 3.500 4.500 3 3.500 5.500 2 3.800.8 5.800-.8 5.800-2 3.800-3.500 5.500-4.500 3-6.500 3.500-5.500 0-5-6 0-6z" fill="#fff"/><path d="M-3.500-1C-3-4-1.500-5 0-5" stroke="#CFE9CF" stroke-width="1" fill="none"/></g>`;
const bat=(x,y,s,f)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-3 1.500-6 2.500-2.500C5-7 11-8 16-5 12-4 11-1 11.500 2 8.500 0 6 1 5 4 3.500 2 1.500 2.500 0 6-1.500 2.500-3.500 2-5 4-6 1-8.500 0-11.500 2-11-1-12-4-16-5-11-8-5-7-2.500-2.500L-1.500-6z" fill="${f}"/>`;
const balloon=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 14Q4 22 0 32" stroke="rgba(255,255,255,.55)" stroke-width="1" fill="none"/><ellipse rx="10" ry="12.500" fill="${f}"/><path d="M-2 14.500 0 11.500 2 14.500z" fill="${f}"/><ellipse cx="-3.500" cy="-4.500" rx="2.200" ry="3.800" fill="rgba(255,255,255,.5)" transform="rotate(20 -3.500 -4.500)"/></g>`;
const pumpkin=(x,y,s,face)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-10C0-14 2-16 5-16" stroke="#5B8C2A" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="-8" rx="8" ry="10.500" fill="#E06A12"/><ellipse cx="8" rx="8" ry="10.500" fill="#E06A12"/><ellipse rx="8.500" ry="11.500" fill="#FF8A24"/>${face?'<path d="M-9-2-6-6-3-2zM3-2 6-6 9-2zM-9 3Q0 11 9 3L6 4 4.500 2.500 2 5 0 3-2 5-4.500 2.500-6 4z" fill="#FFE27A"/>':''}</g>`;

/* ---------- Les 11 mois, puis les 2 fêtes ----------
   pal : liquide (clair, milieu, profond, lueur, lueur) · ac : accent (sombre, clair) · g : boutons · h : halos · t : tuiles */
const T=[
{n:'Nuit d’hiver',bg:'#0A1A38',dk:'#070E1E',lt:'#EAF3FC',ac:['#8FCBFF','#1E63B8'],g:['#2D6FD6','#1C8FBF'],h:['60,140,255','130,215,255','70,90,220'],
 pal:['#E8F7FF','#4B9FE6','#143F88','190,238,255','100,150,255'],t:[['#4F6FC9','#27306F','170,190,255'],['#0F8390','#0A4358','130,240,240'],['#2F6FD8','#1B2F86','140,215,255']],
 ic:flake(12,12,1.05,'#8FD2FF'),hat:'<path d="M5 25C5 11 11 5 19 5s14 6 14 20z" fill="#3F86E0"/><path d="M11 24V13M19 24V7M27 24V13" stroke="#8FC4FF" stroke-width="2.500"/><rect x="2" y="22" width="34" height="9" rx="4.500" fill="#EAF5FF"/><circle cx="19" cy="5" r="5" fill="#EAF5FF"/>',
 p:{m:'fall',n:30,s:[7,15],v:[.3,.8],a:[flake(12,12,1.05,'#fff'),flake(12,12,.7,'#CDEBFF'),'<circle cx="12" cy="12" r="4" fill="#fff"/>'],l:[flake(12,12,1.05,'#5E93D8'),flake(12,12,.7,'#7FB0E6'),'<circle cx="12" cy="12" r="4" fill="#86AEE0"/>']},
 v:'<path d="M39 20C30 4 14 2 2 8c10 2 14 8 16 14 6 6 12 6 21 4z" fill="#EEF6FF"/><path d="M39 20C48 4 64 2 76 8c-10 2-14 8-16 14-6 6-12 6-21 4z" fill="#DCEBFB"/><ellipse cx="39" cy="24" rx="9" ry="12" fill="#fff"/><circle cx="35.500" cy="19" r="3.600" fill="#FFE08A"/><circle cx="42.500" cy="19" r="3.600" fill="#FFE08A"/><circle cx="35.500" cy="19" r="1.700" fill="#1B2A4A"/><circle cx="42.500" cy="19" r="1.700" fill="#1B2A4A"/><path d="M37.500 22h3L39 25.500z" fill="#F0A53A"/><path d="M34 30l2 1 2-1 2 1 2-1 2 1" stroke="#B9CCE4" fill="none"/>',
 e:[60,14,'<path d="M0 6C4 2 12 5 18 3 26 1 32 5 40 3 48 1 54 4 60 6V8C56 7 55 14 53 8 50 7 48 8 45 7 43 7 42 12 40 7 36 7 32 8 28 7 26 7 25 14 23 7 18 8 14 7 11 8 9 8 8 12 6 8 4 7 2 8 0 8z" fill="#F2FAFF" stroke="rgba(110,160,220,.5)" stroke-width=".6"/>'],
 sky:[130,70,'<circle cx="92" cy="26" r="17" fill="#EAF4FF"/><circle cx="86" cy="22" r="3" fill="#CFE0F5"/><circle cx="97" cy="31" r="4" fill="#D6E6F8"/>'+star(50,18,.35,'#fff')+star(30,38,.25,'#fff')+star(122,48,.3,'#fff')],
 fr:[150,34,'<path d="M0 0H150V7C146 8 146 30 143 30 140 30 141 10 136 9 131 8 131 20 128 20 125 20 126 8 119 8 113 8 113 33 110 33 107 33 108 9 101 8 95 7 95 17 92 17 89 17 90 7 82 6 74 5 74 23 71 23 68 23 69 6 60 5 52 4 52 12 49 12 46 12 47 4 38 3 26 2 12 2 0 0z" fill="#DDF1FF" fill-opacity=".9"/><path d="M143 26V12M110 28V12M71 19V9" stroke="#fff" stroke-width="1.400" stroke-linecap="round"/>'],
 fl:'<path d="M4 41 10 33 40 32 47 41 38 49H13z" fill="#F4FBFF"/><path d="M4 41h43L38 49H13z" fill="#A9D4F2"/><ellipse cx="26" cy="22" rx="9" ry="12" fill="#1E2F55"/><ellipse cx="26" cy="25" rx="6" ry="9" fill="#fff"/><circle cx="26" cy="11" r="7" fill="#1E2F55"/><path d="M21 12c0-4 4-3 5-1 1-2 5-3 5 1 0 4-10 4-10 0z" fill="#fff"/><circle cx="23.500" cy="11" r="1.100" fill="#111"/><circle cx="28.500" cy="11" r="1.100" fill="#111"/><path d="M24.500 13h3L26 15.500z" fill="#FFA63D"/><path d="M18 17q8 4 16 0v3q-8 4-16 0z" fill="#FF5E6C"/><path d="M31 19l3 7h-4z" fill="#FF5E6C"/><path d="M22 34h3M28 34h3" stroke="#FFA63D" stroke-width="2.500" stroke-linecap="round"/>',c:['#fff','#CDEBFF','#8FD2FF','#5FA8F0']},
{n:'Saint-Valentin',bg:'#2B0B24',dk:'#16060F',lt:'#FDEFF4',ac:['#FF9DBF','#C2255C'],g:['#D9376E','#B02A7A'],h:['255,80,140','255,130,120','190,60,200'],
 pal:['#FFD6E4','#EE4F8A','#871650','255,160,195','255,110,130'],t:[['#D2443F','#7C1540','255,170,140'],['#A63A8C','#4C1560','240,160,255'],['#C92C68','#651046','255,150,190']],
 ic:heart(12,13,1.05,'#FF5C8A'),hat:heart(12,14,1.1,'#FF7FA6')+heart(28,18,1.3,'#E8336D'),
 p:{m:'rise',n:20,s:[9,20],v:[.35,.9],a:[heart(12,12,1,'#FF6F9C'),heart(12,12,1,'#FFB3CB'),heart(12,12,1,'#E8336D')]},
 v:'<path d="M22 22C12 4 4 6 1 2c0 12 6 22 20 26z" fill="#fff"/><path d="M56 22C66 4 74 6 77 2c0 12-6 22-20 26z" fill="#fff"/><rect x="19" y="10" width="40" height="28" rx="4" fill="#FFE3EC"/><path d="M20 12 39 27 58 12" stroke="#F19AB8" stroke-width="2" fill="none"/>'+heart(39,26,.75,'#E8336D'),
 e:[48,14,'<path d="M0 3Q12 11 24 3 36 11 48 3" stroke="#F7A8C0" stroke-width="1.200" fill="none"/>'+heart(12,8.500,.5,'#FF5C8A')+heart(36,8.500,.5,'#FF9DBF')],
 sky:[130,70,heart(92,34,2.700,'rgba(255,160,190,.28)')+heart(92,34,1.900,'rgba(255,190,210,.4)')],
 fr:[150,44,'<path d="M20 0Q60 34 100 12T150 20" stroke="#FFC2D4" stroke-width="1.400" fill="none"/>'+heart(42,18,.75,'#FF5C8A')+heart(66,24,.9,'#FFB3CB')+heart(92,20,.75,'#E8336D')+heart(116,16,.9,'#FF8FB0')+heart(139,22,.75,'#FFD0DE')],
 fl:'<path d="M26 32V6" stroke="#FFD9E5" stroke-width="2"/>'+heart(33,13,.95,'#FF3F7A')+'<path d="M4 31 26 35 48 31 40 45H12z" fill="#fff"/><path d="M12 45 26 27 40 45z" fill="#FFD3E0"/><path d="M4 31 17 38 12 45z" fill="#FBE6ED"/>',c:['#FF5C8A','#FFB3CB','#fff','#E8336D']},
{n:'Premiers bourgeons',bg:'#0E2A1C',dk:'#07130C',lt:'#F1F8E9',ac:['#B9E36A','#3F7A17'],g:['#4A8F22','#24793F'],h:['130,210,70','255,220,80','50,170,110'],
 pal:['#F6FAB8','#69B83C','#1B6236','255,226,90','120,225,130'],t:[['#A8780A','#5A3A08','255,226,110'],['#2E8B45','#124A35','180,245,130'],['#19808A','#0E3F55','150,240,220']],
 ic:leaf(12,20,.85,-38,'#7CC63F')+leaf(12,20,.85,38,'#A5DE5C')+'<path d="M12 23v-5" stroke="#5B9A2B" stroke-width="2" stroke-linecap="round"/>',hat:flower(20,17,1.650,'#fff','#FFC93C',8),
 p:{m:'float',n:24,s:[6,15],v:[.15,.45],a:['<circle cx="12" cy="12" r="4" fill="#FFE066"/>','<circle cx="12" cy="12" r="7" fill="#FFE066" opacity=".35"/><circle cx="12" cy="12" r="3.500" fill="#FFF3B0"/>',leaf(12,20,.7,20,'#A5DE5C')]},
 v:'<ellipse cx="33" cy="12" rx="8" ry="11" fill="rgba(235,248,255,.85)" transform="rotate(-20 33 12)"/><ellipse cx="46" cy="12" rx="7" ry="10" fill="rgba(235,248,255,.7)" transform="rotate(18 46 12)"/><ellipse cx="38" cy="28" rx="17" ry="11" fill="#FFC93C"/><path d="M31 18v20M39 17v22M47 19v18" stroke="#4A3310" stroke-width="4"/><circle cx="57" cy="26" r="8" fill="#4A3310"/><circle cx="60" cy="24" r="2" fill="#fff"/><path d="M59 18q2-7 7-7M55 18q0-7 4-9" stroke="#4A3310" stroke-width="1.700" fill="none" stroke-linecap="round"/>',
 e:[60,14,'<g stroke="#5FAE34" stroke-width="1.700" stroke-linecap="round" fill="none"><path d="M5 14Q4 8 2 6M7 14Q8 7 11 5M20 14V8M34 14Q33 9 30 7M36 14Q38 8 41 7M52 14Q52 9 55 6"/></g>'+leaf(20,9,.32,-40,'#8FD14F')+leaf(20,9,.32,40,'#A5DE5C')+flower(48,8,.5,'#FFE066','#F0A53A')],
 sky:[130,70,'<circle cx="92" cy="30" r="30" fill="rgba(255,226,110,.16)"/><circle cx="92" cy="30" r="21" fill="rgba(255,226,110,.28)"/><circle cx="92" cy="30" r="13" fill="#FFE68A"/>'],
 fr:[150,60,'<path d="M150 4C120 2 100 12 74 10M128 5C120 18 112 24 100 32M146 5C142 20 140 32 134 44" stroke="#5F8F3A" stroke-width="2.200" fill="none" stroke-linecap="round"/>'+rep(9,i=>leaf(78+i*8,10-(i%2)*2,.42,i%2?-160:-20,'#7FB551'))+rep(20,i=>`<circle cx="${[80,90,98,86,104,112,108,118,100,95,134,130,139,128,136,142,122,115,146,125][i]}" cy="${[14,18,22,24,27,20,32,14,36,30,42,48,46,38,34,26,24,28,16,10][i]}" r="${3.600+i%3*.6}" fill="${i%3?'#FFD43B':'#FFE98A'}"/>`)],
 fl:'<path d="M7 34C5 45 14 48 24 48 38 48 46 42 45 31 38 35 32 34 28 31 24 28 10 28 7 34z" fill="#FFD43B"/><path d="M45 31l4-4-2 8z" fill="#FFC21A"/><circle cx="17" cy="20" r="11" fill="#FFDD55"/><path d="M8 20 1 22l7 4z" fill="#FF8A24"/><circle cx="14" cy="17" r="1.800" fill="#3a2a10"/><circle cx="13.500" cy="16.400" r=".6" fill="#fff"/><path d="M22 36q8 6 15 0-3 9-9 8-5-1-6-8z" fill="#FFC21A"/><path d="M17 9q0-5 4-5" stroke="#FFC21A" stroke-width="2.200" fill="none" stroke-linecap="round"/><circle cx="19" cy="23" r="2.300" fill="#FF9F6B" opacity=".6"/>',c:['#FFE066','#A5DE5C','#fff','#FFC93C']},
{n:'Cerisiers en fleurs',bg:'#2C1535',dk:'#150A1A',lt:'#FCF1F6',ac:['#FFB7D2','#B0386F'],g:['#C9487F','#8C48A8'],h:['255,150,195','190,140,255','255,190,190'],
 pal:['#FFE9F1','#E67FAE','#8E3B78','255,205,228','190,155,255'],t:[['#C95A62','#7A2450','255,200,180'],['#7E62B8','#3C2A72','220,195,255'],['#BC4C86','#612160','255,190,220']],
 ic:flower(12,13,1.05,'#FFA9C9','#FFE08A'),hat:flower(16,19,1.250,'#FFC4DA','#FFE08A')+flower(30,12,.9,'#FF8FB8','#FFF0B8'),
 p:{m:'fall',n:26,s:[9,17],v:[.3,.8],r:1,a:['<path d="M12 3C19 7 19 17 12 21 5 17 5 7 12 3z" fill="#FFC4DA"/>','<path d="M12 4C18 8 17 16 12 20 7 16 6 8 12 4z" fill="#FF9EC2"/>','<path d="M12 3C19 7 19 17 12 21 5 17 5 7 12 3z" fill="#FFE6EF"/>'],l:['<path d="M12 3C19 7 19 17 12 21 5 17 5 7 12 3z" fill="#F79BBE"/>','<path d="M12 4C18 8 17 16 12 20 7 16 6 8 12 4z" fill="#EE7FAA"/>','<path d="M12 3C19 7 19 17 12 21 5 17 5 7 12 3z" fill="#FBB9D0"/>']},
 v:'<path d="M58 20C48 14 42 14 34 18 24 2 12 0 4 0c10 6 14 14 18 22C16 26 8 30 1 38c12-3 20-4 27-7 14 4 24 0 30-11z" fill="#3E4C86"/><path d="M36 26c8 3 16 0 22-6-6 0-14 0-22 6z" fill="#fff"/><path d="M58 20l9-1-8 4z" fill="#FFB03A"/><circle cx="54" cy="18" r="1.500" fill="#fff"/><path d="M50 21q5 3 8-1" stroke="#FF8A7A" stroke-width="3" fill="none"/>',
 e:[60,14,'<g opacity=".97"><ellipse cx="6" cy="11" rx="4" ry="2.200" fill="#FFC4DA" transform="rotate(-14 6 11)"/><ellipse cx="13" cy="12" rx="4" ry="2" fill="#FF9EC2"/><ellipse cx="29" cy="11.500" rx="4" ry="2.200" fill="#FFD9E6" transform="rotate(12 29 11.500)"/><ellipse cx="45" cy="12" rx="4" ry="2" fill="#FFB0CE" transform="rotate(-8 45 12)"/></g>'+flower(20,8,.52,'#FFB7D2','#FFE08A')+flower(53,9,.42,'#FF9EC2','#FFE08A')],
 sky:[130,70,'<circle cx="84" cy="34" r="24" fill="rgba(255,214,228,.22)"/><circle cx="84" cy="34" r="16" fill="rgba(255,226,236,.5)"/>'],
 fr:[160,62,'<path d="M160 3C132 6 118 16 92 15 76 15 66 20 56 26M124 12C114 26 104 30 92 40M146 6C146 22 140 34 132 46" stroke="#8A5A52" stroke-width="3" fill="none" stroke-linecap="round"/>'+[[58,25,.8],[76,16,.95],[92,40,.9],[96,15,.8],[106,29,.8],[112,14,1],[132,46,.95],[140,30,.85],[126,11,.75],[148,12,1],[146,22,.7]].map((a,i)=>flower(a[0],a[1],a[2],i%3?'#FFC4DA':'#FF9EC2','#FFE9A8')).join('')],
 fl:'<path d="M10 40C6 26 22 28 30 30 40 32 46 26 49 22 50 36 44 47 30 47 18 47 12 46 10 40z" fill="#fff"/><path d="M14 38C8 28 4 22 8 13 11 6 20 7 19 14 18 20 13 22 16 30z" fill="#fff"/><path d="M8 11 1 15l7 2z" fill="#FF9B4A"/><circle cx="11.500" cy="11.500" r="1.300" fill="#2b2233"/><path d="M22 36c8-3 16-2 22-8-1 9-8 14-15 13-4 0-7-2-7-5z" fill="#F3DDE8"/>',c:['#FFC4DA','#FF9EC2','#fff','#FFE08A']},
{n:'Muguet et jardin',bg:'#0A2C24',dk:'#061511',lt:'#EEF8F1',ac:['#93E6B4','#1B7A4C'],g:['#22875A','#17757A'],h:['80,220,150','200,255,170','40,170,170'],
 pal:['#ECFFE6','#3BB078','#0D5847','205,255,195','110,232,205'],t:[['#B25B6E','#642745','255,190,200'],['#5B8B1F','#294C14','210,250,140'],['#1C7F8C','#0D3F58','160,240,235']],
 ic:'<path d="M5 22C4 12 9 5 18 3" stroke="#5FBF73" stroke-width="2" fill="none" stroke-linecap="round"/>'+bell(19,8,.8)+bell(12.500,12,.8)+bell(8,18,.7),hat:'<ellipse cx="20" cy="19" rx="13" ry="11" fill="#E5383B"/><path d="M20 8v22" stroke="#2b1a1a" stroke-width="2"/><circle cx="14" cy="15" r="2.600" fill="#2b1a1a"/><circle cx="26" cy="15" r="2.600" fill="#2b1a1a"/><circle cx="13" cy="23" r="2.200" fill="#2b1a1a"/><circle cx="27" cy="23" r="2.200" fill="#2b1a1a"/><path d="M12 11a8 7 0 0 1 16 0q-8-4-16 0z" fill="#2b1a1a"/>',
 p:{m:'float',n:20,s:[10,17],v:[.15,.4],a:[bell(12,12,1),bell(12,12,1,25),'<circle cx="12" cy="12" r="3" fill="#D8FFD0"/>'],l:[leaf(12,21,.75,20,'#6CC08A'),leaf(12,21,.75,-30,'#93D3A4'),'<circle cx="12" cy="12" r="3" fill="#7CCB93"/>']},
 v:'<path d="M38 21C30 2 10-2 5 6c-4 7 6 17 32 17z" fill="#FFB84D"/><path d="M41 21C49 2 69-2 74 6c4 7-6 17-32 17z" fill="#FF9A3D"/><path d="M38 23C22 22 12 30 17 37c5 5 18 0 22-11z" fill="#FF7F6B"/><path d="M41 23c16-1 26 7 21 14-5 5-18 0-22-11z" fill="#F2685A"/><circle cx="17" cy="10" r="3.500" fill="#fff" opacity=".85"/><circle cx="62" cy="10" r="3.500" fill="#fff" opacity=".85"/><path d="M39.500 14v20" stroke="#3B2A22" stroke-width="4" stroke-linecap="round"/><path d="M39 14Q36 6 31 5M40 14Q43 6 48 5" stroke="#3B2A22" stroke-width="1.400" fill="none" stroke-linecap="round"/>',
 e:[60,14,'<g stroke="#46A866" stroke-width="1.700" stroke-linecap="round" fill="none"><path d="M4 14Q4 9 1 6M7 14Q8 8 12 5M22 14Q22 8 26 5M37 14Q36 9 33 7M50 14Q50 9 54 6"/></g>'+bell(28,7,.5,10)+bell(23,10,.4,-10)+flower(43,9,.42,'#fff','#FFD43B',6)],
 sky:[130,70,'<circle cx="90" cy="30" r="28" fill="rgba(220,255,190,.14)"/><circle cx="90" cy="30" r="17" fill="rgba(240,255,210,.3)"/>'],
 fr:[150,66,'<path d="M150 0C128 4 112 0 96-6 108 26 132 36 150 30z" fill="#2F9460"/><path d="M150 2C138 8 124 6 108 2" stroke="#8FE0AE" stroke-width="1.200" fill="none"/><path d="M140 0C118 12 98 16 78 42" stroke="#8FD89F" stroke-width="2" fill="none" stroke-linecap="round"/>'+[[128,14,1],[115,20,1.05],[103,27,1],[92,36,.95],[82,45,.8]].map(a=>bell(a[0],a[1]+5,a[2])).join('')],
 fl:'<ellipse cx="26" cy="43" rx="23" ry="6" fill="#2E8F4E"/><ellipse cx="26" cy="41.500" rx="23" ry="5.500" fill="#4DB868"/>'+flower(45,36,.8,'#FFC4DA','#FFE08A',7)+'<ellipse cx="22" cy="33" rx="12" ry="9" fill="#8BD450"/><ellipse cx="22" cy="36" rx="8" ry="6" fill="#D6F5A8"/><circle cx="16" cy="23" r="5" fill="#8BD450"/><circle cx="28" cy="23" r="5" fill="#8BD450"/><circle cx="16" cy="22.500" r="3" fill="#fff"/><circle cx="28" cy="22.500" r="3" fill="#fff"/><circle cx="16.500" cy="22.500" r="1.500" fill="#1c2b14"/><circle cx="28.500" cy="22.500" r="1.500" fill="#1c2b14"/><path d="M16 30q6 4 12 0" stroke="#3E7A1E" stroke-width="1.500" fill="none" stroke-linecap="round"/><path d="M11 39q-3-6 1-9M33 39q3-6-1-9" stroke="#6DB83A" stroke-width="4" fill="none" stroke-linecap="round"/>',c:['#fff','#93E6B4','#FFE08A','#FFB84D']},
{n:'Son mois à elle',bg:'#331320',dk:'#180A0F',lt:'#FFF3EE',ac:['#FFB59E','#B5452F'],g:['#D3543F','#B83A6B'],h:['255,130,100','255,200,110','255,100,150'],
 pal:['#FFF0CF','#F28769','#A2375A','255,212,120','255,130,155'],t:[['#C97A12','#7A3410','255,220,130'],['#B04A7A','#5E1E56','255,180,215'],['#CC4A44','#74193F','255,190,160']],
 ic:balloon(12,10,.75,'#FF7F6B'),hat:'<path d="M5 28 3 10l9 8 8-13 8 13 9-8-2 18z" fill="#FFCB47"/><path d="M5 28h30v4H5z" fill="#F0A92B"/><circle cx="20" cy="22" r="2.600" fill="#FF5C7A"/><circle cx="11" cy="23.500" r="1.800" fill="#fff"/><circle cx="29" cy="23.500" r="1.800" fill="#fff"/>',
 p:{m:'rise',n:24,s:[7,17],v:[.2,.6],a:['<circle cx="12" cy="12" r="9" fill="#FFD27A" opacity=".25"/><circle cx="12" cy="12" r="4" fill="#FFE7AE"/>','<circle cx="12" cy="12" r="4" fill="#FFB59E"/>',star(12,12,.8,'#FFD98A')],l:['<circle cx="12" cy="12" r="9" fill="#F2A33A" opacity=".25"/><circle cx="12" cy="12" r="4" fill="#F0A92B"/>','<circle cx="12" cy="12" r="4" fill="#F58A6B"/>',star(12,12,.8,'#F0A92B')]},
 v:balloon(24,15,.95,'#FF6F7D')+balloon(54,16,.95,'#FFC247')+balloon(39,12,1,'#FF9E80'),
 e:[60,14,'<path d="M0 1Q30 7 60 1" stroke="#E8A48F" stroke-width="1.200" fill="none"/><path d="M4 2l9 1-5 9z" fill="#FF6F7D"/><path d="M18 3.500l9 .5-4.500 9z" fill="#FFC247"/><path d="M33 4l9-.5-4 9z" fill="#FF9E80"/><path d="M47 3l9-1-3.500 9z" fill="#E07AB0"/>'],
 sky:[130,70,star(40,20,.35,'#FFE7AE')+star(110,46,.35,'#FFE7AE')+'<circle cx="86" cy="32" r="26" fill="rgba(255,205,120,.14)"/>'],
 fr:[160,46,'<path d="M10-2Q60 34 110 16 140 6 160 16" stroke="#FFD9B8" stroke-width="1.400" fill="none"/>'+[[34,12,'#FF6F7D'],[56,19,'#FFC247'],[79,21,'#FF9E80'],[103,17,'#E07AB0'],[126,10,'#FFC247'],[147,10,'#FF6F7D']].map(a=>`<path d="M${a[0]-7} ${a[1]-1}h14l-7 14z" fill="${a[2]}"/>`).join('')],
 fl:'<rect x="9" y="22" width="34" height="25" rx="3" fill="#FF7F8E"/><rect x="6" y="17" width="40" height="9" rx="3" fill="#FF98A2"/><path d="M22 17h8v30h-8z" fill="#FFE08A"/><path d="M26 17C14 14 12 3 19 4c5 1 7 8 7 13 0-5 2-12 7-13 7-1 5 10-7 13z" fill="#FFD25E"/><path d="M26 17C18 14 17 7 20 7.500c3 .5 5 5 6 9.500 1-4.500 3-9 6-9.500 3-.5 2 6.500-6 9.500z" fill="#E8A92B"/>',c:['#FF6F7D','#FFC247','#FF9E80','#fff','#E07AB0']},
{n:'Plage',bg:'#0C3A63',dk:'#05162A',lt:'#EAF8FA',ac:['#7FE3EA','#0B7285'],g:['#0C8199','#1B6CB8'],h:['30,200,220','255,215,130','40,120,240'],
 pal:['#F2FFFF','#16AEC4','#0A548C','255,228,155','90,232,232'],t:[['#D26A2C','#8A2F3C','255,220,140'],['#0D8A80','#07485C','150,250,225'],['#1E6FD0','#17307F','130,225,255']],
 ic:'<circle cx="12" cy="12" r="5" fill="#FFCB47"/><g stroke="#FFCB47" stroke-width="2" stroke-linecap="round">'+rep(8,i=>`<path d="M12 4.500V2" transform="rotate(${i*45} 12 12)"/>`)+'</g>',hat:'<ellipse cx="20" cy="24" rx="19" ry="6.500" fill="#F2CF87"/><path d="M9 24C9 12 13 8 20 8s11 4 11 16q-11 4-22 0z" fill="#F7DDA4"/><path d="M9 20q11 5 22 0v4q-11 4-22 0z" fill="#FF6F61"/>',
 p:{m:'rise',n:20,s:[8,18],v:[.3,.8],a:['<circle cx="12" cy="12" r="9" fill="rgba(190,245,255,.16)" stroke="#D6FBFF" stroke-width="1.400"/><path d="M7 9q1.500-3 4-3.500" stroke="#fff" stroke-width="1.700" fill="none" stroke-linecap="round"/>','<circle cx="12" cy="12" r="4" fill="rgba(210,250,255,.75)"/>'],l:['<circle cx="12" cy="12" r="9" fill="rgba(40,170,190,.12)" stroke="#4FB9CB" stroke-width="1.400"/><path d="M7 9q1.500-3 4-3.500" stroke="#fff" stroke-width="1.700" fill="none"/>','<circle cx="12" cy="12" r="4" fill="rgba(60,180,200,.6)"/>']},
 v:'<path d="M40 22C32 6 16 2 2 12c12-2 20 2 26 13z" fill="#fff"/><path d="M42 22C48 4 62 0 77 6 65 7 57 13 54 25z" fill="#E8F0F6"/><ellipse cx="42" cy="25" rx="17" ry="7" fill="#fff"/><path d="M2 12q4-3 9-4l-3 4zM77 6q-5-2-9-2l2 4z" fill="#4A5A6B"/><circle cx="57" cy="21" r="5.500" fill="#fff"/><path d="M62 20l9 2-9 2z" fill="#FFB03A"/><circle cx="58.500" cy="20" r="1.200" fill="#23303d"/><path d="M26 27l-9 3 9 1z" fill="#DCE6EE"/>',
 e:[60,14,'<path d="M0 14V9Q7 3 15 8T30 9 45 8 60 9V14z" fill="#3CC3D2"/><path d="M0 9Q7 3 15 8T30 9 45 8 60 9" stroke="#F2FFFF" stroke-width="1.800" fill="none"/>'],
 sky:[130,70,'<g stroke="rgba(255,226,130,.55)" stroke-width="3" stroke-linecap="round">'+rep(12,i=>`<path d="M80 6V0" transform="rotate(${i*30} 80 32)"/>`)+'</g><circle cx="80" cy="32" r="18" fill="#FFD75E"/><circle cx="80" cy="32" r="13" fill="#FFE68E"/>'],
 fr:[150,62,'<g transform="translate(152 -4)" fill="#1E9A6B"><path d="M0 0C-26-4-52 4-64 22-44 14-20 14 0 6z"/><path d="M0 0C-26 6-44 26-46 48-32 30-16 18 0 8z" fill="#28B47E"/><path d="M0 0C-14 14-20 38-14 60-6 40-2 24 0 8z" fill="#17805A"/></g>'],
 fl:'<path d="M25 5v31" stroke="#8A5A36" stroke-width="2"/><path d="M27 5C40 14 44 24 44 32H27z" fill="#fff"/><path d="M23 9C14 17 10 25 9 32h14z" fill="#FF6F61"/><path d="M27 20h15l1.500 5H27z" fill="#FFCB47"/><path d="M3 36h45c-3 8-7 12-12 12H14C8 48 5 43 3 36z" fill="#B5703F"/><path d="M3 36h45l-1.200 3.500H4.300z" fill="#F6E3C4"/>',c:['#7FE3EA','#fff','#FFD75E','#FF6F61']},
{n:'Nuit d’été',bg:'#0B0D33',dk:'#060718',lt:'#F0F0FC',ac:['#B4AEFF','#4A3FC0'],g:['#5147CF','#7A3FC0'],h:['90,90,255','170,90,240','40,130,230'],
 pal:['#DDD8FF','#544BD0','#1A1466','175,145,255','90,145,255'],t:[['#B0507A','#4E1D5C','255,185,200'],['#1D7C8C','#123458','150,235,235'],['#4B4AD0','#211A70','175,175,255']],
 ic:'<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z" fill="#FFE08A"/>'+star(18,6,.4,'#fff'),hat:star(20,17,1.500,'#FFD75E')+star(33,8,.5,'#fff'),
 p:{m:'twinkle',n:30,s:[8,17],v:[.1,.3],a:['<circle cx="12" cy="12" r="10" fill="#FFE98A" opacity=".22"/><circle cx="12" cy="12" r="3.500" fill="#FFF6C0"/>',star(12,12,.55,'#fff'),'<circle cx="12" cy="12" r="2.500" fill="#CFCBFF"/>'],l:['<circle cx="12" cy="12" r="10" fill="#E0A800" opacity=".2"/><circle cx="12" cy="12" r="3.500" fill="#E0A800"/>',star(12,12,.55,'#8E86E8'),'<circle cx="12" cy="12" r="2.500" fill="#7A72E0"/>']},
 v:'<path d="M62 22C42 22 20 18 2 4 22 26 42 32 62 28z" fill="rgba(255,240,170,.55)"/><path d="M62 24C46 24 30 21 16 12 30 25 46 28 62 27z" fill="#FFF3B8"/>'+star(64,25,1.150,'#FFE37A'),
 e:[60,14,star(6,8,.4,'#FFE08A')+star(22,5,.28,'#CFCBFF')+star(36,9,.45,'#FFE08A')+star(52,6,.3,'#fff')+'<path d="M0 12.500H60" stroke="rgba(180,174,255,.35)"/>'],
 sky:[150,80,'<path d="M118 44A22 22 0 1 1 100 12 18 18 0 0 0 118 44z" fill="#FFEDB0"/>'+star(30,16,.4,'#fff')+star(56,34,.3,'#fff')+star(136,24,.45,'#fff')+star(70,10,.25,'#FFE08A')+star(140,58,.3,'#fff')+star(14,42,.25,'#fff')],
 fl:'<ellipse cx="26" cy="28" rx="25" ry="19" fill="rgba(255,190,80,.22)"/><path d="M13 14h26l4 28H9z" fill="#FFB347"/><path d="M19 14h14l2 28H17z" fill="#FFE08A"/><path d="M11 11h30v4H11zM7 41h38v5H7z" fill="#A8442F"/><path d="M26 35c-5-3-3-8 0-12 3 4 5 9 0 12z" fill="#fff"/>',c:['#FFE37A','#fff','#B4AEFF','#8FA8FF']},
{n:'Fin d’été',bg:'#3A1A16',dk:'#180C08',lt:'#FDF4E7',ac:['#F5C26B','#8F5208'],g:['#A8650F','#A8442F'],h:['240,160,60','230,100,70','150,70,130'],
 pal:['#FFF1C6','#CF9A2C','#6F4012','255,208,110','255,140,90'],t:[['#B8502C','#6B2028','255,195,130'],['#6E7F1E','#37440F','225,235,130'],['#8A3E78','#451B50','240,170,225']],
 ic:'<path d="M12 6Q13 2 17 2" stroke="#7A5A2E" stroke-width="2" fill="none" stroke-linecap="round"/>'+rep(6,i=>`<circle cx="${[8,12.500,17,10,15,12.500][i]}" cy="${[10,9.500,10,14.500,14.500,19][i]}" r="3.100" fill="${i%2?'#9A5BC4':'#7C3FA8'}"/>`),hat:'<ellipse cx="20" cy="25" rx="19" ry="6" fill="#D9A441"/><path d="M10 25C10 14 13 10 20 10s10 4 10 15q-10 3-20 0z" fill="#EBBE63"/><path d="M10 21q10 4 20 0v4q-10 3-20 0z" fill="#8F3E2A"/>',
 p:{m:'float',n:20,s:[12,22],v:[.2,.55],a:['<g stroke="#FFF1D0" stroke-width="1" fill="none"><path d="M12 21v-9M12 12 6 5M12 12 9 3.500M12 12V3M12 12l3-8.500M12 12l6-7"/></g><circle cx="12" cy="21" r="1.300" fill="#C98A3A"/>','<circle cx="12" cy="12" r="2.500" fill="#FFD98A"/>'],l:['<g stroke="#B98A4A" stroke-width="1.100" fill="none"><path d="M12 21v-9M12 12 6 5M12 12 9 3.500M12 12V3M12 12l3-8.500M12 12l6-7"/></g><circle cx="12" cy="21" r="1.300" fill="#8F5208"/>','<circle cx="12" cy="12" r="2.500" fill="#D9A441"/>']},
 v:'<path d="M39 0C56 0 60 14 52 24L45 32H33L26 24C18 14 22 0 39 0z" fill="#E8703A"/><path d="M39 0c7 0 9 14 5 24l-2 8h-6l-2-8C30 14 32 0 39 0z" fill="#FFD98A"/><path d="M34 32l1.500 5M44 32l-1.500 5" stroke="#7A5A2E"/><rect x="34.500" y="36" width="9" height="7" rx="1.500" fill="#9A6430"/>',
 e:[60,14,rep(5,i=>{const x=[4,15,28,41,54][i],a=[-14,6,-6,12,-8][i];return`<g transform="translate(${x} 14) rotate(${a})"><path d="M0 0V-12" stroke="#C98A2B" stroke-width="1.200"/>${rep(3,k=>`<ellipse cx="-1.700" cy="${-5-k*2.700}" rx="1.300" ry="2" fill="#E8B24A" transform="rotate(-24 -1.700 ${-5-k*2.700})"/><ellipse cx="1.700" cy="${-5-k*2.700}" rx="1.300" ry="2" fill="#F2C76B" transform="rotate(24 1.700 ${-5-k*2.700})"/>`)}</g>`})],
 sky:[150,90,'<circle cx="92" cy="46" r="36" fill="rgba(255,170,80,.18)"/><circle cx="92" cy="46" r="26" fill="#FF9A4A"/><circle cx="92" cy="46" r="26" fill="#FFC46B" opacity=".55"/><path d="M50 40h38M76 50h54M60 58h34" stroke="#3A1A16" stroke-width="2.500" stroke-linecap="round" opacity=".45"/>'],
 fr:[150,66,'<path d="M150 4C124 0 108 10 84 6M120 5q-8 8-3 14" stroke="#7A5A2E" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M96 6C82 2 72 10 70 24c8-2 10 2 16 4 0-6 8-6 12-10 2-4 2-8-2-12z" fill="#8FA83A"/><path d="M144 4c-8 6-10 14-6 24 4-4 8-4 12-4V4z" fill="#A8BF4A"/>'+[[108,22],[117,21],[126,22],[112,30],[121,30],[130,29],[108,37],[117,38],[126,37],[113,45],[121,45],[117,53]].map((a,i)=>`<circle cx="${a[0]}" cy="${a[1]}" r="5" fill="${i%3?'#8A4BB4':'#6E3596'}"/><circle cx="${a[0]-1.500}" cy="${a[1]-1.700}" r="1.300" fill="rgba(255,255,255,.5)"/>`).join('')],
 fl:'<circle cx="17" cy="25" r="8" fill="#D9413A"/><circle cx="33" cy="25" r="8" fill="#E8703A"/><circle cx="25" cy="20" r="8.500" fill="#EE5547"/><path d="M25 12q1-5 5-6" stroke="#6B4423" stroke-width="2" fill="none"/>'+leaf(26,11,.4,60,'#8FA83A')+'<circle cx="22" cy="17" r="2" fill="rgba(255,255,255,.55)"/><path d="M5 28h42l-5 19H10z" fill="#B97A3A"/><path d="M4 26h44v5H4z" fill="#D9A25A"/><path d="M8 36h36M9 41.500h34M16 31l2 16M26 31v16M36 31l-2 16" stroke="#8A5526" stroke-width="1.400"/>',c:['#FFD98A','#E8703A','#9A5BC4','#fff']},
{n:'Halloween',bg:'#1E0F36',dk:'#0D0716',lt:'#F6F0FA',ac:['#FFA64D','#A84300'],g:['#B8500F','#7A2FA8'],h:['150,70,240','255,130,40','90,180,40'],
 pal:['#ECFFB8','#74B82A','#2A5210','190,95,255','175,255,85'],t:[['#C75A12','#5E1D22','255,190,90'],['#4E7F22','#1F3E1E','200,250,120'],['#6B3BB8','#2B1560','210,160,255']],
 ic:pumpkin(12,14,.72,1),hat:'<path d="M9 26 23 2l3 7 6 2-4 5 4 10z" fill="#3B2160"/><ellipse cx="20" cy="27" rx="19" ry="5" fill="#4B2A7A"/><path d="M11 23q9 4 20 0l1 3.500q-11 3.500-23 0z" fill="#FF8A24"/><rect x="17" y="22.500" width="6" height="5" rx="1" fill="none" stroke="#FFE27A" stroke-width="1.500"/>',
 p:{m:'float',n:16,s:[16,30],v:[.35,.9],a:[bat(12,12,.68,'#6B45A8'),bat(12,12,.55,'#8D62D0'),'<circle cx="12" cy="12" r="3" fill="#B8FF6B" opacity=".7"/>'],l:[bat(12,12,.68,'#5A3A8C'),bat(12,12,.55,'#7D5AB8'),'<circle cx="12" cy="12" r="3" fill="#FF8A24" opacity=".7"/>']},
 v:'<path d="M39 1C51 1 57 10 57 21V40l-5-5-4 6-5-6-4 6-4-6-5 6-4-6-5 5V21C21 10 27 1 39 1z" fill="#F6F2FF"/><ellipse cx="33" cy="17" rx="3" ry="4.500" fill="#2B1744"/><ellipse cx="45" cy="17" rx="3" ry="4.500" fill="#2B1744"/><ellipse cx="39" cy="26" rx="3" ry="4" fill="#2B1744"/><circle cx="28" cy="23" r="2.500" fill="#FF9EC2" opacity=".7"/><circle cx="50" cy="23" r="2.500" fill="#FF9EC2" opacity=".7"/>',
 e:[60,16,'<path d="M0 3H60V5C56 5 56 12 53 12 50 12 51 6 46 6 41 6 42 15 39 15 36 15 37 6 31 6 26 6 27 10 24 10 21 10 22 6 16 6 11 6 12 14 9 14 6 14 7 5 0 5z" fill="#86CC38"/><path d="M39 12V8M9 11V8" stroke="#DDFFA6" stroke-width="1.200" stroke-linecap="round"/>'],
 sky:[150,84,'<circle cx="88" cy="38" r="32" fill="rgba(255,190,90,.15)"/><circle cx="88" cy="38" r="24" fill="#FFC46B"/><circle cx="80" cy="32" r="4" fill="#EFA94A"/><circle cx="96" cy="46" r="5.500" fill="#EFA94A"/><circle cx="97" cy="28" r="2.500" fill="#EFA94A"/>'+bat(76,46,.75,'#2A1548')+bat(112,22,.6,'#2A1548')],
 fr:[90,64,'<g stroke="rgba(236,226,255,.62)" stroke-width="1.100" fill="none"><path d="M90 0 26 6M90 0 40 34M90 0 62 54M90 0 86 60"/><path d="M68 2Q70 8 72 12.500 77 15 81 18 85 18 89 20M50 4Q54 14 57 22.500 66 27 73 35 80 34 87.500 38M34 5Q38 20 43 32 55 38 64 51 76 48 86.500 55"/></g><path d="M36 5v20" stroke="rgba(236,226,255,.7)" stroke-width="1"/><circle cx="36" cy="30" r="5" fill="#140A24"/><circle cx="34.300" cy="29.500" r="1.100" fill="#fff"/><circle cx="37.700" cy="29.500" r="1.100" fill="#fff"/><path d="M31 28q-4-2-5 1M31 31q-5 0-5 4M41 28q4-2 5 1M41 31q5 0 5 4" stroke="#140A24" stroke-width="1.300" fill="none"/>'],
 fl:pumpkin(26,31,1.350,1),c:['#FF8A24','#B8FF6B','#C38BFF','#fff']},
{n:'Automne cosy',bg:'#2C1319',dk:'#150A0B',lt:'#FBF2EC',ac:['#F2AE84','#94401F'],g:['#A04A22','#8C2F45'],h:['200,90,50','150,40,70','230,160,80'],
 pal:['#FFE4C8','#A86440','#4A2030','255,178,100','205,95,125'],t:[['#B4611C','#63270F','255,205,130'],['#6F6B22','#363510','230,220,130'],['#8F3350','#451530','245,165,185']],
 ic:maple(12,12,.92,8,'#E8703A'),hat:maple(16,17,1.150,-18,'#E8703A')+maple(31,15,.75,24,'#F2B03A'),
 p:{m:'fall',n:20,s:[13,24],v:[.4,1],r:1,a:[maple(12,12,.9,0,'#E8703A'),maple(12,12,.9,0,'#F2B03A'),leaf(12,22,.95,0,'#B5533C'),leaf(12,22,.95,0,'#D98A3A')]},
 v:[[62,24,1],[46,14,.8],[46,34,.8],[30,6,.7],[28,41,.7]].map(a=>`<g transform="translate(${a[0]} ${a[1]}) scale(${a[2]})"><path d="M13-1 2-2C-3-9-9-10-13-10-9-7-7-4-6-1L-12 1-5 2C-7 5-9 8-13 9-7 9-2 7 2 2z" fill="#E9D3C0"/></g>`).join(''),
 e:[60,14,maple(7,9,.5,-20,'#E8703A')+leaf(20,13,.5,60,'#B5533C')+maple(29,10,.42,30,'#F2B03A')+leaf(38,13,.5,-55,'#D98A3A')+maple(52,9,.5,12,'#C9502F')],
 sky:[130,70,'<circle cx="88" cy="32" r="32" fill="rgba(255,170,90,.12)"/><circle cx="88" cy="32" r="20" fill="rgba(255,190,110,.2)"/><circle cx="88" cy="32" r="11" fill="rgba(255,215,150,.55)"/>'],
 fr:[160,64,'<path d="M160 4C132 4 116 14 88 12M126 8C118 22 108 26 98 34M148 4C146 20 142 30 136 40" stroke="#7A4A33" stroke-width="2.800" fill="none" stroke-linecap="round"/>'+[[84,14,.95,-40,'#E8703A'],[102,20,.8,10,'#F2B03A'],[96,38,.95,-15,'#C9502F'],[114,28,.8,30,'#D98A3A'],[120,10,.8,-10,'#E8703A'],[136,46,1,8,'#F2B03A'],[142,26,.8,40,'#C9502F'],[152,12,.9,-20,'#E8703A']].map(a=>maple(...a)).join('')],
 fl:'<g stroke="rgba(255,255,255,.65)" stroke-width="2" fill="none" stroke-linecap="round"><path d="M18 18q-4-4 0-8t0-8M27 18q-4-4 0-8t0-8"/></g><path d="M38 27q10-1 9 6-1 7-12 7" stroke="#F6E3D2" stroke-width="3.500" fill="none"/><path d="M6 22h33c0 14-4 22-11 22H17C10 44 6 36 6 22z" fill="#F6E3D2"/><ellipse cx="22.500" cy="22" rx="16.500" ry="3.800" fill="#7A3F22"/><ellipse cx="22.500" cy="22" rx="16.500" ry="3.800" fill="none" stroke="#fff" stroke-width="1.300"/>'+heart(22,33,.62,'#C9502F')+'<ellipse cx="23" cy="46" rx="20" ry="3" fill="#E3C4AA"/>',c:['#E8703A','#F2B03A','#F6E3D2','#B5533C']},
null,
/* 12 : 19 janvier */
{n:'Nos années ensemble',bg:'#34101F',dk:'#16070D',lt:'#FFF1F2',ac:['#FFB3C1','#B02A4E'],g:['#CC3560','#B8620F'],h:['255,90,130','255,205,110','255,140,120'],
 pal:['#FFF0C2','#EC5A7C','#8E1F4A','255,214,120','255,120,150'],t:[['#C9562F','#7C1C3A','255,210,140'],['#B0762A','#5C3010','255,230,150'],['#C2305C','#651040','255,170,190']],
 p:{m:'rise',n:26,s:[9,22],v:[.35,.95],a:[heart(12,12,1,'#FF6F8E'),heart(12,12,1,'#FFD98A'),heart(12,12,1,'#FFC2CF'),star(12,12,.6,'#FFD98A')]},
 fr:[150,44,'<path d="M20 0Q60 34 100 12T150 20" stroke="#FFE3A6" stroke-width="1.400" fill="none"/>'+heart(42,18,.8,'#FF5C7E')+heart(66,24,.95,'#FFD36A')+heart(92,20,.8,'#FF8FA6')+heart(116,16,.95,'#FFD36A')+heart(139,22,.8,'#FF5C7E')],
 sky:[130,70,heart(92,34,2.700,'rgba(255,214,120,.22)')+heart(92,34,1.900,'rgba(255,190,200,.4)')],
 fl:'<path d="M22 41C5 41 3 30 8 25c3 5 9 6 14 6z" fill="#fff"/><path d="M20 35C12 25 9 20 12 13c2-6 10-5 11 1 .500 4-2 6-1 10z" fill="#fff"/><path d="M34 41c17 0 19-11 14-16-3 5-9 6-14 6z" fill="#FFF0F3"/><path d="M36 35c8-10 11-15 8-22-2-6-10-5-11 1-.500 4 2 6 1 10z" fill="#FFF0F3"/><path d="M22 14l5 3-5 1zM34 14l-5 3 5 1z" fill="#FFB03A"/><circle cx="18.500" cy="13" r="1.200" fill="#40202c"/><circle cx="37.500" cy="13" r="1.200" fill="#40202c"/><path d="M8 38q20 12 40 0-3 9-20 9T8 38z" fill="#fff"/>'+heart(28,5,.55,'#FF3F6E'),c:['#FF5C7E','#FFD36A','#FFC2CF','#fff']},
/* 13 : 24 juin */
{n:'Champagne',bg:'#3A230C',dk:'#171005',lt:'#FFF8E8',ac:['#FFD98A','#8A5A00'],g:['#A86C0C','#C2485C'],h:['255,200,80','255,140,120','255,225,150'],
 pal:['#FFFBE6','#E9B53F','#8A5510','255,244,190','255,190,120'],t:[['#C76A1A','#7A2F22','255,226,130'],['#A8861A','#54400A','255,245,160'],['#C24A60','#6A1C44','255,200,180']],
 p:{m:'rise',n:30,s:[8,18],v:[.4,1.100],a:['<circle cx="12" cy="12" r="8" fill="rgba(255,240,180,.2)" stroke="#FFE9A8" stroke-width="1.500"/>','<circle cx="12" cy="12" r="4" fill="#FFE9A8"/>',star(12,12,.75,'#FFD36A'),balloon(12,9,.62,'#FF8FA0')],l:['<circle cx="12" cy="12" r="8" fill="rgba(230,170,40,.15)" stroke="#E0A92B" stroke-width="1.500"/>','<circle cx="12" cy="12" r="4" fill="#E0A92B"/>',star(12,12,.75,'#E8A92B'),balloon(12,9,.62,'#FF7F92')]},
 fl:'<ellipse cx="26" cy="46" rx="24" ry="4" fill="#fff"/><rect x="7" y="30" width="38" height="15" rx="4" fill="#FF9DB0"/><rect x="13" y="18" width="26" height="14" rx="4" fill="#FFF1DC"/><path d="M7 34q5 6 9.500 0t9.500 0 9.500 0 9.500 0v-2q0-2-3-2H10q-3 0-3 2zM13 22q4 5 8.500 0t9 0 8.500 0v-2q0-2-3-2H16q-3 0-3 2z" fill="#fff"/><path d="M20 18v-8M26 18V9M32 18v-8" stroke="#FFC247" stroke-width="2.500"/><g fill="#FFE27A"><ellipse cx="20" cy="6" rx="2" ry="3.500"/><ellipse cx="26" cy="5" rx="2" ry="3.500"/><ellipse cx="32" cy="6" rx="2" ry="3.500"/></g>',c:['#FFD36A','#FF8FA0','#fff','#FFE9A8','#E9B53F']}];
/* les fêtes reprennent les petits éléments du mois voisin quand rien n'est précisé */
['ic','hat','v','e'].forEach(k=>{T[12][k]=T[12][k]||T[1][k];T[13][k]=T[13][k]||T[5][k]});['sky','fr'].forEach(k=>{T[13][k]=T[13][k]||T[5][k]});
T[12].hat=T[5].hat;

/* ---------- Couleurs ---------- */
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,k)=>{const x=hex(a),y=hex(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const css=document.createElement('style');css.textContent=`
html.dz.sz:not(.xmas){--accent:var(--s-a);--violet:var(--s-g2)}
html.dz.sz{--bg:var(--s-dk);--sheet:var(--s-sh);--bar:var(--s-br);--dim:var(--s-dm);--glass:rgba(var(--s-h1),.11);--line:rgba(var(--s-h2),.16);--card1:rgba(var(--s-h2),.13);--card2:rgba(var(--s-h1),.06)}
html.dz.sz[data-theme=light]:not(.xmas){--accent:var(--s-al)}
html.dz.sz[data-theme=light]{--bg:var(--s-lt);--glass:rgba(255,255,255,.9);--line:rgba(40,30,60,.11);--dim:var(--s-dl);--sheet:#fff;--bar:rgba(255,255,255,.93);--card1:#fff;--card2:#fff}
html.dz.sz body::before{background:radial-gradient(circle at 12% 12%,rgba(var(--s-h1),.32),transparent 42%),radial-gradient(circle at 92% 58%,rgba(var(--s-h2),.18),transparent 40%),radial-gradient(circle at 20% 100%,rgba(var(--s-h3),.20),transparent 42%)!important}
html.dz.sz .hero:not(.warn):not(.bad){box-shadow:0 26px 60px -20px rgba(var(--s-h1),.7),0 0 0 1px rgba(var(--s-h2),.22)}
html.dz.sz .av{background-image:var(--s-gr);box-shadow:0 0 0 2px rgba(var(--s-h2),.4),0 4px 14px rgba(var(--s-h1),.45)}
html.sz .av{position:relative;overflow:visible}
html.sz .av::after{content:"";position:absolute;width:27px;height:23px;top:-13px;right:-9px;transform:rotate(17deg);background:var(--s-hat) center/contain no-repeat;pointer-events:none}
html.sz #ml{position:relative}html.sz #ml::after{content:"";position:absolute;left:100%;top:50%;width:.74em;height:.74em;margin:-.36em 0 0 .22em;background:var(--s-ic) center/contain no-repeat}
html.sz.sz-w #ml::after{display:none!important}
html.sz .card{position:relative}
html.sz .card::before{content:"";position:absolute;left:24px;right:24px;top:var(--s-et);height:var(--s-eh);background:var(--s-e) left top/auto 100% round;pointer-events:none;z-index:2}
html.dz.sz .rec.on{background:var(--s-gr);box-shadow:0 5px 14px -3px rgba(var(--s-h1),.6)}
html.dz.sz .tabs::before{background:var(--s-gr);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 8px 22px -4px rgba(var(--s-h1),.65)}
html.dz.sz .quick:not(.ready) button,html.dz.sz .pf-ok,html.dz.sz .pup button:not(.pbtn2){background:var(--s-gr);box-shadow:0 8px 20px -6px rgba(var(--s-h1),.75)}
html.dz.sz .seg button.on{background:var(--s-gr);box-shadow:0 6px 16px -4px rgba(var(--s-h1),.65)}
html.dz.sz .sheet{background:radial-gradient(120% 260px at 50% 0,rgba(var(--s-h1),.20),transparent),var(--sheet)}
html.dz.sz[data-theme=light] .add{background:rgba(var(--s-h1),.12)}
html.dz.sz .hb i{background:var(--s-gr);box-shadow:none}
html.dz.sz .chart rect[fill="#4776E6"],html.dz.sz .chart circle[fill="#4776E6"]{fill:var(--accent)}html.dz.sz .leg i[style*="4776E6"]{background:var(--accent)!important}
html.dz.sz .chart [stroke="#4776E6"]{stroke:var(--accent)}html.dz.sz .chart stop{stop-color:var(--accent)}
html.dz.sz .t-or:not(.over){--tg:rgba(var(--s-o3),.7);background:radial-gradient(90% 120% at 100% 0,rgba(var(--s-o3),.55),transparent 60%),linear-gradient(155deg,var(--s-o1),var(--s-o2))}
html.dz.sz .t-gr{--tg:rgba(var(--s-s3),.6);background:radial-gradient(60% 120% at 100% 0,rgba(var(--s-s3),.5),transparent 62%),linear-gradient(155deg,var(--s-s1),var(--s-s2))}
html.dz.sz .t-pee:not(.low){--tg:rgba(var(--s-p3),.6);background:radial-gradient(60% 120% at 100% 0,rgba(var(--s-p3),.5),transparent 62%),linear-gradient(155deg,var(--s-p1),var(--s-p2))}
html.dz.sz .tile .lab,html.dz.sz .tile .v,html.dz.sz .tile .sub{text-shadow:0 1px 8px rgba(0,0,0,.35)}
#sz-p{position:fixed;left:0;top:0;width:100%;height:100%;z-index:900;pointer-events:none;display:none}html.sz #sz-p{display:block}
#sz-v{position:fixed;left:0;top:env(safe-area-inset-top,0px);width:78px;height:46px;z-index:1450;display:none;cursor:pointer;will-change:transform;-webkit-tap-highlight-color:transparent;filter:drop-shadow(0 4px 9px rgba(0,0,0,.3))}#sz-v.go{display:block}#sz-v svg{width:100%;height:100%;display:block;overflow:visible}
/* bouton cadeau (même place que celui de Noël) */
.sz-fab{position:fixed;right:16px;bottom:calc(104px + env(safe-area-inset-bottom,0px));width:54px;height:54px;padding:0;border-radius:50%;border:1px solid rgba(255,235,190,.6);background:var(--s-gr);color:#fff;display:none;place-items:center;z-index:1100;box-shadow:0 10px 26px rgba(0,0,0,.35),0 0 18px rgba(var(--s-h2),.35);cursor:pointer;transition:transform .2s}.sz-fab.on{display:grid}.sz-fab:active{transform:scale(.9)}.sz-fab svg{width:30px;height:30px;display:block}
.sz-fab b{position:absolute;top:-7px;right:-5px;min-width:22px;height:22px;padding:0 6px;border-radius:11px;background:#FFD36A;color:#3A2300;font-size:11.5px;font-weight:800;line-height:22px;text-align:center}
.sz-fab.non{animation:szno .4s}@keyframes szno{25%{transform:translateX(-5px) rotate(-7deg)}75%{transform:translateX(5px) rotate(7deg)}}
/* la surprise */
#sz-s{position:fixed;inset:0;z-index:2500;display:none;overflow:auto;-webkit-overflow-scrolling:touch;color:#fff;text-align:center;opacity:0;transition:opacity .5s}#sz-s.open{display:grid}#sz-s.vis{opacity:1}
#sz-s{background:radial-gradient(90% 55% at 50% 30%,rgba(var(--s-h1),.55),transparent),radial-gradient(70% 40% at 50% 100%,rgba(var(--s-h2),.35),transparent),var(--sz-bg)}
.sz-in{margin:auto;width:100%;max-width:400px;padding:calc(28px + env(safe-area-inset-top,0px)) 26px calc(28px + env(safe-area-inset-bottom,0px));box-sizing:border-box}
.sz-in h2{font-size:30px;line-height:1.15;font-weight:900;letter-spacing:-.03em;margin:22px 0 0;text-wrap:balance}
.sz-in p{font-size:17px;line-height:1.5;margin:14px 0 0;font-weight:500;text-wrap:pretty}.sz-in .sg{font-weight:800;margin-top:10px}
.sz-in .tip{font-size:14px;font-weight:600;opacity:.85;margin-top:14px;min-height:21px}
.sz-ok{margin-top:26px;min-height:52px;padding:0 28px;border:0;border-radius:26px;background:#fff;color:#5A1230;font-size:16px;font-weight:800;font-family:inherit}.sz-ok:active{transform:scale(.97)}
.sz-art{display:block;margin:0 auto;border:0;background:none;padding:0;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
.sz-h{animation:szbt 1.5s ease-in-out infinite;transform-origin:50% 55%}@keyframes szbt{0%,60%,100%{transform:scale(1)}15%{transform:scale(1.06)}30%{transform:scale(.99)}42%{transform:scale(1.035)}}
.sz-msg{transition:opacity .7s,transform .7s}.sz-hid .sz-msg{opacity:0;transform:translateY(18px)}
.sz-bal{animation:szfl 4s ease-in-out infinite alternate}.sz-bal+.sz-bal{animation-delay:-1.800s}@keyframes szfl{from{transform:translateY(5px)}to{transform:translateY(-7px)}}
.sz-fl{transform-box:fill-box;transform-origin:50% 100%;animation:szfm .35s ease-in-out infinite alternate}@keyframes szfm{from{transform:scale(1,1) rotate(-3deg)}to{transform:scale(.9,1.12) rotate(3deg)}}.sz-blow .sz-fl{animation:none;opacity:0;transition:opacity .25s}
.sz-smk{opacity:0}.sz-blow .sz-smk{animation:szsm 1.8s ease-out}@keyframes szsm{0%{opacity:.8;transform:none}100%{opacity:0;transform:translateY(-26px)}}
.pill.sz-pl{cursor:pointer;-webkit-tap-highlight-color:transparent}
.sz-sw{display:flex;align-items:center;gap:14px;width:100%;min-height:64px;padding:10px 16px;border:1px solid var(--line);border-radius:18px;background:var(--glass);color:var(--text);text-align:left;font-family:inherit;font-size:16px;font-weight:700;cursor:pointer}
.sz-sw span{flex:1;min-width:0}.sz-sw small{display:block;margin-top:3px;font-size:13px;font-weight:500;color:var(--dim)}
.sz-sw i{flex:none;position:relative;width:52px;height:32px;border-radius:16px;background:rgba(128,124,150,.45);transition:background .25s}.sz-sw i::after{content:"";position:absolute;left:3px;top:3px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.3);transition:transform .25s}
.sz-sw[aria-checked=true] i{background:#2FA866}.sz-sw[aria-checked=true] i::after{transform:translateX(20px)}
.sz-nt{margin:14px 4px 0;font-size:13px;line-height:1.45;color:var(--dim)}
@media(prefers-reduced-motion:reduce){.sz-h,.sz-bal,.sz-fl,.sz-fab.non{animation:none}}
`;
/* ---------- Dates des surprises ---------- */
const day=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime(),D=864e5;
const vu=()=>{const f=data.fetes&&typeof data.fetes==='object'?data.fetes:(data.fetes={});return f};
/* état d'une fête : quand (date de la dernière), attend (jamais ouverte), fete (décor allumé), avant (jours restants) */
const etat=k=>{const f=FETES[k],n=new Date(),t=day(n);let y=n.getFullYear();if(new Date(y,f.m,f.d).getTime()>t)y--;
  const q=new Date(y,f.m,f.d).getTime(),age=Math.round((t-q)/D),v=vu()[k]||{},lu=v.y===y,fin=new Date(y,f.m+1,0).getTime();
  const attend=!lu&&age<=GARDE&&y-f.an>0,nx=new Date(n.getFullYear()+(new Date(n.getFullYear(),f.m,f.d).getTime()<=t?1:0),f.m,f.d).getTime();
  return{k,y,n:y-f.an,attend,fete:attend||(lu&&(t<=fin||t<=v.at+RESTE*D)),avant:Math.round((nx-t)/D)}};
const enFete=()=>{const n=new Date();if(Y!==n.getFullYear()||M!==n.getMonth())return null;return Object.keys(FETES).map(etat).find(e=>e.fete)||null};

/* ---------- Images du décor, préparées une seule fois ---------- */
const raster=(w,h,b,cw)=>{const o={w,h,k:null},im=new Image(),r=Math.min(3,(devicePixelRatio||1)+.5),W=Math.ceil(cw*r),H=Math.ceil(cw*h/w*r);
  im.onload=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(im,0,0,W,H);o.k=c;window.DZW&&DZW()};im.src=uri(svg(w,h,b,Math.max(1,W/w)));return o};
const put=(c,o,x,y,w)=>{if(o&&o.k)c.drawImage(o.k,x,y,w,w*o.h/o.w)};
let cur_=-1,A=null,P=[],pc=null,px=null,pw=0,ph=0,raf=0,last=0,vT=0,va=null,on=false;
const light=()=>root.dataset.theme==='light';
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function prep(i){const t=T[i];if(!t.R)t.R={sky:t.sky&&raster(...t.sky,t.sky[0]),fr:t.fr&&raster(...t.fr,t.fr[0]),fl:raster(52,52,t.fl,46)};
  const k=light()&&t.p.l?'l':'a';if(!t['S'+k])t['S'+k]=t.p[k].map(b=>raster(24,24,b,t.p.s[1]));A={t,R:t.R,S:t['S'+k]}}
/* autour du liquide : ciel derrière, branche devant, petit personnage posé sur la surface */
const HK={sky(c,t,W){const R=A.R;if(R.sky){const w=R.sky.w;c.save();c.globalAlpha=.92;put(c,R.sky,W-w-2,4+Math.sin(t*.4)*1.500,w);c.restore()}},
  front(c,t,W,H,surf){const R=A.R,x=W*(.61+.23*Math.max(0,Math.min(1,(surf(W*.7)-58)/34))),q=surf(x),a=Math.atan2(surf(x+16)-surf(x-16),32);
    if(R.fr){c.save();c.translate(W,0);c.rotate(Math.sin(t*.8)*.012);put(c,R.fr,-R.fr.w,0,R.fr.w);c.restore()}
    c.save();c.translate(x,Math.max(40,Math.min(H-2,q)));c.rotate(a*.8+Math.sin(t*1.100)*.035);put(c,R.fl,-23,-37,46);c.restore()}};
/* ---------- Particules ---------- */
const rnd=(a,b)=>a+Math.random()*(b-a);
function part(init){const p=A.t.p,z=Math.random(),r=p.m==='rise';return{z,i:Math.floor(Math.random()*A.S.length),s:p.s[0]+(p.s[1]-p.s[0])*z,v:p.v[0]+(p.v[1]-p.v[0])*z,x:rnd(0,pw),y:init?rnd(0,ph):r?ph+rnd(10,40):-rnd(10,40),a:rnd(0,6.280),w:rnd(.4,1),d:Math.random()<.5?-1:1}}
function psize(){const d=Math.min(2,devicePixelRatio||1);pw=innerWidth;ph=innerHeight;pc.width=pw*d;pc.height=ph*d;px.setTransform(d,0,0,d,0,0)}
function pdraw(dt){const m=A.t.p.m,rot=A.t.p.r;px.clearRect(0,0,pw,ph);
  for(const p of P){p.a+=.02*dt*p.w;
    if(m==='fall'){p.y+=p.v*dt*1.200;p.x+=Math.sin(p.a)*.55*dt}else if(m==='rise'){p.y-=p.v*dt;p.x+=Math.sin(p.a)*.4*dt}else if(m==='float'){p.x+=p.v*p.d*dt;p.y+=Math.sin(p.a)*.35*dt}else p.y+=Math.sin(p.a)*.06*dt;
    if(p.y>ph+45||p.y<-45)Object.assign(p,part(false));if(p.x>pw+34)p.x=-30;if(p.x<-34)p.x=pw+30;
    const o=A.S[p.i];if(!o||!o.k)continue;px.globalAlpha=(m==='twinkle'?.15+.85*Math.pow(.5+.5*Math.sin(p.a*2.200),2):.35+.5*p.z)*(light()?.9:.85);
    px.save();px.translate(p.x,p.y);if(rot)px.rotate(Math.sin(p.a*1.300)*1.100+p.z*6);else if(m!=='twinkle')px.rotate(Math.sin(p.a)*.22);if(rot)px.scale(1,.55+.45*Math.abs(Math.cos(p.a*1.700)));px.drawImage(o.k,-p.s/2,-p.s/2,p.s,p.s);px.restore()}px.globalAlpha=1}
function ploop(ts){raf=requestAnimationFrame(ploop);const e=ts-last;if(e<30)return;last=ts;pdraw(Math.min(3,e/16.700))}
function parts(){if(!pc){pc=document.createElement('canvas');pc.id='sz-p';pc.setAttribute('aria-hidden','true');document.body.appendChild(pc);px=pc.getContext('2d');addEventListener('resize',psize)}
  psize();const n=Math.round(A.t.p.n*(pw>700?1.600:1));P=Array.from({length:n},()=>part(true));cancelAnimationFrame(raf);raf=0;if(calm()){px.clearRect(0,0,pw,ph);return}raf=requestAnimationFrame(ploop)}
/* ---------- Visiteur du mois : traverse l'écran, éclate en étincelles si on le touche ---------- */
const libre=()=>on&&view==='home'&&!document.hidden&&!document.querySelector('.modal.open,.nm.open,#sz-s.open');
function visite(){if(calm()||va||!libre())return;let v=$('sz-v');if(!v){v=document.createElement('div');v.id='sz-v';v.setAttribute('aria-hidden','true');document.body.appendChild(v);
    v.onclick=()=>{const r=v.getBoundingClientRect();X.burst(r.left+r.width/2,r.top+r.height/2,{n:46,cols:A.t.c,pw:[2,8],g:.16,shape:'dot',size:[5,10]});buzz()}}
  v.innerHTML=svg(78,46,A.t.v);const{kf}=X.path();v.style.transform=kf[0].transform;v.classList.add('go');va=v.animate(kf,{duration:rnd(7500,9500),easing:'linear',fill:'forwards'});va.onfinish=stopV}
function stopV(){const v=$('sz-v');if(v)v.classList.remove('go');if(va){const a=va;va=null;a.onfinish=null;try{a.cancel()}catch(e){}}}
/* ---------- Application du thème ---------- */
function apply(i){const t=T[i],s=root.style,set=(k,v)=>s.setProperty('--s-'+k,v),im=(w,h,b)=>`url("${uri(svg(w,h,b))}")`;
  set('a',t.ac[0]);set('al',t.ac[1]);set('g2',t.g[1]);set('gr',`linear-gradient(135deg,${t.g[0]},${t.g[1]})`);t.h.forEach((h,k)=>set('h'+(k+1),h));
  set('dk',t.dk);set('lt',t.lt);set('sh',mix(t.dk,t.bg,.75));const b=hex(mix(t.dk,t.bg,.8));set('br',`rgba(${b},.9)`);set('dm',mix('#C4C2CE',t.ac[0],.22));set('dl',mix('#5C5966',t.ac[1],.2));
  ['o','s','p'].forEach((k,j)=>t.t[j].forEach((v,n)=>set(k+(n+1),v)));
  set('ic',im(24,24,t.ic));set('hat',im(40,34,t.hat));set('e',im(...t.e));set('eh',t.e[1]+'px');set('et',t.up===0?'0px':[1,5,9].includes(i)||i>11?'-2px':i===0?'-6px':(-t.e[1]+1)+'px')}
/* réglage « Thèmes du mois » : gardé avec ses données, donc valable sur tous ses appareils */
const actif=()=>data.themes!==false;
const sync=()=>{const f=enFete(),i=f?FETES[f.k].theme:M,go=i!==11&&actif();
  if(go!==on||i!==cur_||(A&&A.lt!==light())){on=go;cur_=i;root.classList.toggle('sz',go);stopV();
    if(go){apply(i);prep(i);A.lt=light();window.DZT={pal:A.t.pal,bg:A.t.bg,sky:HK.sky,front:HK.front};parts();clearTimeout(vT);vT=setTimeout(function g(){visite();vT=setTimeout(g,rnd(11e3,17e3))},2600)}
    else{if(f)apply(i);window.DZT=null;cancelAnimationFrame(raf);raf=0;clearTimeout(vT)}
    window.DZW&&DZW()}
  root.classList.toggle('sz-w',$('ml').offsetHeight>50);fab(f)};
/* ---------- Bouton cadeau : compte à rebours avant le 24 juin, puis pour revoir la surprise ---------- */
const GIFT='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8C9 8 8 4 10.500 4 12.500 4 12 8 12 8zM12 8c3 0 4-4 1.500-4C11.500 4 12 8 12 8z"/></svg>';
const COEUR='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21C1 13 3 4.500 8 4.500c2.300 0 4 1.800 4 3.300 0-1.500 1.700-3.300 4-3.300 5 0 7 8.500-4 16.500z"/></svg>';
function fab(f){const b=$('sz-fab'),n=new Date(),ici=Y===n.getFullYear()&&M===n.getMonth(),j=etat('bday').avant,cr=!f&&ici&&j>0&&j<=COMPTE;
  b.classList.toggle('on',!!(ici&&(f||cr)));if(!ici)return;
  if(f){b.innerHTML=f.k==='love'?COEUR:GIFT;b.setAttribute('aria-label','Revoir la surprise');b.onclick=()=>ouvre(f)}
  else if(cr){b.innerHTML=GIFT+`<b>J-${j}</b>`;b.setAttribute('aria-label',`Une surprise dans ${j} jour${j>1?'s':''}`);b.onclick=()=>{b.classList.remove('non');void b.offsetWidth;b.classList.add('non');buzz();toast(j===1?'Pas encore ! C’est demain…':`Pas encore ! Plus que ${j} jours…`)}}}
/* ---------- La surprise ---------- */
const ART={
love:n=>`<button class="sz-art" aria-label="Toucher le cœur"><svg class="sz-h" width="240" height="214" viewBox="0 0 240 214"><defs><linearGradient id="szl" x1="0" y1="0" x2=".7" y2="1"><stop stop-color="#FF8FA6"/><stop offset=".5" stop-color="#F0416C"/><stop offset="1" stop-color="#A81C50"/></linearGradient><linearGradient id="szg" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#FFF6D2"/><stop offset="1" stop-color="#FFC94F"/></linearGradient></defs><path d="M120 206C-18 116 6 10 68 10c28 0 52 22 52 44 0-22 24-44 52-44 62 0 86 106-52 196z" fill="url(#szl)" stroke="url(#szg)" stroke-width="4"/><path d="M40 78c0-24 12-40 30-42" stroke="#fff" stroke-opacity=".6" stroke-width="9" stroke-linecap="round" fill="none"/><text x="120" y="122" text-anchor="middle" font-size="84" font-weight="900" letter-spacing="-4" fill="url(#szg)" font-family="inherit">${n}</text><text x="119" y="150" text-anchor="middle" font-size="22" font-weight="800" fill="#FFF0C8" font-family="inherit">ans</text></svg></button>`,
bday:n=>{const L=String(n).split(''),w=92,x0=130-L.length*w/2;return`<button class="sz-art" aria-label="Souffler les bougies"><svg width="260" height="290" viewBox="0 0 260 290"><defs><linearGradient id="szo" x1="0" y1="0" x2=".6" y2="1"><stop stop-color="#FFF8DC"/><stop offset=".35" stop-color="#FFD25E"/><stop offset=".7" stop-color="#D9961C"/><stop offset="1" stop-color="#FFE08A"/></linearGradient></defs>
${L.map((c,i)=>`<g class="sz-bal"><path d="M${x0+w*i+w/2} 118Q${x0+w*i+w/2+(i%2?14:-14)} 150 130 190" stroke="rgba(255,255,255,.55)" stroke-width="1.500" fill="none"/><text x="${x0+w*i+w/2}" y="116" text-anchor="middle" font-size="138" font-weight="900" fill="url(#szo)" stroke="#B8780F" stroke-width="2.500" stroke-linejoin="round" font-family="inherit">${c}</text></g>`).join('')}
<ellipse cx="130" cy="280" rx="104" ry="9" fill="#fff" opacity=".9"/><rect x="42" y="232" width="176" height="46" rx="10" fill="#F27C93"/><rect x="66" y="192" width="128" height="46" rx="10" fill="#FFF1DC"/>
<path d="M42 246q14 20 29 0t29 0 30 0 29 0 29 0 30 0v-6q0-8-8-8H50q-8 0-8 8zM66 205q11 17 21 0t21 0 22 0 21 0 21 0 22 0v-5q0-8-8-8H74q-8 0-8 8z" fill="#fff"/>
${[[88,214,'#FFC247'],[130,216,'#F27C93'],[172,214,'#FFC247'],[64,264,'#FFE08A'],[108,266,'#fff'],[152,266,'#FFE08A'],[196,264,'#fff']].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="4" fill="${a[2]}"/>`).join('')}
${[90,110,130,150,170].map((x,i)=>`<rect x="${x-3}" y="166" width="6" height="27" rx="2.500" fill="${i%2?'#FFC247':'#F27C93'}"/><path class="sz-fl" d="M${x} 164c-8-4-5-12 0-19 5 7 8 15 0 19z" fill="#FFE27A"/><circle class="sz-smk" cx="${x}" cy="158" r="4" fill="#fff"/>`).join('')}</svg></button>`}};
let ferme=null;
function ouvre(e){const f=FETES[e.k],s=$('sz-s'),b=e.k==='bday';if(s.classList.contains('open'))return;stopV();if(!actif())apply(f.theme);
  s.style.setProperty('--sz-bg',T[f.theme].bg);
  s.innerHTML=`<div class="sz-in${b?' sz-hid':''}">${ART[e.k](e.n)}<div class="tip">${b?'Touche les bougies pour les souffler':'Touche le cœur'}</div><div class="sz-msg"><h2>${esc(f.titre(e.n))}</h2><p>${esc(f.texte.replace('{n}',e.n))}</p><p class="sg">${esc(f.signe)}</p><button class="sz-ok">${esc(f.bouton)}</button></div></div>`;
  const box=s.firstElementChild,art=s.querySelector('.sz-art'),tip=s.querySelector('.tip'),ok=s.querySelector('.sz-ok'),C=T[f.theme].c,av=document.activeElement;
  s.tabIndex=-1;s.style.outline='none';s.classList.add('open');s.focus({preventScroll:true});document.body.classList.add('lock');requestAnimationFrame(()=>requestAnimationFrame(()=>s.classList.add('vis')));
  const pluie=()=>{for(let i=0;i<8;i++)setTimeout(()=>X.burst(rnd(0,innerWidth),-10,{n:24,cols:C,dir:Math.PI/2,spread:2.500,pw:[1,5],g:.09,life:[100,170]}),i*170)};
  const boum=()=>{const r=art.getBoundingClientRect();X.burst(r.left+r.width/2,r.top+r.height*.45,{n:70,cols:C,pw:[3,11],g:.15,size:[6,12],shape:b?'rect':'dot'});buzz()};
  let fait=!b;
  const revele=()=>{if(fait)return;fait=true;art.classList.add('sz-blow');tip.textContent='Fais un vœu…';setTimeout(()=>{box.classList.remove('sz-hid');tip.textContent='';boum();pluie();},900)};
  art.onclick=()=>b&&!fait?revele():boum();
  if(b){ok.tabIndex=-1;setTimeout(()=>{ok.tabIndex=0},950);}else setTimeout(()=>{boum();pluie()},600);
  /* « vue » n'est noté qu'au moment où elle la referme : fermée trop tôt, l'app la reproposera */
  ferme=()=>{if(!fait){revele();return}ferme=null;s.classList.remove('vis');document.body.classList.remove('lock');setTimeout(()=>{s.classList.remove('open');s.innerHTML=''},500);if(av&&av.focus)av.focus({preventScroll:true});
    const v=vu()[e.k];if(!v||v.y!==e.y){vu()[e.k]={y:e.y,at:day(new Date())};try{save()}catch(x){}}sync()};
  ok.onclick=()=>ferme()}
function guette(){if($('sz-s').classList.contains('open')||document.hidden||document.querySelector('.modal.open,.nm.open'))return;const e=Object.keys(FETES).map(etat).find(x=>x.attend);if(e)ouvre(e)}

/* ---------- Réglage : s'ouvre en touchant son nom, en haut à gauche ---------- */
function etatSw(){const a=actif(),b=$('sz-sw');b.setAttribute('aria-checked',a);b.querySelector('small').textContent=a?'Activés':'Désactivés, design habituel'}
function reglage(){const p=document.querySelector('.pill'),d=document.createElement('div');d.className='modal';d.id='m-themes';
  d.innerHTML='<div class="sheet"><div class="grab"></div><button class="xbtn" onclick="closeM()" aria-label="Fermer">✕</button><div class="ct"><h2>Apparence</h2></div><button class="sz-sw" id="sz-sw" role="switch"><span>Thèmes du mois<small></small></span><i></i></button><p class="sz-nt">Un décor différent chaque mois. Tes montants ne changent pas. Le thème de Noël reste actif en décembre.</p><div class="spacer"></div></div>';
  document.body.appendChild(d);const sh=d.firstElementChild;d.addEventListener('click',e=>{if(e.target===d)closeM()});
  [d.querySelector('.grab'),d.querySelector('.ct')].forEach(g=>{let y0=0,dy=0;
    g.addEventListener('touchstart',e=>{y0=e.touches[0].clientY;dy=0;sh.style.animation='none';sh.style.transition='none'},{passive:true});
    g.addEventListener('touchmove',e=>{dy=Math.max(0,e.touches[0].clientY-y0);sh.style.transform=`translateY(${dy}px)`},{passive:true});
    g.addEventListener('touchend',()=>{sh.style.transition='transform .25s';if(dy>90)closeM();sh.style.transform='';dy=0;setTimeout(()=>{sh.style.transition='';sh.style.animation=''},300)})});
  $('sz-sw').onclick=()=>{data.themes=!actif();etatSw();buzz();save()};
  const op=()=>{etatSw();openM('m-themes')};p.classList.add('sz-pl');p.setAttribute('role','button');p.tabIndex=0;p.setAttribute('aria-label','Apparence : thèmes du mois');
  p.addEventListener('click',op);p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();op()}})}

/* ---------- Installation (uniquement pour ce compte) ---------- */
let pret=false;
function init(){if(pret||!user||user.uid!==SZ_UID)return;pret=true;document.head.appendChild(css);
  const b=document.createElement('button');b.id='sz-fab';b.className='sz-fab';document.body.appendChild(b);
  const s=document.createElement('div');s.id='sz-s';s.setAttribute('role','dialog');s.setAttribute('aria-modal','true');s.setAttribute('aria-label','Surprise');document.body.appendChild(s);
  reglage();addEventListener('keydown',e=>{if(e.key==='Escape'&&ferme)ferme()});
  sync();new MutationObserver(()=>sync()).observe(root,{attributes:true,attributeFilter:['data-theme']});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){sync();setTimeout(guette,900)}});setTimeout(guette,1400);
  window.SZ={sync,guette,visite}}
const _r=render;render=function(){_r.apply(this,arguments);if(pret)try{sync()}catch(e){console.warn('[themes]',e)}};
const _b=boot;boot=function(){_b.apply(this,arguments);try{init()}catch(e){console.warn('[themes]',e)}};
if(user&&cur())try{init()}catch(e){console.warn('[themes]',e)}
})();
