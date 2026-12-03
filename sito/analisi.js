// indice dell'analisi, metodo, taglio del 2017, prodotti Danese
P.stats=(L,title)=>{const q=P.qdist(L),[cx,cy]=P.cent(L),n=L.length||1;
 return `${title?`<h3 style="margin:0 0 4px;font-size:17px">${P.esc(title)}</h3>`:''}<p class="big" style="margin:0">${L.length}<span style="font-size:13px;font-weight:400;font-variation-settings:normal"> famiglie</span></p><p class="s" style="margin:4px 0 6px">${P.count(L)} caselle su 49 · baricentro (${P.f1(cx)}; ${P.f1(cy)})</p>
 <table class="qt">${['progetto','missione','euforia','informazione','asse'].map(z=>`<tr><td>${z==='asse'?'sugli assi':z}</td><td><i style="width:${q[z]/n*100}%"></i></td><td>${Math.round(q[z]/n*100)}%</td></tr>`).join('')}</table>`};

// ---------- indice ----------
P.ANA=[['metodo','Il metodo','Come si misura il valore di un oggetto: da Greimas a Semprini.'],['taglio','Il taglio del 2017','Gilad toglie metà del catalogo: perché, e che cosa cambia?'],['prodotti','Prodotti Danese','Dove stanno i 180 prodotti sulla mappa dei valori.'],['economia','Economia Danese','Prezzi, rete di vendita, SWOT.'],['vision','Vision e mission','Che cosa non va nel manifesto, e come l’abbiamo riscritto.'],['competitor','Competitor','Sette marchi a confronto con Danese.'],['mercato','Mercato','Come va il mercato del design per la casa.']];
P.sec('analisi',{label:'Analisi',
 mount(el){el.innerHTML=`<div class="wrap">${P.hd('2 · Analisi','Che cosa abbiamo scoperto','Prima il metodo e la domanda da cui siamo partiti, poi le analisi. Si leggono in fila, oppure si sceglie da qui.')}<div class="idx">${P.ANA.map(([k,t,d],j)=>`<a class="tile${j===2||j===5?' wide':''}" href="#/analisi/${k}"><span class="n">2.${j+1}</span><h2>${t}</h2><p>${d}</p><div class="pv" data-pv="${k}"></div></a>`).join('')}</div></div>${P.next('soluzione/scenari','Soluzione','finita l’analisi:')}`;
  const pv=k=>el.querySelector(`[data-pv="${k}"]`),D=P.D,T=P.B.find(b=>b.id==='danese_fc').items;
  pv('metodo').innerHTML=`<svg viewBox="0 0 300 120" width="100%">${[0,1,2].map(k=>`<g transform="translate(${10+k*100},${18+(k%2)*14})"><rect width="76" height="76" fill="none" stroke="#000"/>${k<2?'<line x1="0" y1="0" x2="76" y2="76" stroke="#bbb"/><line x1="76" y1="0" x2="0" y2="76" stroke="#bbb"/>':'<line x1="38" y1="0" x2="38" y2="76" stroke="#000"/><line x1="0" y1="38" x2="76" y2="38" stroke="#000"/>'}</g>`).join('')}</svg>`;
  pv('taglio').innerHTML=`<div style="display:flex;gap:6px;width:100%">${[[...D.filter(i=>!(i.g.epoca||[]).includes('Dal 2017')),...T],D].map((L,k)=>`<div style="flex:1">${P.mini(L,{size:120,pad:6,col:k?'#000':'#9a9a9a'})}<p class="s" style="text-align:center;margin:0">${k?'oggi':'prima'}</p></div>`).join('')}</div>`;
  pv('prodotti').innerHTML=`<div style="display:flex;gap:2px;flex-wrap:wrap;justify-content:center">${D.filter(i=>P.IX[i.n]).slice(0,36).map(i=>`<img src="${P.tb(i.n)}" alt="" style="width:34px;height:34px;object-fit:contain">`).join('')}</div>`;
  P.get('prezzi.json').then(PZ=>{const d=document.createElement('div');d.style.width='100%';pv('economia').append(d);const PR=PZ.prodotti.filter(p=>p.prezzo>0).map(p=>({n:p.famiglia,prezzo:p.prezzo,cat:p.categoria}));
   P.wheel(d,[P.ring('tutto','#1b1b1b',PR),...P.CATORD.map(c=>P.ring(c,P.catCol(c),PR.filter(p=>p.cat===c)))],{small:1,nolab:1,c1:''})});
  pv('vision').innerHTML='<p style="font-size:15px;line-height:20px;font-weight:700;margin:0"><s style="color:#aaa">dà valore allo spazio</s><br><span style="color:var(--utopica)">edita oggetti d’uso quotidiano</span></p>';
  P.get('competitor_prezzi.json').then(CP=>{pv('competitor').innerHTML=`<div style="display:flex;gap:4px;width:100%">${CP.aziende.slice(0,4).map(a=>`<div style="flex:1">${P.mini(a.items.map(i=>({v:i.voti})),{size:110,pad:6,col:a.col})}</div>`).join('')}</div>`});
  pv('mercato').innerHTML='<svg viewBox="0 0 200 100" width="100%"><rect x="20" y="10" width="160" height="22" fill="#1f8a5b"/><rect x="20" y="39" width="70" height="22" fill="#e0442a"/><rect x="20" y="68" width="190" height="22" fill="#1f8a5b"/><text x="96" y="55" font-size="11" font-family="Archivo">Danese</text></svg>';
 }});

