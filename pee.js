/* ════════════════════════════════════════════════════════════
   pee.js — module PEE (plan d'épargne entreprise) de « Mon Budget ».
   Réservé au compte d'Annabelle : pour tous les autres comptes ce fichier ne fait rien
   (aucun élément ajouté, aucune lecture ni écriture).
   Les données sont rangées dans SON document Firebase, clé « pee ». Aucun montant n'est écrit dans ce fichier.
   Pour le retirer : supprimer la ligne <script src="pee.js"> dans index.html.
   ════════════════════════════════════════════════════════════ */
(function(){
const PEE_UID='j2gmK01qHhbVpEzgdAuUET1knjf2';
/* worker Cloudflare « cours-pee » : valeur du jour des fonds. Vide = saisie à la main uniquement. */
const PEE_QUOTE_URL='https://cours-pee.thomaspicot97.workers.dev';
/* prélèvements sociaux sur la plus-value, pour l'estimation du net */
const PEE_PS=.186;
const SRC=['Intéressement','Participation','Versement perso','Abondement'];
const PEE={on:false,tab:'stats',form:'',kind:'in',range:5,man:false};
const r2=v=>Math.round(v*100)/100,r4=v=>Math.round(v*1e4)/1e4,nb=v=>parseFloat(String(v).replace(/\s/g,'').replace(',','.'))||0;
PEE.iso=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
PEE.dfr=s=>s.split('-').reverse().join('/');
PEE.n=(v,k=2)=>v.toLocaleString('fr-FR',{minimumFractionDigits:k,maximumFractionDigits:k});
PEE.nv=v=>v.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:4});
PEE.sg=v=>(v>0?'+':v<0?'−':'')+PEE.n(Math.abs(v));
PEE.plus5=d=>(+d.slice(0,4)+5)+d.slice(4);
const box=()=>data.pee;
const fund=id=>box().funds.find(f=>f.id===id);

/* ---------- Calculs ----------
   Départ : start = {d:date, q:{support:parts}, m:{support:investi}, tr:[{a:date de déblocage, v:montant}], c:apports de l'entreprise}
   Un mouvement : {d:date, t:'in'|'out', f:support, q:parts, m:montant, s:origine, a:date de déblocage}
   Retrait : les parts les plus anciennes partent d'abord ; le montant investi baisse en proportion (prix moyen). */
PEE.calc=()=>{const p=box(),rk={in:0,out:1},S0=p.start,T=S0.tr.reduce((a,x)=>a+x.v,0);
  const F=p.funds.map(f=>{let q=S0.q[f.id]||0,inv=S0.m[f.id]||0,lots=!q?[]:T?S0.tr.map(x=>({q:q*x.v/T,a:x.a})):[{q,a:''}];
    p.ops.map((o,i)=>[o,i]).filter(x=>x[0].f===f.id).sort((x,y)=>x[0].d<y[0].d?-1:x[0].d>y[0].d?1:rk[x[0].t]-rk[y[0].t]||x[1]-y[1]).forEach(([o])=>{
      if(o.t==='out'){const c=Math.min(o.q,q);if(q>0)inv*=1-c/q;q-=c;let r=c;lots.forEach(l=>{const k=Math.min(l.q,r);l.q-=k;r-=k});lots=lots.filter(l=>l.q>1e-6)}
      else{q+=o.q;inv+=o.m;lots.push({q:o.q,a:o.a||''})}});
    if(q<1e-5){q=0;inv=0}
    const val=r2(q*f.nav),gain=r2(val-inv);return{...f,q:r4(q),inv,val,gain,pct:inv?gain/inv*100:0,lots}});
  const val=r2(F.reduce((a,f)=>a+f.val,0)),inv=r2(F.reduce((a,f)=>a+f.inv,0)),gain=r2(val-inv);
  const S=t=>r2(p.ops.filter(o=>o.t===t).reduce((a,o)=>a+o.m,0));
  return{F,val,inv,gain,pct:inv?gain/inv*100:0,net:r2(val-Math.floor(Math.max(0,gain)*PEE_PS*100+1e-6)/100),ins:S('in'),outs:S('out'),ab:r2((S0.c||0)+p.ops.filter(o=>o.t==='in'&&o.s!=='Versement perso').reduce((a,o)=>a+o.m,0)),at:F.filter(f=>f.q).map(f=>f.at).sort().pop()||''}};
/* un point de courbe par jour où quelque chose change */
PEE.snap=d=>{const p=box(),v=PEE.calc().val;d=d||PEE.iso();const h=p.hist.find(x=>x.d===d);if(h)h.v=v;else p.hist.push({d,v});p.hist.sort((a,b)=>a.d<b.d?-1:1)};
/* enregistre, avec retour arrière complet */
PEE.commit=(msg,fn,d)=>{const old=JSON.stringify(box());fn();PEE.snap(d);PEE.form='';buzz();save();toast(msg,()=>{data.pee=JSON.parse(old);save()})};

