// bilanci.js — legge dati/bilanci.csv e disegna i grafici «negli anni» (economia.html, competitor.html, scenari.html)
// Una barra per anno = fatturato; sotto, il risultato dell'anno (utile o perdita). Anni senza dato = vuoto, mai stimati.
(function(){
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function parseCSV(t){const rows=[];let r=[],f='',q=false;for(let i=0;i<t.length;i++){const c=t[i];
 if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}
 else if(c=='"')q=true;else if(c==','){r.push(f);f=''}else if(c=='\n'){r.push(f);rows.push(r);r=[];f=''}else if(c!='\r')f+=c}
 if(f||r.length){r.push(f);rows.push(r)}
 const h=rows.shift();return rows.filter(x=>x.length>1).map(x=>Object.fromEntries(h.map((k,i)=>[k,x[i]||''])))}
const num=v=>v===''||v==null?null:+v;
function load(){return fetch('dati/bilanci.csv',{cache:'no-cache'}).then(r=>r.text()).then(t=>parseCSV(t).map(r=>({...r,anno:+r.anno,fatturato:num(r.fatturato),risultato:num(r.risultato)})))}
// milioni con una cifra decimale, all'italiana
const mil=v=>(v/1e6).toLocaleString('it-IT',{minimumFractionDigits:1,maximumFractionDigits:1});
const sgn=v=>{const a=Math.abs(v)/1e6;return (v>0?'+':v<0?'−':'')+a.toLocaleString('it-IT',{minimumFractionDigits:a<.1?2:1,maximumFractionDigits:a<.1?2:1})};
const cur=c=>c=='SEK'?'mln SEK':'mln €';
// una scheda: rows = righe della stessa società
function card(rows,o){o=o||{};const Y0=o.y0||2019,Y1=o.y1||2025,col=o.col||'#000';
 const by={};rows.forEach(r=>by[r.anno]=r);const ys=[];for(let y=Y0;y<=Y1;y++)ys.push(y);
 const vals=rows.map(r=>r.fatturato).filter(v=>v!=null).concat((o.dots||[]).map(d=>d.fatturato)),mx=(o.max||Math.max(...vals))*1.08,cu=rows[0].valuta;
 const W=o.W||300,H=o.H||150,pl=4,pr=4,pt=22,pb=22,bw=(W-pl-pr)/ys.length,yb=H-pb,sc=v=>(H-pt-pb)*v/mx;
 const pk=rows.reduce((a,b)=>b.fatturato!=null&&(a==null||b.fatturato>a.fatturato)?b:a,null);
 let s=`<svg viewBox="0 0 ${W} ${H+18}" role="img" aria-label="${esc(rows[0].societa)}: fatturato per anno">`;
 s+=`<line x1="0" x2="${W}" y1="${yb}" y2="${yb}" stroke="#000" stroke-width="1"/>`;
 ys.forEach((y,i)=>{const r=by[y],x=pl+i*bw+bw*.18,w=bw*.64;
  if(r&&r.fatturato!=null){const h=sc(r.fatturato);
   s+=`<g class="bb"><rect x="${x}" y="${yb-h}" width="${w}" height="${h}" fill="${col}"/><rect x="${pl+i*bw}" y="${pt-18}" width="${bw}" height="${yb-pt+40}" fill="transparent"><title>${y}: fatturato ${mil(r.fatturato)} ${cur(cu)}${r.risultato!=null?' · '+(r.tipo_risultato||'risultato')+' '+sgn(r.risultato)+' '+cur(cu):''}</title></rect></g>`;
   if(r===pk||y===Math.max(...rows.filter(z=>z.fatturato!=null).map(z=>z.anno)))s+=`<text x="${x+w/2}" y="${yb-h-5}" text-anchor="middle" font-size="12" font-weight="700" fill="#000">${mil(r.fatturato)}</text>`;
  }else s+=`<text x="${x+w/2}" y="${yb-6}" text-anchor="middle" font-size="11" fill="#9a9a9a">—</text>`;
  s+=`<text x="${pl+i*bw+bw/2}" y="${yb+15}" text-anchor="middle" font-size="11" fill="#464646">${String(y).slice(2)}</text>`;
  if(r&&r.risultato!=null)s+=`<text x="${pl+i*bw+bw/2}" y="${H+14}" text-anchor="middle" font-size="10.5" font-weight="${r.risultato<0?700:400}" fill="${r.risultato<0?'#a3141c':'#464646'}">${sgn(r.risultato)}</text>`;
 });
 (o.marks||[]).forEach(m=>{const i=m.y-Y0;if(i<0||i>=ys.length)return;const x=pl+i*bw+bw/2;
  s+=`<line x1="${x}" x2="${x}" y1="${pt-14}" y2="${yb}" stroke="#000" stroke-width="1" stroke-dasharray="2 3"/><text x="${x+3}" y="${pt-6}" font-size="10.5" fill="#000">${esc(m.t)}</text>`});
 (o.dots||[]).forEach(d=>{const i=d.anno-Y0;if(i<0||i>=ys.length)return;const x=pl+i*bw+bw/2,h=sc(d.fatturato);
  s+=`<circle cx="${x}" cy="${yb-h}" r="5" fill="#fff" stroke="#000" stroke-width="2"><title>${d.anno}: ${esc(d.societa)} ${mil(d.fatturato)} ${cur(d.valuta)}</title></circle>`});
 s+='</svg>';
 // frase calcolata: dal picco all'ultimo anno
 const last=rows.filter(r=>r.fatturato!=null).sort((a,b)=>b.anno-a.anno)[0];let fr='';
 if(pk&&last&&pk!==last){const d=Math.round((last.fatturato/pk.fatturato-1)*100);fr=`Dal ${pk.anno} (il più alto) al ${last.anno}: ${d>0?'+':'−'}${Math.abs(d)}%.`}
 else if(last){const first=rows.filter(r=>r.fatturato!=null).sort((a,b)=>a.anno-b.anno)[0];if(first&&first!==last){const d=Math.round((last.fatturato/first.fatturato-1)*100);fr=`Dal ${first.anno} al ${last.anno}: ${d>0?'+':'−'}${Math.abs(d)}%, ${last.anno} anno più alto.`}}
 return {svg:s,frase:fr,unita:cur(cu),tipo:(rows.find(r=>r.tipo_risultato)||{}).tipo_risultato||''}}
window.Bilanci={load,card,mil,sgn,esc};
})();
