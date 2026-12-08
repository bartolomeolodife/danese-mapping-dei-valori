// intro, storia, tipologiche
P.intro=()=>{if(document.documentElement.classList.contains('st-g'))return P.introG();P.$$('.parts a').forEach(a=>a.classList.remove('on'));P.$('.crumbs').innerHTML='';P.$('.back').hidden=true;
 let seen=false;try{seen=sessionStorage.getItem('dn-intro')==='1'}catch(e){}
 const ov=document.createElement('div');ov.className='intro';ov.innerHTML='<img class="logo" src="danese-logo.svg" alt="Danese Milano"><div class="sq"></div><div class="ttl"><h1>Danese Milano, letta da vicino.</h1><p>Una ricerca di Bartolomeo Lodi-Fè e Alessandro dell’Aquila per Design del Prodotto 3, prof. Massimiliano Datti, ISIA Roma 2026. I 180 prodotti del catalogo, ognuno al suo posto sulla mappa dei valori.</p><span class="btn go">clicca ovunque per iniziare →</span></div><i class="load"></i>';
 document.body.append(ov);let ready=false;
 ov.addEventListener('click',()=>{if(!ready)return;try{sessionStorage.setItem('dn-intro','1')}catch(x){}ov.classList.add('out');setTimeout(()=>ov.remove(),320);P.go('ricerca/storia')});
 const off=()=>{if(P.parse().length){ov.remove();removeEventListener('hashchange',off)}};addEventListener('hashchange',off);
 P.load().then(()=>{const sq=ov.querySelector('.sq');P.photos(sq,P.D,{nobind:true});
  const imgs=P.$$('img',sq),ld=ov.querySelector('.load');let n=0;
  const wait=Promise.all(imgs.map(i=>(i.decode?i.decode():Promise.resolve()).catch(()=>{}).then(()=>{n++;ld.style.width=(n/imgs.length*100)+'%'})));
  const show=()=>{ov.querySelector('.ttl').classList.add('on');ov.querySelector('.logo').classList.add('on');ready=true;ld.remove()};
  if(P.reduce){imgs.forEach(i=>i.style.opacity=1);wait.then(show);setTimeout(show,800);return}
  const W=innerWidth,H=innerHeight;
  imgs.forEach(i=>{const a=Math.random()*Math.PI*2,d=Math.max(W,H)*(.5+Math.random()*.35);i.style.transform=`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) rotate(${(Math.random()-.5)*50}deg) scale(.6)`});
  Promise.race([wait,new Promise(r=>setTimeout(r,3500))]).then(()=>{ld.style.opacity=0;sq.classList.add('fly');sq.getBoundingClientRect();
   imgs.forEach(i=>{const dl=Math.random()*450;i.style.transition=`transform 1.15s cubic-bezier(.16,.84,.24,1) ${dl}ms,opacity .45s ${dl}ms`;i.style.opacity=1;i.style.transform='none'});
   setTimeout(()=>{sq.classList.remove('fly');imgs.forEach(i=>{i.style.transition='';i.style.transform=''});show()},1700)});
 })};

