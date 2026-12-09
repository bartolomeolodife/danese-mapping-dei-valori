// analisi danese 2026 — nucleo: dati, mappe, ruote, spazio, passi, percorso (dal 3/12/2026)
const P={};
P.VAL=[['u','utopica','var(--utopica)'],['p','pratica','var(--pratica)'],['c','critica','var(--critica)'],['l','ludica','var(--ludica)']];
P.xy=v=>{const[U,Pp,C,L]=String(v).split('').map(Number);return[L-C,U-Pp]};
P.quad=v=>{const[x,y]=P.xy(v);return!x||!y?'asse':y>0?(x<0?'missione':'progetto'):(x<0?'informazione':'euforia')};
P.esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
P.med=a=>{const v=a.filter(x=>x>0).sort((x,y)=>x-y),n=v.length;return n?(n%2?v[(n-1)/2]:(v[n/2-1]+v[n/2])/2):null};
P.eur=n=>n==null?'—':Math.round(n).toLocaleString('it-IT')+' €';
P.f1=n=>n.toFixed(1).replace('.',',').replace('-','−');
P.des=i=>((i.g&&i.g.designer)||[]).join(', ');
P.year=i=>((i.i||'').match(/(19|20)\d\d/)||[''])[0];
P.isArt=i=>((i.g&&i.g.categoria)||[]).some(c=>/arte/i.test(c));
P.count=items=>new Set(items.map(i=>P.xy(i.v).join(','))).size;
P.qdist=items=>{const d={missione:0,progetto:0,informazione:0,euforia:0,asse:0};items.forEach(i=>d[P.quad(i.v)]++);return d};
P.cent=items=>{let x=0,y=0;items.forEach(i=>{const[a,b]=P.xy(i.v);x+=a;y+=b});return items.length?[x/items.length,y/items.length]:[0,0]};
P.CATORD=['Ingresso e spazi comuni','Accessori per la tavola','Accessori vari','Scrivania e oggetti personali','Sedute e tavoli','Librerie e carrelli','Lampade','Edizioni d’arte'];
P.PAL=['#1b1b1b','#2747c4','#e0442a','#1f8a5b','#c9971b','#7a4fb3','#0e8fa8','#a0522d','#d63c8a','#6b8e23','#9a9a9a','#4a6fa5'];
P.catCol=c=>P.PAL[P.CATORD.indexOf(c)+1]||'#9a9a9a';
P.reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
P.$=(s,r=document)=>r.querySelector(s);P.$$=(s,r=document)=>[...r.querySelectorAll(s)];
P.st={};// stato di ogni sezione, resta quando si torna indietro
P.S=(k,d)=>P.st[k]||(P.st[k]=d);

// ---------- dati ----------
P.J={};P.get=f=>P.J[f]||(P.J[f]=fetch(f).then(r=>{if(!r.ok)throw new Error(f+' '+r.status);return r.json()}));
P.load=()=>P.base||(P.base=Promise.all([P.get('data.json'),P.get('mappe/img/indice.json')]).then(([B,IX])=>{P.B=B;P.IX=IX;P.D=B.find(b=>b.id==='danese').items;P.BY=Object.fromEntries(P.D.map(i=>[i.n,i]));return P}));

// ---------- tooltip e scheda ----------
P.tipEl=null;
P.tip=(e,html)=>{if(!P.tipEl){P.tipEl=document.createElement('div');P.tipEl.className='tip';document.body.append(P.tipEl)}
 P.tipEl.innerHTML=html;const x=(e.clientX||e.target.getBoundingClientRect().left)+14,y=(e.clientY||e.target.getBoundingClientRect().bottom)+14;
 P.tipEl.style.left=Math.min(innerWidth-270,x)+'px';P.tipEl.style.top=Math.min(innerHeight-90,y)+'px';P.tipEl.classList.add('on')};
P.untip=()=>P.tipEl&&P.tipEl.classList.remove('on');
P.tb=n=>'mappe/thumb/'+P.IX[n].replace(/\.png$/,'.webp');
P.pic=i=>P.IX&&P.IX[i.n]&&!i.brand?'mappe/img/'+P.IX[i.n]:(i.p||'');
P.itemTip=i=>`${P.pic(i)?`<img src="${P.esc(P.pic(i))}" alt="" referrerpolicy="no-referrer">`:''}<b>${P.esc(i.n)}</b>${P.esc([P.des(i),P.year(i)].filter(Boolean).join(', '))}${i.prezzo?' · '+P.eur(i.prezzo):''}`;
P.cardEl=null;
P.open=(i,brand)=>{if(!P.cardEl){const c=document.createElement('aside');c.className='card';c.innerHTML='<button class="x" type="button">chiudi</button><div></div>';document.body.append(c);
  c.querySelector('.x').onclick=()=>c.classList.remove('on');addEventListener('keydown',e=>{if(e.key==='Escape')c.classList.remove('on')});P.cardEl=c}
 const vv=i.v||i.voti,v=String(vv).split('').map(Number),[x,y]=P.xy(vv),img=P.pic(i);
 P.cardEl.querySelector('div').innerHTML=`${img?`<img src="${P.esc(img)}" alt="" referrerpolicy="no-referrer">`:''}<p class="s" style="margin:0">${P.esc(brand||'Danese Milano')}</p><h3>${P.esc(i.n)}</h3><p class="s">${P.esc([P.des(i),P.year(i),((i.g&&i.g.categoria)||[i.cd]).filter(Boolean).join(', ')].filter(Boolean).join(' · '))}</p>
  <div class="vb">${P.VAL.map(([k,n,c],j)=>`<span style="color:${c};font-weight:700">${n}</span><i><s style="width:${v[j]/3*100}%;background:${c}"></s></i><b>${v[j]}</b>`).join('')}</div>
  <p class="s">posizione (${x}, ${y}) · ${P.quad(vv)==='asse'?'sugli assi':P.quad(vv)} · voti: nostra lettura</p>${i.prezzo?`<p>prezzo d’ingresso <b>${P.eur(i.prezzo)}</b></p>`:''}
  ${i.d?`<p>${P.esc(i.d.slice(0,360))}${i.d.length>360?'…':''}</p>`:''}${i.u?`<p><a href="${P.esc(i.u)}" target="_blank" rel="noopener">scheda del prodotto</a></p>`:''}`;
 P.cardEl.classList.add('on')};