/* ---------- Tuile de l'accueil ---------- */
PEE.draw=()=>{if(!PEE.on||!box())return;const c=PEE.calc(),n=c.F.some(f=>f.q);
  PEE.fit();$('eval').textContent=n?Math.round(c.val).toLocaleString('fr-FR')+' €':'À configurer';
  $('edelta').textContent=n?(c.gain<0?'− ':'+')+PEE.n(Math.abs(c.pct))+' %':'';$('edelta').classList.toggle('neg',c.gain<0);
  const h=PEE.pts(5);$('espk').innerHTML=h.length>1?PEE.spark(h):'';
  document.querySelector('.t-pee').classList.toggle('low',c.gain<0);
  if($('m-pee').classList.contains('open'))PEE.paint()};
/* La taille des montants s'adapte pour toujours tenir */
PEE.fit=()=>{if(!cur())return;const s=sm(key()),ms=$('ee-m');[['restant',s.net,50,900,'-.045em'],['cr',s.bc-s.tk,24,800,'normal']].forEach(([id,v,mx,wt,ls])=>{
  const el=$(id),cs=getComputedStyle(el.parentNode),w=el.parentNode.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);if(!(w>0))return;
  ms.style.cssText=`font-size:${mx}px;font-weight:${wt};letter-spacing:${ls}`;ms.textContent=fmt(v);el.style.setProperty('--fs',(mx*Math.min(1,w/((ms.offsetWidth+(id==='cr'?el.previousElementSibling.offsetWidth+16:0))||1))).toFixed(1)+'px')})};
PEE.t=d=>new Date(d).getTime();
PEE.pts=y=>{const H=box().hist;if(H.length<2)return H;const e=PEE.t(H[H.length-1].d),from=e-y*365.25*864e5,i=H.findIndex(x=>PEE.t(x.d)>=from);if(i<1)return H;
  const a=H[i-1],b=H[i],k=(from-PEE.t(a.d))/(PEE.t(b.d)-PEE.t(a.d));return[{d:PEE.iso(new Date(from)),v:a.v+(b.v-a.v)*k},...H.slice(i)]};
PEE.spark=h=>{const t0=PEE.t(h[0].d),t1=PEE.t(h[h.length-1].d),mx=Math.max(...h.map(x=>x.v),1);
  const d=h.map((x,i)=>(i?'L':'M')+((PEE.t(x.d)-t0)/(t1-t0||1)*300).toFixed(1)+' '+(42-x.v/mx*34).toFixed(1)).join('');
  return `<svg viewBox="0 0 300 46" preserveAspectRatio="none"><path d="${d}L300 46L0 46Z" fill="rgba(255,255,255,.18)"/><path d="${d}" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`};

/* ---------- Actions ---------- */
PEE.open=()=>{PEE.tab=box().funds.length?'stats':'mv';PEE.form=box().funds.length?'':'code';openM('m-pee');PEE.paint()};
PEE.setTab=t=>{PEE.tab=t;PEE.form='';PEE.paint();$('l-pee').scrollTop=0};
PEE.toggle=(f='')=>{PEE.form=PEE.form===f?'':f;PEE.paint()};
PEE.setKind=k=>{PEE.kind=k;PEE.keep();PEE.paint()};
PEE.setRange=y=>{PEE.range=y;PEE.paint()};
PEE.keep=()=>{PEE.dr={f:$('ef-f').value,d:$('ef-d').value,m:$('ef-m').value,q:$('ef-q').value}};
/* parts calculées avec la dernière valeur connue tant qu'on ne les saisit pas soi-même */
PEE.hint=()=>{const f=fund($('ef-f').value),m=nb($('ef-m').value);$('ef-q').placeholder=f&&m?PEE.n(m/f.nav,4):'auto';if($('ef-a')&&!PEE.aEdited)$('ef-a').value=PEE.plus5($('ef-d').value||PEE.iso())};
PEE.all=()=>{const f=PEE.calc().F.find(x=>x.id===$('ef-f').value);$('ef-m').value=f.val.toFixed(2);$('ef-q').value=f.q};
PEE.addOp=()=>{const out=PEE.kind==='out',f=fund($('ef-f').value),d=$('ef-d').value,m=r2(nb($('ef-m').value));let q=nb($('ef-q').value);
  if(!f||!d||!(m>0)){toast('Date, support et montant requis');return}
  if(!(q>0))q=m/f.nav;q=r4(q);
  if(out){const have=PEE.calc().F.find(x=>x.id===f.id).q;if(q>have*1.0005+1e-4){toast(`Retrait trop élevé : il reste ${PEE.n(have,4)} parts sur ce support`);return}q=Math.min(q,have)}
  const o=out?{d,t:'out',f:f.id,q,m}:{d,t:'in',f:f.id,q,m,s:$('ef-s').value,a:$('ef-a').value};
  PEE.dr=null;PEE.aEdited=false;
  PEE.commit(`${out?'Retrait':'Versement'} ajouté : ${fmt(m)}`,()=>box().ops.push(o))};