// ---------- copertina alla maniera di Gufram (prova ?stile=g, 8/12): oggetti sospesi, «percorso / pagine» ----------
P.PAGTXT={'ricerca/storia':'Danese dal 1957 a oggi, con quello che succedeva intorno.','ricerca/tipologiche':'Il catalogo 2026 in otto tavole: chi lo usa, di che cosa è fatto.','analisi':'Tutte le analisi in una pagina.','soluzione/scenari':'Come viviamo oggi: sei cambiamenti, sei gesti.','soluzione/progetto':'Dove si apre lo spazio per un nuovo progetto.'};
P.introG=()=>{P.$('.crumbs').innerHTML='';P.$('.back').hidden=true;const pt=P.$('.ptitle');if(pt)pt.textContent='analisi danese 2026';
 // 8/12 sera (Ale): gli oggetti sono sparsi nello spazio; col cursore li spingi e li butti dove vuoi, come mischiare un mazzo di carte;
 // se non tocchi niente per qualche secondo tornano al loro posto sulla mappa dei valori, uno dopo l'altro. Spazio in 3D: il mouse gira la vista, la rotella avanza.
 const ov=document.createElement('div');ov.className='gintro';
 ov.innerHTML=`<div class="g3"><div class="g3w"><div class="g3m"><div class="g3ax h"></div><div class="g3ax v"></div><span class="g3l t">utopica</span><span class="g3l b">pratica</span><span class="g3l l">critica</span><span class="g3l r">ludica</span><span class="g3q tl">missione</span><span class="g3q tr">progetto</span><span class="g3q bl">informazione</span><span class="g3q br">euforia</span></div><div class="g3o"></div></div></div>
  <div class="gctr"><img class="glogo" src="danese-logo.svg" alt="Danese Milano"><h1>Danese Milano, letta da vicino.</h1><p>180 prodotti. Passa il cursore per sparpagliarli; fermati e tornano al loro posto sulla mappa dei valori. Clicca un oggetto per aprirlo.</p><a class="gstart" href="#/ricerca/storia">inizia il percorso <b>→</b></a></div>
  <div class="gpag" hidden></div><div class="gtog"><button type="button" data-m="percorso" aria-pressed="true">percorso</button><button type="button" data-m="pagine" aria-pressed="false">pagine</button></div>`;
 document.body.append(ov);document.body.classList.add('gcover');
 let raf=0;const off=()=>{if(P.parse().length){cancelAnimationFrame(raf);ov.remove();document.body.classList.remove('gcover');removeEventListener('hashchange',off)}};addEventListener('hashchange',off);
 const desc=k=>P.PAGTXT[k]||((P.ANA.find(a=>'analisi/'+a[0]===k)||[])[2])||'';
 ov.querySelector('.gpag').innerHTML=P.MENU.map(([m,t,L],j)=>{let n=0;return L.map(([h,l])=>`<a href="#/${h}" class="gpc"><span class="gn">${h==='analisi'?j+1:j+1+'.'+(++n)}</span><span class="gm">${t}</span><b>${P.esc(l)}</b><span class="gd">${P.esc(desc(h))}</span><span class="ga">→</span></a>`).join('')}).join('');
 ov.querySelector('.gtog').onclick=e=>{const b=e.target.closest('button');if(!b)return;const pg=b.dataset.m==='pagine';P.$$('.gtog button',ov).forEach(x=>x.setAttribute('aria-pressed',x===b));ov.classList.toggle('pag',pg);ov.querySelector('.gpag').hidden=!pg};
 P.load().then(()=>{
  let sd=11;const R=()=>(sd=(sd*9301+49297)%233280)/233280;
  const W=innerWidth,H=innerHeight,U=Math.min(W*.1,H*.112),w=ov.querySelector('.g3w'),PER=1100;w.style.setProperty('--u',U+'px');
  const L=P.D.filter(i=>P.IX[i.n]);
  const O=L.map((i,k)=>{const[x,y]=P.xy(i.v),sz=Math.round(U*(.26+R()*.2));
   return{i,sz,h:{x:(x+(R()-.5)*.9)*U,y:-(y+(R()-.5)*.9)*U,z:(R()-.5)*.7*U},p:{x:(R()-.5)*W*1.3,y:(R()-.5)*H*1.15,z:-R()*1300},v:{x:0,y:0,z:0},home:false,t:0,ph:R()*6.3,ord:(3-y)*7+(x+3)+R()*.9}});
  ov.querySelector('.g3o').innerHTML=O.map((o,k)=>`<button type="button" class="gob" data-k="${k}" style="--w:${o.sz}px"><img src="mappe/img/${P.IX[o.i.n]}" alt="" draggable="false"><span class="glab">${P.esc(o.i.n)}<i>${P.esc(P.des(o.i))}</i></span></button>`).join('');
  const els=P.$$('.gob',ov);
  // fuori dallo schermo all'inizio, poi entrano sparsi
  O.forEach(o=>{o.p.z-=2200});
  let last=performance.now(),idleAt=last+2600,sorted=false,mx=W/2,my=H/2,mvx=0,mvy=0,down=null,moved=0;
  const cam={rx:-6,ry:0,z:0},tgt={rx:-6,ry:0,z:0};
  const wake=()=>{idleAt=performance.now()+2600;if(sorted){sorted=false;O.forEach(o=>{o.home=false;o.t=0})}};
  const proj=o=>{const a=cam.ry*Math.PI/180,b=cam.rx*Math.PI/180;let x=o.p.x*Math.cos(a)+o.p.z*Math.sin(a),z=-o.p.x*Math.sin(a)+o.p.z*Math.cos(a),y=o.p.y*Math.cos(b)-z*Math.sin(b);z=o.p.y*Math.sin(b)+z*Math.cos(b)+cam.z;const f=PER/Math.max(80,PER-z);return[W/2+x*f,H/2+y*f,f]};
  ov.addEventListener('pointermove',e=>{if(ov.classList.contains('pag'))return;mvx=e.clientX-mx;mvy=e.clientY-my;mx=e.clientX;my=e.clientY;
   tgt.ry=(mx/W-.5)*30;tgt.rx=-6-(my/H-.5)*16;
   if(Math.abs(mvx)+Math.abs(mvy)<1)return;wake();moved+=Math.abs(mvx)+Math.abs(mvy);
   // piano = puoi puntare e cliccare; veloce = sparpagli. L'oggetto sotto il cursore non scappa.
   const sp=Math.hypot(mvx,mvy),hov=e.target.closest&&e.target.closest('.gob'),hk=hov?+hov.dataset.k:-1;if(sp<7)return;
   const r=Math.max(110,U*1.3);O.forEach((o,ok)=>{if(ok===hk)return;const[sx,sy,f]=proj(o),dx=sx-mx,dy=sy-my,d=Math.hypot(dx,dy);if(d<r){const k=(1-d/r),inv=1/f;o.home=false;
    o.v.x+=(mvx*1.1+dx/(d||1)*7)*k*inv;o.v.y+=(mvy*1.1+dy/(d||1)*7)*k*inv;o.v.z+=(R()-.5)*30*k}})});
  ov.addEventListener('pointerdown',e=>{moved=0});
  // l'oggetto sotto il cursore si ferma, così si può cliccare
  let hv=-1;const g3o=ov.querySelector('.g3o');g3o.addEventListener('pointerover',e=>{const b=e.target.closest('.gob');hv=b?+b.dataset.k:-1});g3o.addEventListener('pointerout',e=>{if(!e.relatedTarget||!e.relatedTarget.closest||!e.relatedTarget.closest('.gob'))hv=-1});
  ov.addEventListener('wheel',e=>{if(ov.classList.contains('pag'))return;e.preventDefault();tgt.z=Math.max(-800,Math.min(900,tgt.z-e.deltaY*.8))},{passive:false});
  ov.querySelector('.g3o').addEventListener('click',e=>{const b=e.target.closest('.gob');if(b&&moved<12)P.open(O[+b.dataset.k].i)});
  const tick=now=>{const dt=Math.min(40,now-last)/16.67;last=now;
   if(!sorted&&now>idleAt){sorted=true;const ord=[...O].sort((a,b)=>a.ord-b.ord);ord.forEach((o,j)=>o.t=now+j*14)}
   let nh=0;
   O.forEach((o,k)=>{if(sorted&&!o.home&&now>=o.t)o.home=true;if(k===hv){o.v.x=o.v.y=o.v.z=0;if(o.home)nh++;return}
    if(o.home){nh++;o.v.x+=(o.h.x-o.p.x)*.09*dt;o.v.y+=(o.h.y-o.p.y)*.09*dt;o.v.z+=(o.h.z-o.p.z)*.09*dt;const fr=Math.pow(.72,dt);o.v.x*=fr;o.v.y*=fr;o.v.z*=fr}
    else{const fr=Math.pow(.94,dt);o.v.x*=fr;o.v.y*=fr;o.v.z*=fr;o.v.y+=Math.sin(now/1300+o.ph)*.02*dt;
     if(o.p.z<-1600)o.v.z+=(-900-o.p.z)*.01*dt;if(o.p.z>120)o.v.z-=(o.p.z-120)*.02*dt;const lim=W*.9;if(Math.abs(o.p.x)>lim)o.v.x-=Math.sign(o.p.x)*1.2*dt;if(Math.abs(o.p.y)>H*.85)o.v.y-=Math.sign(o.p.y)*1.2*dt}
    o.p.x+=o.v.x*dt;o.p.y+=o.v.y*dt;o.p.z+=o.v.z*dt;
    els[k].style.transform=`translate3d(${o.p.x.toFixed(1)}px,${o.p.y.toFixed(1)}px,${o.p.z.toFixed(1)}px) translate(-50%,-50%)`});
   const k=P.reduce?1:.05;cam.rx+=(tgt.rx-cam.rx)*k;cam.ry+=(tgt.ry-cam.ry)*k;cam.z+=(tgt.z-cam.z)*k;
   w.style.transform=`translateZ(${cam.z.toFixed(1)}px) rotateX(${cam.rx.toFixed(2)}deg) rotateY(${cam.ry.toFixed(2)}deg)`;
   ov.style.setProperty('--ord',(nh/O.length).toFixed(3));ov.style.setProperty('--zf',Math.max(0,Math.min(1,cam.z/600)).toFixed(3));
   raf=requestAnimationFrame(tick)};
  if(P.reduce){O.forEach(o=>{o.p={...o.h};o.home=true});sorted=true}
  raf=requestAnimationFrame(tick);
 })};