// scheda prodotto alla maniera di Gufram (prova ?stile=g, 8/12): l'oggetto vola dal suo posto e si ingrandisce a sinistra, le informazioni entrano da destra
P.openOld=P.open;
document.addEventListener('pointerdown',e=>{const t=e.target.closest&&e.target.closest('.gob img,.it,img,.pt,[data-n]');if(t)P.srcEl=t},true);
P.open=(i,brand)=>document.documentElement.classList.contains('st-g')?P.openG(i,brand):P.openOld(i,brand);
P.openG=(i,brand)=>{P.untip();let ov=P.gpEl;
 if(!ov){ov=document.createElement('div');ov.className='gprod';ov.innerHTML='<div class="gpv"><button class="gpx" type="button" aria-label="chiudi">←</button><img class="gpi" alt="" referrerpolicy="no-referrer"></div><aside class="gpp"></aside>';document.body.append(ov);P.gpEl=ov;
  ov.querySelector('.gpx').onclick=()=>P.closeG();addEventListener('keydown',e=>{if(e.key==='Escape'&&ov.classList.contains('on')){e.stopPropagation();P.closeG()}},true)}
 const vv=i.v||i.voti,v=String(vv).split('').map(Number),[x,y]=P.xy(vv),img=P.pic(i),q=P.quad(vv),gi=ov.querySelector('.gpi');
 ov.querySelector('.gpp').innerHTML=`<p class="gpb">${P.esc(brand||'Danese Milano')}</p><h2>${P.esc(i.n)}</h2><div class="gpm"><span>${P.esc(P.des(i)||'—')}</span><span>${P.esc(P.year(i)||'')}</span></div>
  <div class="gpvb">${P.VAL.map(([k,n],j)=>`<span>${n}</span><i><s style="width:${v[j]/3*100}%"></s></i><b>${v[j]}</b>`).join('')}</div>
  ${i.d?`<p class="gpd">${P.esc(i.d.slice(0,520))}${i.d.length>520?'…':''}</p>`:''}
  ${i.p&&!brand?`<figure class="gpf"><img src="${P.esc(i.p)}" alt="${P.esc(i.n)}, foto dal sito Danese" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.remove()"><figcaption><span class="rl">R</span>foto danesemilano.com</figcaption></figure>`:''}
  <div class="gpr"><span>posizione sulla mappa</span><b>(${x}, ${y}) · ${q==='asse'?'sugli assi':q}</b></div>
  <div class="gpr"><span>categoria</span><b>${P.esc(((i.g&&i.g.categoria)||[i.cd]).filter(Boolean).join(', ')||'—')}</b></div>
  ${i.prezzo?`<div class="gpr"><span>prezzo d’ingresso</span><b>${P.eur(i.prezzo)}</b></div>`:''}
  ${i.u?`<a class="gpr gpl" href="${P.esc(i.u)}" target="_blank" rel="noopener"><span>scheda del prodotto</span><b>↗</b></a>`:''}<p class="gpn"><span class="rl">L</span>voti: nostra lettura</p>`;
 gi.src=img||'';gi.style.opacity=img?'':'0';
 const src=P.srcEl&&P.srcEl.isConnected?P.srcEl:null;P.gpSrc=src;
 ov.classList.add('on');document.body.classList.add('gpopen');
 if(src&&!P.reduce&&img){const a=src.getBoundingClientRect(),b=gi.getBoundingClientRect();if(a.width>2){const s=Math.min(a.width/b.width,a.height/b.height);
  src.style.visibility='hidden';
  gi.animate([{transform:`translate(${a.left+a.width/2-(b.left+b.width/2)}px,${a.top+a.height/2-(b.top+b.height/2)}px) scale(${s})`},{transform:'none'}],{duration:800,easing:'cubic-bezier(.2,.75,.12,1)'})}}
 else if(!P.reduce)gi.animate([{transform:'scale(.85)',opacity:0},{transform:'none',opacity:1}],{duration:600,easing:'cubic-bezier(.2,.75,.12,1)'})};
P.closeG=instant=>{const ov=P.gpEl;if(!ov||!ov.classList.contains('on'))return;if(instant===true){ov.classList.remove('on','out');document.body.classList.remove('gpopen');if(P.gpSrc)P.gpSrc.style.visibility='';P.gpEl.querySelector('.gpi').getAnimations().forEach(x=>x.cancel());return}const gi=ov.querySelector('.gpi'),src=P.gpSrc,done=()=>{ov.classList.remove('on','out');document.body.classList.remove('gpopen');if(src)src.style.visibility=''};
 ov.classList.add('out');
 if(src&&src.isConnected&&!P.reduce){const a=src.getBoundingClientRect(),b=gi.getBoundingClientRect(),s=Math.min(a.width/b.width,a.height/b.height)||.2;
  gi.animate([{transform:'none'},{transform:`translate(${a.left+a.width/2-(b.left+b.width/2)}px,${a.top+a.height/2-(b.top+b.height/2)}px) scale(${s})`}],{duration:600,easing:'cubic-bezier(.5,0,.2,1)',fill:'forwards'}).onfinish=e=>{e.target.cancel();done()}}
 else setTimeout(done,P.reduce?0:400)};
P.bind=(root,by,brand)=>root.addEventListener('pointerover',e=>{const t=e.target.closest('[data-n]');if(t&&by[t.dataset.n])P.tip(e,P.itemTip(by[t.dataset.n]))})||root.addEventListener('pointerout',e=>{if(e.target.closest('[data-n]'))P.untip()})||root.addEventListener('click',e=>{const t=e.target.closest('[data-n]');if(t&&by[t.dataset.n]){P.untip();P.open(by[t.dataset.n],brand)}});

// ---------- mappa 7×7 ----------
P.axes=(q=true)=>'<div class="ax h"></div><div class="ax v"></div><span class="lab t">utopica</span><span class="lab b">pratica</span><span class="lab l">critica</span><span class="lab r">ludica</span>'+(q?'<span class="q tl">missione</span><span class="q tr">progetto</span><span class="q bl">informazione</span><span class="q br">euforia</span>':'');
P.cells=items=>{const c={};items.forEach(i=>{const[x,y]=P.xy(i.v);(c[x+','+y]=c[x+','+y]||[]).push(i)});return c};
P.photos=(el,items,o={})=>{const cells=P.cells(items);let h='<div class="grid">';
 for(let y=3;y>=-3;y--)for(let x=-3;x<=3;x++){const L=(cells[x+','+y]||[]).sort((a,b)=>(P.IX[b.n]?1:0)-(P.IX[a.n]?1:0)),n=L.length,k=Math.ceil(Math.sqrt(n||1));
  h+=`<div class="cell" data-c="${x},${y}" style="grid-template-columns:repeat(${k},minmax(0,1fr));grid-template-rows:repeat(${Math.ceil(n/k)||1},minmax(0,1fr))">`+L.map(i=>P.IX[i.n]?`<img src="${P.tb(i.n)}" alt="${P.esc(i.n)}" data-n="${P.esc(i.n)}" draggable="false" decoding="async">`:`<span class="pt" style="--pd:6px;background:#1b1b1b;justify-self:center;align-self:center" data-n="${P.esc(i.n)}"></span>`).join('')+'</div>'}
 el.classList.add('sq');el.innerHTML=h+'</div>'+P.axes(o.quads!==false);if(!o.nobind)P.bind(el,Object.fromEntries(items.map(i=>[i.n,i])),o.brand)};
P.dots=(el,items,o={})=>{const cells=P.cells(items),col=o.col||(()=>'#1b1b1b');let h='<div class="grid">';
 for(let y=3;y>=-3;y--)for(let x=-3;x<=3;x++)h+=`<div class="cell dc" data-c="${x},${y}">${(cells[x+','+y]||[]).map(i=>`<span class="pt" data-n="${P.esc(i.n)}" style="background:${col(i)}"></span>`).join('')}</div>`;
 el.classList.add('sq');el.innerHTML=h+'</div>'+P.axes(o.quads!==false);el.dataset.maxn=Math.max(1,...Object.values(cells).map(L=>L.length));P.fit(el);
 if(!o.nobind)P.bind(el,Object.fromEntries(items.map(i=>[i.n,i])),o.brand)};
P.fit=el=>{const n=+el.dataset.maxn||1,cw=el.clientWidth/7||60,k=Math.ceil(Math.sqrt(n*1.15));el.style.setProperty('--pd',Math.max(3,Math.min(16,Math.floor(cw*.84/k-2)))+'px')};
addEventListener('resize',()=>P.$$('.sq[data-maxn]').forEach(P.fit));
// mappa piccola in svg: dimensione del cerchio = numero di famiglie nella casella
P.mini=(items,o={})=>{const S=o.size||200,pad=o.pad==null?16:o.pad,c=(S-2*pad)/7,cells={};items.forEach(i=>{const k=P.xy(i.v).join(',');cells[k]=(cells[k]||0)+1});
 const mx=o.max||Math.max(1,...Object.values(cells)),X=x=>pad+(x+3.5)*c,Y=y=>pad+(3.5-y)*c,col=o.col||'#000';
 let s=`<svg viewBox="0 0 ${S} ${S}" width="100%" role="img" aria-label="${P.esc(o.label||'mappa')}"><rect x="${pad}" y="${pad}" width="${S-2*pad}" height="${S-2*pad}" fill="none" stroke="#e2e2e2"/><line x1="${pad}" y1="${S/2}" x2="${S-pad}" y2="${S/2}" stroke="#000" stroke-width=".8"/><line x1="${S/2}" y1="${pad}" x2="${S/2}" y2="${S-pad}" stroke="#000" stroke-width=".8"/>`;
 for(const k in cells){const[x,y]=k.split(',').map(Number);s+=`<circle cx="${X(x)}" cy="${Y(y)}" r="${Math.max(1.6,Math.sqrt(cells[k]/mx)*c*.47)}" fill="${col}" fill-opacity=".85"/>`}
 if(o.cent&&items.length){const[cx,cy]=P.cent(items);s+=`<g stroke="#e0442a" stroke-width="1.6"><circle cx="${X(cx)}" cy="${Y(cy)}" r="5" fill="none"/><line x1="${X(cx)-9}" x2="${X(cx)+9}" y1="${Y(cy)}" y2="${Y(cy)}"/><line x1="${X(cx)}" x2="${X(cx)}" y1="${Y(cy)-9}" y2="${Y(cy)+9}"/></g>`}
 return s+'</svg>'};

// ---------- ruota dei prezzi (dal sito, economia e competitor) ----------
P.mix=(hex,q)=>{const n=parseInt(hex.slice(1),16),c=[n>>16,n>>8&255,n&255].map(v=>Math.round(255-(255-v)*q));return `rgb(${c.join(',')})`};
P.ring=(name,col,items,o)=>{const it=items.filter(p=>p.prezzo>0).sort((a,b)=>a.prezzo-b.prezzo);return Object.assign({name,col,it,pr:it.map(p=>p.prezzo)},o||{})};
P.wheel=(el,rings,o={})=>{const NW=false,esc=P.esc,med=P.med,eur=P.eur;
 const mx=Math.max(0,...rings.flatMap(r=>r.pr));
 const step=[10,20,25,50,100,200,250,500,1000,2000,2500,5000,10000].find(s=>Math.ceil(mx/s)<=(NW?8:15))||10000,M=Math.ceil(mx/step)*step||step;
 const W=NW?750:1540,cx=NW?375:840,cy=NW?372:710,RO=NW?300:600,GAP=Math.min(NW?28:54,(NW?200:430)/Math.max(1,rings.length-1)),FS=NW?28:23,SW=NW?Math.min(11,GAP*.45):Math.min(15,GAP*.42);
 const T=v=>v/M*270,pt=(r,t)=>{const a=t*Math.PI/180;return [cx+r*Math.sin(a),cy-r*Math.cos(a)]},f=n=>n.toFixed(1);
 const arc=(r,t0,t1)=>{const [x0,y0]=pt(r,t0),[x1,y1]=pt(r,t1);return `M${f(x0)},${f(y0)} A${r},${r} 0 ${t1-t0>180?1:0} 1 ${f(x1)},${f(y1)}`};
 const rr=rings.map((_,i)=>RO-i*GAP),rin=rr[rr.length-1],H=cy+RO+(NW?64:76);
 let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.aria||'ruota dei prezzi')}" font-family="Archivo,Helvetica,sans-serif">`;
 rr.forEach(r=>s+=`<path d="${arc(r,0,270)}" fill="none" stroke="#000" stroke-width="1"/>`);
 s+=`<line x1="${cx}" y1="${cy-RO-30}" x2="${cx}" y2="${cy-rin}" stroke="#000"/><line x1="${cx-RO-16}" y1="${cy}" x2="${cx-rin}" y2="${cy}" stroke="#000"/>`;
 for(let v=0;v<=M+1e-6;v+=step){const t=T(v),[a,b]=pt(RO+14,t),[c,d]=pt(RO+28,t),[lx,ly]=pt(RO+(NW?48:58),t),rot=t<=90?t:t-180;
  if(v===0){s+=`<text x="${cx+8}" y="${cy-RO-38}" font-size="${FS}">0 €</text>`;continue}
  s+=`<line x1="${f(a)}" y1="${f(b)}" x2="${f(c)}" y2="${f(d)}" stroke="#000" stroke-width="1.2"/><text x="${f(lx)}" y="${f(ly)}" font-size="${FS}" text-anchor="middle" dominant-baseline="middle" transform="rotate(${rot.toFixed(2)} ${f(lx)} ${f(ly)})">${Math.round(v).toLocaleString('it-IT')} €</text>`}

 rings.forEach((r,i)=>{const R=rr[i],y=cy-R,g=r.pr,col=g.length?r.col:'#a0a0a0';
  s+=`<g class="ring" data-r="${i}"><path class="rhit" fill="none" stroke="transparent" stroke-width="40" d="${arc(R,0,270)}"/>`;
  if(!o.nolab){const fz=NW?Math.min(24,GAP*.86):Math.min(24,GAP*.5);s+=`<text class="rlab" x="${cx-14}" y="${y+fz*.36}" font-size="${fz}" font-weight="${r.bold||r.sub!=null?700:500}" text-anchor="end" fill="${g.length?'#000':'#a0a0a0'}">${esc(r.name)}${r.sub?` <tspan font-weight="400" fill="#6a6a6a">${esc(r.sub)}</tspan>`:''} <tspan fill="${col}" font-weight="700">${g.length}</tspan></text><rect class="rhit2" x="${cx-RO}" y="${y-GAP/2}" width="${RO}" height="${GAP}" fill="transparent"/>`}
  if(r.ref&&r.ref.length){const a=T(r.ref[0]),b=T(r.ref[r.ref.length-1]),Rd=R+SW/2+(NW?4:6);
   const lw=NW?2.2:2.8,over=b>270,bs=over?274:b;
   s+=bs-a<0.35?`<circle cx="${f(pt(Rd,a)[0])}" cy="${f(pt(Rd,a)[1])}" r="2.5" fill="#000"/>`:`<path d="${arc(Rd,Math.min(a,270),bs)}" fill="none" stroke="#000" stroke-width="${lw}"/>`;
   // 8/12 (Ale): se Danese va oltre la scala, la linea avanza un poco e poi è tratteggiata
   if(over)s+=`<path d="${arc(Rd,274,286)}" fill="none" stroke="#000" stroke-width="${lw}" stroke-dasharray="${NW?'5 4':'6 5'}"/>`;
   const tm=T(med(r.ref));if(tm<=270){const [m1,m2]=pt(Rd,tm);s+=`<circle cx="${f(m1)}" cy="${f(m2)}" r="${NW?3.2:4}" fill="#000"/>`}}
  if(g.length){const t0=T(g[0]),t1=T(g[g.length-1]);
   if(t1-t0<0.35)s+=`<circle cx="${f(pt(R,t0)[0])}" cy="${f(pt(R,t0)[1])}" r="${SW/2+1}" fill="${col}"/>`;
   else{const st=1.2,nb=Math.max(1,Math.ceil((t1-t0)/st)),bw=(t1-t0)/nb,sg=Math.max(1.6,(t1-t0)/45),tt=g.map(T),d=[];
    for(let k=0;k<nb;k++){const c=t0+(k+.5)*bw;d.push(tt.reduce((a,v)=>a+Math.exp(-(((v-c)/sg)**2)/2),0))}
    const dm=Math.max(...d),sh=x=>P.mix(col,.12+.88*Math.pow(x/dm,.55));
    s+=`<circle cx="${f(pt(R,t0)[0])}" cy="${f(pt(R,t0)[1])}" r="${SW/2}" fill="${sh(d[0])}"/><circle cx="${f(pt(R,t1)[0])}" cy="${f(pt(R,t1)[1])}" r="${SW/2}" fill="${sh(d[nb-1])}"/>`;
    for(let k=0;k<nb;k++){const a=t0+k*bw,b=Math.min(t1,a+bw+.15);s+=`<path d="${arc(R,a,b)}" fill="none" stroke="${sh(d[k])}" stroke-width="${SW}"/>`}}
   r.it.forEach((p,j)=>{const t=T(p.prezzo),[a,b]=pt(R-SW/2-3,t),[c,d]=pt(R-SW/2-(NW?11:15),t);
    s+=`<line x1="${f(a)}" y1="${f(b)}" x2="${f(c)}" y2="${f(d)}" stroke="${col}" stroke-width="1.5" stroke-opacity=".7"/><line class="rt" stroke="transparent" stroke-width="12" x1="${f(a)}" y1="${f(b)}" x2="${f(c)}" y2="${f(d)}" data-r="${i}" data-j="${j}"/>`});
   const [x,yy]=pt(R,T(med(g)));s+=`<circle cx="${f(x)}" cy="${f(yy)}" r="${NW?5:6.5}" fill="#fff" stroke="#000" stroke-width="2.2"/>`}
  s+='</g>'});
 s+=`<text x="${cx}" y="${cy-(o.c2?4:-8)}" font-size="${NW?26:30}" font-weight="700" text-anchor="middle">${esc(o.c1||'')}</text>${o.c2?`<text x="${cx}" y="${cy+26}" font-size="${NW?18:18}" fill="#6a6a6a" text-anchor="middle">${esc(o.c2)}</text>`:''}`;
 el.innerHTML=s+'</svg>';const svg=el.querySelector('svg');
 P.ringTip=r=>{const g=r.pr;if(!g.length)return `<b>${P.esc(r.name)}</b>nessun prezzo rilevato`;const avg=g.reduce((a,b)=>a+b,0)/g.length;return `<b>${P.esc(r.name)}</b><span style="display:grid;grid-template-columns:auto auto;gap:0 12px;margin-top:3px"><span>famiglie</span><b style="display:inline">${g.length}</b><span>min</span><b style="display:inline">${P.eur(g[0])}</b><span>max</span><b style="display:inline">${P.eur(g[g.length-1])}</b><span>media</span><b style="display:inline">${P.eur(avg)}</b><span>mediana</span><b style="display:inline">${P.eur(med(g))}</b></span>`};
 svg.addEventListener('pointermove',e=>{const t=e.target;if(t.matches('line.rt')){const r=rings[+t.dataset.r],p=r.it[+t.dataset.j];P.tip(e,`${P.pic(p)?`<img src="${P.esc(P.pic(p))}" alt="" referrerpolicy="no-referrer">`:''}<b>${P.esc(p.n)}</b>${P.eur(p.prezzo)} · ${P.esc(r.name)}`);return}P.untip();const g=t.closest('g.ring');if(g){if(o.hover)P.dimRings(el,+g.dataset.r);if(o.onHover)o.onHover(+g.dataset.r)}else{if(o.hover)P.dimRings(el,o.sel==null?null:o.sel());if(o.onHover)o.onHover(null)}});
 svg.addEventListener('pointerleave',()=>{if(o.hover)P.dimRings(el,o.sel==null?null:o.sel());if(o.onHover)o.onHover(null)});
 svg.addEventListener('pointerleave',P.untip);
 svg.addEventListener('click',e=>{const t=e.target;if(t.matches('line.rt')&&o.onItem){const r=rings[+t.dataset.r];o.onItem(r.it[+t.dataset.j],r);return}const g=t.closest('g.ring');if(g&&o.onRing)o.onRing(+g.dataset.r)});
 return svg};