PEE.delOp=i=>PEE.commit('Mouvement supprimé',()=>box().ops.splice(i,1));
PEE.addFund=()=>{const n=$('en-n').value.trim(),q=r4(nb($('en-q').value)),v=nb($('en-v').value),d=$('en-d').value,g=nb($('en-g').value.replace('−','-')),risk=Math.max(1,Math.min(7,parseInt($('en-r').value)||1));
  if(!n||!(v>0)||!d){toast('Nom, valeur de part et date requis');return}
  const isin=$('en-i').value.trim().toUpperCase(),id=isin||'f'+Date.now().toString(36);if(fund(id)){toast('Ce support existe déjà');return}
  PEE.commit('Support ajouté',()=>{const p=box();p.funds.push({id,name:n,isin,risk,nav:v,at:d});if(q>0){p.start.q[id]=q;p.start.m[id]=r2(q*v-g);p.start.d=p.start.d||d}},d);if(isin)setTimeout(()=>PEE.refresh(),900)};
/* Mise en place : un code à coller une seule fois (les montants ne sont donc jamais écrits dans ce fichier) */
PEE.useCode=()=>{let o;try{const b=atob($('ec').value.replace(/\s/g,'').replace(/^PEE1\./,''));o=JSON.parse(new TextDecoder().decode(Uint8Array.from(b,c=>c.charCodeAt(0))));
    if(!/^\d{4}-\d\d-\d\d$/.test(o.d)||!Array.isArray(o.f)||!o.f.length||o.f.some(f=>!f[0]||!f[1]||!(f[3]>=0)||!(f[4]>0)||!(f[5]>=0)))throw 0}
  catch(e){toast('Code incomplet : copie-le en entier');return}
  const p=box(),st={d:o.d,q:{},m:{},tr:(o.t||[]).map(x=>({a:x[0],v:x[1]})),c:o.c||0},F=o.f.map(f=>{st.q[f[0]]=f[3];st.m[f[0]]=f[5];const e=fund(f[0]);return e&&e.at>o.d?e:{id:f[0],isin:f[0],name:f[1],risk:f[2],nav:f[4],at:o.d}});
  PEE.tab='stats';
  PEE.commit('PEE configuré',()=>{p.funds=F.concat(p.funds.filter(x=>!F.some(y=>y.id===x.id)));p.start=st;p.hist=(o.h||[]).map(x=>({d:x[0],v:x[1],x:1})).concat(p.hist.filter(x=>!x.x))},o.d);
  setTimeout(()=>PEE.refresh(),900)};
/* ---------- Valeurs automatiques ---------- */
PEE.refresh=async()=>{const L=box().funds.filter(f=>f.isin);if(!PEE.on||!PEE_QUOTE_URL||PEE.busy||!L.length)return;PEE.busy=true;PEE.draw();
  try{const r=await fetch(PEE_QUOTE_URL+'?isin='+L.map(f=>f.isin).join(','),{cache:'no-store'});if(!r.ok)throw 0;const j=await r.json();let n=0,ok=0;
    box().funds.forEach(f=>{const q=j.funds&&j.funds[f.isin];if(!q||!(q.price>0)||!/^\d{4}-\d\d-\d\d$/.test(q.date))return;
      const k=q.price/f.nav;if(k<.75||k>1.33)return;/* valeur aberrante : ignorée */
      ok++;if(q.date>f.at||(q.date===f.at&&Math.abs(q.price-f.nav)>.011)){f.nav=q.price;f.at=q.date;n++}});
    PEE.err=ok<L.length;PEE.last=Date.now();if(n){PEE.snap(PEE.calc().at);save()}}
  catch(e){PEE.err=true;PEE.last=PEE.last||0;PEE.try=Date.now()}
  finally{PEE.busy=false;PEE.draw()}};
/* à l'ouverture, puis toutes les 3 heures tant que l'appli est affichée */
PEE.tick=()=>{if(!document.hidden&&Date.now()-Math.max(PEE.last||0,PEE.try?PEE.try-108e5+6e5:0)>=108e5)PEE.refresh()};
PEE.manual=()=>{PEE.man=!PEE.man;PEE.paint()};
PEE.saveNav=()=>{const d=$('ev-d').value,L=box().funds.map(f=>[f,$('ev-'+f.id)]).filter(x=>x[1]&&nb(x[1].value)>0);
  if(!d||!L.length){toast('Date et valeur de part requises');return}
  PEE.commit('Valeurs mises à jour',()=>L.forEach(([f,e])=>{f.nav=nb(e.value);f.at=d}),d)};