// ---------- storia ----------
P.PER=[
 ['1957','1969','La fondazione: arte e industria','Bruno Danese, Jacqueline Vodoz, Franco Meneguzzo · Bruno Munari, Enzo Mari','Bruno Danese e Jacqueline Vodoz fondano l’azienda a Milano con un programma insieme culturale e industriale. Munari e Mari disegnano gli oggetti che ancora oggi definiscono il marchio. Il metodo è quello dell’editore: progetto d’autore, piccola serie, mostre, grafica, libri.'],
 ['1970','1979','La sperimentazione','Angelo Mangiarotti','Il catalogo si allarga a luce, arredo, grafica d’artista, gioco, ufficio. Fiere e negozi monomarca nel mondo, molte mostre che rivendicano il legame con l’arte.'],
 ['1980','1989','La concorrenza','Achille Castiglioni','Arriva Castiglioni, ma le novità rallentano. Finisce il clima in cui Danese era nata e si moltiplicano le aziende nelle stesse categorie. Il Nord America diventa strategico.'],
 ['1990','1999','La crisi e l’archivio','Fondazione Vodoz-Danese · Carlotta de Bevilacqua','Il decennio più difficile: passaggi di proprietà, pochi prodotti nuovi. L’archivio passa alla Fondazione Vodoz-Danese. Nel 1999 Carlotta de Bevilacqua acquisisce l’azienda.'],
 ['2000','2009','Tecnologia e sostenibilità','James Irvine, Paolo Rizzatto, Yves Béhar, Marco Ferreri, Francisco Gomez Paz','Accelerazione sull’innovazione tecnologica, soprattutto nella luce, e la sostenibilità ambientale indicata come necessità. Entrano firme internazionali.'],
 ['2010','2016','La palestra dei linguaggi','Crasset, Fukasawa, Guixé, Olivares e molti progettisti italiani','Il catalogo si estende per tipologie e numero di autori: una fase poliedrica e sperimentale. Dal 2014 Danese fa parte del gruppo Artemide.'],
 ['2017','oggi','Il ritorno all’essenziale','Ron Gilad · Giulio Iacchetti dal 2019','Gilad razionalizza radicalmente il catalogo e lo concentra su una galleria di oggetti per la casa e l’ufficio, fedeli alla poesia e all’ironia delle origini.']];