P.dimRings=(el,k)=>P.$$('g.ring',el).forEach(g=>g.classList.toggle('dim',k!=null&&+g.dataset.r!==k));
P.wtable=(tb,rings,on)=>{const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;tb.innerHTML=`<thead><tr><th>anello</th><th class="n">N°</th><th class="n">min</th><th class="n">media</th><th class="n">mediana</th><th class="n">max</th></tr></thead><tbody>`+
 rings.map((r,k)=>`<tr data-r="${k}" class="${on===k?'on':''}"><td><i style="background:${r.col}"></i><b>${P.esc(r.name)}</b>${r.sub?` <span class="s">${P.esc(r.sub)}</span>`:''}</td><td class="n"><b>${r.pr.length}</b></td><td class="n">${r.pr.length?P.eur(r.pr[0]):'—'}</td><td class="n">${r.pr.length?P.eur(avg(r.pr)):'—'}</td><td class="n"><b>${r.pr.length?P.eur(P.med(r.pr)):'—'}</b></td><td class="n">${r.pr.length?P.eur(r.pr[r.pr.length-1]):'—'}</td></tr>`).join('')+'</tbody>'};
P.hoverRow=tb=>k=>P.$$('tr[data-r]',tb).forEach(r=>r.classList.toggle('hv',k!=null&&+r.dataset.r===k));
P.QSUB={progetto:'utopica + ludica',euforia:'ludica + pratica',informazione:'pratica + critica',missione:'utopica + critica'};
P.ZONE=[['utopica','prevale l’utopica',[0,1]],['progetto','utopica + ludica',[1,1]],['ludica','prevale la ludica',[1,0]],['euforia','ludica + pratica',[1,-1]],['pratica','prevale la pratica',[0,-1]],['informazione','pratica + critica',[-1,-1]],['critica','prevale la critica',[-1,0]],['missione','utopica + critica',[-1,1]],['centro','nessun valore prevale',[0,0]]];
P.ZCOL={utopica:'#2747c4',progetto:'#7a4fb3',ludica:'#e0442a',euforia:'#d4762a',pratica:'#c9971b',informazione:'#6b8e23',critica:'#1f8a5b',missione:'#0e8fa8',centro:'#8a8a8a'};
P.zona=(x,y)=>{const b=v=>v>=2?1:v<=-2?-1:0;return P.ZONE.find(z=>z[2][0]===b(x)&&z[2][1]===b(y))[0]};