// ---------- metodo ----------
P.FOUR=[['missione','utopica + critica','Bambù','Vasi nati da una ricerca sulla produzione industriale e sul lavoro umano: un tema di senso, con mezzi essenziali.'],['progetto','utopica + ludica','16 Animali','Sedici sagome da un’unica tavola con un solo taglio: gioco, progetto didattico, economia di materiale.'],['informazione','pratica + critica','Ponza','Un foglio di alluminio piegato in un tubo quadro, removibile per svuotarlo: un attrezzo risolto con il minimo.'],['euforia','pratica + ludica','Ovio','Bicchieri e brocca per la tavola di ogni giorno, dove la forma è il motivo della scelta.']];
P.sqsvg=(a,b,c,d,col)=>{const F='font-family="Archivo,Helvetica,sans-serif"',T=(x,y,t,cl)=>`<text x="${x}" y="${y}" ${F} font-size="30" font-weight="700" text-anchor="middle" fill="${cl||'#000'}">${t}</text>`,R=(x,y,t)=>`<text x="${x}" y="${y}" ${F} font-size="19" fill="#777" text-anchor="middle">${t}</text>`;
 return `<svg viewBox="0 0 600 600"><rect width="600" height="600" fill="#fff"/><line x1="130" y1="170" x2="470" y2="170" stroke="#000" stroke-width="3"/><line x1="130" y1="430" x2="470" y2="430" stroke="#000" stroke-width="1.5" stroke-dasharray="8 6"/><line x1="130" y1="170" x2="470" y2="430" stroke="#aaa" stroke-width="2"/><line x1="470" y1="170" x2="130" y2="430" stroke="#aaa" stroke-width="2"/><line x1="130" y1="170" x2="130" y2="430" stroke="#000" stroke-width="1.5"/><line x1="470" y1="170" x2="470" y2="430" stroke="#000" stroke-width="1.5"/>${[[130,170],[470,170],[130,430],[470,430]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8"/>`).join('')}${T(130,130,a,col&&col[0])+T(470,130,b,col&&col[1])+T(130,486,c,col&&col[2])+T(470,486,d,col&&col[3])+R(300,156,'contrarietà')+R(300,295,'contraddizione')+R(300,462,'subcontrarietà')}</svg>`};
P.sec('analisi/metodo',{label:'Il metodo',
 mount(el){const four=P.FOUR.map(q=>P.BY[q[2]]),S0=P.S('metodo2',{k:0});
  const STEPS=[
   ['Dal tipo al valore','<p>Le tavole tipologiche dicono di che cosa è fatto un oggetto e come si usa. Non dicono perché lo si sceglie, né che cosa propone il catalogo nel suo insieme.</p><p>Per questo abbiamo preso in prestito uno strumento della semiotica, costruito in tre passaggi. <b>Tocca un quadrato</b> o scorri.</p>'],
   ['Greimas · 1966','<p>Il quadrato semiotico: un concetto si definisce per opposizioni. Due termini <b>contrari</b> (S1, S2) generano le loro <b>contraddizioni</b> (non-S1, non-S2). È la struttura elementare del significato.</p>'],
   ['Floch · 1990','<p>Floch applica il quadrato al consumo. I contrari sono i valori <b class="p">pratici</b> (l’uso) e <b class="u">utopici</b> (l’identità, il senso). Le loro negazioni sono la valorizzazione <b class="l">ludica</b> (il piacere, la gratuità) e <b class="c">critica</b> (il calcolo, l’ingegno, l’economia di mezzi).</p>'],
   ['Semprini · 1992','<p>Semprini apre il quadrato in una mappa continua: utopica contro pratica in verticale, critica contro ludica in orizzontale. Ogni prodotto diventa un punto; i quattro quadranti sono quattro modi di dare valore: <b>missione, progetto, informazione, euforia</b>.</p>'],
   ['Perché la usiamo','<p>Ci serve una misura comune per 180 oggetti molto diversi. Sulla mappa si vede che cosa propone Danese, dove è forte e dove è vuota, come è cambiata nel tempo e come si confronta con gli altri marchi.</p><p>A differenza di Floch, la mappa è graduale: un oggetto può essere un po’ pratico e molto ludico.</p>'],
   ['Quattro prodotti, quattro quadranti',`<ul class="q4">${P.FOUR.map(([q,v,n,t])=>`<li><b>${q}</b> <span class="s">${v}</span><br>${n}, ${P.esc(P.des(P.BY[n]))}: ${t}</li>`).join('')}</ul>`],
   ['Come diamo i voti','<p>Per ogni famiglia quattro voti da 0 a 3, guardando foto, prodotto, prezzo, costruzione e scheda ufficiale. La posizione si ottiene per differenza: <b>x = ludica − critica</b>, <b>y = utopica − pratica</b>.</p><p>Scorri ancora per provarci tu.</p>']];
  el.innerHTML=`<div class="wrap" style="padding-bottom:12px">${P.hd('2.1 · Analisi','Il metodo','')}</div>
   <section class="stp"><div class="pin"><div class="txt">${STEPS.map(([t,p],k)=>`<article data-k="${k}"><p class="kick">${k+1} / ${STEPS.length}</p><h2>${t}</h2>${p}</article>`).join('')}</div>
    <div class="trio"><button class="sqd g" type="button" data-go="1">${P.sqsvg('S1','S2','non-S2','non-S1')}<span class="lbl">Greimas<span>1966</span></span></button><button class="sqd f" type="button" data-go="2">${P.sqsvg('pratica','utopica','critica','ludica',['var(--pratica)','var(--utopica)','var(--critica)','var(--ludica)'])}<span class="lbl">Floch<span>1990</span></span></button><div class="sqd semp" data-go="3" role="button" tabindex="0"><div class="sq"></div><span class="lbl">Semprini<span>1992</span></span></div></div>
    <nav class="dots" aria-label="passi">${STEPS.map((s,k)=>`<button type="button" data-k="${k}" aria-label="${s[0]}"></button>`).join('')}</nav>${P.arrow()}</div></section>
   <section class="wrap" id="prova"><h2 style="margin:0 0 4px;font-size:22px">Prova tu</h2><p class="s" style="margin:0 0 14px">Scegli un prodotto, poi sposta i voti: il punto si muove sulla mappa.</p>
    <div class="prova"><div><div class="chips" id="pp"></div><div class="sl" id="sl" style="margin-top:14px"></div><p id="calc" style="font-size:13px;line-height:19px;margin:12px 0 0"></p><button class="chip" id="scl" type="button" style="margin-top:12px">che cosa vuol dire 0, 1, 2, 3</button><div id="scales"></div></div><div id="pm" style="position:relative"></div></div></section>
   ${P.next('analisi/taglio','Il taglio del 2017')}`;
  const sec=el.querySelector('.stp'),trio=el.querySelector('.trio'),[g,f,s]=P.$$('.sqd',trio),semp=s.querySelector('.sq');P.photos(semp,four);
  const imgs=P.$$('img',semp),arts=P.$$('.txt article',el),dots=P.$$('.dots button',el);
  const place=k=>{S0.k=k;arts.forEach((a,j)=>a.classList.toggle('on',j===k));dots.forEach((d,j)=>d.classList.toggle('on',j===k));el.querySelector('.arrow').style.opacity=k>=STEPS.length-1?.25:1;
   const W=trio.clientWidth,H=trio.clientHeight,B=Math.min(W*.92,H*.92),sm=Math.min(W*.4,H*.46),small=Math.min(W*.24,H*.3),bg='blur(4px)';
   const set=(e,l,t,w,tf,fl,op)=>{Object.assign(e.style,{left:l+'px',top:t+'px',width:w+'px',transform:tf||'none',filter:fl||'none',opacity:op==null?1:op});e.classList.toggle('front',!fl&&k>0)};
   if(k===0){set(g,W*.02,H*.04,sm,'rotateY(16deg) translateZ(-60px)');set(f,W*.52,0,sm,'rotateY(-14deg) translateZ(-30px)');set(s,W*.27,H*.47,sm,'rotateX(10deg) translateZ(-90px)')}
   else if(k===1){set(g,(W-B*.86)/2,H*.04,B*.86);set(f,W*.8,H*.02,small,'translateZ(-200px)',bg,.4);set(s,W*.8,H*.64,small,'translateZ(-260px)',bg,.4)}
   else if(k===2){set(f,(W-B*.86)/2,H*.04,B*.86);set(g,-small*.4,H*.02,small,'translateZ(-200px)',bg,.4);set(s,W*.8,H*.64,small,'translateZ(-260px)',bg,.4)}
   else{set(s,(W-B)/2,(H-B)/2,B);set(g,-small*.6,H*.02,small,'translateZ(-300px)',bg,.18);set(f,W-small*.4,H*.02,small,'translateZ(-300px)',bg,.18)}
   imgs.forEach(im=>{const on=k>=5;im.style.transition='transform .5s cubic-bezier(.2,.7,.2,1),opacity .3s';im.style.opacity=on?1:0;im.style.transform=on?'none':'translateY(-70px) scale(.5)'});
   P.$$('.q',semp).forEach(q=>{q.style.fontWeight=k===3||k===4?'800':'';q.style.color=k===3||k===4?'#000':''})};
  this.stp=P.stepper(sec,STEPS.length,place,S0.k);
  trio.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){this.stp.align();this.stp.set(+b.dataset.go)}});
  el.querySelector('.dots').onclick=e=>{const b=e.target.closest('button');if(b){this.stp.align();this.stp.set(+b.dataset.k)}};
  el.querySelector('.arrow').onclick=()=>{const k=this.stp.k;if(k<STEPS.length-1){this.stp.align();this.stp.set(k+1)}else el.querySelector('#prova').scrollIntoView({behavior:'smooth'})};
  this.onR=()=>place(this.stp.k);addEventListener('resize',this.onR);
  // prova tu
  const EX=['16 Animali','Bambù','Timor','Ponza','Ovio','Koro','Putrella'].map(n=>P.BY[n]).filter(Boolean),st=P.S('metodo',{n:'16 Animali',v:null});
  const pm=el.querySelector('#pm');pm.innerHTML=`<div class="sq" id="pq"></div>`;const pq=pm.querySelector('#pq');P.photos(pq,[],{nobind:true});
  const mk=document.createElement('div');mk.style.cssText='position:absolute;width:30px;height:30px;margin:-15px 0 0 -15px;transition:left .3s cubic-bezier(.2,.7,.2,1),top .3s cubic-bezier(.2,.7,.2,1);z-index:5;display:grid;place-items:center';pq.append(mk);
  const draw=()=>{const v=st.v,[x,y]=[v[3]-v[2],v[0]-v[1]],i=P.BY[st.n];mk.style.left=(x+3.5)/7*100+'%';mk.style.top=(3.5-y)/7*100+'%';mk.innerHTML=P.IX[i.n]?`<img src="mappe/img/${P.IX[i.n]}" alt="" style="width:56px;height:56px;object-fit:contain">`:'<i style="width:16px;height:16px;border-radius:50%;background:#000;display:block"></i>';
   const q=!x||!y?'su un asse':'nel quadrante <b>'+(y>0?(x<0?'missione':'progetto'):(x<0?'informazione':'euforia'))+'</b>',orig=i.v.split('').map(Number).join('')===v.join('');
   el.querySelector('#calc').innerHTML=`x = ludica ${v[3]} − critica ${v[2]} = <b>${String(x).replace('-','−')}</b><br>y = utopica ${v[0]} − pratica ${v[1]} = <b>${String(y).replace('-','−')}</b><br>→ ${q}${orig?' · i nostri voti':' · <a href="#" id="rs">torna ai nostri voti</a>'}`;
   const rs=el.querySelector('#rs');if(rs)rs.onclick=e=>{e.preventDefault();st.v=null;init()}};
  const init=()=>{const i=P.BY[st.n];if(!st.v)st.v=i.v.split('').map(Number);
   el.querySelector('#pp').innerHTML=EX.map(e=>`<button class="chip" type="button" aria-pressed="${e.n===st.n}" data-n="${P.esc(e.n)}">${P.esc(e.n)}</button>`).join('');
   el.querySelector('#sl').innerHTML=P.VAL.map(([k,n,c],j)=>`<span style="color:${c};font-weight:700">${n}</span><input type="range" min="0" max="3" step="1" value="${st.v[j]}" data-j="${j}" style="accent-color:${c}" aria-label="${n}"><b>${st.v[j]}</b>`).join('');draw()};
  el.querySelector('#pp').onclick=e=>{const b=e.target.closest('button');if(b){st.n=b.dataset.n;st.v=null;init()}};
  el.querySelector('#sl').oninput=e=>{const j=+e.target.dataset.j;st.v[j]=+e.target.value;e.target.nextElementSibling.textContent=e.target.value;draw()};
  init();
  el.querySelector('#scl').onclick=e=>{const b=e.currentTarget,on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);el.querySelector('#scales').innerHTML=on?`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 16px;margin-top:12px;font-size:12px;line-height:17px;animation:vin .3s both">${[['utopica','dice chi siamo o come vogliamo vivere?',['un oggetto e basta','un riferimento culturale','un tema di senso: identità, cura, memoria','un modo di vivere (raro)']],['pratica','vale per quello che fa?',['nessun uso','uso nominale','uso e forma pesano uguale','è un attrezzo']],['critica','è intelligente, conviene?',['nessuna economia né ingegno','un accorgimento','il progetto è la soluzione','economia di mezzi radicale']],['ludica','vale anche se non servisse?',['nessun gioco','forma curata ma sobria','forma espressiva, piacere, lusso','gioco, ironia, sorpresa']]].map(([n,q,L])=>`<div><b style="color:var(--${n})">${n}</b> · ${q}<ol start="0" style="margin:4px 0 0;padding-left:16px">${L.map(x=>`<li>${x}</li>`).join('')}</ol></div>`).join('')}</div>`:''}},
 unmount(){this.stp&&this.stp.stop();removeEventListener('resize',this.onR)}});