// carte «nel frattempo»: prodotti Danese accanto a quello che succedeva intorno (8/12/2026, scelta di Ale). k = indice del periodo in P.PER
const L_=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
P.CTX=[
 {k:0,n:'Putrella',y:1958,a:'Enzo Mari',b:[['I',`Tra il 1957 e il 1960 la produzione industriale italiana cresce in media del 31,4% l’anno. ${L_('https://it.wikipedia.org/wiki/Miracolo_economico_italiano','Wikipedia')}`],['R',`Danese nasce a Milano per il suo «fertile clima economico», ma lavora in piccola serie, mentre molte aziende puntano alla grande serie. ${L_('https://aisdesign.org/ser/index.php/SeR/article/download/23/19','Proverbio')}`],['L','Una trave d’acciaio da cantiere diventa un oggetto da tavola: l’industria entra in casa, ma in pochi esemplari.']]},
 {k:0,n:'16 Animali',y:1957,a:'Enzo Mari',b:[['I',`Nel 1964 le nascite in Italia toccano il picco del dopoguerra. ${L_('https://www.istat.it/60annidieuropa/popolazione.html','Istat')}`],['R',`Danese è tra i primi in Italia a fare giochi per bambini; Mari studia la psicologia infantile. ${L_('https://aisdesign.org/ser/index.php/SeR/article/download/23/19','Proverbio')} · ${L_('https://domusweb.it/en/from-the-archive/2020/03/05/the-bear-the-duck-the-apple-enzo-maris-visual-language.html','Domus')}`],['L','I giochi Danese crescono insieme alla generazione del baby boom. Nessuna fonte collega le due cose.']]},
 {k:0,n:'Formosa',y:1963,a:'Enzo Mari',b:[['I',`Nel 1963 Giulio Natta vince il Nobel per il polipropilene, venduto come Moplen: la plastica entra nelle case. ${L_('https://www.focus.it/cultura/storia/giulio-natta-il-padre-della-plastica','Focus')}`],['R',`Formosa è in alluminio anodizzato e PVC litografato. ${L_('https://domusweb.it/en/biographies/enzo-mari.html','Domus')}`],['L','La plastica entra nel catalogo negli stessi anni. Nessuna fonte collega le due cose.']]},
 {k:5,n:'Fruit Bowl No. 10',y:2010,a:'Ron Gilad',b:[['I',`Il 3 novembre 2009 la Corte di Strasburgo dà ragione a chi chiede di togliere il crocifisso dalle aule; il 18 marzo 2011 la Grande Camera rovescia la sentenza, 15 voti a 2. ${L_('https://riviste.unimi.it/index.php/statoechiese/article/view/2028/2267','Stato, Chiese e pluralismo')}`],['R',`Per Danese la fruttiera a croce «gioca con i simboli contemporanei». ${L_('https://www.danesemilano.com/it/productDetails?idProduct=89','scheda')}`],['L','La croce diventa un portafrutta proprio mentre l’Italia discute se sia un simbolo religioso o un arredo della tradizione.']]},
 {k:5,n:'Elliott',y:2013,a:'Elliott Erwitt',b:[['I',`Nel 2024 in Italia ci sono 193 anziani ogni 100 giovanissimi. ${L_('https://documenti.camera.it/_dati/leg19/lavori/documentiparlamentari/indiceetesti/022bis/003/intero.htm','Camera, dati Istat')}`],['R',`Un bastone con trombetta e luce, che il fotografo ha progettato per sé, «con ironia». ${L_('https://www.danesemilano.com/it/productDetails?idProduct=76','scheda')}`],['L','L’unico oggetto del catalogo per la vecchiaia, trattata col gioco e non come una cosa medica.']]},
 {k:6,n:'Sula',y:2019,a:'Giulio Iacchetti',b:[['I',`Il 5 giugno 2019 l’Unione europea approva la direttiva per ridurre la plastica monouso. ${L_('https://eur-lex.europa.eu/eli/dir/2019/904/oj?locale=it','EUR-Lex')}`],['R',`La brocca suggerisce l’acqua del rubinetto, «in linea con i valori di sostenibilità ambientale». ${L_('https://www.danesemilano.com/it/productDetails?idProduct=158','scheda')}`],['L','L’oggetto recente più vicino a Mari: un problema reale risolto con poco, nell’uso di ogni giorno.']]},
 {k:6,n:'Oramai',y:2021,a:'Giulio Iacchetti',b:[['I',`Dal 9 marzo al 18 maggio 2020 l’Italia è in lockdown. ${L_('https://en.wikipedia.org/wiki/COVID-19_lockdowns_in_Italy','Wikipedia')}`],['R',`Le cifre si mettono dove si vuole: tutte le ore, solo i quarti o nessuna. ${L_('https://www.danesemilano.com/it/productDetails?idProduct=183','scheda')}`],['L','Un orologio che si può lasciare vuoto, chiamato «Oramai», un anno dopo i mesi in cui il tempo aveva perso le sue scansioni. La scheda non lo dice.']]},
 {k:6,n:'Kintsugi',y:2025,a:'Michele De Lucchi',b:[['I',`Il 13 giugno 2024 l’Unione europea adotta la direttiva sul diritto alla riparazione, operativa dal 31 luglio 2026. ${L_('https://iris.unipa.it/retrieve/a52cd4b5-20c6-45ef-a530-47661ae6c539/rBD39_Art_10.pdf','testo e date')}`],['R',`Frammenti di noce uniti con viti, «ricomposto come un puzzle», come la tecnica giapponese di riparazione. ${L_('https://www.danesemilano.com/it/productDetails?idProduct=238','scheda')}`],['L','La riparazione entra nel catalogo come immagine: il piatto è fatto di pezzi, ma si monta, non si ripara.']]}];