// ---------- passi: uno scorrimento = un passo, a qualsiasi velocità ----------
P.stepper=(sec,n,onStep,start=0)=>{let k=-1,busy=false,t=0,last=0,ty=null;const bar=()=>P.topH();
 const set=j=>{j=Math.max(0,Math.min(n-1,j));if(j===k)return;k=j;onStep(k)};
 const off=()=>sec.getBoundingClientRect().top-bar();
 const near=()=>Math.abs(off())<innerHeight*.65;
 const align=()=>scrollTo({top:scrollY+off(),behavior:P.reduce?'auto':'smooth'});
 const step=dir=>{const o=off();if(Math.abs(o)>3){if((dir>0&&o>0)||(dir<0&&o<0)){align();return true}return false}
  if((dir>0&&k>=n-1)||(dir<0&&k<=0))return false;set(k+dir);return true};
 const wheel=e=>{if(!near())return;const dir=Math.sign(e.deltaY);if(!dir)return;const o=off();
  const releasing=Math.abs(o)<=3&&((dir>0&&k>=n-1)||(dir<0&&k<=0));if(releasing&&!busy)return;
  if(Math.abs(o)>3&&!((dir>0&&o>0)||(dir<0&&o<0)))return;
  e.preventDefault();clearTimeout(t);t=setTimeout(()=>busy=false,200);if(busy)return;busy=true;
  const now=performance.now();if(now-last<380)return;last=now;step(dir)};
 const key=e=>{if(!near()||Math.abs(off())>3)return;const d={ArrowDown:1,PageDown:1,' ':1,ArrowUp:-1,PageUp:-1}[e.key];if(!d)return;if(step(d))e.preventDefault()};
 const ts=e=>{ty=near()?e.touches[0].clientY:null};
 const tm=e=>{if(ty==null||Math.abs(off())>3)return;const dy=ty-e.touches[0].clientY,dir=Math.sign(dy);if((dir>0&&k<n-1)||(dir<0&&k>0))e.preventDefault()};
 const te=e=>{if(ty==null)return;const dy=ty-e.changedTouches[0].clientY;ty=null;if(Math.abs(dy)>36)step(Math.sign(dy))};
 addEventListener('wheel',wheel,{passive:false});addEventListener('keydown',key);sec.addEventListener('touchstart',ts,{passive:true});sec.addEventListener('touchmove',tm,{passive:false});sec.addEventListener('touchend',te);
 set(start);
 return{set,get k(){return k},stop(){removeEventListener('wheel',wheel);removeEventListener('keydown',key)},align}};