/* ---------- Affichage ---------- */
const COL=['#8D7CFF','#4FC3F7','#5FE3A1','#FFB454','#F07AD8','#FF7385'];
const dots=n=>`<span class="ee-r" role="img" aria-label="Risque ${n} sur 7">${Array.from({length:7},(_,i)=>`<i${i<n?' class="on"':''}></i>`).join('')}</span>`;
PEE.chart=()=>{const h=PEE.pts(PEE.range);if(h.length<2)return'<p class="empty">La courbe se construit au fil des mises à jour.</p>';
  const L=8,R=292,T=20,B=104,mx=Math.max(...h.map(x=>x.v),1)*1.06,t0=PEE.t(h[0].d),t1=PEE.t(h[h.length-1].d),X=d=>L+(PEE.t(d)-t0)/(t1-t0||1)*(R-L),Y=v=>B-v/mx*(B-T);
  const d=h.map((x,i)=>(i?'L':'M')+X(x.d).toFixed(1)+' '+Y(x.v).toFixed(1)).join(''),z=h[h.length-1],st=mx>12000?10000:mx>6000?5000:mx>2500?2000:500;let g='';
  for(let v=st;v<mx;v+=st)g+=`<line x1="${L}" x2="${R}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" stroke="var(--line)" stroke-width="1"/><text x="${L}" y="${(Y(v)-4).toFixed(1)}">${v.toLocaleString('fr-FR')} €</text>`;
  const my=s=>s.slice(5,7)+'/'+s.slice(0,4),y0=+h[0].d.slice(0,4),y1=+z.d.slice(0,4);let ax='';
  if(PEE.range>1&&y1-y0>1)for(let y=y0+1;y<=y1;y++)if(X(y+'-01-01')<R-10)ax+=`<text x="${X(y+'-01-01').toFixed(1)}" y="120" text-anchor="middle">${y}</text>`;
  else ax=`<text x="${L}" y="120">${my(h[0].d)}</text><text x="${R}" y="120" text-anchor="end">${my(z.d)}</text>`;
  return `<div class="chart"><svg viewBox="0 0 300 126" role="img" aria-label="Évolution de la valeur du PEE"><defs><linearGradient id="eg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4776E6" stop-opacity=".42"/><stop offset="1" stop-color="#4776E6" stop-opacity="0"/></linearGradient></defs>${g}
  <path d="${d}L${R} ${B}L${L} ${B}Z" fill="url(#eg)"/><path d="${d}" fill="none" stroke="#4776E6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="${R}" cy="${Y(z.v).toFixed(1)}" r="4.2" fill="#fff" stroke="#4776E6" stroke-width="2.4"/><text x="${R}" y="${(Y(z.v)-10).toFixed(1)}" text-anchor="end" style="fill:var(--text);font-weight:700">${Math.round(z.v).toLocaleString('fr-FR')} €</text>${ax}</svg></div>${h.some(x=>x.x)?'<p class="pnote">Le passé vient de la courbe de l’espace Amundi : montants approximatifs.</p>':''}`};