P.fcard=c=>{const f='sito/carte/'+c.n.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.jpg';
 return `<div class="fc" role="button" tabindex="0" aria-pressed="false" aria-label="${P.esc(c.n)}, ${c.y}: gira la carta per vedere che cosa succedeva intorno"><div class="in">
  <div class="fr"><div class="pic"><img src="${f}" alt="${P.esc(c.n)}" loading="lazy"></div><div class="lab"><p class="k">nel frattempo · ${c.y}</p><p class="nm"><b>${P.esc(c.n)}</b> ${P.esc(c.a)}, ${c.y}</p></div></div>
  <div class="bk"><p class="k">${c.y} · intorno</p>${c.b.map(([t,s])=>`<p${t==='I'?'':' class="t"'}>${t==='I'?'':`<span class="rl">${t}</span>`}<span class="hl">${s}</span></p>`).join('')}<span class="tn" aria-hidden="true">↺</span></div></div></div>`};
P.sec('ricerca/storia',{label:'Storia',
 mount(el){Promise.all([P.get('sito/storia.json')]).then(([S])=>{const yr=i=>+P.year(i)||0;if(document.documentElement.classList.contains('st-g'))return this.mountG(el,S,yr);
  el.innerHTML=`<div class="tlbar" role="tablist">${P.PER.map((p,k)=>`<button type="button" data-k="${k}">${p[0]}</button>`).join('')}<button type="button" data-k="end">→</button></div>
   <div class="strip" tabindex="0" aria-label="linea del tempo, scorri in orizzontale">
    <section class="per" style="grid-template-columns:minmax(300px,420px) auto" data-k="intro"><div class="tx"><p class="kick">1 · Ricerca</p><p class="yr">Chi è Danese</p><p class="sum">Dal 1957 a oggi in sette periodi, con i testi e le immagini dell’archivio Danese. Scorri verso destra.</p><p class="sum fch">Tra le foto ci sono carte bianche con l’angolo nero: sono prodotti Danese messi accanto a quello che succedeva in Italia e nel mondo. Cliccale per girarle.</p><p class="full">${P.esc(S[0].intro)}</p>${(S[0].cells||[]).filter(c=>c.k==='txt').map(c=>`<p class="cap">${P.esc(c.t)}</p>`).join('')}<p class="s" style="margin-top:8px"><span class="rl">R</span>testi e immagini: <a href="https://www.danesemilano.com/it/history" target="_blank" rel="noopener">danesemilano.com/history</a>, letta il 1/12/2026 · sintesi nostre (L)</p></div><div class="ph">${S[0].img.map(f=>`<img src="${f}" alt="" loading="lazy" data-z="${f}">`).join('')}</div></section>
    ${P.PER.map(([a,b,t,who,sum],k)=>{const s=S[k+1]||{img:[]},now=P.D.filter(i=>yr(i)>=+a&&yr(i)<=(b==='oggi'?2026:+b)&&P.IX[i.n]);
     return `<section class="per" data-k="${k}"><div class="tx"><p class="yr">${a}–${b==='oggi'?'oggi':b.slice(2)}</p><h3>${t}</h3><p class="who">${who}</p>${s.intro?`<p class="full">${P.esc(s.intro)}</p>`:''}${(s.cells||[]).filter(c=>c.k==='txt').map(c=>`<p class="cap">${P.esc(c.t)}</p>`).join('')}<p class="sum"><span class="rl">L</span>${sum}</p>${now.length?`<p class="s" style="margin:12px 0 0">ancora in catalogo da questi anni</p><div class="now">${now.map(i=>`<img src="${P.tb(i.n)}" alt="${P.esc(i.n)}" data-n="${P.esc(i.n)}">`).join('')}</div>`:''}</div>
      <div class="ph">${P.CTX.filter(c=>c.k===k).sort((a,b)=>a.y-b.y).map(P.fcard).join('')}${s.img.map(f=>`<img src="${f}" alt="" loading="lazy" data-z="${f}">`).join('')}</div></section>`}).join('')}
    <section class="per" data-k="end" style="grid-template-columns:320px;align-content:center"><div class="tx" style="justify-content:center"><p class="yr">E oggi?</p><p class="sum">Abbiamo la storia. Ora il catalogo di oggi, tipo per tipo: le 8 tavole tipologiche.</p><p><a class="btn" href="#/ricerca/tipologiche" style="text-decoration:none;display:inline-block">passa alle tipologiche →</a></p></div></section>
   </div><div class="lb" role="dialog" aria-label="immagine ingrandita"><img alt=""></div>`;
  const st=el.querySelector('.strip'),bar=el.querySelector('.tlbar'),lb=el.querySelector('.lb');
  st.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&innerWidth>760){st.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
  let dn=null;st.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;dn={x:e.clientX,l:st.scrollLeft,m:0}});
  addEventListener('pointermove',e=>{if(!dn)return;const d=e.clientX-dn.x;if(Math.abs(d)>4){dn.m=1;st.classList.add('drag')}st.scrollLeft=dn.l-d});
  addEventListener('pointerup',()=>{if(dn&&dn.m)st.dataset.dragged=1;dn=null;st.classList.remove('drag');setTimeout(()=>delete st.dataset.dragged,0)});
  st.addEventListener('click',e=>{if(st.dataset.dragged)return;const fc=e.target.closest('.fc');if(fc&&!e.target.closest('a')){const on=fc.classList.toggle('on');fc.setAttribute('aria-pressed',on);return}const z=e.target.dataset.z;if(z){lb.querySelector('img').src=z;lb.classList.add('on')}});lb.onclick=()=>lb.classList.remove('on');st.addEventListener('keydown',e=>{const fc=e.target.closest&&e.target.closest('.fc');if(fc&&e.target===fc&&(e.key==='Enter'||e.key===' ')){e.preventDefault();fc.click()}});
  P.bind(st,P.BY);
  bar.onclick=e=>{const b=e.target.closest('button');if(!b)return;const s=st.querySelector(`.per[data-k="${b.dataset.k}"]`);st.scrollTo({left:s.offsetLeft,behavior:P.reduce?'auto':'smooth'})};
  const pers=P.$$('.per',st),btns=P.$$('button',bar);
  const onS=()=>{const mid=st.scrollLeft+st.clientWidth*.45;let cur=pers[0];pers.forEach(p=>{if(p.offsetLeft<=mid)cur=p;p.classList.toggle('vis',p.offsetLeft<st.scrollLeft+st.clientWidth&&p.offsetLeft+p.offsetWidth>st.scrollLeft)});
   const k=cur.dataset.k,ki=btns.findIndex(b=>b.dataset.k===k);btns.forEach((b,j)=>b.classList.toggle('on',k!=='intro'&&j<=ki))};
  st.addEventListener('scroll',onS,{passive:true});onS();
 })},
 unmount(){if(this.onKey)removeEventListener('keydown',this.onKey);if(this.io)this.io.disconnect()}});