P.topH=()=>document.body.classList.contains('bk')?102:52;
// scorrimento normale che fa avanzare i passi (8/12: niente blocco della rotella)
P.scrub=(sec,n,on)=>{let k=-1;sec.style.setProperty('--n',n);{const pin=sec.querySelector('.pin');if(pin&&!pin.querySelector('.updn')){const u=document.createElement('div');u.className='updn';u.innerHTML='<button type="button" data-d="-1" aria-label="passo prima">↑</button><button type="button" data-d="1" aria-label="passo dopo">↓</button>';pin.append(u);u.onclick=e=>{const b=e.target.closest('button');if(b)api.go(Math.max(0,Math.min(n-1,k+ +b.dataset.d)))}}}const H=()=>Math.max(1,sec.offsetHeight-(innerHeight-P.topH()));
 const f=()=>{const p=Math.min(.9999,Math.max(0,(P.topH()-sec.getBoundingClientRect().top)/H())),j=Math.floor(p*n);if(j!==k){k=j;on(k)}};
 addEventListener('scroll',f,{passive:true});addEventListener('resize',f);requestAnimationFrame(f);
 const api={get k(){return k},stop(){removeEventListener('scroll',f);removeEventListener('resize',f)},go(j){scrollTo({top:sec.getBoundingClientRect().top+scrollY-P.topH()+(j+.35)/n*H(),behavior:P.reduce?'auto':'smooth'})}};return api};