const kv=(l,v)=>`<div class="row"><span class="kv-l">${l}</span><b class="kv-v">${v}</b></div>`;
PEE.forms=()=>{const p=box();
  if(PEE.form==='code')return `<div class="pf"><label class="w">Code de départ<textarea id="ec" rows="4" placeholder="Colle ici le code PEE1.…" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea></label><div class="pf-btns"><button class="pf-ok" onclick="PEE.useCode()">Mettre en place mon PEE</button></div><button class="pf-no w" onclick="PEE.toggle(${p.funds.length?"'code'":"'fund'"})">${p.funds.length?'Annuler':'Saisir mes supports à la main'}</button></div>`;
  if(PEE.form==='fund')return `<div class="pf"><label class="w">Nom du support<input id="en-n" placeholder="Ex. Amundi Label…"></label><label class="w">Code ISIN (pour la mise à jour automatique)<input id="en-i" placeholder="QS000…" autocapitalize="characters" autocorrect="off"></label><label>Nombre de parts<input id="en-q" inputmode="decimal" placeholder="0,0000"></label><label>Valeur de part (€)<input id="en-v" inputmode="decimal" placeholder="0,00"></label><label>Date de la valeur<input id="en-d" type="date" value="${PEE.iso()}"></label><label>+/- value actuelle (€)<input id="en-g" placeholder="0,00"></label><label class="w">Niveau de risque (1 à 7)<input id="en-r" type="number" inputmode="numeric" min="1" max="7" placeholder="1"></label><div class="pf-btns"><button class="pf-ok" onclick="PEE.addFund()">Ajouter le support</button><button class="pf-no" onclick="PEE.toggle()">Annuler</button></div></div>`;
  if(PEE.form!=='op')return'';
  const out=PEE.kind==='out',x=PEE.dr||{},c=PEE.calc(),fs=out?c.F.filter(f=>f.q):c.F;
  return `<div class="pf"><div class="seg w" style="margin:0"><button class="${out?'':'on'}" onclick="PEE.setKind('in')">Versement</button><button class="${out?'on':''}" onclick="PEE.setKind('out')">Retrait</button></div>
  <label class="w">Support<select id="ef-f" onchange="PEE.hint()">${fs.map(f=>`<option value="${f.id}"${f.id===x.f?' selected':''}>${esc(f.name)}</option>`).join('')}</select></label>
  <label>Date<input id="ef-d" type="date" value="${x.d||PEE.iso()}" onchange="PEE.hint()"></label><label>Montant (€)<input id="ef-m" inputmode="decimal" placeholder="0,00" value="${esc(x.m||'')}" oninput="PEE.hint()"></label>
  ${out?'':`<label>Origine<select id="ef-s">${SRC.map(s=>`<option>${s}</option>`).join('')}</select></label>`}<label${out?' class="w"':''}>Parts (facultatif)<input id="ef-q" inputmode="decimal" placeholder="auto" value="${esc(x.q||'')}"></label>
  ${out?'<button class="pf-no w" onclick="PEE.all()">Tout retirer de ce support</button>':`<label class="w">Disponible à partir du<input id="ef-a" type="date" value="${PEE.plus5(x.d||PEE.iso())}" onchange="PEE.aEdited=true"></label>`}
  <div class="pf-btns"><button class="pf-ok" onclick="PEE.addOp()">Enregistrer le ${out?'retrait':'versement'}</button><button class="pf-no" onclick="PEE.toggle()">Annuler</button></div></div>`};