// storia in griglia (prova ?stile=g, 8/12, Ale: «una griglia con molte foto e a volte riquadri con la storia scritta dentro»)
P.SEC['ricerca/storia'].mountG=function(el,S,yr){
 const tx=(k,yrs,t,who,sum,full,caps)=>`<article class="sgt-t" id="sg-${k}" data-k="${k}"><p class="sy">${yrs}</p><h3>${t}</h3>${who?`<p class="sw">${who}</p>`:''}<p class="ss">${sum}</p>${full?`<button type="button" class="sl" data-k="${k}">leggi tutto <b>↗</b></button>`:''}</article>`;
 let h=tx('intro','1957 — oggi','Chi è Danese','','Dal 1957 a oggi in sette periodi. Tra le foto ci sono carte con l’angolo nero: prodotti Danese accanto a quello che succedeva in Italia e nel mondo. Cliccale per girarle.',1);
 h+=(S[0].img||[]).map(f=>`<figure class="sgi"><img src="${f}" alt="" loading="lazy" data-z="${f}"></figure>`).join('');
 P.PER.forEach(([a,b,t,who,sum],k)=>{const s=S[k+1]||{img:[]},now=P.D.filter(i=>yr(i)>=+a&&yr(i)<=(b==='oggi'?2026:+b)&&P.IX[i.n]);
  h+=tx(k,`${a} — ${b==='oggi'?'oggi':b}`,t,who,sum,1);
  h+=P.CTX.filter(c=>c.k===k).sort((x,y)=>x.y-y.y).map(c=>`<div class="sgc">${P.fcard(c)}</div>`).join('');
  h+=s.img.map(f=>`<figure class="sgi"><img src="${f}" alt="" loading="lazy" data-z="${f}"></figure>`).join('');
  if(now.length)h+=`<div class="sgn"><p>ancora in catalogo da questi anni</p><div>${now.slice(0,16).map(i=>`<img src="${P.tb(i.n)}" alt="${P.esc(i.n)}" data-n="${P.esc(i.n)}">`).join('')}</div></div>`});
 el.innerHTML=`<div class="tlbar" role="tablist"><button type="button" data-k="intro">inizio</button>${P.PER.map((p,k)=>`<button type="button" data-k="${k}">${p[0]}</button>`).join('')}</div><div class="sgrid">${h}</div>
  <div class="wrap"><p class="s"><span class="rl">R</span>testi e immagini: <a href="https://www.danesemilano.com/it/history" target="_blank" rel="noopener">danesemilano.com/history</a>, letta il 1/12/2026 · <span class="rl">L</span>sintesi nostre</p></div>${P.next('ricerca/tipologiche','Le tavole tipologiche')}
  <div class="gmod" hidden><div class="gmb"><button type="button" class="gx" aria-label="chiudi">×</button><div class="gmc"></div></div></div><div class="glb" hidden role="dialog" aria-label="foto ingrandita"><button type="button" class="gx" aria-label="chiudi">×</button><button type="button" class="gpv2" aria-label="foto prima">←</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="gnx" aria-label="foto dopo">→</button></div>`;
 const g=el.querySelector('.sgrid'),bar=el.querySelector('.tlbar'),mod=el.querySelector('.gmod'),lb=el.querySelector('.glb');
 P.bind(g,P.BY);
 g.addEventListener('click',e=>{const fc=e.target.closest('.fc');if(fc&&!e.target.closest('a')){const on=fc.classList.toggle('on');fc.setAttribute('aria-pressed',on);return}
  const l=e.target.closest('.sl');if(l){const k=l.dataset.k,s=k==='intro'?S[0]:S[+k+1],p=k==='intro'?null:P.PER[+k];
   mod.querySelector('.gmc').innerHTML=`<p class="sy">${p?p[0]+' — '+p[1]:'1957 — oggi'}</p><h3>${p?p[2]:'Chi è Danese'}</h3><p class="gf">${P.esc((s&&s.intro)||'')}</p><p class="s"><span class="rl">R</span><a href="${(s&&s.u)||'https://www.danesemilano.com/it/history'}" target="_blank" rel="noopener">danesemilano.com</a></p>`;mod.hidden=false;return}
  const z=e.target.dataset.z;if(z)showPh(z)});
 mod.onclick=e=>{if(e.target===mod||e.target.closest('.gx'))mod.hidden=true};
 // foto grande con la sua didascalia (8/12, Ale): le didascalie dell'archivio stanno con le foto, non nei riquadri di testo
 const caps=Object.assign({},...S.map(x=>x.caps||{})),perOf=f=>{const k=S.findIndex(x=>(x.img||[]).includes(f));return k<=0?'1957 — oggi':P.PER[k-1][0]+' — '+(P.PER[k-1][1]==='oggi'?'oggi':P.PER[k-1][1])};
 const phs=P.$$('.sgi img',g).map(i=>i.dataset.z);let cur=-1;
 const showPh=f=>{cur=phs.indexOf(f);const im=lb.querySelector('img');im.src=f;lb.querySelector('figcaption').innerHTML=`<b>${perOf(f)}</b>${caps[f]?P.esc(caps[f]):'Archivio Danese Milano'}<span><span class="rl">R</span>danesemilano.com/history</span>`;
  const was=lb.hidden;lb.hidden=false;if(was&&!P.reduce)im.animate([{opacity:0,transform:'scale(.94)'},{opacity:1,transform:'none'}],{duration:500,easing:'cubic-bezier(.2,.75,.12,1)'})};
 lb.onclick=e=>{if(e.target.closest('.gpv2'))return showPh(phs[(cur-1+phs.length)%phs.length]);if(e.target.closest('.gnx'))return showPh(phs[(cur+1)%phs.length]);const im=e.target.closest('img');if(im){const r=im.getBoundingClientRect(),k=Math.min(r.width/im.naturalWidth,r.height/im.naturalHeight),w=im.naturalWidth*k,h=im.naturalHeight*k,x0=r.right-w,y0=r.top+(r.height-h)/2;if(e.clientX>=x0&&e.clientY>=y0&&e.clientY<=y0+h)return}if(!e.target.closest('figcaption'))lb.hidden=true};
 this.onKey=e=>{if(lb.hidden)return;if(e.key==='Escape')lb.hidden=true;if(e.key==='ArrowRight')showPh(phs[(cur+1)%phs.length]);if(e.key==='ArrowLeft')showPh(phs[(cur-1+phs.length)%phs.length])};addEventListener('keydown',this.onKey);
 bar.onclick=e=>{const b=e.target.closest('button');if(!b)return;const t=el.querySelector('#sg-'+b.dataset.k);scrollTo({top:t.getBoundingClientRect().top+scrollY-P.topH()-bar.offsetHeight-8,behavior:P.reduce?'auto':'smooth'})};
 const btns=P.$$('button',bar),io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){const k=en.target.dataset.k;btns.forEach(x=>x.classList.toggle('on',x.dataset.k===k))}}),{rootMargin:'-30% 0px -60% 0px'});
 P.$$('.sgt-t',g).forEach(a=>io.observe(a));this.io=io};