P.arrow=(label='scorri')=>`<button class="arrow" type="button" aria-label="${label}"><img src="sito/freccia.svg" alt=""><span>${label}</span></button>`;

// ---------- spazio: oggetti sospesi, uno viene in primo piano ----------
// items: [{key, title, sub}] ; o.face(item,el) disegna la miniatura ; o.full(item,box) disegna la versione grande ; o.go(key|null) cambia percorso
P.space=(el,items,o)=>{const cols=o.cols||4;
 el.classList.add('space');el.innerHTML=`<div class="stage" style="grid-template-columns:repeat(var(--sc,${cols}),minmax(0,1fr))">${items.map((it,k)=>`<div class="fl" data-k="${it.key}" tabindex="0" role="button" aria-label="${P.esc(it.title)}"><div class="in" style="--dl:${(-k*1.3).toFixed(1)}s;--z:${[-40,0,-90,-20,-60,-10,-80,-30][k%8]}px;--rx:${[2,-2,1,-1][k%4]}deg;--ry:${[-3,2,-1,3][k%4]}deg"><div class="face"></div><div class="nm"><b>${P.esc(it.title)}</b><span>${P.esc(it.sub||'')}</span></div>${it.extra||''}</div></div>`).join('')}</div><div class="focus-layer"></div>`;
 items.forEach(it=>o.face(it,el.querySelector(`.fl[data-k="${it.key}"] .face`)));
 const stage=el.querySelector('.stage'),layer=el.querySelector('.focus-layer');
 {const t=document.createElement('div');t.className='sgt';t.innerHTML='<button type="button" data-m="spazio" aria-pressed="true">spazio</button><button type="button" data-m="griglia" aria-pressed="false">griglia</button>';el.append(t);t.onclick=e=>{const b=e.target.closest('button');if(!b)return;el.classList.toggle('griglia',b.dataset.m==='griglia');P.$$('button',t).forEach(x=>x.setAttribute('aria-pressed',x===b));setTimeout(()=>dispatchEvent(new Event('resize')),60)}}
 if(!P.reduce&&matchMedia('(hover:hover)').matches)el.addEventListener('pointermove',e=>{if(el.classList.contains('focus'))return;const r=el.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5;stage.style.transform=`rotateY(${dx*4}deg) rotateX(${-dy*3}deg)`});
 el.addEventListener('pointerleave',()=>stage.style.transform='');
 el.addEventListener('click',e=>{const f=e.target.closest('.fl');if(f&&!el.classList.contains('focus'))o.go(f.dataset.k)});
 el.addEventListener('keydown',e=>{const f=e.target.closest('.fl');if(f&&(e.key==='Enter'||e.key===' ')){e.preventDefault();o.go(f.dataset.k)}});
 let cur=null,box=null;
 const target=()=>{const r=el.getBoundingClientRect(),top=Math.max(0,(P.topH()+8)-r.top),h=Math.min(innerHeight-P.topH()-16,o.maxH||9999);return{left:0,top,width:el.clientWidth,height:h}};
 const view=()=>el.closest('.view');
 const api={open(key,instant){if(cur===key)return;if(cur)api.close(true);const it=items.find(i=>i.key===key);if(!it)return;cur=key;view()&&view().classList.add('focused');const yy=el.getBoundingClientRect().top+scrollY-P.topH()-4;if(Math.abs(scrollY-yy)>4)scrollTo(0,yy);
   const f=el.querySelector(`.fl[data-k="${key}"] .face`),fr=f.getBoundingClientRect(),er=el.getBoundingClientRect(),t=target();
   el.style.minHeight=(t.top+t.height+10)+'px';
   box=document.createElement('div');box.className='focus-box';Object.assign(box.style,{left:t.left+'px',top:t.top+'px',width:t.width+'px',height:t.height+'px'});
   box.innerHTML=`<div class="fh"><h2>${P.esc(it.title)}</h2><span class="s">${P.esc(it.sub||'')}</span></div><div class="fb"></div>`;layer.append(box);el.classList.add('focus');
   const sx=fr.width/t.width,sy=fr.height/t.height,tx=fr.left-er.left-t.left,ty=fr.top-er.top-t.top;
   if(!instant&&!P.reduce){box.style.transform=`translate(${tx}px,${ty}px) scale(${sx},${sy})`;box.getBoundingClientRect();box.style.transition='transform .48s cubic-bezier(.2,.7,.2,1)';box.style.transform='none'}
   o.full(it,box.querySelector('.fb'),box);setTimeout(()=>box&&box.classList.add('ready'),instant?0:200)},
  close(instant){if(!cur)return;const b=box,f=el.querySelector(`.fl[data-k="${cur}"] .face`);cur=null;box=null;el.classList.remove('focus');view()&&view().classList.remove('focused');
   if(!b)return;if(instant||P.reduce){b.remove();el.style.minHeight='';return}
   const fr=f.getBoundingClientRect(),br=b.getBoundingClientRect();b.classList.remove('ready');b.style.transition='transform .34s cubic-bezier(.4,0,.2,1),opacity .34s';b.style.transform=`translate(${fr.left-br.left}px,${fr.top-br.top}px) scale(${fr.width/br.width},${fr.height/br.height})`;b.style.opacity='.2';
   setTimeout(()=>{b.remove();el.style.minHeight=''},340)},
  get cur(){return cur}};
 return api};