// ---------- il taglio del 2017 ----------
P.sec('analisi/taglio',{label:'Il taglio del 2017',
 mount(el){const D=P.D,A=D.filter(i=>(i.g.epoca||[]).includes('Dal 2017')),K=D.filter(i=>!A.includes(i)),T=P.B.find(b=>b.id==='danese_fc').items,PRE=[...K,...T],NOW=[...K,...A];
  const ALL=[...K.map(i=>[i,'k']),...T.map(i=>[i,'t']),...A.map(i=>[i,'a'])],cat=i=>(i.g.categoria||[])[0];
  const lamp=T.filter(i=>cat(i)==='Lampade').length,low=T.filter(i=>P.xy(i.v)[1]<0).length,f=n=>P.f1(n);
  const S=[['2016 · prima',`${PRE.length} famiglie: le ${K.length} rimaste oggi più le ${T.length} che usciranno. Il catalogo della fase 2010–2016, molto esteso.`,PRE,{t:''}],
   ['2017 · il taglio',`Escono ${T.length} famiglie: ${lamp} sono lampade, che passano ad Artemide, e ${low} su ${T.length} stavano nella metà bassa, quella pratica.`,K,{t:'cut'}],
   ['2017–2026 · le aggiunte',`Entrano ${A.length} famiglie con Gilad e poi con Iacchetti: più vicine al centro e più in alto di quelle tolte.`,NOW,{t:'off',a:'new'}],
   ['2026 · oggi',`${NOW.length} famiglie. Il baricentro è salito da y = ${f(P.cent(PRE)[1])} a y = ${f(P.cent(NOW)[1])}: meno oggetti pratici, più oggetti che raccontano.`,NOW,{t:'off'}]];
  const st=P.S('taglio',{k:0,col:'',w:'p'});
  el.innerHTML=`<div class="wrap">${P.hd('2.2 · Analisi','Perché Gilad ha tagliato metà del catalogo?','Nel 2017 Ron Gilad, nuovo direttore artistico, toglie gran parte del catalogo «senza toccare le icone». È la domanda da cui siamo partiti: che cosa cambia nell’azienda, guardata con la mappa dei valori? Sposta il cursore.')}
   <div class="gm"><div><div class="range"><input type="range" min="0" max="3" step="1" value="${st.k}" aria-label="anno"><div class="ticks">${S.map((s,k)=>`<span data-k="${k}">${s[0].split(' · ')[0]}</span>`).join('')}</div></div>
    <div class="chips" style="margin:0 0 10px"><button class="chip" id="play" type="button">▶ riproduci</button><span class="s" style="margin-left:10px">vista</span><button class="chip" data-w="p" type="button">pallini</button><button class="chip" data-w="m" type="button">macchie</button><span class="s cc" style="margin-left:10px">colore</span><button class="chip cc" data-c="" type="button">uno</button><button class="chip cc" data-c="cat" type="button">per categoria</button></div>
    <div class="mp"></div></div><aside class="side"><div id="sd"></div><div id="kg" class="s"></div></aside></div>
   <p class="s" style="margin-top:16px;max-width:80ch"><span class="rl">R</span>Catalogo di prima: sito Danese 2015–2016 su web.archive.org. Citazione: Artribune, 6/4/2017 (Gilad parla dell’80% del catalogo, probabilmente contando articoli e varianti; noi contiamo famiglie). <span class="rl">L</span>Le aggiunte sommano Gilad (2017–2018) e Iacchetti (dal 2019); i voti delle famiglie tolte sono in prima versione.</p></div>
   ${P.next('analisi/prodotti','Prodotti Danese')}`;
  const m=el.querySelector('.mp');m.classList.add('sq');const cells={};ALL.forEach(([i],j)=>{const k=P.xy(i.v).join(',');(cells[k]=cells[k]||[]).push(j)});
  let h='<div class="grid">';for(let y=3;y>=-3;y--)for(let x=-3;x<=3;x++)h+=`<div class="cell dc">${(cells[x+','+y]||[]).map(j=>`<span class="pt" data-j="${j}" data-s="${ALL[j][1]}"></span>`).join('')}</div>`;
  m.innerHTML=h+'</div><div class="blobs"></div>'+P.axes()+'<div class="cx" id="c0" style="--cc:#aaa"><i></i></div><div class="cx" id="c1"><i></i></div>';m.dataset.maxn=Math.max(...Object.values(cells).map(L=>L.length));P.fit(m);
  const pts=P.$$('.pt',m);
  m.addEventListener('pointerover',e=>{const t=e.target.closest('.pt');if(t){const[i,s]=ALL[+t.dataset.j];P.tip(e,P.itemTip(i)+(s==='t'?'<br>tolta nel 2017':s==='a'?'<br>arrivata dal 2017':''))}});m.addEventListener('pointerout',P.untip);
  m.addEventListener('click',e=>{const t=e.target.closest('.pt');if(t){const[i,s]=ALL[+t.dataset.j];P.open(i,s==='t'?'Danese, fuori catalogo dal 2017':'Danese Milano')}});
  const pos=(c,L)=>{const[x,y]=P.cent(L);c.style.left=(x+3.5)/7*100+'%';c.style.top=(3.5-y)/7*100+'%'};
  const go=k=>{st.k=k;el.querySelector('input[type=range]').value=k;P.$$('.ticks span',el).forEach(s=>s.style.fontWeight=+s.dataset.k===k?'800':'');P.$$('.chips [data-c]',el).forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===st.col));
   const[t,tx,L,cls]=S[k];pts.forEach(p=>{const[i,s]=ALL[+p.dataset.j],c=s==='k'?'':s==='t'?(cls.t||''):(k<2?'off':(cls.a||''));p.className='pt'+(c?' '+c:'');const col=s==='t'?'#9a9a9a':st.col?P.catCol(cat(i)):'#1b1b1b';p.style.background=col;p.style.setProperty('--c','#9a9a9a')});
   m.classList.toggle('mac',st.w==='m');P.$$('[data-w]',el).forEach(b=>b.setAttribute('aria-pressed',b.dataset.w===st.w));P.$$('.cc',el).forEach(b=>b.style.display=st.w==='m'?'none':'');
   const F=[1,4,12],LN=[1,5];const BL=[[{items:PRE,col:'#1b1b1b',th:F}],[{items:T,col:'#9a9a9a',th:F},{items:K,col:'#000',line:1,th:LN}],[{items:A,col:'#2747c4',th:[1,3]},{items:K,col:'#000',line:1,th:LN}],[{items:NOW,col:'#1b1b1b',th:F},{items:PRE,col:'#9a9a9a',line:1,th:[1],dash:1}]];
   m.querySelector('.blobs').innerHTML=st.w==='m'?P.blob(BL[k],{size:600,pad:0,labels:false,lw:2,sigma:.42}):'';
   pos(el.querySelector('#c0'),PRE);pos(el.querySelector('#c1'),L);el.querySelector('#c0').style.opacity=k?1:0;
   el.querySelector('#sd').innerHTML=`<p class="kick">${k+1} di 4</p><h3>${t}</h3><p>${tx}</p>${P.stats(L)}`;
   el.querySelector('#kg').innerHTML=(st.w==='m'?(['nero: il catalogo, più scuro dove ci sono più famiglie','grigio: le tolte · contorno nero: le rimaste','blu: le aggiunte · contorno nero: le rimaste','nero: oggi · tratteggio grigio: prima del 2017'][k]+' · '):(k===1?'○ grigio: tolte nel 2017 · ':'')+(k===2?'◉ arrivate dal 2017 · ':''))+'<span style="color:#e0442a">⌖</span> baricentro'+(k?' · <span style="color:#aaa">⌖</span> prima':'')+(st.col?`<div style="margin-top:8px">${P.CATORD.map(c=>`<span style="display:inline-flex;align-items:center;gap:4px;margin:0 8px 3px 0"><i style="width:8px;height:8px;border-radius:50%;background:${P.catCol(c)}"></i>${c}</span>`).join('')}</div>`:'')};
  el.querySelector('input[type=range]').oninput=e=>{stop();go(+e.target.value)};
  el.querySelector('.ticks').onclick=e=>{const s=e.target.closest('[data-k]');if(s){stop();go(+s.dataset.k)}};
  el.querySelectorAll('.chips [data-c]').forEach(b=>b.onclick=()=>{st.col=b.dataset.c;go(st.k)});el.querySelectorAll('.chips [data-w]').forEach(b=>b.onclick=()=>{st.w=b.dataset.w;go(st.k)});
  let tm=null;const stop=()=>{clearInterval(tm);tm=null;el.querySelector('#play').textContent='▶ riproduci'};this.stop=stop;
  el.querySelector('#play').onclick=()=>{if(tm)return stop();let k=0;go(0);el.querySelector('#play').textContent='❚❚ ferma';tm=setInterval(()=>{k++;if(k>3)return stop();go(k)},1600)};
  go(st.k)},
 unmount(){this.stop&&this.stop()}});