// ---------- tipologiche: le 8 tavole di Barto nello spazio ----------
P.TCAT=['Ingresso e spazi comuni','Accessori per la tavola','Accessori vari','Scrivania e oggetti personali','Sedute e tavoli','Librerie e carrelli','Lampade','Edizioni d’arte'];
P.sec('ricerca/tipologiche',{label:'Tipologiche',
 crumbs:sub=>sub[0]?[[P.TCAT[+sub[0]-1]||'',`ricerca/tipologiche/${sub[0]}`]]:[],
 mount(el,sub){P.get('sito/tipologiche.json').then(T=>{this.T=T;
  el.innerHTML=`<div class="wrap">${P.hd('1 · Ricerca','Le tavole tipologiche','Il catalogo 2026 in otto tavole: chi usa ogni prodotto, di che cosa è fatto, come si usa. Tocca una tavola per aprirla.')}<div class="sp"></div></div>${P.next('analisi/metodo','Il metodo','finita la ricerca, passa all’analisi:')}`;
  const items=T.tav.map((t,k)=>({key:String(k+1),title:`${k+1} ${P.TCAT[k]}`,sub:`${t.rows.length} prodotti`,t}));
  el.querySelector('.sp').classList.add('tavsp');this.sp=P.space(el.querySelector('.sp'),items,{cols:4,
   face:(it,f)=>{f.innerHTML=P.tvcover(it.t,T)},
   full:(it,b)=>P.tavola(it.t,T,b),
   go:k=>P.go('ricerca/tipologiche/'+k)});
  if(innerWidth<760)el.querySelector('.stage').style.setProperty('--sc',2);
  const fc=()=>P.fitCovers(el);requestAnimationFrame(fc);setTimeout(fc,400);this.onR=fc;addEventListener('resize',fc);
  this.update(sub)})},
 update(sub){if(!this.sp)return;if(sub[0])this.sp.open(sub[0]);else this.sp.close()},
 unmount(){removeEventListener('resize',this.onR)}});
P.tvsvg=(t,T)=>{const cols=26,gap=[5,6,15,19,21,25],cw=7,W=cols*cw+gap.length*5,H=Math.round(W*.62),rh=H/Math.max(t.rows.length,8);
 const X=c=>c*cw+gap.filter(g=>c>=g).length*5;let s=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">`;
 t.rows.forEach((r,k)=>{for(let c=0;c<cols;c++)s+=`<rect x="${X(c)}" y="${(k*rh).toFixed(2)}" width="${cw-1}" height="${Math.max(rh-1,1).toFixed(2)}" fill="${r.m.includes(c)?'#000':'#efefef'}"/>`});
 return s+'</svg>'};
