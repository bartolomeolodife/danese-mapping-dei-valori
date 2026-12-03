// economia Danese: due ruote nello spazio, mappamondo, SWOT
P.sec('analisi/economia',{label:'Economia Danese',
 crumbs:sub=>{if(sub[0]==='ruota-categoria')return[['ruota per categoria','']];if(sub[0]==='ruota-valore')return[['ruota per valore','']];if(sub[0]==='mondo'&&sub[1])return[['rete di vendita','analisi/economia'],[P.ISONAME&&P.ISONAME[sub[1]]||sub[1],'']];return[]},
 mount(el,sub){Promise.all([P.get('prezzi.json'),P.get('mercato.json'),P.get('sito/world.json'),P.get('sito/iso.json'),P.get('sito/swot.json')]).then(([PZ,M,W,ISO,SW])=>{
  const PR=PZ.prodotti.filter(p=>p.prezzo>0).map(p=>Object.assign({},P.BY[p.famiglia]||{},{n:p.famiglia,v:p.voti,prezzo:p.prezzo,cat:p.categoria,z:P.zona(p.x,p.y)})),pr=PR.map(p=>p.prezzo);
  const D=M.dealers,paesi=new Set(D.map(d=>d.paese));
  el.innerHTML=`<div class="wrap">${P.hd('2.4 · Analisi','Economia Danese','Quanto costano gli oggetti e dove si vendono. Danese non pubblica un bilancio proprio: è una divisione di Artemide.')}
   <div class="mk"><article><p class="big">${PR.length}<span class="s">/${P.D.length}</span></p>famiglie con un prezzo rilevato</article><article><p class="big">${P.eur(P.med(pr))}</p>prezzo d’ingresso mediano</article><article><p class="big">${pr.filter(x=>x<=100).length}</p>famiglie a 100 € o meno</article><article><p class="big">${D.length}</p>punti vendita in ${paesi.size} paesi</article></div>
   <h2 style="margin:26px 0 2px;font-size:20px">Le ruote dei prezzi</h2><p class="s" style="margin:0 0 12px">Come nel libro: una ruota per categoria, una per area di valore. Toccane una.</p><div class="sp"></div>
   <h2 style="margin:34px 0 2px;font-size:20px">Dove si vende</h2><p class="s" style="margin:0 0 12px">In nero i paesi con un rivenditore Danese. Trascina per girare il mondo, tocca un paese.</p><div class="globe"><canvas aria-label="mappamondo della rete di vendita"></canvas><button class="chip gback" type="button">← tutto il mondo</button><div class="tot"><b>${D.length}</b>punti in ${paesi.size} paesi</div><div class="gp" aria-live="polite"></div><p class="hint">trascina · tocca un paese nero</p></div>
   <p class="s" style="margin-top:6px"><span class="rl">R</span>rete dichiarata su danesemilano.com/contacts, letta il 28/11/2026 · prezzi: negozio ufficiale e rivenditori, IVA inclusa, 26–30/11/2026</p>
</div>${P.next('analisi/vision','Vision e mission')}`;
  // ruote
  const all=()=>P.ring('tutto il catalogo','#1b1b1b',PR,{bold:1});
  const RINGS={'ruota-categoria':()=>[all(),...P.CATORD.map(c=>P.ring(c,P.catCol(c),PR.filter(p=>p.cat===c)))],'ruota-valore':()=>[all(),...P.ZONE.map(z=>P.ring(z[0],P.ZCOL[z[0]],PR.filter(p=>p.z===z[0]),{sub:P.QSUB[z[0]]||''}))]};
  const items=[{key:'ruota-categoria',title:'Per categoria',sub:'8 anelli'},{key:'ruota-valore',title:'Per area di valore',sub:'9 anelli'}];
  el.querySelector('.sp').classList.add('wheels');this.sp=P.space(el.querySelector('.sp'),items,{cols:2,maxH:900,
   face:(it,f)=>{f.classList.add('wheel');P.wheel(f,RINGS[it.key](),{small:1,c1:'Danese',c2:it.title.toLowerCase()})},
   full:(it,box)=>{const R=RINGS[it.key]();box.innerHTML=`<div class="eco" style="grid-template-columns:minmax(0,1fr) 300px;align-items:start"><div class="wheel" style="max-width:calc((100vh - 170px)*1.05)"></div><div><table class="wt sm"></table><p class="s" style="margin-top:10px">Tocca un anello o una riga per isolarlo; passa sulle tacche per i prodotti, cliccale per la scheda. Il cerchio bianco è la mediana. Il colore è più scuro dove i prezzi si addensano.</p>${it.key==='ruota-valore'?`<svg viewBox="0 0 140 140" width="120" style="margin-top:8px">${[-3,-2,-1,0,1,2,3].flatMap(y=>[-3,-2,-1,0,1,2,3].map(x=>`<rect x="${(x+3)*20}" y="${(3-y)*20}" width="19" height="19" fill="${P.ZCOL[P.zona(x,y)]}"/>`)).join('')}</svg><p class="s">le nove aree sulla mappa</p>`:''}</div></div>`;
    const wd=box.querySelector('.wheel'),tb=box.querySelector('.wt');let on=null;
    const sel=k=>{on=on===k?null:k;P.dimRings(wd,on);P.wtable(tb,R,on)};
    P.wheel(wd,R,{c1:'Danese',c2:it.title.toLowerCase(),onRing:sel,onItem:p=>P.open(p),hover:1,sel:()=>on,onHover:P.hoverRow(tb)});P.wtable(tb,R);tb.onclick=e=>{const r=e.target.closest('tr[data-r]');if(r)sel(+r.dataset.r)}},
   go:k=>P.go('analisi/economia/'+k)});
  // mappamondo
  P.ISONAME=Object.fromEntries(D.map(d=>[d.iso,d.paese]));
  this.globe=P.globe(el.querySelector('.globe'),W,ISO,M,iso=>P.go('analisi/economia/mondo/'+iso),()=>P.go('analisi/economia'));
  this.update(sub);P.setCrumbs();
 })},
 update(sub){if(!this.sp)return;
  if(sub[0]&&sub[0].startsWith('ruota'))this.sp.open(sub[0]);else this.sp.close();
  if(sub[0]==='mondo'&&sub[1]){this.globe.select(sub[1]);P.$('.globe').scrollIntoView({behavior:P.reduce?'auto':'smooth',block:'center'})}else this.globe.reset();
  },
 unmount(){this.globe&&this.globe.stop();this.sp=null}});