// ---------- prodotti Danese: una mappa sola, da guardare in modi diversi ----------
P.GRP=[['','un colore'],['categoria','categoria'],['materiale','materiale'],['designer','designer'],['epoca','epoca']];
P.sec('analisi/prodotti',{label:'Prodotti Danese',
 mount(el){const D=P.D,st=P.S('atlas',{view:'foto',G:'',off:{},q:''});
  el.innerHTML=`<div class="wrap">${P.hd('2.3 · Analisi','I prodotti Danese sulla mappa dei valori','Le tipologiche dicono che cosa sono gli oggetti; qui guardiamo il loro valore. Cerca, cambia vista, colora per categoria, materiale, designer o epoca.')}
   <div class="atl-bar"><label class="srch"><span class="s">cerca</span><input type="search" placeholder="cucchiaio, lampada, legno, Munari…" value="${P.esc(st.q)}"></label>
    <div class="chips" data-k="view"><span class="s">vista</span>${[['foto','immagini'],['pallini','pallini'],['bari','baricentri']].map(([k,t])=>`<button class="chip" type="button" data-v="${k}">${t}</button>`).join('')}</div>
    <div class="chips" data-k="G"><span class="s">colora per</span>${P.GRP.map(([k,t])=>`<button class="chip" type="button" data-v="${k}">${t}</button>`).join('')}</div></div>
   <div class="gbar" aria-live="polite"></div>
   <div class="pm"><div class="mp"><div class="atl sq"></div></div><aside class="side"><div class="lg"></div><div class="st"></div></aside></div></div>${P.next('analisi/economia','Economia Danese')}`;
  const map=el.querySelector('.atl');map.innerHTML='<div class="grid">'+Array.from({length:49},()=>'<div class="cell"></div>').join('')+'</div>'+P.axes()+'<div class="its"></div><svg class="bx" viewBox="0 0 700 700" preserveAspectRatio="none"></svg>';
  const its=map.querySelector('.its');its.innerHTML=D.map((i,k)=>`<span class="it${P.IX[i.n]?'':' noimg'}" data-n="${P.esc(i.n)}" data-k="${k}">${P.IX[i.n]?`<img src="${P.tb(i.n)}" alt="" draggable="false" decoding="async">`:''}</span>`).join('');
  P.bind(its,P.BY);const nodes=P.$$('.it',its);
  const cellsOf=L=>{const c={};L.forEach(i=>{const k=P.xy(i.v).join(',');(c[k]=c[k]||[]).push(i)});return c};
  const gv=i=>st.G?((i.g[st.G])||[]):[];
  const draw=()=>{P.$$('[data-k="view"] .chip',el).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===st.view));P.$$('[data-k="G"] .chip',el).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===st.G));
   // gruppi e colori
   const vals={};D.forEach(i=>gv(i).forEach(v=>vals[v]=(vals[v]||0)+1));
   const keys=Object.keys(vals).sort((a,b)=>st.G==='categoria'?P.CATORD.indexOf(a)-P.CATORD.indexOf(b):vals[b]-vals[a]),cm={};
   keys.forEach((k,j)=>cm[k]=st.G==='categoria'?P.catCol(k):(j<11?P.PAL[j+1]||P.PAL[0]:'#bdbdbd'));
   const off=st.off[st.G]||(st.off[st.G]=new Set()),q=st.q.trim().toLowerCase();
   const match=i=>!q||(i.n+' '+P.des(i)+' '+['categoria','materiale','chi lo usa'].map(k=>(i.g[k]||[]).join(' ')).join(' ')+' '+(i.i||'')).toLowerCase().includes(q);
   const on=i=>(!st.G||gv(i).some(v=>!off.has(v)))&&match(i);
   const col=i=>{if(!st.G)return '#1b1b1b';const v=gv(i).find(v=>!off.has(v));return v?cm[v]:'#bdbdbd'};
   const vis=D.filter(on),cells=cellsOf(D),mx=Math.max(...Object.values(cells).map(L=>L.length)),kk=Math.ceil(Math.sqrt(mx*1.15)),cw=100/7,ds=cw*.86/kk;
   Object.entries(cells).forEach(([key,L])=>{const[x,y]=key.split(',').map(Number),x0=(x+3)*cw,y0=(3-y)*cw;
    if(st.view==='foto'){const S=[...L].sort((a,b)=>(P.IX[b.n]?1:0)-(P.IX[a.n]?1:0)),n=S.length,k=Math.ceil(Math.sqrt(n)),r=Math.ceil(n/k),sz=(cw*.92)/Math.max(k,r),ox=x0+(cw-k*sz)/2,oy=y0+(cw-r*sz)/2;
     S.forEach((i,j)=>{const nd=nodes[D.indexOf(i)],im=!!P.IX[i.n],w=im?sz:Math.min(sz*.32,ds*.8);Object.assign(nd.style,{left:(ox+(j%k)*sz+(sz-w)/2)+'%',top:(oy+Math.floor(j/k)*sz+(sz-w)/2)+'%',width:w+'%',height:w+'%'})})}
    else{const S=[...L].sort((a,b)=>String(col(a)).localeCompare(String(col(b)))),n=S.length,k=Math.ceil(Math.sqrt(n)),r=Math.ceil(n/k),ox=x0+(cw-k*ds)/2,oy=y0+(cw-r*ds)/2,w=ds*.78;
     S.forEach((i,j)=>{const nd=nodes[D.indexOf(i)];Object.assign(nd.style,{left:(ox+(j%k)*ds+(ds-w)/2)+'%',top:(oy+Math.floor(j/k)*ds+(ds-w)/2)+'%',width:w+'%',height:w+'%'})})}});
   nodes.forEach(nd=>{const i=D[+nd.dataset.k],o=on(i);nd.classList.toggle('dot',st.view!=='foto'||!P.IX[i.n]);nd.style.background=st.view==='foto'&&P.IX[i.n]?'transparent':col(i);nd.classList.toggle('off',!o);nd.classList.toggle('faint',st.view==='bari'&&o)});
   // baricentri
   const bx=map.querySelector('.bx'),X=x=>(x+3.5)*100,Y=y=>(3.5-y)*100;
   if(st.view==='bari'){const groups=st.G?keys.filter(k=>!off.has(k)).map(k=>[k,cm[k],vis.filter(i=>gv(i).includes(k))]).filter(g=>g[2].length):[['tutto','#e0442a',vis]];
    bx.innerHTML=groups.map(([k,c,L])=>{const[x,y]=P.cent(L);return `<g stroke="${c}" stroke-width="5"><circle cx="${X(x)}" cy="${Y(y)}" r="14" fill="#fff"/><line x1="${X(x)-26}" x2="${X(x)+26}" y1="${Y(y)}" y2="${Y(y)}"/><line x1="${X(x)}" x2="${X(x)}" y1="${Y(y)-26}" y2="${Y(y)+26}"/></g>`}).join('');
    P.$$('g',bx).forEach((g,j)=>{const[k,,L]=groups[j];g.innerHTML+=`<title>${k}: ${L.length} famiglie</title>`})}else bx.innerHTML='';
   el.querySelector('.st').innerHTML=P.stats(vis,q?`«${st.q}»`:st.G?'famiglie accese':'tutto il catalogo');
   const gl=P.GRP.find(g=>g[0]===st.G)[1];
   el.querySelector('.lg').innerHTML=st.G?`<p class="lgh"><b>${gl}</b><a href="#" data-a="all">tutte</a><a href="#" data-a="none">nessuna</a></p><ul class="leg">${keys.map(k=>`<li><button type="button" data-g="${P.esc(k)}" class="${off.has(k)?'off':''}"><i style="background:${cm[k]}"></i>${P.esc(k)}<span>${vals[k]}</span></button></li>`).join('')}</ul>`:`<p class="s" style="margin:0 0 12px">Passa su un oggetto per vederlo, cliccalo per la scheda. Scegli «colora per» per dividere il catalogo.</p>`;
   const gb=el.querySelector('.gbar'),was=gb.dataset.g;gb.dataset.g=st.G;gb.classList.toggle('on',!!st.G);
   gb.innerHTML=st.G?`<span class="s">${gl}: tocca per accendere o spegnere</span>${keys.slice(0,24).map(k=>`<button class="chip gch${off.has(k)?' off':''}" type="button" data-g="${P.esc(k)}"><i style="background:${cm[k]}"></i>${P.esc(k)} <span class="s">${vals[k]}</span></button>`).join('')}${keys.length>24?`<span class="s">+${keys.length-24} nell’elenco a destra</span>`:''}<a href="#" data-a="all">tutte</a><a href="#" data-a="none">nessuna</a>`:'';
   if(st.G&&was!==st.G){gb.classList.remove('in');gb.offsetWidth;gb.classList.add('in')}};
  el.querySelector('.atl-bar').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;const k=b.parentNode.dataset.k;st[k]=b.dataset.v;if(k==='G'&&st.G&&st.view==='foto')st.view='pallini';draw()});
  el.querySelector('input[type=search]').addEventListener('input',e=>{st.q=e.target.value;draw()});
  const lgc=e=>{const off=st.off[st.G];const a=e.target.closest('[data-a]');if(a){e.preventDefault();const keys=[...new Set(P.$$('.leg [data-g]',el).map(b=>b.dataset.g))];if(a.dataset.a==='all')off.clear();else keys.forEach(k=>off.add(k));draw();return}
   const b=e.target.closest('[data-g]');if(b){off.has(b.dataset.g)?off.delete(b.dataset.g):off.add(b.dataset.g);draw()}};
  el.querySelector('.lg').addEventListener('click',lgc);el.querySelector('.gbar').addEventListener('click',lgc);
  draw()}});