// la tabella vera, usata sia aperta sia come copertina (8/12, Ale: copertine = stessa porzione per tutte, mai deformata)
P.tavHTML=(t,T,o={})=>{const C=T.cols,G=T.groups,tot=C.map((_,c)=>t.rows.filter(r=>r.m.includes(c)).length);
 let h=`<table class="tav${o.cls?' '+o.cls:''}"><thead><tr class="g"><th class="nm"></th>${G.map(([n,a,b],k)=>(k?'<th class="gp"></th>':'')+`<th colspan="${b-a}"><span>${n.toUpperCase()}</span></th>`).join('')}</tr>
  <tr class="c"><th class="nm" style="vertical-align:bottom;text-align:left;font-size:11px;color:#6a6a6a;padding-bottom:6px">${o.cover?'':'passa su una riga o una colonna'}</th>${G.map(([n,a,b],k)=>(k?'<th class="gp"></th>':'')+C.slice(a,b).map((c,j)=>`<th class="cc" data-c="${a+j}"><div>${c}</div></th>`).join('')).join('')}</tr></thead><tbody>`;
 let grp=null;
 (o.rows?t.rows.slice(0,o.rows):t.rows).forEach(r=>{if(r.grp&&r.grp!==grp){grp=r.grp;h+=`<tr class="grp"><td colspan="${C.length+G.length}">${P.esc(grp)}</td></tr>`}
  const i=P.BY[r.n];h+=`<tr data-n="${P.esc(r.n)}"><td class="nm"><span class="n">${r.num}</span>${i&&P.IX[i.n]?`<img src="${P.tb(i.n)}" alt="" loading="lazy">`:'<span style="width:26px"></span>'}<span class="tx">${P.esc(r.n)}</span></td>${G.map(([n,a,b],k)=>(k?'<td class="gp"></td>':'')+C.slice(a,b).map((c,j)=>`<td class="k${r.m.includes(a+j)?' on':''}" data-c="${a+j}"></td>`).join('')).join('')}</tr>`});
 h+='</tbody>';
 if(!o.cover)h+=`<tfoot><tr><td class="nm" style="font-weight:700">totale su ${t.rows.length}</td>${G.map(([n,a,b],k)=>(k?'<td class="gp"></td>':'')+C.slice(a,b).map((c,j)=>`<td class="${tot[a+j]?'':'z'}" data-c="${a+j}" title="${c}: ${tot[a+j]} prodotti">${tot[a+j]}</td>`).join('')).join('')}</tr></tfoot>`;
 return h+'</table>'};
// copertina: la tabella in scala, uguale per tutte, tagliata in basso
P.tvcover=(t,T)=>`<div class="cvw">${P.tavHTML(t,T,{rows:22,cover:1,cls:'cov'})}</div>`;
P.fitCovers=root=>P.$$('.cvw',root).forEach(w=>{const tb=w.firstElementChild,f=w.parentElement;if(!tb.offsetWidth)return;w.style.setProperty('--z',(f.clientWidth/620).toFixed(4))});
P.tavola=(t,T,box)=>{
 let h=`<div class="tavwrap"><div class="tavscroll">${P.tavHTML(t,T)}</div>
  <aside class="tavcard"><p class="s">In fondo, il totale di ogni colonna: in rosso i vuoti. Passa su un prodotto per la sua scheda, cliccalo per aprirla.</p><div class="tc"></div><p class="s" style="margin-top:14px"><span class="rl">L</span>Tavole di Bartolomeo Lodi-Fè per il Fare book. «Chi lo usa» e «didattico» sono una nostra lettura; il resto viene dalle schede del Danese Catalogue 2026.</p></aside></div>`;
 box.innerHTML=h;
 const tb=box.querySelector('.tav'),card=box.querySelector('.tc');
 const fit=()=>{const sc=box.querySelector('.tavscroll');tb.style.zoom=1;const z=Math.max(.6,Math.min(1.7,(sc.clientWidth-2)/tb.offsetWidth));tb.style.zoom=z.toFixed(3)};requestAnimationFrame(fit);setTimeout(fit,520);
 tb.addEventListener('pointerover',e=>{const td=e.target.closest('[data-c]');P.$$('.hl',tb).forEach(x=>x.classList.remove('hl'));if(td){const c=td.dataset.c;P.$$(`[data-c="${c}"]`,tb).forEach(x=>x.classList.add('hl'))}
  const tr=e.target.closest('tr[data-n]');if(tr){const i=P.BY[tr.dataset.n];card.innerHTML=i?`${P.IX[i.n]?`<img src="mappe/img/${P.IX[i.n]}" alt="">`:''}<h3>${P.esc(i.n)}</h3><p class="s" style="margin:2px 0 6px">${P.esc(P.des(i))}${P.year(i)?', '+P.year(i):''} · ${P.esc((i.i||'').split(' · ').pop())}</p><p style="margin:0">${P.esc((i.d||'').slice(0,240))}${(i.d||'').length>240?'…':''}</p>`:''}});
 tb.addEventListener('pointerleave',()=>P.$$('.hl',tb).forEach(x=>x.classList.remove('hl')));
 tb.addEventListener('click',e=>{const tr=e.target.closest('tr[data-n]');if(tr&&P.BY[tr.dataset.n])P.open(P.BY[tr.dataset.n])})};