P.globe=(wrap,W,ISO,M,onPick,onBack)=>{const cv=wrap.querySelector('canvas'),ctx=cv.getContext('2d'),gp=wrap.querySelector('.gp'),bk=wrap.querySelector('.gback'),tot=wrap.querySelector('.tot'),hint=wrap.querySelector('.hint');
 const feats=topojson.feature(W,W.objects.countries).features,byId=Object.fromEntries(feats.map(f=>[f.id,f]));
 const D=M.dealers,cnt={};D.forEach(d=>{(cnt[d.iso]=cnt[d.iso]||[]).push(d)});
 const mk=Object.keys(cnt).map(iso=>({iso,paese:cnt[iso][0].paese,L:cnt[iso],f:byId[ISO[iso]]}));
 const TINY={HK:[114.17,22.3],SG:[103.82,1.35],SM:[12.45,43.94]};
 const proj=d3.geoOrthographic().clipAngle(90).precision(.4),path=d3.geoPath(proj,ctx),grat=d3.geoGraticule10();
 let w=0,h=0,dpr=1,base=1,rot=[-12,-38,0],sc=1,sel=null,hov=null,drag=null,auto=true,anim=null,run=true,raf=0,places=[],pl=null,hp=null;
 const near=e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;return places.find(p=>p.xy&&Math.hypot(p.xy[0]-x,p.xy[1]-y)<p.r+5)};
 const size=()=>{const r=cv.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);w=r.width;h=r.height;cv.width=w*dpr;cv.height=h*dpr;base=Math.min(w,h)*.44};size();
 const ro=new ResizeObserver(size);ro.observe(cv);
 const draw=t=>{ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);proj.translate([w/2,h/2]).scale(base*sc).rotate(rot);
  ctx.beginPath();path({type:'Sphere'});ctx.fillStyle='#fbfbfb';ctx.fill();ctx.strokeStyle='#d6d6d6';ctx.lineWidth=1;ctx.stroke();
  ctx.beginPath();path(grat);ctx.strokeStyle='#efefef';ctx.lineWidth=.6;ctx.stroke();
  ctx.beginPath();feats.forEach(f=>path(f));ctx.fillStyle='#e4e4e4';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=.5;ctx.stroke();
  const pulse=.72+.28*Math.sin(t/420);
  mk.forEach(m=>{if(!m.f)return;ctx.beginPath();path(m.f);const on=sel===m.iso,hv=hov===m.iso;ctx.globalAlpha=sel?1:(hv?1:pulse);ctx.fillStyle=on?'#000':sel?'#c4c4c4':hv?'#2747c4':'#111';ctx.fill();ctx.globalAlpha=1});
  Object.entries(TINY).forEach(([iso,c])=>{if(!cnt[iso])return;const d=d3.geoDistance(c,[-rot[0],-rot[1]]);if(d>Math.PI/2)return;const[x,y]=proj(c);ctx.beginPath();ctx.arc(x,y,3.5+2*pulse,0,7);ctx.fillStyle=hov===iso?'#2747c4':'#111';ctx.globalAlpha=sel&&sel!==iso?.35:1;ctx.fill();ctx.globalAlpha=1});
  if(sel){const mx=Math.max(1,...places.map(p=>p.L.length));
   places.forEach(p=>{if(d3.geoDistance(p.c,[-rot[0],-rot[1]])>Math.PI/2)return;const[x,y]=proj(p.c);p.xy=[x,y];p.r=4+Math.sqrt(p.L.length/mx)*9;ctx.beginPath();ctx.arc(x,y,p.r+(hp===p?2:0),0,7);ctx.fillStyle=pl===p?'#000':p.L.some(d=>d.museo)?'rgba(39,71,196,.9)':'rgba(224,68,42,.88)';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.stroke()});
   (M.diretto||[]).filter(d=>d.lat!=null&&sel==='IT').forEach(d=>{const[x,y]=proj([d.lon,d.lat]);ctx.beginPath();ctx.rect(x-6,y-6,12,12);ctx.fillStyle='#2747c4';ctx.fill();ctx.strokeStyle='#fff';ctx.stroke()})}};
 const loop=t=>{if(!run)return;if(auto&&!drag&&!sel&&!anim&&!P.reduce)rot[0]+=.06;if(anim){const k=Math.min(1,(t-anim.t)/anim.d),e=d3.easeCubicInOut(k);rot=anim.r(e);sc=anim.s(e);if(k>=1)anim=null}draw(t);raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
 const hit=e=>{const r=cv.getBoundingClientRect(),p=[e.clientX-r.left,e.clientY-r.top],ll=proj.invert(p);if(!ll)return null;
  for(const[iso,c]of Object.entries(TINY)){if(!cnt[iso])continue;const q=proj(c);if(q&&Math.hypot(q[0]-p[0],q[1]-p[1])<10&&d3.geoDistance(c,[-rot[0],-rot[1]])<Math.PI/2)return iso}
  if(d3.geoDistance(ll,[-rot[0],-rot[1]])>Math.PI/2)return null;const m=mk.find(m=>m.f&&d3.geoContains(m.f,ll));return m?m.iso:null};
 cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,r:rot.slice(),m:0};cv.setPointerCapture(e.pointerId);cv.classList.add('drag');auto=false});
 cv.addEventListener('pointermove',e=>{if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>3)drag.m=1;const k=.32/sc;rot=[drag.r[0]+dx*k,Math.max(-80,Math.min(80,drag.r[1]-dy*k)),0];return}
  if(sel){const p=near(e);hp=p||null;if(p){cv.style.cursor='pointer';P.tip(e,`<b>${P.esc(p.city)}</b>${p.L.length} ${p.L.length===1?'punto':'punti'} · tocca per i dettagli`);return}}
  const iso=hit(e);hov=iso;cv.style.cursor=iso?'pointer':'grab';if(iso&&iso!==sel){P.tip(e,`<b>${P.esc(cnt[iso][0].paese)}</b>${cnt[iso].length} punti vendita`)}else P.untip()});
 cv.addEventListener('pointerup',e=>{const d=drag;drag=null;cv.classList.remove('drag');setTimeout(()=>{if(!sel)auto=true},2500);if(d&&!d.m){if(sel){const p=near(e);if(p){showPlace(p);return}}const iso=hit(e);P.untip();if(iso&&iso!==sel)onPick(iso);else if(!iso&&sel)onBack()}});
 cv.addEventListener('pointerleave',()=>{hov=null;P.untip()});
 bk.onclick=()=>onBack();
 const showPlace=p=>{pl=p;const b=gp.querySelector('.plc');if(!b)return;b.innerHTML=`<div class="pc"><p class="s" style="margin:0">${P.esc(p.city)}</p>${p.L.map(d=>`<article><b>${P.esc(d.nome)}</b><span>${P.esc(d.tipo)}${d.museo?' · <b>museo</b>: '+P.esc(d.museo):''}</span>${d.indirizzo?`<span>${P.esc(d.indirizzo)}</span>`:''}${d.telefono||d.email?`<span>${P.esc([d.telefono,d.email].filter(Boolean).join(' · '))}</span>`:''}<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.nome+' '+(d.indirizzo||d.citta||''))}" target="_blank" rel="noopener">apri sulla mappa →</a></article>`).join('')}</div>`;gp.scrollTop=0};
 const fly=(r,s,d=700)=>{const r0=rot.slice(),s0=sc,ir=d3.interpolate(r0,r);anim={t:performance.now(),d:P.reduce?1:d,r:ir,s:d3.interpolate(s0,s)}};
 const api={select(iso){if(!cnt[iso])return;sel=iso;auto=false;const m=mk.find(x=>x.iso===iso),c=m.f?d3.geoCentroid(m.f):TINY[iso],area=m.f?d3.geoArea(m.f):.0004;
   const r=[-c[0],-c[1],0];let dl=r[0]-rot[0];dl=((dl+180)%360+360)%360-180;r[0]=rot[0]+dl;fly(r,Math.max(1.3,Math.min(9,.33/Math.sqrt(area))));
   const L=cnt[iso],tp={},ct={};L.forEach(d=>{tp[d.tipo]=(tp[d.tipo]||0)+1;const k=d.citta||'senza indirizzo';ct[k]=(ct[k]||0)+1});const cities=Object.entries(ct).sort((a,b)=>b[1]-a[1]);
   gp.innerHTML=`<h3>${P.esc(L[0].paese)}</h3><p class="big" style="margin:4px 0 0">${L.length}<span class="s"> punti vendita · ${Math.round(L.length/D.length*100)}% della rete</span></p>
    <ul>${Object.entries(tp).sort((a,b)=>b[1]-a[1]).map(([t,n])=>`<li>${P.esc(t)}<span>${n}</span></li>`).join('')}</ul>
    <p class="s" style="margin:10px 0 0">${cities.length} ${cities.length===1?'città':'città'}${iso==='IT'?' · ■ blu: showroom Danese a Milano':''}</p><ul>${cities.slice(0,14).map(([c,n])=>`<li>${P.esc(c)}<span>${n}</span></li>`).join('')}${cities.length>14?`<li>altre ${cities.length-14} città<span>${cities.slice(14).reduce((a,b)=>a+b[1],0)}</span></li>`:''}</ul>
    <p class="s" style="margin-top:8px">${L.filter(d=>d.nome).slice(0,6).map(d=>P.esc(d.nome)).join(' · ')}${L.length>6?' …':''}</p>`;
   const g={};L.filter(d=>d.lat!=null).forEach(d=>{const k=d.lat.toFixed(2)+','+d.lon.toFixed(2);(g[k]=g[k]||{c:[d.lon,d.lat],city:d.citta||d.paese,L:[]}).L.push(d)});places=Object.values(g);pl=null;
   gp.insertAdjacentHTML('afterbegin','<div class="plc"></div>');
   gp.classList.add('on');bk.classList.add('on');tot.style.opacity=0;hint.style.opacity=1;hint.innerHTML='<b style="color:#e0442a">●</b> negozio <b style="color:#2747c4">●</b> shop di un museo · tocca un pallino per i dettagli · tocca fuori per tornare al mondo'},
  reset(){if(!sel)return;sel=null;places=[];pl=null;hint.textContent='trascina · tocca un paese nero';gp.classList.remove('on');bk.classList.remove('on');tot.style.opacity=1;hint.style.opacity=1;fly([rot[0],-38,0],1,600);setTimeout(()=>auto=true,700)},
  stop(){run=false;cancelAnimationFrame(raf);ro.disconnect()}};
 return api};

