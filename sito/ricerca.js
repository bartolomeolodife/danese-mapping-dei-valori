// intro, storia, tipologiche
P.intro=()=>{P.$$('.parts a').forEach(a=>a.classList.remove('on'));P.$('.crumbs').innerHTML='';P.$('.back').hidden=true;
 let seen=false;try{seen=sessionStorage.getItem('dn-intro')==='1'}catch(e){}
 const ov=document.createElement('div');ov.className='intro';ov.innerHTML='<img class="logo" src="danese-logo.svg" alt="Danese Milano"><div class="sq"></div><div class="ttl"><h1>Danese Milano, letta da vicino.</h1><p>Una ricerca di Bartolomeo Lodi-Fè e Alessandro dell’Aquila per Design del Prodotto 3, prof. Massimiliano Datti, ISIA Roma 2026. I 180 prodotti del catalogo, ognuno al suo posto sulla mappa dei valori.</p><span class="btn go">clicca ovunque per iniziare →</span></div><i class="load"></i>';
 document.body.append(ov);let ready=false;
 ov.addEventListener('click',()=>{if(!ready)return;try{sessionStorage.setItem('dn-intro','1')}catch(x){}ov.classList.add('out');setTimeout(()=>ov.remove(),320);P.go('ricerca/storia')});
 const off=()=>{if(P.parse().length){ov.remove();removeEventListener('hashchange',off)}};addEventListener('hashchange',off);
 P.load().then(()=>{const sq=ov.querySelector('.sq');P.photos(sq,P.D,{nobind:true});
  const imgs=P.$$('img',sq),ld=ov.querySelector('.load');let n=0;
  const wait=Promise.all(imgs.map(i=>(i.decode?i.decode():Promise.resolve()).catch(()=>{}).then(()=>{n++;ld.style.width=(n/imgs.length*100)+'%'})));
  const show=()=>{ov.querySelector('.ttl').classList.add('on');ov.querySelector('.logo').classList.add('on');ready=true;ld.remove()};
  if(seen||P.reduce){imgs.forEach(i=>i.style.opacity=1);wait.then(show);setTimeout(show,800);return}
  const W=innerWidth,H=innerHeight;
  imgs.forEach(i=>{const a=Math.random()*Math.PI*2,d=Math.max(W,H)*(.5+Math.random()*.35);i.style.transform=`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) rotate(${(Math.random()-.5)*50}deg) scale(.6)`});
  Promise.race([wait,new Promise(r=>setTimeout(r,3500))]).then(()=>{ld.style.opacity=0;sq.classList.add('fly');sq.getBoundingClientRect();
   imgs.forEach(i=>{const dl=Math.random()*450;i.style.transition=`transform 1.15s cubic-bezier(.16,.84,.24,1) ${dl}ms,opacity .45s ${dl}ms`;i.style.opacity=1;i.style.transform='none'});
   setTimeout(()=>{sq.classList.remove('fly');imgs.forEach(i=>{i.style.transition='';i.style.transform=''});show()},1700)});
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
P.sec('ricerca/storia',{label:'Storia',
 mount(el){Promise.all([P.get('sito/storia.json')]).then(([S])=>{const yr=i=>+P.year(i)||0;
  el.innerHTML=`<div class="tlbar" role="tablist">${P.PER.map((p,k)=>`<button type="button" data-k="${k}">${p[0]}</button>`).join('')}<button type="button" data-k="end">→</button></div>
   <div class="strip" tabindex="0" aria-label="linea del tempo, scorri in orizzontale">
    <section class="per" style="grid-template-columns:minmax(260px,340px) auto" data-k="intro"><div class="tx"><p class="kick">1 · Ricerca</p><p class="yr">Chi è Danese</p><p class="sum">Dal 1957 a oggi in sette periodi, con i testi e le immagini dell’archivio Danese. Scorri verso destra.</p><p class="full">${P.esc(S[0].intro)}</p>${(S[0].cells||[]).filter(c=>c.k==='txt').map(c=>`<p class="cap">${P.esc(c.t)}</p>`).join('')}<p class="s" style="margin-top:8px"><span class="rl">R</span>testi e immagini: <a href="https://www.danesemilano.com/it/history" target="_blank" rel="noopener">danesemilano.com/history</a>, letta il 1/12/2026 · sintesi nostre (L)</p></div><div class="ph">${S[0].img.map(f=>`<img src="${f}" alt="" loading="lazy" data-z="${f}">`).join('')}</div></section>
    ${P.PER.map(([a,b,t,who,sum],k)=>{const s=S[k+1]||{img:[]},now=P.D.filter(i=>yr(i)>=+a&&yr(i)<=(b==='oggi'?2026:+b)&&P.IX[i.n]);
     return `<section class="per" data-k="${k}"><div class="tx"><p class="yr">${a}–${b==='oggi'?'oggi':b.slice(2)}</p><h3>${t}</h3><p class="who">${who}</p>${s.intro?`<p class="full">${P.esc(s.intro)}</p>`:''}${(s.cells||[]).filter(c=>c.k==='txt').map(c=>`<p class="cap">${P.esc(c.t)}</p>`).join('')}<p class="sum"><span class="rl">L</span>${sum}</p>${now.length?`<p class="s" style="margin:12px 0 0">ancora in catalogo da questi anni</p><div class="now">${now.map(i=>`<img src="${P.tb(i.n)}" alt="${P.esc(i.n)}" data-n="${P.esc(i.n)}">`).join('')}</div>`:''}</div>
      <div class="ph">${s.img.map(f=>`<img src="${f}" alt="" loading="lazy" data-z="${f}">`).join('')}</div></section>`}).join('')}
    <section class="per" data-k="end" style="grid-template-columns:320px;align-content:center"><div class="tx" style="justify-content:center"><p class="yr">E oggi?</p><p class="sum">Abbiamo la storia. Ora il catalogo di oggi, tipo per tipo: le 8 tavole tipologiche.</p><p><a class="btn" href="#/ricerca/tipologiche" style="text-decoration:none;display:inline-block">passa alle tipologiche →</a></p></div></section>
   </div><div class="lb" role="dialog" aria-label="immagine ingrandita"><img alt=""></div>`;
  const st=el.querySelector('.strip'),bar=el.querySelector('.tlbar'),lb=el.querySelector('.lb');
  st.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&innerWidth>760){st.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
  let dn=null;st.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;dn={x:e.clientX,l:st.scrollLeft,m:0}});
  addEventListener('pointermove',e=>{if(!dn)return;const d=e.clientX-dn.x;if(Math.abs(d)>4){dn.m=1;st.classList.add('drag')}st.scrollLeft=dn.l-d});
  addEventListener('pointerup',()=>{if(dn&&dn.m)st.dataset.dragged=1;dn=null;st.classList.remove('drag');setTimeout(()=>delete st.dataset.dragged,0)});
  st.addEventListener('click',e=>{if(st.dataset.dragged)return;const z=e.target.dataset.z;if(z){lb.querySelector('img').src=z;lb.classList.add('on')}});lb.onclick=()=>lb.classList.remove('on');
  P.bind(st,P.BY);
  bar.onclick=e=>{const b=e.target.closest('button');if(!b)return;const s=st.querySelector(`.per[data-k="${b.dataset.k}"]`);st.scrollTo({left:s.offsetLeft,behavior:P.reduce?'auto':'smooth'})};
  const pers=P.$$('.per',st),btns=P.$$('button',bar);
  const onS=()=>{const mid=st.scrollLeft+st.clientWidth*.45;let cur=pers[0];pers.forEach(p=>{if(p.offsetLeft<=mid)cur=p;p.classList.toggle('vis',p.offsetLeft<st.scrollLeft+st.clientWidth&&p.offsetLeft+p.offsetWidth>st.scrollLeft)});
   const k=cur.dataset.k,ki=btns.findIndex(b=>b.dataset.k===k);btns.forEach((b,j)=>b.classList.toggle('on',k!=='intro'&&j<=ki))};
  st.addEventListener('scroll',onS,{passive:true});onS();
 })}});

// ---------- tipologiche: le 8 tavole di Barto nello spazio ----------
P.TCAT=['Ingresso e spazi comuni','Accessori per la tavola','Accessori vari','Scrivania e oggetti personali','Sedute e tavoli','Librerie e carrelli','Lampade','Edizioni d’arte'];
P.sec('ricerca/tipologiche',{label:'Tipologiche',
 crumbs:sub=>sub[0]?[[P.TCAT[+sub[0]-1]||'',`ricerca/tipologiche/${sub[0]}`]]:[],
 mount(el,sub){P.get('sito/tipologiche.json').then(T=>{this.T=T;
  el.innerHTML=`<div class="wrap">${P.hd('1 · Ricerca','Le tavole tipologiche','Il catalogo 2026 in otto tavole, una per categoria: chi usa ogni prodotto, di che cosa è fatto, come si usa, se si può personalizzare, se è sostenibile, se è una riedizione. Tocca una tavola per aprirla.')}<div class="sp"></div></div>${P.next('analisi/metodo','Il metodo','finita la ricerca, passa all’analisi:')}`;
  const items=T.tav.map((t,k)=>({key:String(k+1),title:`${k+1} ${P.TCAT[k]}`,sub:`${t.rows.length} prodotti`,t}));
  this.sp=P.space(el.querySelector('.sp'),items,{cols:4,maxH:900,
   face:(it,f)=>{f.innerHTML=P.tvsvg(it.t,T)},
   full:(it,b)=>P.tavola(it.t,T,b),
   go:k=>P.go('ricerca/tipologiche/'+k)});
  if(innerWidth<760)el.querySelector('.stage').style.setProperty('--sc',2);
  this.update(sub)})},
 update(sub){if(!this.sp)return;if(sub[0])this.sp.open(sub[0]);else this.sp.close()}});
P.tvsvg=(t,T)=>{const G=T.groups,cols=26,gap=[5,6,15,19,21,25],cw=7,rh=4,W=cols*cw+gap.length*5,H=t.rows.length*rh;
 const X=c=>c*cw+gap.filter(g=>c>=g).length*5;let s=`<svg viewBox="0 0 ${W} ${Math.max(H,60)}" width="100%" height="150" preserveAspectRatio="xMidYMin meet" aria-hidden="true">`;
 t.rows.forEach((r,k)=>{for(let c=0;c<cols;c++)s+=`<rect x="${X(c)}" y="${k*rh}" width="${cw-1}" height="${rh-1}" fill="${r.m.includes(c)?'#000':'#efefef'}"/>`});
 return s+'</svg>'};
P.tavola=(t,T,box)=>{const C=T.cols,G=T.groups,cg=[];G.forEach(([n,a,b])=>{for(let c=a;c<b;c++)cg.push(c)});
 const tot=C.map((_,c)=>t.rows.filter(r=>r.m.includes(c)).length);
 let h=`<div class="tavwrap"><div class="tavscroll"><table class="tav"><thead><tr class="g"><th class="nm"></th>${G.map(([n,a,b],k)=>(k?'<th class="gp"></th>':'')+`<th colspan="${b-a}"><span>${n.toUpperCase()}</span></th>`).join('')}</tr>
  <tr class="c"><th class="nm" style="vertical-align:bottom;text-align:left;font-size:11px;color:#6a6a6a;padding-bottom:6px">passa su una riga o una colonna</th>${G.map(([n,a,b],k)=>(k?'<th class="gp"></th>':'')+C.slice(a,b).map((c,j)=>`<th class="cc" data-c="${a+j}"><div>${c}</div></th>`).join('')).join('')}</tr></thead><tbody>`;
 let grp=null;
 t.rows.forEach(r=>{if(r.grp&&r.grp!==grp){grp=r.grp;h+=`<tr class="grp"><td colspan="${C.length+G.length}">${P.esc(grp)}</td></tr>`}
  const i=P.BY[r.n];h+=`<tr data-n="${P.esc(r.n)}"><td class="nm"><span class="n">${r.num}</span>${i&&P.IX[i.n]?`<img src="${P.tb(i.n)}" alt="">`:'<span style="width:26px"></span>'}${P.esc(r.n)}</td>${G.map(([n,a,b],k)=>(k?'<td class="gp"></td>':'')+C.slice(a,b).map((c,j)=>`<td class="k${r.m.includes(a+j)?' on':''}" data-c="${a+j}"></td>`).join('')).join('')}</tr>`});
 h+=`</tbody><tfoot><tr><td class="nm" style="font-weight:700">totale su ${t.rows.length}</td>${G.map(([n,a,b],k)=>(k?'<td class="gp"></td>':'')+C.slice(a,b).map((c,j)=>`<td class="${tot[a+j]?'':'z'}" data-c="${a+j}" title="${c}: ${tot[a+j]} prodotti">${tot[a+j]}</td>`).join('')).join('')}</tr></tfoot></table></div>
  <aside class="tavcard"><p class="s">In fondo, il totale di ogni colonna: in rosso i vuoti. Passa su un prodotto per la sua scheda, cliccalo per aprirla.</p><div class="tc"></div><p class="s" style="margin-top:14px"><span class="rl">L</span>Tavole di Bartolomeo Lodi-Fè per il Fare book. «Chi lo usa» e «didattico» sono una nostra lettura; il resto viene dalle schede del Danese Catalogue 2026.</p></aside></div>`;
 box.innerHTML=h;
 const tb=box.querySelector('.tav'),card=box.querySelector('.tc');
 tb.addEventListener('pointerover',e=>{const td=e.target.closest('[data-c]');P.$$('.hl',tb).forEach(x=>x.classList.remove('hl'));if(td){const c=td.dataset.c;P.$$(`[data-c="${c}"]`,tb).forEach(x=>x.classList.add('hl'))}
  const tr=e.target.closest('tr[data-n]');if(tr){const i=P.BY[tr.dataset.n];card.innerHTML=i?`${P.IX[i.n]?`<img src="mappe/img/${P.IX[i.n]}" alt="">`:''}<h3>${P.esc(i.n)}</h3><p class="s" style="margin:2px 0 6px">${P.esc(P.des(i))}${P.year(i)?', '+P.year(i):''} · ${P.esc((i.i||'').split(' · ').pop())}</p><p style="margin:0">${P.esc((i.d||'').slice(0,240))}${(i.d||'').length>240?'…':''}</p>`:''}});
 tb.addEventListener('pointerleave',()=>P.$$('.hl',tb).forEach(x=>x.classList.remove('hl')));
 tb.addEventListener('click',e=>{const tr=e.target.closest('tr[data-n]');if(tr&&P.BY[tr.dataset.n])P.open(P.BY[tr.dataset.n])})};