// ---------- percorso, indietro, briciole ----------
P.SEC={};P.sec=(key,s)=>P.SEC[key]=s;
P.NAMES={ricerca:'Ricerca',analisi:'Analisi',soluzione:'Soluzione'};
P.go=h=>{location.hash='#/'+h};
P.hist=[];
P.parse=()=>{const h=decodeURIComponent(location.hash.replace(/^#\/?/,''));return h.split('/').filter(Boolean)};
P.cur=null;
P.render=()=>{const seg=P.parse(),path=seg.join('/');
 // storia della navigazione per il tasto indietro
 if(P.hist[P.hist.length-2]===path)P.hist.pop();else if(P.hist[P.hist.length-1]!==path)P.hist.push(path);
 if(!seg.length){P.$('.fwd').hidden=true;P.intro();return}
 const key2=seg.slice(0,2).join('/'),key=P.SEC[key2]?key2:seg[0],sec=P.SEC[key];
 if(!sec){P.go('ricerca/storia');return}
 const sub=seg.slice(key.split('/').length);
 P.untip();if(P.cardEl)P.cardEl.classList.remove('on');
 P.$$('.parts a').forEach(a=>a.classList.toggle('on',a.dataset.p===seg[0]));
 P.setCrumbs();
 const view=P.$('#view');
 if(P.cur&&P.cur.key===key&&sec.update){sec.update(sub,P.cur.el);return}
 if(P.cur&&P.cur.sec.unmount)P.cur.sec.unmount();
 view.innerHTML='';const el=document.createElement('div');el.className='view';view.append(el);scrollTo(0,0);
 P.cur={key,sec,el};
 P.load().then(()=>sec.mount(el,sub)).catch(e=>{console.error(e);el.innerHTML='<p class="wrap">Errore nel caricare i dati.</p>'});
};
P.setCrumbs=()=>{const seg=P.parse();if(!seg.length)return;const key2=seg.slice(0,2).join('/'),key=P.SEC[key2]?key2:seg[0],sec=P.SEC[key];if(!sec)return;const sub=seg.slice(key.split('/').length);
 const crumbs=[[P.NAMES[seg[0]],seg[0]==='analisi'?'analisi':seg[0]+'/'+(seg[0]==='ricerca'?'storia':'scenari')]];
 if(sec.label&&key!=='analisi')crumbs.push([sec.label,key]);
 if(sec.crumbs)crumbs.push(...sec.crumbs(sub));
 P.$('.crumbs').innerHTML=crumbs.map(([t,h],k)=>k===crumbs.length-1?`<b>${P.esc(t)}</b>`:`<a href="#/${h}">${P.esc(t)}</a><i>›</i>`).join('');
 {const hb=crumbs.length<2&&P.hist.length<2;P.$('.back').hidden=hb;const nx=P.nextOf(key),f=P.$('.fwd');f.hidden=!nx;if(nx){f.href='#/'+nx;f.querySelector('.fwl').textContent=P.SEC[nx]?P.SEC[nx].label:nx;f.setAttribute('aria-label','avanti: '+(P.SEC[nx]?P.SEC[nx].label:nx))}document.body.classList.toggle('bk',!hb||!!nx)}
 {const pt=P.$('.ptitle');if(pt)pt.textContent=crumbs[crumbs.length-1][0]}
 document.title=crumbs.map(c=>c[0]).reverse().join(' · ')+' — analisi danese 2026'};
// ordine di lettura e menu (8/12, Ale)
P.MENU=[['ricerca','Ricerca',[['ricerca/storia','Storia'],['ricerca/tipologiche','Le tavole tipologiche']]],
 ['analisi','Analisi',[['analisi','Indice'],['analisi/metodo','Il metodo'],['analisi/taglio','Il taglio del 2017'],['analisi/prodotti','Prodotti Danese'],['analisi/economia','Economia Danese'],['analisi/vision','Vision e mission'],['analisi/competitor','Competitor'],['analisi/mercato','Mercato e SWOT']]],
 ['soluzione','Soluzione',[['soluzione/scenari','Gli scenari'],['soluzione/progetto','Il campo di progetto']]]];
P.ORD=P.MENU.flatMap(m=>m[2].map(x=>x[0])).filter(k=>k!=='analisi');
P.menu=open=>{const m=P.$('#mnu'),b=P.$('.burger');if(open==null)open=m.hidden;
 if(open){const seg=P.parse(),key2=seg.slice(0,2).join('/'),cur=P.SEC[key2]?key2:seg[0];
  m.innerHTML=`<section class="mcov"><h2><small>0</small><a href="#/">Copertina</a></h2></section>`+P.MENU.map(([k,t,L],j)=>{let n=0;return `<section><h2><small>${j+1}</small><a href="#/${L[0][0]}">${t}</a></h2><ul>${L.map(([h,l])=>`<li><a href="#/${h}" class="${h===cur?'on':''}"><span class="n">${h==='analisi'?'':j+1+'.'+(++n)}</span><mark>${P.esc(l)}</mark></a></li>`).join('')}</ul></section>`}).join('');
  m.hidden=false;requestAnimationFrame(()=>m.classList.add('on'))}else{m.classList.remove('on');m.hidden=true}
 b.setAttribute('aria-expanded',open);document.body.classList.toggle('mopen',open)};
P.nextOf=key=>{if(key==='analisi')return'analisi/metodo';const i=P.ORD.indexOf(key);return i>=0&&i<P.ORD.length-1?P.ORD[i+1]:null};
P.back=()=>{if(P.hist.length>1)history.back();else{const seg=P.parse();seg.pop();P.go(seg.join('/')||'ricerca/storia')}};
P.next=(href,label,what)=>`<nav class="next"><a href="#/${href}"><span>${P.esc(what||'passa a')}</span>${P.esc(label)} →</a></nav>`;
P.hd=(kick,title,text,right)=>`<div class="hd"><div><p class="kick">${kick}</p><h1>${title}</h1>${text?`<p>${text}</p>`:''}</div>${right||''}</div>`;

document.addEventListener('DOMContentLoaded',()=>{
 P.$('.back').onclick=P.back;addEventListener('hashchange',()=>{P.menu(false);P.closeG&&P.closeG(true);P.render()});P.$('.burger').onclick=()=>P.menu();
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!P.$('#mnu').hidden){P.menu(false);return}if(e.key==='Escape'&&!(P.cardEl&&P.cardEl.classList.contains('on'))&&P.parse().length>2)P.back()});
 // 9/12 (Ale): aprendo o ricaricando il sito si parte sempre dalla copertina; ?diretto tiene la pagina dell’indirizzo (link da condividere)
 if(location.hash&&location.hash!=='#/'&&!new URLSearchParams(location.search).has('diretto'))history.replaceState(null,'',location.pathname+location.search+'#/');
 P.render()});