P.swot=(el,ST,PZ,M)=>{const D=P.D,FC=P.B.find(b=>b.id==='danese_fc').items,R=t=>`<span class="rl">${t}</span>`;
 const fond=D.filter(i=>(i.g.epoca||[]).includes('Fondatori (Mari, Munari)')),four=P.B.filter(b=>b.id!=='danese_fc'&&b.id!=='danese'&&['missione','progetto','informazione','euforia'].every(q=>b.items.some(i=>P.quad(i.v)===q))).map(b=>b.name);
 const pr=PZ.prodotti.filter(p=>p.prezzo>0),v=pr.map(p=>p.prezzo),a16=pr.find(p=>p.famiglia==='16 Animali'),eu=M.dealers.filter(d=>d.continente==='Europa').length,it=M.dealers.filter(d=>d.paese==='Italia').length;
 const MI=D.filter(i=>!P.isArt(i)&&P.quad(i.v)==='missione'),lamp=FC.filter(i=>(i.g.categoria||[]).includes('Lampade')).length;
 const S=Object.assign({},ST,{
  S1:`${R('R')}<b>L’archivio di Mari e Munari.</b> ${fond.length} delle ${D.length} famiglie in catalogo sono dei fondatori: un patrimonio che nessun concorrente può copiare.`,
  S2:`${R('L')}<b>Copre quasi tutta la mappa.</b> ${P.count(D)} caselle su 49${four.length?`; con ${four.join(' e ')} è l’unica in tutti e quattro i quadranti`:''}.`,
  S4:`${R('R')}<b>Una storia di editore.</b> In catalogo ci sono ${D.filter(P.isArt).length} edizioni d’arte e giochi d’autore come 16 Animali di Mari.`,
  S5:`${R('R')}<b>Il gruppo Artemide.</b> Danese è una divisione di Artemide S.p.A. e dichiara ${M.dealers.length} punti vendita.`,
  W1:`${R('R')}<b>Una rete quasi solo europea.</b> ${eu} punti su ${M.dealers.length} sono in Europa, ${it} in Italia.`,
  W2:`${R('R')}<b>Prezzi nel mezzo.</b> Mediana ${P.eur(P.med(v))}; solo ${v.filter(x=>x<=100).length} famiglie su ${v.length} costano 100 € o meno.${a16?` Anche 16 Animali, nato come oggetto povero, costa ${P.eur(a16.prezzo)}.`:''}`,
  W4:`${R('L')}<b>La missione è quasi vuota.</b> Tra utopica e critica, senza le edizioni d’arte, ${MI.length===1?'c’è solo '+MI[0].n:'ci sono '+MI.length+' famiglie'}.`,
  W5:`${R('R')}<b>Nessun conto proprio.</b> I conti sono quelli di Artemide S.p.A., in perdita nel 2024 (−1,3 milioni su 70,7). Delle ${FC.length} famiglie tolte dal 2017, ${lamp} erano lampade passate ad Artemide.<small><a href="https://topaziende.quotidiano.net/?p=156956" target="_blank" rel="noopener">Top Aziende (QN)</a></small>`});
 const Q=[['Forze','S'],['Debolezze','W'],['Opportunità','O'],['Minacce','T']],head=x=>(x.match(/<b>(.*?)<\/b>/)||['',''])[1].replace(/\.$/,'');
 const X=[['S + O','Il metodo di Mari e Munari per un oggetto piccolo che fa usare la testa.',['S1','S3','O2','O3']],['W + O','Una fascia di prezzo più bassa e un oggetto nel quadrante missione.',['W2','W4','O2']],['S + T','Contro il rischio museo: un oggetto nuovo per un problema di oggi.',['S1','S4','T3']],['W + T','Il mezzo del mercato soffre: la novità deve stare in un’altra fascia.',['W2','T1','T4']]];
 el.innerHTML=`<div class="swot">${Q.map(([t,l])=>`<section data-l="${l}"><h3>${t}<span>${l}</span></h3><p class="heads">${[1,2,3,4,5].map(n=>head(S[l+n]||'')).join(' · ')}</p><ol><div>${[1,2,3,4,5].map(n=>`<li id="sw-${l}${n}"><b style="font-size:11px;color:#999;margin-right:4px">${l}${n}</b>${S[l+n]||''}</li>`).join('')}</div></ol></section>`).join('')}</div>
  <div class="chips" style="margin-top:12px"><span class="s">incroci</span>${X.map((x,k)=>`<button class="chip" type="button" data-k="${k}">${x[0]}</button>`).join('')}</div><p id="swx" class="s" style="margin:8px 0 0;min-height:18px"></p>
  <p class="s"><span class="rl">L</span>Tolti i punti basati sulle classifiche dei più venduti, non attendibili.</p>`;
 el.querySelector('.swot').onclick=e=>{if(e.target.closest('a'))return;const s=e.target.closest('section');if(s){s.classList.toggle('open');s.querySelector('.heads').style.display=s.classList.contains('open')?'none':''}};
 el.querySelector('.chips').onclick=e=>{const b=e.target.closest('button');if(!b)return;const x=X[+b.dataset.k],on=b.getAttribute('aria-pressed')!=='true';P.$$('.chips button',el).forEach(c=>c.setAttribute('aria-pressed',c===b&&on));
  P.$$('.swot li',el).forEach(li=>li.classList.toggle('hl',on&&x[2].includes(li.id.slice(3))));P.$$('.swot section',el).forEach(s=>{const o=on&&x[2].some(c=>c[0]===s.dataset.l);s.classList.toggle('open',o);s.querySelector('.heads').style.display=o?'none':''});
  el.querySelector('#swx').innerHTML=on?`<span class="rl">L</span>${x[1]}`:''}};