PEE.paint=()=>{if(!PEE.on||!box())return;const p=box(),c=PEE.calc(),cl=c.gain<0?'gn':c.gain>0?'gp':'',act=c.F.filter(f=>f.q).sort((a,b)=>b.val-a.val);
  $('pee-tot').textContent=fmt(c.val);$('et-mv').classList.toggle('on',PEE.tab==='mv');$('et-stats').classList.toggle('on',PEE.tab==='stats');
  let h='';
  if(PEE.tab==='mv'){
    h+=PEE.form?PEE.forms():`<div class="ee-b"><button class="add" onclick="PEE.toggle('op')"${p.funds.length?'':' disabled'}>+ Versement ou retrait</button><button class="add" onclick="PEE.toggle('fund')">+ Support</button></div>`;
    const N=p.ops.map((o,i)=>({...o,i})).sort((a,b)=>a.d<b.d?1:a.d>b.d?-1:b.i-a.i);let yr='';
    h+=N.map(o=>{const f=fund(o.f),y=o.d.slice(0,4),out=o.t==='out',hd=y!==yr?`<div class="pea-sum" style="margin-top:14px">${yr=y}</div>`:'';
      return `${hd}<div class="row"><div class="pl"><b>${out?'Retrait':esc(o.s||'Versement')}</b><span>${PEE.dfr(o.d)} · ${esc(f?f.name:'')}</span></div><div class="pa${out?' gn':' gp'}">${out?'− ':'+ '}${fmt(o.m)}</div><button class="del" onclick="PEE.delOp(${o.i})" aria-label="Supprimer">✕</button></div>`}).join('');
    const S0=p.start,m0=r2(Object.values(S0.m).reduce((a,b)=>a+b,0));
    if(m0)h+=`<div class="pea-sum" style="margin-top:14px">Départ</div><div class="row"><div class="pl"><b>Situation de départ</b><span>${S0.d?'Au '+PEE.dfr(S0.d)+' · ':''}${Object.keys(S0.m).length} supports</span></div><div class="pa">${fmt(m0)}</div></div>`;
    else if(!p.ops.length&&!PEE.form)h+='<p class="empty">Aucun mouvement.</p>';
    if(p.funds.length&&!PEE.form)h+='<button class="ee-l" onclick="PEE.toggle(\'code\')">Refaire la mise en place avec un code</button>';
  }else{
    h+=`<div class="tiles4"><div class="st"><span>Valorisation totale</span><b>${fmt(c.val)}</b></div><div class="st"><span>+/- value</span><b class="${cl}">${PEE.sg(c.gain)} €</b></div><div class="st"><span>Performance</span><b class="${cl}">${PEE.sg(c.pct)} %</b></div><div class="st"><span>Net estimé</span><b>${fmt(c.net)}</b></div></div>`;
    h+=`<div class="card"><div class="ct"><span>Évolution</span><span class="ee-rg"><button class="${PEE.range===1?'on':''}" onclick="PEE.setRange(1)">1 an</button><button class="${PEE.range===5?'on':''}" onclick="PEE.setRange(5)">5 ans</button></span></div>${PEE.chart()}</div>`;
    h+=`<div class="card"><div class="ct">Répartition</div><div class="ee-bar">${act.map((f,i)=>`<i style="flex:${f.val};background:${COL[i%6]}"></i>`).join('')}</div>${act.map((f,i)=>`<div class="ee-f"><div class="ee-h"><i style="background:${COL[i%6]}"></i><b>${esc(f.name)}</b><em>${PEE.n(f.val/(c.val||1)*100,1)} %</em></div><div class="ee-v"><b>${fmt(f.val)}</b><span class="${f.gain<0?'gn':'gp'}">${PEE.sg(f.gain)} € (${PEE.sg(f.pct)} %)</span></div><div class="ee-d"><span>${PEE.n(f.q,4)} parts × ${PEE.nv(f.nav)} €</span>${dots(f.risk)}</div></div>`).join('')||'<p class="empty">Aucun support.</p>'}</div>`;
    const G={},td=PEE.iso();let free=0,unk=0;act.forEach(f=>f.lots.forEach(l=>{const v=l.q*f.nav;if(!l.a)unk+=v;else if(l.a<=td)free+=v;else G[l.a]=(G[l.a]||0)+v}));
    h+=`<div class="card"><div class="ct">Disponibilité</div>${kv('Disponible aujourd’hui',fmt(free))}${Object.keys(G).sort().map(y=>kv('Le '+PEE.dfr(y),fmt(G[y]))).join('')}${unk>.005?kv('Bloqué, date à renseigner',fmt(unk)):''}</div>`;
    const hm=PEE.last?new Date(PEE.last).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}):'',au=!!PEE_QUOTE_URL&&act.some(f=>f.isin);
    h+=`<div class="card"><div class="ct">Valeur des fonds</div>${au?`<div class="ee-s"><i class="${PEE.err?'err':'live'}"></i>${PEE.err?'Mise à jour momentanément indisponible':'Mise à jour automatique'}</div><div class="ee-u"><span class="pnote">Valeurs au ${c.at?PEE.dfr(c.at):'–'}${hm?'<br>Vérifié à '+hm:''}</span><button class="pf-no" onclick="PEE.refresh()">${PEE.busy?'…':'Actualiser'}</button></div>`:''}${!au||PEE.man?`<div class="ee-n">${act.map(f=>`<label><span>${esc(f.name)}</span><input id="ev-${f.id}" inputmode="decimal" placeholder="${PEE.nv(f.nav)}"></label>`).join('')}<label><span>Date de la valeur</span><input id="ev-d" type="date" value="${PEE.iso()}"></label></div><button class="pf-ok" style="width:100%;margin-top:12px" onclick="PEE.saveNav()">Enregistrer</button>`:''}${au?`<button class="ee-l" onclick="PEE.manual()">${PEE.man?'Masquer la saisie':'Saisir une valeur à la main'}</button>`:''}</div>`;
    h+=`<div class="card"><div class="ct">Chiffres clés</div>${kv('Investi actuellement',fmt(c.inv))}${c.ab?kv('Apports de l’entreprise',fmt(c.ab)):''}${kv('Versements ajoutés',fmt(c.ins))}${kv('Retraits',fmt(c.outs))}</div><p class="pnote">Net estimé : valeur moins ${PEE.n(PEE_PS*100,1)} % de prélèvements sociaux sur la plus-value.</p>`;
  }
  $('l-pee').innerHTML=h;if(PEE.form==='op')PEE.hint()};

/* ---------- Installation (uniquement pour ce compte) ---------- */
PEE.mount=()=>{const st=document.createElement('style');st.textContent=`
.pee-top{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}
.pee-top .hero{min-height:158px;display:flex;flex-direction:column}
.pee-top .big{font-size:var(--fs,46px);letter-spacing:-.045em;line-height:1.1;margin:4px 0 0;white-space:nowrap}.pee-top .hero .meter{margin-top:auto}
#ee-m{position:absolute;visibility:hidden;white-space:nowrap;font-variant-numeric:tabular-nums;pointer-events:none;left:0;top:0}
.pee-top .t-or{padding:16px 24px;display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;column-gap:16px}
.pee-top .t-or .v{margin:0;text-align:right;font-size:var(--fs,24px);line-height:30px;white-space:nowrap}.pee-top .t-or .meter,.pee-top .t-or .sub{grid-column:1/-1}.pee-top .t-or .meter{margin-top:10px}
.pee-bot .tile{height:120px}
@media(max-width:385px){.pee-bot .tile{padding:20px 16px}}
.t-pee{cursor:pointer;background:linear-gradient(120deg,#0B8FAE,#2F5FD8,#6D4CE0)}
html.dz .t-pee{--tg:rgba(70,110,255,.95);background:radial-gradient(60% 130% at 100% 0,rgba(86,206,255,.85),transparent 62%),linear-gradient(155deg,#4557EA,#2B1E93)}
html.dz .t-pee.low{--tg:rgba(255,60,90,.95);background:radial-gradient(60% 130% at 100% 0,rgba(255,140,120,.8),transparent 62%),linear-gradient(155deg,#D92B48,#6E1140)}
#m-pee .seg{display:flex;background:var(--glass);border:1px solid var(--line);border-radius:16px;padding:4px;gap:4px;margin:12px 0 8px}
#m-pee .seg button{flex:1;border:0;background:none;color:var(--dim);font-weight:700;font-size:14px;padding:9px 0;border-radius:12px;transition:.2s}
#m-pee .seg button.on{background:linear-gradient(135deg,#6F57F5,#A548E6);color:#fff;box-shadow:0 6px 16px -4px rgba(140,85,255,.8)}
html.xmas #m-pee .seg button.on,html.xmas #m-pee .pf-ok{background:linear-gradient(135deg,#25975C,#12693F);box-shadow:none}
#m-pee .pl{flex:1;min-width:0}#m-pee .pl b{display:block;font-size:16px;font-weight:700}#m-pee .pl span{display:block;font-size:12.5px;color:var(--dim);font-weight:600;line-height:1.35}
#m-pee .pa{font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap;padding:0 4px 0 8px}
#m-pee .pf{background:var(--glass);border:1px solid var(--line);border-radius:20px;padding:14px;margin:6px 0 12px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}
#m-pee .pf .w,#m-pee .pf-btns{grid-column:1/-1}
#m-pee .pf label{display:block;font-size:12px;font-weight:700;color:var(--dim);min-width:0}
#m-pee .pf textarea{display:block;width:100%;margin-top:4px;border:1px solid var(--line);background:var(--sheet);color:var(--text);border-radius:12px;padding:10px;font-size:16px;outline:0;resize:none;word-break:break-all}
#m-pee .pf input,#m-pee .pf select{display:block;width:100%;height:46px;margin-top:4px;border:1px solid var(--line);background:var(--sheet);color:var(--text);border-radius:12px;padding:0 10px;font-size:16px;font-weight:500;outline:0;min-width:0;-webkit-appearance:none;appearance:none;text-overflow:ellipsis}
#m-pee .pf input:focus,#m-pee .pf select:focus,#m-pee .ee-n input:focus{border-color:var(--accent)}
#m-pee .pf-btns{display:flex;gap:8px}
#m-pee .pf-ok,#m-pee .pf-no{border:0;border-radius:14px;padding:13px;font-weight:800;font-size:15px}
#m-pee .pf-ok{flex:1;color:#fff;background-image:linear-gradient(135deg,#6F57F5,#B04CE8)}
#m-pee .pf-no{background:var(--glass);border:1px solid var(--line);color:var(--dim)}
#m-pee .pea-sum{font-size:13px;color:var(--dim);font-weight:700;margin:4px 0 2px}
#m-pee .kv-l{flex:1;color:var(--dim);font-weight:600;font-size:14px}#m-pee .kv-v{font-weight:700;font-variant-numeric:tabular-nums;font-size:15px}
#m-pee .gp{color:var(--green)}#m-pee .gn{color:var(--red)}
#m-pee .st b{white-space:nowrap;letter-spacing:-.8px;font-size:22px}
#m-pee .pnote{font-size:12.5px;color:var(--dim);font-weight:600;margin-top:8px;line-height:1.4}
@media(max-width:385px){#m-pee .st{padding:14px 12px}#m-pee .st b{font-size:19px}}
.toast{width:max-content;max-width:88vw}
.ee-b{display:flex;gap:8px;margin:6px 0 4px}.ee-b .add{margin:0;padding:13px 10px}.ee-b .add:last-child{width:auto;flex:none;padding:13px 18px}.ee-b .add:disabled{opacity:.4}
.ee-rg{display:flex;gap:2px;background:var(--glass);border-radius:12px;padding:3px}.ee-rg button{border:0;background:none;border-radius:9px;min-height:32px;padding:0 12px;font-size:12.5px;font-weight:700;color:var(--dim)}.ee-rg button.on{background:var(--text);color:var(--bg)}
.ee-bar{display:flex;gap:3px;height:12px;margin:4px 0 8px}.ee-bar i{border-radius:6px;min-width:6px}
.ee-f{padding:12px 0}.ee-h{display:flex;gap:9px;align-items:flex-start;font-size:14px;line-height:1.35}.ee-h i{width:10px;height:10px;border-radius:4px;flex:none;margin-top:5px}.ee-h b{flex:1;font-weight:700}.ee-h em{font-style:normal;font-weight:700;color:var(--dim);white-space:nowrap}
.ee-v{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin:5px 0 3px 19px;font-size:14px;font-weight:700}.ee-v b{font-size:19px;font-weight:800;font-variant-numeric:tabular-nums}
.ee-d{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-left:19px;font-size:12.5px;font-weight:600;color:var(--dim)}
.ee-r{display:flex;gap:3px;flex:none}.ee-r i{width:7px;height:7px;border-radius:50%;background:var(--line)}.ee-r i.on{background:var(--accent)}
.ee-s{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:700}.ee-s i{width:9px;height:9px;border-radius:50%;background:var(--green);flex:none;animation:xtw 2s ease-in-out infinite}.ee-s i.err{background:var(--orange);animation:none}
.ee-u{display:flex;align-items:center;justify-content:space-between;gap:10px}.ee-u .pnote{margin:4px 0}
.ee-l{display:block;width:100%;min-height:44px;margin-top:6px;border:0;background:none;color:var(--accent);font-size:13.5px;font-weight:700}
.ee-n{margin-top:10px;display:grid;gap:10px}.ee-n label{display:flex;align-items:center;gap:12px;font-size:13px;font-weight:600;line-height:1.35}.ee-n span{flex:1;min-width:0}.ee-n input{width:138px;height:46px;flex:none;border:1px solid var(--line);background:var(--glass);color:var(--text);border-radius:12px;padding:0 10px;font-size:16px;text-align:right;outline:0;-webkit-appearance:none;appearance:none}
`;document.head.appendChild(st);
  const a=document.createElement('div');a.innerHTML=`<div class="tile t-pee" onclick="PEE.open()"><div class="lrow"><div class="lab">PEE ${ic('briefcase')}</div><div class="delta" id="edelta"></div></div><div class="v" id="eval">0 €</div><div id="espk"></div></div>`;
  /* Disponible global, puis Courses en bandeau, puis Épargne + PEE (même taille) */
  const hero=document.querySelector('.hero'),top=document.createElement('div'),ms=document.createElement('span');top.className='pee-top';hero.before(top);top.append(hero,document.querySelector('.t-or'));
  const bot=document.querySelector('.bento');bot.classList.add('pee-bot');bot.append(a.firstElementChild);ms.id='ee-m';ms.setAttribute('aria-hidden','true');document.body.appendChild(ms);
  addEventListener('resize',PEE.fit);
  const b=document.createElement('div');b.innerHTML=`<div class="modal" id="m-pee"><div class="sheet"><div class="grab"></div><button class="xbtn" onclick="closeM()" aria-label="Fermer">✕</button>
  <div class="ct"><h2>Mon PEE</h2><small id="pee-tot" style="font-size:18px"></small></div>
  <div class="seg"><button id="et-mv" onclick="PEE.setTab('mv')">Mouvements</button><button id="et-stats" onclick="PEE.setTab('stats')">Stats</button></div>
  <div id="l-pee"></div><div class="spacer"></div></div></div>`;
  const m=b.firstElementChild,sh=m.querySelector('.sheet');document.body.appendChild(m);
  /* mêmes gestes que les autres fenêtres */
  m.addEventListener('click',e=>{if(e.target===m)closeM()});
  [m.querySelector('.grab'),m.querySelector('.sheet>.ct')].forEach(g=>{let y0=0,dy=0;
    g.addEventListener('touchstart',e=>{y0=e.touches[0].clientY;dy=0;sh.style.animation='none';sh.style.transition='none'},{passive:true});
    g.addEventListener('touchmove',e=>{dy=Math.max(0,e.touches[0].clientY-y0);sh.style.transform=`translateY(${dy}px)`},{passive:true});
    g.addEventListener('touchend',()=>{sh.style.transition='transform .25s';if(dy>110)closeM();sh.style.transform='';dy=0;setTimeout(()=>{sh.style.transition='';sh.style.animation=''},300)})})};
PEE.init=()=>{if(PEE.on||!user||user.uid!==PEE_UID)return;PEE.on=true;
  const p=data.pee&&typeof data.pee==='object'?data.pee:(data.pee={});['funds','ops','hist'].forEach(k=>{if(!Array.isArray(p[k]))p[k]=[]});
  const S0=p.start&&typeof p.start==='object'?p.start:(p.start={});S0.q=S0.q||{};S0.m=S0.m||{};S0.c=S0.c||0;if(!Array.isArray(S0.tr))S0.tr=[];
  PEE.mount();PEE.draw();
  if(PEE_QUOTE_URL){PEE.refresh();setInterval(PEE.tick,6e4);document.addEventListener('visibilitychange',PEE.tick)}};
const _r=render;render=function(){_r.apply(this,arguments);PEE.draw()};
const _b=boot;boot=function(){_b.apply(this,arguments);PEE.init()};
if(user&&cur())PEE.init();
window.PEE=PEE;
})();
